import { FunctionComponent, useEffect, useRef, useState } from "react";
import style from "./EasyReorderSidePanel.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PaymentBoxDTO } from "@/types/easyReorder.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  getPaymentToken,
  updateEasyReorderSubscriptionPaymentMethodForPatient,
} from "@/service/easyReorder.service";
import { ERROR_MESSAGE } from "@/constants/patientInsurance.constants";
import {
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;
const PaymentBox = (props: PaymentBoxDTO) => {
  const { cardEndingString, userType, autoshipId } = props;
  const { showSnackBar } = useSnackBar();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const brainTreeContainerRef = useRef(null);
  const [clientToken, setClientToken] = useState<string | null>(null);
  const [instance, setInstance] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPaymentBox, setShowPaymentBox] = useState(false);
  const [cardEndingStringState, setCardEndingStringState] = useState("");

  function handleToggle(): void {
    if (!showPaymentBox) {
      getToken();
    } else {
      instance?.teardown();
      setClientToken(null);
      setInstance(null);
      setShowPaymentBox((prevState) => !prevState);
    }
  }

  /**
   *  Get token for brain tree
   * @param user
   */
  const getToken = () => {
    getPaymentToken(userType)
      .then((res) => {
        setClientToken(res.data.Result);
        setShowPaymentBox((prevState) => !prevState);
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

  const handleSavePaymentMethod = async () => {
    const { nonce } = await instance.requestPaymentMethod();
    const payload = {
      subscriptionId: autoshipId,
      PaymentMethodNonce: nonce,
    };
    if (userType === USER_TYPE.PATIENT) {
      const token = await fetchRecaptchaToken(
        "UPDATE_REORDER_SUBSCRIPTION_PAYMENT_METHOD"
      );
      updateEasyReorderSubscriptionPaymentMethodForPatient(payload, token)
        .then((response) => {
          setCardEndingStringState(
            `${response?.data?.Result?.CardType} ending ${response?.data?.Result?.Last4Digits}`
          );
          showSnackBar(
            response?.data?.SuccessMessage,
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
    }
  };

  return (
    <div className={style.accordionWrapper}>
      <div className={style.accordionHeader}>
        <p className={style.headerText}>
          {"Payment method: "}
          <span className={style.headerValue}>
            {cardEndingStringState
              ? cardEndingStringState
              : `${cardEndingString}`}
          </span>
        </p>
        {userType === USER_TYPE.PATIENT && (
          <div
            onClick={() => handleToggle()}
            className={`${style.collapseArrow} ${
              showPaymentBox ? style.rotate : ""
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
        )}
      </div>
      {showPaymentBox && (
        <div className={`${style.accordionBox} ${style.paymentBox}`}>
          <p className={style.addNewtext}>Add new payment method</p>
          <div id="dropin-container" ref={brainTreeContainerRef}></div>
          <div className={style.btns}>
            <button
              className={style.savePaymentBtn}
              onClick={() => handleSavePaymentMethod()}
            >
              Save
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentBox;
