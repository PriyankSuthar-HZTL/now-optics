import style from "./EasyReorderSidePanel.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { FunctionComponent, useEffect, useState } from "react";
import Image from "next/image";
import { FrequencyBoxDTO, FrequencyDTO } from "@/types/easyReorder.types";
import ReloadIconBlue from "../../../../../assets/Images/icons/reloadIconBlue.svg";
import {
  getAutoShipFrequencies,
  updateEasyReorderFreqAssociate,
  updateEasyReorderFreqCustomer,
} from "@/service/easyReorder.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@/constants/patientInsurance.constants";
import { SNACKBAR_COLOR_TYPE, USER_TYPE } from "@root/host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const FrequencyBox = (props: FrequencyBoxDTO) => {
  const {
    leftEyeMasterProductId,
    rightEyeMasterProductId,
    selectedFrequency,
    otcMasterProductId,
    subscriptionId,
    userType
  } = props;
  const { showSnackBar } = useSnackBar();
  const { fetchRecaptchaToken } = useRecaptchaToken();

  const [showFreq, setShowFreq] = useState(false);
  const [sortedFrequencies, setSortedFrequencies] = useState<
    FrequencyDTO[] | null
  >([]);
  const [selectedEasyReorderFrequency, setSelectedEasyReorderFrequency] =
    useState<number>(selectedFrequency);
  const [frequencyText, setFrequencyText] = useState<string>(`${selectedEasyReorderFrequency} Months`);

  function handleToggle(): void {
    setShowFreq((prevState) => !prevState);
  }
  function handleFrequencyClick(item: FrequencyDTO): void {
    setSelectedEasyReorderFrequency(item.MonthValue);
  }

  const getFrequencies = () => {
    let masterProductIds = [];
    if (leftEyeMasterProductId) {
      masterProductIds.push(leftEyeMasterProductId);
    }
    if (rightEyeMasterProductId) {
      masterProductIds.push(rightEyeMasterProductId);
    }
    if (otcMasterProductId) {
      masterProductIds.push(otcMasterProductId);
    }

    getAutoShipFrequencies(masterProductIds.join(","))
      .then((response) => {
        const frequencyOptions =
          response?.data?.Result[0]?.EasyReOrder?.Frequencies.map(
            (option: { MonthValue: number; MonthText: string }) => {
              return {
                MonthText: option.MonthText,
                MonthValue: option.MonthValue,
              };
            }
          );
        setSortedFrequencies(
          frequencyOptions.sort(
            (a: FrequencyDTO, b: FrequencyDTO) => a.MonthValue - b.MonthValue
          )
        );
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };
  useEffect(() => {
    if (
      leftEyeMasterProductId ||
      rightEyeMasterProductId ||
      otcMasterProductId
    ) {
      getFrequencies();
    }
  }, [leftEyeMasterProductId, rightEyeMasterProductId, otcMasterProductId]);

  const updateFrequencyCustomer = async () => {
    const payload = {
      SubscriptionId: subscriptionId,
      Frequency: selectedEasyReorderFrequency,
    };
    const token = await fetchRecaptchaToken("updateEasyReorderFrequency");
    updateEasyReorderFreqCustomer(payload, token)
      .then((res) => {
        setFrequencyText(`${selectedEasyReorderFrequency} Months`);
        showSnackBar(
          res.data.SuccessMessage
            ? res.data.SuccessMessage
            : "Frequency updated successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };
  const updateFrequencyAssociate = async () => {
    const payload = {
      SubscriptionId: subscriptionId,
      Frequency: selectedEasyReorderFrequency,
    };
    updateEasyReorderFreqAssociate(payload)
      .then((res) => {
        setFrequencyText(`${selectedEasyReorderFrequency} Months`);
        showSnackBar(
          res.data.SuccessMessage
            ? res.data.SuccessMessage
            : "Frequency updated successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  return (
    <div className={style.accordionWrapper}>
      <div className={style.accordionHeader}>
        <p className={style.headerText}>
          {`Shipped every `}
          <span
            className={style.headerValue}
          >{`${frequencyText}`}</span>
        </p>
        <div
          onClick={() => handleToggle()}
          className={`${style.collapseArrow} ${showFreq ? style.rotate : ""}`}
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
      {showFreq && sortedFrequencies?.length && (
        <div className={style.accordionBox}>
          <div className={style.frequencySection}>
            {sortedFrequencies?.map((item, index) => {
              return (
                <div
                  key={`pack_${index}`}
                  onClick={() => handleFrequencyClick(item)}
                  className={
                    selectedEasyReorderFrequency === item.MonthValue
                      ? `${style.frequencySectionItem} ${style.itemSelected}`
                      : style.frequencySectionItem
                  }
                >
                  <div className={style.itemName}>
                    <Image
                      src={ReloadIconBlue}
                      alt="reloadIcon"
                      height={18}
                      width={18}
                    />
                    {item.MonthText}
                  </div>
                </div>
              );
            })}
          </div>
          <div className={style.saveButtonWrapper}>
            <button className={style.saveButton} onClick={()=>{
              if(userType === USER_TYPE.PATIENT){
                updateFrequencyCustomer();
              }
              if(userType === USER_TYPE.ASSOCIATE){
                updateFrequencyAssociate();
              }
            }}>Save</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FrequencyBox;
