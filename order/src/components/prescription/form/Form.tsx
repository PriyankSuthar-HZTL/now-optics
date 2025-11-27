import PrescriptionFormStepsSkeleton from "@/components/skeleton/prescriptionFormSteps/PrescriptionFormSteps";
import VoOrderMeasurementModal from "@/components/voOrderProcessing/VoOrderMeasurementModal";
import { useAppDispatch, useAppSelector } from "@/hooks/useStore";
import { loadStepData, loadStepperData } from "@/service/lensSelection.service";
import { StepperDataDTO } from "@/types/lensSelection.types";
import { prescriptionFormType } from "@/types/Prescription.types";
import {
  getCartPayload,
  getCurrentStepData,
  getPrescriptionDataForCart,
  isSingleVision,
} from "@/utils/common.utils";
import { AlertColor, Button, Step, StepLabel, Stepper } from "@mui/material";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import { STORE_ERROR_MESSAGE } from "@root/host/src/constants/store.constants";
import { lensSelectionSlice } from "@root/host/src/store/reducer/lensReducer";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import AddGTMEvent from "@root/host/src/utils/gtmEvent";
import dynamic from "next/dynamic";
import React, { FunctionComponent, useEffect, useState } from "react";
import { GA_TAG_EVENTS } from "../../../../../host/src/constants/google-analytics.constants";
import { formDataStructure } from "../../../mock/prescription.mock";
import CustomStepIcon from "./CustomStepIcon";
import styles from "./Form.module.scss";
import PreciptionTypeStep from "./options/PreciptionTypeStep";
import { IconDTO } from "@root/host/src/types/IconSVG.types";

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const Form = ({
  handleSubmit,
  selectedPrescriptionId,
  activeStep,
  setActiveStep,
  loadAvailablePromotion,
  displaySnackbar,
  isContinueWithOriginalFrame
}: prescriptionFormType) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [serverError, setServerError] = useState<boolean>(false);
  const userData = JSON.parse(localStorage.getItem("user") as string);
  const stepOneData = useAppSelector((state) => state.lensSelection.step1);
  const stepTwoData = useAppSelector((state) => state.lensSelection.step2);
  const stepThreeData = useAppSelector((state) => state.lensSelection.step3);
  const [stepperData, setStepperData] = useState<StepperDataDTO[]>([]);
  const [showRequiredColor, setShowRequiredColor] = useState(false);
  const [showRequiredLevel, setShowRequiredLevel] = useState(false);
  const [mirrorColorRequired, setMirrorColorRequired] = useState(false);
  const stepObject = useAppSelector((state) => state.lensSelection.stepObject);
  const [remakeNwarrantyStatus, setRemakeNwarrantyStatus] = useState<any>(null);
  const [addpofStatus, setAddpofStatus] = useState<any>(null);
  const [discountText, setDiscountText] = useState<string>("");
  const isAgent = useAppSelector((state) => state?.cdcView?.data?.isAgent);
  const {
    setStep1,
    setStep2,
    setStep3,
    initiateStepObject,
    flushEntireStepData,
  } = lensSelectionSlice.actions;
  const dispatch = useAppDispatch();

  const [voToolModal, setVoToolModal] = useState<boolean>(false);

  const isDisabled = () => {
    return stepObject[activeStep + 1]?.bundleId !== -1;
  };

  const isAssociate = () => {
    if (userData?.userType === USER_TYPE.ASSOCIATE) {
      return true;
    }
    return false;
  };

  const getWarrantyDataRedux: any = useAppSelector(
    (state: any) => state.warrantyMenu.data
  );

  const getExchangeMenuDataRedux: any = useAppSelector(
    (state: any) => state.exchangeMenu.data
  );

  const getAddPofDataRedux: any = useAppSelector(
    (state: any) => state.addPofReducer.data
  );

  useEffect(() => {
    if (getExchangeMenuDataRedux?.addToCartFlag !== undefined) {
      setRemakeNwarrantyStatus(getExchangeMenuDataRedux);
    }
  }, [getExchangeMenuDataRedux]);

  useEffect(() => {
    if (getWarrantyDataRedux?.addToCartFlag !== undefined) {
      setRemakeNwarrantyStatus(getWarrantyDataRedux);
    }
  }, [getWarrantyDataRedux]);
  useEffect(() => {
    if (getAddPofDataRedux?.addToCartFlag !== undefined) {
      setAddpofStatus(getAddPofDataRedux);
    }
  }, [getAddPofDataRedux]);

  const handleNext = () => {
    if (activeStep === 0 && userData?.userType === USER_TYPE.ASSOCIATE && !isAgent) {
      setVoToolModal(true);
      return;
    } else {
      if (showRequiredColor) {
        displaySnackbar(ERROR_MESSAGE.PRESCRIPTION_COLOR_REQUIRED, "error");
        return;
      }
      if (showRequiredLevel) {
        displaySnackbar(ERROR_MESSAGE.PRESCRIPTION_LEVEL_REQUIRED, "error");
        return;
      }
      if (mirrorColorRequired) {
        displaySnackbar(ERROR_MESSAGE.MIRROR_COLOR_REQUIRED, "error");
        return;
      }

      if (
        activeStep + 1 === formDataStructure.length &&
        remakeNwarrantyStatus?.addToCartFlag === undefined &&
        (addpofStatus?.addPofFlag === undefined ||
          addpofStatus?.addPofFlag === false)
      ) {
        handleAddToCart();
        return;
      }
      if (
        activeStep + 1 === formDataStructure.length &&
        ((remakeNwarrantyStatus?.addToCartFlag !== undefined &&
          remakeNwarrantyStatus?.addToCartFlag === true) ||
          (addpofStatus?.addPofFlag !== undefined &&
            addpofStatus?.addPofFlag === true))
      ) {
        handleSubmit(false);
        return;
      }
      setActiveStep(activeStep + 1);
      if (activeStep === 0 || activeStep === 1) {
        setLoading(true);
      }
    }
  };

  const handleBack = () => {
    dispatch(flushEntireStepData({ stepId: activeStep + 1 }));
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
    setLoading(true);
    serverError && setServerError(false);
    if (activeStep === 2) {
      setShowRequiredColor(false);
      setShowRequiredLevel(false);
      setMirrorColorRequired(false);
    }
  };

  const getMasterProductIds = () => {
    const keys = Object.keys(stepObject);
    let masterProductIds: number[] = [];

    keys.forEach((key: string) => {
      const stepData = stepObject[key];
      if (activeStep + 1 > Number(key)) {
        masterProductIds = [
          ...masterProductIds,
          ...stepData.stepMasterProductIds,
        ];
      }
    });
    return masterProductIds;
  };

  const getAllMasterProductIds = () => {
    const keys = Object.keys(stepObject);
    let masterProductIds: number[] = [];

    keys.forEach((key: string) => {
      const stepData = stepObject[key];
      masterProductIds = [
        ...masterProductIds,
        ...stepData.stepMasterProductIds,
      ];
    });
    return masterProductIds;
  };

  //INFO: Step 2 = should have frame + rx + step 1 selection
  const getSelectedBundleItemIds = () => {
    const keys = Object.keys(stepObject);
    let bundleItemIds: number[] = [];
    keys.forEach((key: string) => {
      if (activeStep + 1 > Number(key)) {
        const stepData = stepObject[key];
        if (stepData.bundleItemId !== -1) {
          bundleItemIds.push(stepData.bundleItemId);
        }
      }
    });
    return bundleItemIds;
  };

  const handleAddToCart = () => {
    AddGTMEvent({
      event: GA_TAG_EVENTS.ADD_TO_CART_LENS_TYPE,
    });
    const masterProductIds = getAllMasterProductIds();
    const payload = getCartPayload(masterProductIds);
    handleSubmit(false, "SP", 1, "N", false, masterProductIds);
  };

  const fetchStepperData = () => {
    const selectedStore = JSON.parse(
      localStorage.getItem("selectedStore") || "{}"
    );
    loadStepperData(selectedStore?.Id?.toString() || "")
      .then((res) => {
        const steps: string[] = [];
        res.data.Result.forEach((item: any) => {
          steps.push(item.StepNo.toString());
        });
        dispatch(initiateStepObject({ keys: steps }));
        setStepperData([...res.data.Result]);
      })
      .catch((err) => {
        displaySnackbar(
          err.response
            ? err.response?.data?.Error?.Description
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const stepData = getCurrentStepData(stepperData, activeStep);
  const isSingleVisionBundle = isSingleVision(stepObject, stepOneData);

  const fetchStepData = () => {
    let stepId = stepData?.StepId.toString() ?? "1";
    const parsedPrescriptionData = JSON.parse(
      localStorage.getItem("addNewPrescriptionData") || "{}"
    );
    const productDetail = JSON.parse(
      localStorage.getItem("viewProductData") || "{}"
    );
    const prescriptionData = getPrescriptionDataForCart(parsedPrescriptionData);
    const masterProductIds = getMasterProductIds();
    const bundleItemIds = getSelectedBundleItemIds();
    const selectedItemVariantId = productDetail?.FrameDetail?.VariantId
      ? productDetail?.FrameDetail?.VariantId
      : productDetail?.VariantId
      ? productDetail?.VariantId
      : "";
    const rxOverrideTypeId = parsedPrescriptionData?.rxOverrideTypeId ?? null;
    const rxId = selectedPrescriptionId || parsedPrescriptionData?.rxId || null;
    const isPatientView = !isAssociate();
    const selectedStore = JSON.parse(
      localStorage.getItem("selectedStore") || "{}"
    );
    const storeId = selectedStore?.Id?.toString() || "";

    if (stepId)
      //TODO: Update tto generic
      loadStepData(
        stepId,
        prescriptionData,
        masterProductIds,
        bundleItemIds,
        selectedItemVariantId,
        rxId,
        stepId === "1" ? null : rxOverrideTypeId,
        isPatientView,
        storeId,
        isSingleVisionBundle,
        isAgent
      )
        .then((res) => {
          if (stepId === "1") {
            dispatch(setStep1(res.data.Result.StepDetails));
          } else if (stepId === "2") {
            AddGTMEvent({
              event: GA_TAG_EVENTS.ADD_TO_CART_PRESCRIPTION_TYPE,
            });
            dispatch(setStep2(res.data.Result.StepDetails));
          } else if (stepId === "3") {
            AddGTMEvent({
              event: GA_TAG_EVENTS.ADD_TO_CART_LENS_MATERIAL,
            });
            dispatch(setStep3(res.data.Result.StepDetails));
          }
          setDiscountText(res.data.Result.DiscountText);
        })
        .catch((err) => {
          setServerError(true);
          displaySnackbar(
            err.response
              ? err.response?.data?.Error?.Description
              : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        })
        .finally(() => {
          setLoading(false);
        });
  };

  const loadScreen = () => {
    let stepId = stepData?.StepId.toString() ?? "1";
    if (loading) return <PrescriptionFormStepsSkeleton />;

    switch (stepId) {
      case "1":
        return (
          <>
            {stepOneData && stepOneData.length ? (
              stepOneData.map((item, index) => (
                <PreciptionTypeStep
                  key={item?.BundleId}
                  rootData={item}
                  rootBundleId={item?.BundleId}
                  stepKey={"1"}
                  setShowRequiredColor={setShowRequiredColor}
                  setShowRequiredLevel={setShowRequiredLevel}
                  isAssociate={isAgent ? false : isAssociate()}
                />
              ))
            ) : (
              <PrescriptionFormStepsSkeleton error={serverError} />
            )}
          </>
        );
      case "2":
        return (
          <>
            {stepTwoData && stepTwoData.length ? (
              stepTwoData.map((item, index) => (
                <PreciptionTypeStep
                  key={item?.BundleId}
                  rootData={item}
                  rootBundleId={item?.BundleId}
                  stepKey={"2"}
                  setShowRequiredColor={setShowRequiredColor}
                  setShowRequiredLevel={setShowRequiredLevel}
                  isAssociate={isAgent ? false : isAssociate()}
                />
              ))
            ) : (
              <PrescriptionFormStepsSkeleton error={serverError} />
            )}
          </>
        );
      case "3":
        return (
          <>
            {stepThreeData && stepThreeData.length ? (
              stepThreeData.map((item, index) => (
                <PreciptionTypeStep
                  key={item?.BundleId}
                  rootData={item}
                  rootBundleId={item?.BundleId}
                  stepKey={"3"}
                  setShowRequiredColor={setShowRequiredColor}
                  setShowRequiredLevel={setShowRequiredLevel}
                  setMirrorColorRequired={setMirrorColorRequired}
                  isAssociate={isAgent ? false : isAssociate()}
                />
              ))
            ) : (
              <PrescriptionFormStepsSkeleton error={serverError} />
            )}
          </>
        );
    }
  };

  useEffect(() => {
    loadAvailablePromotion && loadAvailablePromotion();
    fetchStepperData();
  }, []);

  useEffect(() => {
    fetchStepData();
  }, [activeStep]);

  let showDisCountText = isAgent ? true : !isAssociate();
  return (
    <>
      <div className={styles.prescriptionPageForm}>
        <Stepper activeStep={activeStep} alternativeLabel>
          {stepperData.map((item) => (
            <Step key={item.StepTitle}>
              <StepLabel StepIconComponent={CustomStepIcon}>
                <p className={styles.stepLabel}>{item.StepTitle}</p>
              </StepLabel>
            </Step>
          ))}
        </Stepper>
        <p className={styles.title}>{stepData?.StepHeading}</p>
        {showDisCountText && discountText && activeStep != 2 && (
          <p className={styles.discountText}>{discountText}</p>
        )}
        {activeStep == 0 || activeStep == 1 || activeStep == 2
          ? loadScreen()
          : activeStep < formDataStructure?.length && <div>Not Found</div>}

        <div className={styles.buttonsContainer}>
          {activeStep > 0 && (
            <Button
              variant="contained"
              className={styles.backBtn}
              onClick={handleBack}
            >
              BACK
            </Button>
          )}
          <Button
            variant="contained"
            className={isDisabled() ? styles.cnfBtn : styles.cnfBtnDisabled}
            endIcon={
              <IconSVG
                width="8"
                height="11"
                viewBox="0 0 10 15"
                fill="none"
                name="arrow_right"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            }
            onClick={() => isDisabled() && handleNext()}
          >
            {activeStep + 1 === formDataStructure.length
              ? "Add to cart"
              : "Next"}
          </Button>
        </div>
        {voToolModal && (
          <PrimaryModal
            modalOpen={voToolModal}
            setModalOpen={setVoToolModal}
            modalInner={
              <VoOrderMeasurementModal
                handleClose={() => setVoToolModal(false)}
                modalHeading={"Measurement for Pair 1"}
                patientId={0}
                handleNext={() => setActiveStep(1)}
                isSingleVision={isSingleVisionBundle}
                isContinueWithOriginalFrame={isContinueWithOriginalFrame}
                getAllMasterProductIds={getAllMasterProductIds}
                handleDisplaySnackbar={displaySnackbar}
              />
            }
            cstmStyle={"marketingDmaAddModal"}
          />
        )}
      </div>
    </>
  );
};

export default Form;
