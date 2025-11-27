import { FunctionComponent, useState } from "react";
import style from "./EasyReorderSidePanel.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import SelectInput from "../selectinput";
import { packSizesDTO, ProductOptionsBoxDTO } from "@/types/easyReorder.types";
import { SelectOptions } from "@/types/BaseInput.types";
import {
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  updateEasyReorderSubscriptionPackSizeForAssociate,
  updateEasyReorderSubscriptionPackSizeForPatient,
} from "@/service/easyReorder.service";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const ProductOptions = (props: ProductOptionsBoxDTO) => {
  const {
    leftEyeOptions,
    leftEyeSelectedOption,
    rightEyeOptions,
    rightEyeSelectedOption,
    userType,
    autoShipId,
  } = props;

  const { fetchRecaptchaToken } = useRecaptchaToken();
  const { showSnackBar } = useSnackBar();

  const [showProductOptions, setShowProductOptions] = useState(false);
  const [rightEyeProductOptions, setRightEyeProductOptions] = useState<
    SelectOptions[]
  >(
    rightEyeOptions?.map((item) => {
      return { label: `${item.BoxQty} Pack`, value: item.BoxQty };
    })
  );
  const [leftEyeProductOptions, setLeftEyeProductOptions] = useState<
    SelectOptions[]
  >(
    leftEyeOptions?.map((item) => {
      return { label: `${item.BoxQty} Pack`, value: item.BoxQty };
    })
  );
  const [selectedRightEyeProductOptions, setSelectedRightEyeProductOptions] =
    useState<packSizesDTO | null>(rightEyeSelectedOption);
  const [selectedLeftEyeProductOptions, setSelectedLeftEyeProductOptions] =
    useState<packSizesDTO | null>(leftEyeSelectedOption);
  function handleToggle(): void {
    setShowProductOptions((prevState) => !prevState);
  }

  const [rightText, setRightText] = useState<string>(
    selectedRightEyeProductOptions
      ? `${selectedRightEyeProductOptions?.BoxQty} Pack (R)`
      : ""
  );
  const [leftText, setLeftText] = useState<string>(
    selectedLeftEyeProductOptions
      ? `${selectedLeftEyeProductOptions?.BoxQty} Pack (L)`
      : ""
  );
  const handleSavePackSize = async () => {
    const payload = {
      SubscriptionId: autoShipId,
      RightEyeMasterProductId: selectedRightEyeProductOptions?.MasterProductId,
      LeftEyeMasterProductId: selectedLeftEyeProductOptions?.MasterProductId,
    };
    if (userType === USER_TYPE.PATIENT) {
      const token = await fetchRecaptchaToken(
        "UPDATE_REORDER_SUBSCRIPTION_PACK_SIZE"
      );
      updateEasyReorderSubscriptionPackSizeForPatient(payload, token)
        .then((response) => {
          setRightText(
            selectedRightEyeProductOptions
              ? `${selectedRightEyeProductOptions?.BoxQty} Pack (R)`
              : ""
          );
          setLeftText(
            selectedLeftEyeProductOptions
              ? `${selectedLeftEyeProductOptions?.BoxQty} Pack (L)`
              : ""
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
    } else {
      updateEasyReorderSubscriptionPackSizeForAssociate(payload)
        .then((response) => {
          setRightText(
            selectedRightEyeProductOptions
              ? `${selectedRightEyeProductOptions?.BoxQty} Pack (R)`
              : ""
          );
          setLeftText(
            selectedLeftEyeProductOptions
              ? `${selectedLeftEyeProductOptions?.BoxQty} Pack (L)`
              : ""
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
          {"Product Options: "}
          <span
            className={style.headerValue}
          >{`${rightText} ${leftText}`}</span>
        </p>
        <div
          onClick={() => handleToggle()}
          className={`${style.collapseArrow} ${
            showProductOptions ? style.rotate : ""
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
      {showProductOptions && (
        <div className={`${style.accordionBox}`}>
          <div className={style.productOptionsWrapper}>
            {rightEyeSelectedOption && (
              <div className={style.productOptionsItem}>
                <p className={style.eyeLabel}>{`Right eye (OD)`}</p>
                <SelectInput
                  options={
                    rightEyeProductOptions?.length ? rightEyeProductOptions : []
                  }
                  value={selectedRightEyeProductOptions?.BoxQty}
                  onChange={(e) => {
                    const selectedValue = e.target.value;
                    setSelectedRightEyeProductOptions(
                      rightEyeOptions.find(
                        (item) => item.BoxQty === selectedValue
                      ) || null
                    );
                  }}
                  placeholder="Select"
                  error={false}
                  className={style.productOptionsSelect}
                />
              </div>
            )}
            {leftEyeSelectedOption && (
              <div className={style.productOptionsItem}>
                <p className={style.eyeLabel}>{`Left eye (OS)`}</p>
                <SelectInput
                  options={leftEyeProductOptions}
                  value={selectedLeftEyeProductOptions?.BoxQty}
                  onChange={(e) => {
                    const selectedValue = e.target.value;
                    setSelectedLeftEyeProductOptions(
                      leftEyeOptions.find(
                        (item) => item.BoxQty === selectedValue
                      ) || null
                    );
                  }}
                  placeholder="Select"
                  error={false}
                  className={style.productOptionsSelect}
                />
              </div>
            )}
          </div>
          <div className={style.saveButtonWrapper} onClick={handleSavePackSize}>
            <button className={style.saveButton}>Save</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductOptions;
