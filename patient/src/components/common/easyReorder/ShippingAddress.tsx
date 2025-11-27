import { FunctionComponent, useState } from "react";
import style from "./EasyReorderSidePanel.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import {
  billingAddressFormData,
  BillingAddressModalProps,
} from "@root/host/src/types/billingAddressModal.types";
import {
  EasyReorderAddressPayloadDTO,
  ShippingAddressBoxDTO,
} from "@/types/easyReorder.types";
import {
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import { updateEasyReorderAddressAssociate, updateEasyReorderAddressCustomer } from "@/service/easyReorder.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@/constants/patientInsurance.constants";
import { AlertColor } from "@mui/material";
import { normalizeWhitespace } from "@root/host/src/utils/common.utils";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;
const BillingAddressModal = dynamic(() => import("host/BillingAddressModal"), {
  ssr: false,
}) as FunctionComponent<BillingAddressModalProps>;

const ShippingAddress = (props: ShippingAddressBoxDTO) => {
  const { shippingAddress, subscriptionId, userType } = props;
  const [shippingAddressState, setShippingAddressState] =
    useState({
      AddressLine1: shippingAddress.AddressLine1,
      AddressLine2: shippingAddress.AddressLine2,
      City: shippingAddress.City,
      State: shippingAddress.State,
      ZipCode: shippingAddress.ZipCode,
      County: shippingAddress.County,
      CityCode: null,
      Country: shippingAddress.Country,
      StateCode: shippingAddress.StateCode,
    });
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const { showSnackBar } = useSnackBar();

  const {
    AddressLine1,
    City,
    State,
    ZipCode,
    AddressLine2,
    CityCode,
    County,
    StateCode,
    Country,
    Id,
  } = shippingAddress;
  const [showShippingAddress, setShowShippingAddress] = useState(false);
  function handleToggle(): void {
    setShowShippingAddress((prevState) => !prevState);
  }

  const saveShippingAddressCustomer = async (data: any) => {
    const payload: EasyReorderAddressPayloadDTO = {
      Address: {
        AddressLine1: normalizeWhitespace(data.addressLine1.value),
        AddressLine2: normalizeWhitespace(data.addressLine2.value),
        City: data.city.value,
        State: data.state.value,
        ZipCode: data.zipcode.value,
        County: data.county.value,
        CityCode: null,
        Country: data.country.value,
        StateCode: data.stateCode.value,
        Id: shippingAddress.Id,
      },
      SubscriptionId: subscriptionId,
    };
    const token = await fetchRecaptchaToken("updateShippingAddress");
    updateEasyReorderAddressCustomer(payload, token)
      .then((res) => {
        setShippingAddressState({
          AddressLine1: data.addressLine1.value,
          AddressLine2: data.addressLine2.value,
          City: data.city.value,
          State: data.state.value,
          ZipCode: data.zipcode.value,
          County: data.county.value,
          CityCode: null,
          Country: data.country.value,
          StateCode: data.countryCode.value,
        });
        showSnackBar(
          res.data.SuccessMessage
            ? res.data.SuccessMessage
            : "Address updated successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const saveShippingAddressAssociate = (data: any) => {
    const payload: EasyReorderAddressPayloadDTO = {
      Address: {
        AddressLine1: normalizeWhitespace(data.addressLine1.value),
        AddressLine2: normalizeWhitespace(data.addressLine2.value),
        City: data.city.value,
        State: data.state.value,
        ZipCode: data.zipcode.value,
        County: data.county.value,
        CityCode: null,
        Country: data.country.value,
        StateCode: data.countryCode.value,
        Id: shippingAddress.Id,
      },
      SubscriptionId: subscriptionId,
    };
    updateEasyReorderAddressAssociate(payload)
      .then((res) => {
        setShippingAddressState({
          AddressLine1: data.addressLine1.value,
          AddressLine2: data.addressLine2.value,
          City: data.city.value,
          State: data.state.value,
          ZipCode: data.zipcode.value,
          County: data.county.value,
          CityCode: null,
          Country: data.country.value,
          StateCode: data.countryCode.value,
        });
        showSnackBar(
          res.data.SuccessMessage
            ? res.data.SuccessMessage
            : "Address updated successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const updateShippingAddress = (data: billingAddressFormData) => {
    if (userType === USER_TYPE.PATIENT) {
      saveShippingAddressCustomer(data);
    }
    if (userType === USER_TYPE.ASSOCIATE) {
      saveShippingAddressAssociate(data);
    }
  };

  return (
    <div className={style.accordionWrapper}>
      <div className={style.accordionHeader}>
        <p className={style.headerText}>
          {"Shipping Address: "}
          <span className={style.headerValue}>{`${
            shippingAddressState.AddressLine1
          } ${
            shippingAddressState.AddressLine2
              ? `, ${shippingAddressState.AddressLine2}`
              : ""
          } , ${shippingAddressState.City}, ${shippingAddressState.State}, ${
            shippingAddressState.ZipCode
          }`}</span>
        </p>
        <div
          onClick={() => handleToggle()}
          className={`${style.collapseArrow} ${
            showShippingAddress ? style.rotate : ""
          }`}
        >
          <IconSVG
            width="11"
            height="12"
            viewBox="0 0 15 12"
            fill="#4d4d4d"
            name="arrow_down"
            className={style.arrowIcon}
          />
        </div>
      </div>
      {showShippingAddress && (
        <div className={style.accordionBox}>
          {/* NOTE : REUSED BILLLING ADDRESS MODAL FOR SAVING SHIIPING ADDRESS FROM HOST */}
          <BillingAddressModal
            patientId=""
            setIsBillingAddressModalOpen={() => {}}
            setSnackBar={() => {}}
            isEasyReorderFlow={true}
            saveShippingAddress={updateShippingAddress}
            shippingAddress={shippingAddress}
          />
        </div>
      )}
    </div>
  );
};

export default ShippingAddress;
