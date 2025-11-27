import { FunctionComponent, useState } from "react";
import style from "./EasyReorderSidePanel.module.scss";
import { QuantityDTO } from "@/types/easyReorder.types";
import minusIcon from "../../../../../assets/Images/icons/minus.svg";
import plusIcon from "../../../../../assets/Images/icons/plus.svg";
import { orderTypeCode } from "@root/host/src/constants/order-common.constant";
import Image from "next/image";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { productTypeConstants } from "@/constants/easyReorder.constants";
import {
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import {
  updateEasyReorderSubscriptionQuantityForAssociate,
  updateEasyReorderSubscriptionQuantityForPatient,
} from "@/service/easyReorder.service";
import { AlertColor } from "@mui/material";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const QuantityBox = (props: QuantityDTO) => {
  const {
    productTypeCode,
    leftEyeQuantity,
    rightEyeQuantity,
    OTCQuantity,
    userType,
    autoShipId,
    getData
  } = props;
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const { showSnackBar } = useSnackBar();

  const [showQuantityBox, setShowQuantityBox] = useState(false);
  function handleToggle(): void {
    setShowQuantityBox((prevState) => !prevState);
  }
  const [rightEyeQty, setRightEyeQty] = useState<number | null>(
    rightEyeQuantity
  );
  const [leftEyeQty, setLeftEyeQty] = useState<number | null>(leftEyeQuantity);
  const [OTCQty, setOTCQty] = useState<number | null>(OTCQuantity);

  const [leftEyeHeadingText, setLeftEyeHeadingText] = useState<string>(
    leftEyeQty
      ? `${leftEyeQty} ${leftEyeQty > 1 ? "Boxes (L)" : "Box (L)"}`
      : ""
  );
  const [rightEyeHeadingText, setRightEyeHeadingText] = useState<string>(
    rightEyeQty
      ? `${rightEyeQty} ${rightEyeQty > 1 ? "Boxes (R)" : "Box (R)"}`
      : ""
  );
  const [OTCHeadingText, setOTCHeadingText] = useState<string>(
    OTCQty ? `${OTCQty} ${OTCQty > 1 ? "Boxes" : "Box"}` : ""
  );

  const handleUpdateQuantity = (action: string, eye?: string) => {
    if (eye === "right") {
      if (action === "increase") {
        setRightEyeQty((prev) => (prev ? prev + 1 : 1));
      } else if (action === "decrease") {
        setRightEyeQty((prev) => (prev && prev > 1 ? prev - 1 : 0));
      }
    } else if (eye === "left") {
      if (action === "increase") {
        setLeftEyeQty((prev) => (prev ? prev + 1 : 1));
      } else if (action === "decrease") {
        setLeftEyeQty((prev) => (prev && prev > 1 ? prev - 1 : 0));
      }
    } else {
      if (action === "increase") {
        setOTCQty((prev) => (prev ? prev + 1 : 1));
      } else if (action === "decrease") {
        setOTCQty((prev) => (prev && prev > 1 ? prev - 1 : 0));
      }
    }
  };

  const setHeadingText = () => {
    setLeftEyeHeadingText(
      leftEyeQty
        ? `${leftEyeQty} ${leftEyeQty > 1 ? "Boxes (L)" : "Box (L)"}`
        : ""
    );
    setRightEyeHeadingText(
      rightEyeQty
        ? `${rightEyeQty} ${rightEyeQty > 1 ? "Boxes (R)" : "Box (R)"}`
        : ""
    );
    setOTCHeadingText(
      OTCQty ? `${OTCQty} ${OTCQty > 1 ? "Boxes" : "Box"}` : ""
    );
  };
  const handleSaveQuantity = async () => {
    const payload = {
      SubscriptionId: autoShipId,
      Quantity:
        productTypeCode === productTypeConstants.CL
          ? null
          : OTCQty
          ? OTCQty
          : 0,
      RightEyeQuantity:
        productTypeCode === productTypeConstants.OTC
          ? null
          : rightEyeQty != null && rightEyeQty >= 0
          ? rightEyeQty
          : null,
      LeftEyeQuantity:
        productTypeCode === productTypeConstants.OTC
          ? null
          : leftEyeQty != null && leftEyeQty >= 0
          ? leftEyeQty
          : null,
    };
    if (userType === USER_TYPE.PATIENT) {
      const token = await fetchRecaptchaToken(
        "UPDATE_REORDER_SUBSCRIPTION_QUANTITY"
      );
      updateEasyReorderSubscriptionQuantityForPatient(payload, token)
        .then((response) => {
          setHeadingText();
          getData();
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
    } else {
      updateEasyReorderSubscriptionQuantityForAssociate(payload)
        .then((response) => {
          setHeadingText();
          getData();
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
      <div
        className={style.accordionHeader}
        onClick={() => {
          setShowQuantityBox(!showQuantityBox);
        }}
      >
        <p className={style.headerText}>
          {`Quantity: `}
          {productTypeCode === productTypeConstants.CL && (
            <span className={style.headerValue}>{`${
              rightEyeHeadingText ? `${rightEyeHeadingText}` : ""
            } ${leftEyeHeadingText ? `${leftEyeHeadingText}` : ""}`}</span>
          )}
          {productTypeCode === productTypeConstants.OTC && (
            <span className={style.headerValue}>{`${OTCHeadingText}`}</span>
          )}
        </p>
        <div
          onClick={() => handleToggle()}
          className={`${style.collapseArrow} ${
            showQuantityBox ? style.rotate : ""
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
      <div
        className={`${style.accordionBox} ${showQuantityBox ? "" : style.hide}`}
      >
        {productTypeCode === orderTypeCode.CONTACT.code && (
          <div className={style.qtyDetailsWrapper}>
            {rightEyeQty !== null && rightEyeQty >= 0 && (
              <div className={style.qtyUpdateWrapper}>
                <span className={style.eyeLabel}>{`Right eye (OD)`}</span>
                <div className={style.qtyUpdate}>
                  <Image
                    src={minusIcon}
                    alt="decrese-quantity"
                    height={20}
                    width={20}
                    className={style.updateImage}
                    onClick={() => {
                      handleUpdateQuantity("decrease", "right");
                    }}
                  />
                  <span className={style.box}>{`${rightEyeQty} ${
                    rightEyeQty > 1 ? "Boxes" : "Box"
                  }`}</span>
                  <Image
                    src={plusIcon}
                    alt="increase-quantity"
                    height={20}
                    width={20}
                    className={style.updateImage}
                    onClick={() => {
                      handleUpdateQuantity("increase", "right");
                    }}
                  />
                </div>
              </div>
            )}
            {leftEyeQty !== null && leftEyeQty >= 0 && (
              <div className={style.qtyUpdateWrapper}>
                <span className={style.eyeLabel}>{`Left eye (OS)`}</span>
                <div className={style.qtyUpdate}>
                  <Image
                    src={minusIcon}
                    alt="decrese-quantity"
                    height={20}
                    width={20}
                    className={style.updateImage}
                    onClick={() => {
                      handleUpdateQuantity("decrease", "left");
                    }}
                  />
                  <span className={style.box}>{`${leftEyeQty} ${
                    leftEyeQty > 1 ? "Boxes" : "Box"
                  }`}</span>
                  <Image
                    src={plusIcon}
                    alt="increase-quantity"
                    height={20}
                    width={20}
                    className={style.updateImage}
                    onClick={() => {
                      handleUpdateQuantity("increase", "left");
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        )}
        {productTypeCode === productTypeConstants.OTC &&
          OTCQty !== null &&
          OTCQty >= 0 && (
            <div className={style.qtyDetailsWrapper}>
              <div className={style.qtyUpdateWrapper}>
                <span className={style.eyeLabel}>Quantity</span>
                <div className={style.qtyUpdate}>
                  <Image
                    src={minusIcon}
                    alt="decrese-quantity"
                    height={20}
                    width={20}
                    className={style.updateImage}
                    onClick={() => {
                      handleUpdateQuantity("decrease");
                    }}
                  />
                  <span className={style.box}>{`${OTCQty} ${
                    OTCQty > 1 ? "Boxes" : "Box"
                  }`}</span>
                  <Image
                    src={plusIcon}
                    alt="increase-quantity"
                    height={20}
                    width={20}
                    className={style.updateImage}
                    onClick={() => {
                      handleUpdateQuantity("increase");
                    }}
                  />
                </div>
              </div>
            </div>
          )}

        <div className={style.saveButtonWrapper} onClick={handleSaveQuantity}>
          <button className={style.saveButton}>Save</button>
        </div>
      </div>
    </div>
  );
};

export default QuantityBox;
