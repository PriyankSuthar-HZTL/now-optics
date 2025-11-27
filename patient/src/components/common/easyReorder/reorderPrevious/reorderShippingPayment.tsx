import { ERROR_MESSAGE } from "@/constants/patientInsurance.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { submitEasyReorder } from "@/service/easyReorder.service";
import { AlertColor, Button, Checkbox } from "@mui/material";
import {
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import i18n from "@root/host/src/language/i18n";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import {
  Dispatch,
  FunctionComponent,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";
import style from "./reorderPreviousSidePanel.module.scss";
import dynamic from "next/dynamic";
import { BillingAddressModalProps } from "@root/host/src/types/billingAddressModal.types";
import Link from "next/link";
import { orderPayloadDTO, reorderProductsDTO, reorderSubmitPayloadDTO, selectedReorderProductsDTO } from "@/types/easyReorder.types";
import { getMyAccountProfileData } from "@/service/myAccountProfile.service";
import { UpdatePatientDetails } from "@root/order/src/service/order.service";
import { getDefaultStoreIdFromLocalStorage } from "@root/host/src/utils/common.utils";
const BillingAddressModal = dynamic(() => import("host/BillingAddressModal"), {
  ssr: false,
}) as FunctionComponent<BillingAddressModalProps>;
const ConsentMessage = dynamic(() => import("host/ConsentMessage"), {
  ssr: false,
}) as FunctionComponent;

const ReorderShippingPayment = ({
  clientToken,
  setShowPayment,
  patientId,
  storeId,
  selectedOrders,
  setOpenSidePanel,
  refreshOrderHistory
}: {
  clientToken: string;
  setShowPayment: Dispatch<SetStateAction<boolean>>;
  patientId: string;
  storeId: number;
  selectedOrders : selectedReorderProductsDTO[];
  setOpenSidePanel: Dispatch<SetStateAction<boolean>>;
    refreshOrderHistory: () => void

}) => {
  const { showSnackBar } = useSnackBar();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const brainTreeContainerRef = useRef(null);
  const [isConcentChecked, setIsConcentChecked] = useState(false);
  const [instance, setInstance] = useState<any | null>(null);
  const [submitClicked, setSubmitClicked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);

  const [shippingAddressState, setShippingAddressState] = useState({
    AddressLine1: "",
    AddressLine2: "",
    City: "",
    State: "",
    ZipCode: "",
    County: "",
    CityCode: "",
    Country: "",
    StateCode: "",
  });

  const setupBraintree = async () => {
    if (!instance) {
      try {
        setIsLoading(true);
        const { create } = await import("braintree-web-drop-in");
        const dropInInstance = await create({
          authorization: clientToken,
          container: brainTreeContainerRef.current,
          card: {
            overrides: {
              fields: {
                number: {
                  maxCardLength: 16,
                },
              },
            },
          },
          translations: {
            chooseAnotherWayToPay: "Pay with a different Card",
          },
        });
        setIsLoading(false);
        setInstance(dropInInstance);
      } catch (error: any) {
        setIsLoading(false);
      }
    } else {
      try {
        instance.updateConfiguration("authorization", clientToken);
      } catch (error: any) {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    if (clientToken && brainTreeContainerRef) {
      setupBraintree();
    }
  }, [clientToken, brainTreeContainerRef]);

  const submitPayment = async (data: any) => {
    const captcha = await fetchRecaptchaToken("easy_reorder_submit");
    const { nonce } = await instance.requestPaymentMethod();
    await updatePatientDetails();
    const orders : orderPayloadDTO[] = selectedOrders.map((order) => {
      const lineItems = [];
      if (order.productType === "CL") {
        if (order.leftEyeMasterProductId && order.leftEyeQuantity > 0) {
          lineItems.push({
            masterProductId: order.leftEyeMasterProductId,
            quantity: order.leftEyeQuantity,
            eyeId: order.leftEyeId,
          });
        }
        if (order.rightEyeMasterProductId && order.rightEyeQuantity > 0) {
          lineItems.push({
            masterProductId: order.rightEyeMasterProductId,
            quantity: order.rightEyeQuantity,
            eyeId: order.rightEyeId,
          });
        }
      } else if (order.productType === "OC") {
        if (order.otcMasterProductId && order.otcQuantity > 0) {
          lineItems.push({
            masterProductId: order.otcMasterProductId,
            quantity: order.otcQuantity,
            eyeId: null,
          });
        }
      }
      return {
        orderId: order.orderId,
        orderSubscriptionFrequency: order.frequency,
        orderSubscriptionSavingPercentage: order.savingsPercentage ?? 0,
        lineItems: lineItems,
      };
    });
    const payload: reorderSubmitPayloadDTO = {
      addressLine1: data.addressLine1.value,
      addressLine2: data.addressLine2.value,
      zipCode: data.zipcode.value,
      orders: orders,
      patientId: patientId,
      paymentMethodNonce: nonce,
      storeId: storeId || Number(getDefaultStoreIdFromLocalStorage()),
    };
    submitEasyReorder(payload, captcha)
      .then((res) => {
        showSnackBar(
          res?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setShowPayment(false);
        setOpenSidePanel(false);
        refreshOrderHistory();
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleSubmit = () => {
    setSubmitClicked(true);
  };

  const getUserProfileMarketingConsent = async () => {
    const userprofile = await getMyAccountProfileData(patientId);
    if (userprofile && userprofile.data && userprofile.data.Result) {
      setUserProfile(userprofile.data.Result);
      setIsConcentChecked(userprofile.data.Result.IsMarketingConsent);
      const address = userprofile.data.Result?.ShippingAddress;
  if (address) {
    setShippingAddressState({
      AddressLine1: address?.AddressLine1 || "",
      AddressLine2: address?.AddressLine2 || "",
      City: address?.City || "",
      State: address?.State || "",
      ZipCode: address?.ZipCode || "",
      County: address?.County || "",
      CityCode: address?.CityCode || "",
      Country: address?.Country || "",
      StateCode: address?.StateCode || "",
    });
  }
    }
  };

  useEffect(() => {
    if (patientId) getUserProfileMarketingConsent();
  }, [patientId]);

  const updatePatientDetails = async () => {
    if (userProfile) {
      const payload = {
        FirstName: userProfile.FirstName,
        LastName: userProfile.LastName,
        Dob: userProfile?.Dob,
        Email: userProfile?.Email,
        GenderCode: userProfile.GenderCode,
        StoreId: storeId,
        Id: userProfile?.Id,
        PreferredLanguageCode: userProfile?.PreferredLanguageCode,
        PrimaryPhoneNo: {
          IsdCode: userProfile?.PrimaryPhoneNo.IsdCode,
          PhoneNumber: userProfile?.PrimaryPhoneNo.PhoneNumber,
        },
        IsMarketingConsent: isConcentChecked,
      };
      const recaptchaToken = await fetchRecaptchaToken(
        "Update_Patient_Details"
      );

      return UpdatePatientDetails(payload, recaptchaToken);
    }
  };

  return (
    <div className={style.reorderShippingPaymentContainer}>
      <p className={style.instructionText}>
        Enter shipping address and payment information for Reorder & Save. You
        will not be charged until your subscription order is processed.
      </p>
      <p className={style.shippingAddress}>Shipping Address</p>
      {shippingAddressState.AddressLine1 && <BillingAddressModal
        patientId={patientId}
        setIsBillingAddressModalOpen={() => {}}
        setSnackBar={() => {}}
        isEasyReorderFlow={true}
        saveShippingAddress={submitPayment}
        shippingAddress={shippingAddressState}
        externalButtonClicked={submitClicked}
        setExternalButtonClicked={setSubmitClicked}
        hideSaveButton={true}
        showOneColumn={true}
      />}
      <div className={`${style.paymentBox}`}>
        <div id="dropin-container" ref={brainTreeContainerRef}></div>
      </div>
      <div className={style.submitButtonWrapper}>
        <Button
          onClick={() => {
            setShowPayment(false);
          }}
          className={style.backButton}
        >
          Back
        </Button>
        <Button onClick={handleSubmit} className={style.submitButton}>
          Submit
        </Button>
      </div>
      <div className={style.concentContainerWrapper}>
        <div>
          <p className={style.concentDescription}>
            {i18n.t("BOOK_EYE_EXAM.MARKETING_CALLS_USER_CONSENT.P5")}
            {i18n.t("BOOK_EYE_EXAM.MARKETING_CALLS_USER_CONSENT.P9")}
            {i18n.t("BOOK_EYE_EXAM.MARKETING_CALLS_USER_CONSENT.P7")}
            <Link
              className={style.privacyModalLink}
              target="_blank"
              href={"/privacy-policy/"}
            >
              {i18n.t("BOOK_EYE_EXAM.MARKETING_CALLS_USER_CONSENT.P8")}
            </Link>
          </p>
        </div>
        <div className={style.concentContainer}>
          <Checkbox
            checked={isConcentChecked}
            onChange={() => {
              setIsConcentChecked && setIsConcentChecked((prev) => !prev);
            }}
            className={style.concentChekcBox}
            color="default"
          />
          <p className={style.concentDescription}>
            <ConsentMessage />
          </p>
        </div>
      </div>
    </div>
  );
};
export default ReorderShippingPayment;
