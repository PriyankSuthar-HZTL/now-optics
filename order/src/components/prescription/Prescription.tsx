import React, { FunctionComponent, useState, useEffect } from "react";
import styles from "./Prescription.module.scss";
import { AlertColor } from "@mui/material";
import dynamic from "next/dynamic";
import {
  prescriptionProps,
  ViewPromotionData,
} from "@/types/ProductDetail.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { prescriptionPageConstants } from "@/constants/prescription.constants";
import Form from "./form/Form";
import AddPromoCodeModal from "../common/addPromoCodeModal/AddPromoCodeModal";
import AddInsuranceModal from "./addInsuranceModal/AddInsuranceModal";
import Image from "next/image";
import DisplayLensSelection from "./displayLensSelection/DisplayLensSelection";
import { Product_Detail_Errors } from "@/constants/productDetail.constants";
import ViewPromotion from "../viewPromotion/ViewPromotion";
import { useAppDispatch, useAppSelector } from "@/hooks/useStore";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { lensSelectionSlice } from "@root/host/src/store/reducer/lensReducer";
import { removeVooToolData } from "@/utils/cart.utils";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import { getAllAvailablePromotion } from "@/service/lensSelection.service";
import { STORE_ERROR_MESSAGE } from "@root/host/src/constants/store.constants";
import { ImageUrlConstants } from "@root/host/src/constants/image.url.constants";
import { formatToTwoDecimalPlaces, isPof, isPsf } from "@/utils/common.utils";
import {
  frameLabelConstants,
  framePriceForPofAndPsf,
} from "@/constants/frameDetails.constants";
import { getDefaultStoreNumberFromLocalStorage } from "@root/host/src/utils/common.utils";
const { resetStateToInitial } = lensSelectionSlice.actions;

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const Prescription = ({
  toggle,
  isVisible,
  handleSubmit,
  data,
  productData,
  setUserLensMaterialSelection,
  selectedPrescriptionId,
  isPofEdit,
  isPsfEdit,
  isContinueWithOriginalFrame,
  displaySnackbar,
}: prescriptionProps) => {
  const [showPromoCodeModal, setShowPromoCodeModal] = useState<boolean>(false);
  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(null);
  const [showAddInsuranceModal, setShowAddInsuranceModal] =
    useState<boolean>(false);
  //TODO: Update userselected data type after getting confirmation on output data
  const [userSelectedData, setUserSelectedData] = useState<any>({});
  const [showAvailablePromotions, setShowAvailablePromotions] =
    useState<boolean>(false);
  const [showAvailablePromotionButton, setShowAvailablePromotionButton] =
    useState<boolean>(false);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [promotionData, setPromotionData] = React.useState<
    ViewPromotionData[] | null
  >([]);
  const stepObject = useAppSelector((state) => state.lensSelection.stepObject);
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const { showSnackBar } = useSnackBar();
  const dispatch = useAppDispatch();

  const handleDisplaySnackbar = (message: string, type: AlertColor) => {
    if (showSnackBar) {
      showSnackBar(message, type);
    } else displaySnackbar && displaySnackbar(message, type);
  };

  useEffect(() => {
    setActiveStep(0);
  }, [isVisible]);

  const handleClose = () => {
    let userResponse = confirm(Product_Detail_Errors.CLOSE_PRESCRIPTION_MODEL);
    if (userResponse) {
      toggle();
      dispatch(resetStateToInitial());
      removeVooToolData();
      sessionStorage.removeItem("ValidateRx");
      localStorage.removeItem("editProductData");
    }
  };

  const handlePromocodeApplication = (code: string) => {
    setAppliedPromoCode(code);
  };

  const getProductImage = () => {
    let image;
    let defaultImageUrl = ImageUrlConstants.PRODUCT_IMAGE;
    if (
      productData?.FrameDetail?.Images &&
      productData?.FrameDetail?.Images.length > 0
    ) {
      let frontImage = productData?.FrameDetail?.Images.find(
        (img: { ImageType: string; ImageUrl: string }) =>
          img.ImageType === "Category-Front"
      );
      image = frontImage
        ? frontImage.ImageUrl
        : productData?.FrameDetail?.Images[0].ImageUrl;
    } else {
      //INFO: incase of edit productData state is not set so use the image from localStorage
      const frameData = localStorage.getItem("viewProductData");
      if (frameData) {
        image = JSON.parse(frameData)?.ProductImageUrl;
      }
    }
    return image ? image : defaultImageUrl;
  };

  const getMasterProductIds = () => {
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

  const getFramePrice = () => {
    if (isContinueWithOriginalFrame) {
      if (isPofEdit || isPof()) return framePriceForPofAndPsf.POF;
      if (isPsfEdit || isPsf()) return framePriceForPofAndPsf.PSF;
    }
    if (isPofEdit || isPof()) return framePriceForPofAndPsf.POF;
    if (isPsfEdit || isPsf()) return framePriceForPofAndPsf.PSF;

    if (productData?.FrameDetail?.Price) {
      return productData?.FrameDetail?.Price;
    } else {
      const frameData = localStorage.getItem("viewProductData");
      const user = localStorage.getItem("user");
      const userType = user ? JSON.parse(user)?.userType : null;

      if (frameData) {
        const framePrice = JSON.parse(frameData)?.Price;
        const parsedFrameData = JSON.parse(frameData);
        if (
          userType !== USER_TYPE.ASSOCIATE &&
          parsedFrameData &&
          parsedFrameData?.CartPromotions &&
          Array.isArray(parsedFrameData?.CartPromotions) &&
          parsedFrameData?.CartPromotions.length > 0
        ) {
          const promotion = parsedFrameData?.CartPromotions.find(
            (promo: { PromotionName: string }) =>
              promo?.PromotionName === "WEB50"
          );
          return promotion
            ? formatToTwoDecimalPlaces(framePrice - promotion?.TotalDiscount)
            : framePrice;
        }
        return framePrice;
      }
    }
  };

  const getFrameMrpPrice = () => {
    if (isContinueWithOriginalFrame) {
      if (isPofEdit || isPof()) return framePriceForPofAndPsf.POF;
      if (isPsfEdit || isPsf()) return framePriceForPofAndPsf.PSF;
    }
    if (isPofEdit || isPof()) return framePriceForPofAndPsf.POF;
    if (isPsfEdit || isPsf()) return framePriceForPofAndPsf.PSF;

    if (productData?.FrameDetail?.ListPrice) {
      return productData?.FrameDetail?.ListPrice;
    } else {
      const frameData = localStorage.getItem("viewProductData");
      if (frameData) {
        const framePrice = JSON.parse(frameData)?.ListPrice;
        return framePrice;
      }
    }
  };

  const masterProductIds = getMasterProductIds();
  const frameListPrice = +getFramePrice();
  const frameMrpPrice = getFrameMrpPrice();

  const loadAvailablePromotion = async () => {
    const selectedStore = JSON.parse(
      localStorage.getItem("selectedStore") as string
    );

    const token = await fetchRecaptchaToken("Get_All_Available_Promotion");
    getAllAvailablePromotion(
      {
        StoreId: selectedStore?.Id ?? null,
        StoreNumber: selectedStore?.StoreNumber ?? getDefaultStoreNumberFromLocalStorage(),
      },
      token
    )
      .then((res) => {
        setPromotionData(res.data.Result);
        if (Array.isArray(res.data.Result) && res.data.Result.length > 0) {
          setShowAvailablePromotionButton(true);
        }
      })
      .catch((err) => {
        handleDisplaySnackbar(
          err.response
            ? err.response?.data?.Error?.Description
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getFrameLabel = () => {
    if (isContinueWithOriginalFrame) {
      if (isPofEdit || isPof()) return frameLabelConstants.POF;
      if (isPsfEdit || isPsf()) return frameLabelConstants.PSF;
    }
    if (isPofEdit || isPof()) return frameLabelConstants.POF;
    if (isPsfEdit || isPsf()) return frameLabelConstants.PSF;
    return frameLabelConstants.FRAME;
  };

  return (
    <PrimaryModal
      modalOpen={isVisible}
      setModalOpen={toggle}
      modalInner={
        <div className={styles.prescriptionContainer}>
          {showPromoCodeModal && (
            <AddPromoCodeModal
              toggle={() => {
                setShowPromoCodeModal(!showPromoCodeModal);
              }}
              isVisible={showPromoCodeModal}
              handlePromocodeApplication={handlePromocodeApplication}
              handleDisplaySnackbar={handleDisplaySnackbar}
            />
          )}
          {showAddInsuranceModal && (
            <AddInsuranceModal
              isVisible={showAddInsuranceModal}
              toggle={() => setShowAddInsuranceModal(!showAddInsuranceModal)}
            />
          )}
          <div
            className={styles.crossIcon}
            onClick={handleClose}
            data-testid="prescription-cross-icon"
          >
            <IconSVG
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              fillP="#000000"
              name="modal_cross"
            />
          </div>
          <div className={styles.leftContainer}>
            <Image
              src={getProductImage()}
              alt="preview-image"
              fill
              className={styles.previewImage}
            />
          </div>
          <div className={styles.rightContainer}>
            <div className={styles.formContainer}>
              <Form
                handleSubmit={handleSubmit}
                productData={productData}
                userSelecteData={userSelectedData}
                setUserSelectedData={setUserSelectedData}
                selectedPrescriptionId={selectedPrescriptionId}
                activeStep={activeStep}
                setActiveStep={setActiveStep}
                loadAvailablePromotion={loadAvailablePromotion}
                displaySnackbar={handleDisplaySnackbar}
                isContinueWithOriginalFrame={isContinueWithOriginalFrame}
              />
            </div>
            <div className={styles.summaryContainer}>
              <div className={styles.summaryLeftContainer}>
                {showAvailablePromotionButton &&
                  promotionData &&
                  promotionData?.length > 0 && (
                    <div
                      className={styles.addInsurance}
                      data-testid="prescription-view-promotion-button"
                      onClick={() => {
                        if (masterProductIds.length === 0) {
                          handleDisplaySnackbar(
                            "Please select a product to view available promotions",
                            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
                          );
                          return;
                        }
                        setShowAvailablePromotions(true);
                      }}
                    >
                      {prescriptionPageConstants.viewPromotion}
                    </div>
                  )}
              </div>
              <div className={styles.summaryRightContainer}>
                <div className={styles.framePriceContainer}>
                  <span className={styles.title}>{getFrameLabel()}</span>
                  <span className={styles.prices}>
                    {frameMrpPrice !== frameListPrice && (
                      <span className={styles.oldPrice}>${frameMrpPrice}</span>
                    )}
                    <span>${frameListPrice}</span>
                  </span>
                </div>
                <span className={styles.title}>Lens Selection</span>
                <DisplayLensSelection
                  frameDetailPrice={frameListPrice}
                  setActiveStep={setActiveStep}
                />
              </div>
            </div>
            {showAvailablePromotions && (
              <ViewPromotion
                handleClose={() => setShowAvailablePromotions(false)}
                isVisible={showAvailablePromotions}
                masterProductIds={masterProductIds}
                data={promotionData}
              />
            )}
          </div>
        </div>
      }
      cstmStyle={"prescriptionStepsFormModel"}
    />
  );
};

export default Prescription;
