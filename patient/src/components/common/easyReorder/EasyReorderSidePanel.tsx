import { AlertColor, Drawer } from "@mui/material";
import { Fragment, FunctionComponent, useEffect, useState } from "react";
import style from "./EasyReorderSidePanel.module.scss";
import Image from "next/image";
import {
  EasyReorderCompDTO,
  easyReorderSidePanelDataDTO,
} from "@/types/easyReorder.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import QuantityBox from "./QuantitySelection";
import ProductOptions from "./ProductOptions";
import FrequencyBox from "./FrequencyBox";
import ShippingAddress from "./ShippingAddress";
import PrescriptionBox from "./PrescriptionBox";
import PaymentBox from "./PaymentBox";
import { orderTypeCode } from "@root/host/src/constants/order-common.constant";
import {
  getEasyReorderDetailsAssociate,
  getEasyReorderDetailsCustomer,
} from "@/service/easyReorder.service";
import { ERROR_MESSAGE } from "@/constants/patientInsurance.constants";
import {
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import { productTypeConstants } from "@/constants/easyReorder.constants";
import CancelReorderModal from "./CancelReorderModal/CancelReorderModal";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const EasyReorderSidePanel = (props: EasyReorderCompDTO) => {
  const { showSnackBar } = useSnackBar();
  const {
    openAutoShipSideBar,
    patientId,
    productTypeCode,
    setOpenAutoShipSideBar,
    autoShipId,
    userType,
    savingsPercentage,
    getMyAccountEasyReorder,
  } = props;
  const [selectedFrequency, setSelectedFrequency] = useState<number | null>(
    null
  );
  const [easyReorderData, setEasyReorderData] =
    useState<easyReorderSidePanelDataDTO>({} as easyReorderSidePanelDataDTO);
  const [openCancelReorderModal, setOpenCancelReorderModal] = useState(false);

  const closeDrawer = () => {
    setOpenAutoShipSideBar(false);
    getMyAccountEasyReorder && getMyAccountEasyReorder();
  };

  const getSidepanelDataCustomer = () => {
    getEasyReorderDetailsCustomer(patientId, autoShipId)
      .then((response) => {
        const data = response?.data.Result;
        setEasyReorderData(data);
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

  const getSidepanelDataAssociate = () => {
    getEasyReorderDetailsAssociate(autoShipId)
      .then((response) => {
        const data = response?.data.Result;
        setEasyReorderData(data);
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
  const getData = () => {
    if (userType === USER_TYPE.PATIENT) {
      getSidepanelDataCustomer();
    } else {
      getSidepanelDataAssociate();
    }
  }

  useEffect(() => {
    if (openAutoShipSideBar) {
      getData();
    }
  }, [openAutoShipSideBar]);

  function CalculateDiscountedPrice(originalPrice: number): number {
    if (!savingsPercentage || savingsPercentage <= 0) {
      return originalPrice;
    }
    const discount = (originalPrice * savingsPercentage) / 100;
    return originalPrice - discount;
  }

  const getProductLineItems = () => {
    const lineItems = easyReorderData?.ProductDetails?.sort(
      (lineItem1, lineItem2) =>
        lineItem1?.EyeType?.toLowerCase() === "right eye" ? -1 : 1
    );
    if (
      easyReorderData?.ProductDetails[0]?.SubBrandId !==
      easyReorderData?.ProductDetails[1]?.SubBrandId
    ) {
      return lineItems;
    } else {
      return [lineItems[0]];
    }
  };

  return (
    <div>
      <Fragment>
        <Drawer
          open={openAutoShipSideBar}
          anchor="right"
          sx={{ "z-index": 2001 }}
          className={style.autoShipDrawer}
        >
          <div className={style.autoShipSectionWrapper}>
            <div className={style.header}>
              <p className={style.headingText}>
                Reorder and save{" "}
                {savingsPercentage ? `additional ${savingsPercentage}%` : ""}
              </p>

              <div
                onClick={() => {
                  closeDrawer();
                }}
                className={style.closeIcon}
              >
                <IconSVG
                  width="20"
                  height="16"
                  viewBox="0 0 20 16"
                  name="white_close_icon"
                  fill="#FFFFFF"
                />
              </div>
            </div>
            {easyReorderData.ProductDetails && (
              <div className={style.autoShipBody}>
                <div className={style.productDetails}>
                  <div className={style.product}>
                    {/* NOTE: CONTACT LENS DETAILS */}
                    {easyReorderData?.ProductDetails &&
                      easyReorderData?.ProductDetails[0]?.ProductType ===
                        productTypeConstants.CL &&
                      getProductLineItems()?.map((lineItem, index) => (
                        <div className={style.productWrapper} key={index}>
                          <div
                            className={style.productImageWrapper}
                            key={index}
                          >
                            {lineItem?.ProductImages[0].ImageUrl && (
                              <Image
                                src={
                                  lineItem?.ProductImages[0].ImageUrl as string
                                }
                                alt="frame-image"
                                height={50}
                                width={105}
                                className={style.productImage}
                              />
                            )}
                          </div>
                          <div className={style.productDetailsWrapper}>
                            <p className={style.productName}>
                              {lineItem?.BrandName}
                            </p>
                            <p className={style.productCode}>
                              {lineItem?.ProductName}
                            </p>
                          </div>
                        </div>
                      ))}
                    {/* NOTE: OTC DETAILS */}
                    {easyReorderData?.ProductDetails &&
                      easyReorderData?.ProductDetails[0]?.ProductType ===
                        productTypeConstants.OTC && (
                        <div className={style.productWrapper}>
                          <div className={style.productImageWrapper}>
                            {easyReorderData?.ProductDetails[0]
                              ?.ProductImages[0].ImageUrl && (
                              <Image
                                src={
                                  easyReorderData?.ProductDetails[0]
                                    ?.ProductImages[0].ImageUrl
                                }
                                alt="frame-image"
                                height={50}
                                width={105}
                                className={style.productImage}
                              />
                            )}
                          </div>
                          <div className={style.productDetailsWrapper}>
                            <p className={style.productName}>
                              {easyReorderData?.ProductDetails[0]?.BrandName}
                            </p>
                            <p className={style.productCode}>
                              {easyReorderData?.ProductDetails[0]?.ProductName}
                            </p>
                          </div>
                        </div>
                      )}
                  </div>
                  <div className={style.price}>
                    <p className={style.strikedPrice}>
                      ${easyReorderData?.TotalPrice?.toFixed(2)}
                    </p>
                    <p className={style.discountedPrice}>
                      $
                      {CalculateDiscountedPrice(
                        easyReorderData.TotalPrice as number
                      )?.toFixed(2)}
                    </p>
                  </div>
                </div>
                {easyReorderData?.ProductDetails && (
                  <div className={style.accordionContainer}>
                    <QuantityBox
                      productTypeCode={productTypeCode}
                      leftEyeQuantity={
                        easyReorderData?.ProductDetails?.filter(
                          (item) => item.EyeType === "Left Eye"
                        )[0]?.LeftEyeQuantity
                      }
                      rightEyeQuantity={
                        easyReorderData?.ProductDetails?.filter(
                          (item) => item.EyeType === "Right Eye"
                        )[0]?.RightEyeQuantity
                      }
                      OTCQuantity={
                        easyReorderData?.ProductDetails?.filter(
                          (item) =>
                            item.ProductType === productTypeConstants.OTC
                        )[0]?.Quantity
                      }
                      userType={userType}
                      autoShipId={autoShipId}
                      getData={getData}
                    />
                    {productTypeCode === orderTypeCode.CONTACT.code && (
                      <ProductOptions
                        rightEyeOptions={
                          easyReorderData?.ProductDetails?.filter(
                            (item) => item.EyeType === "Right Eye"
                          )[0]?.PackSizes
                        }
                        leftEyeOptions={
                          easyReorderData?.ProductDetails?.filter(
                            (item) => item.EyeType === "Left Eye"
                          )[0]?.PackSizes
                        }
                        rightEyeSelectedOption={
                          easyReorderData?.ProductDetails?.filter(
                            (item) => item.EyeType === "Right Eye"
                          )[0]?.SelectedPackSize
                        }
                        leftEyeSelectedOption={
                          easyReorderData?.ProductDetails?.filter(
                            (item) => item.EyeType === "Left Eye"
                          )[0]?.SelectedPackSize
                        }
                        userType={userType}
                        autoShipId={autoShipId}
                      />
                    )}
                    <FrequencyBox
                      selectedFrequency={+easyReorderData?.Frequency}
                      rightEyeMasterProductId={
                        easyReorderData?.ProductDetails?.filter(
                          (item) => item.EyeType === "Right Eye"
                        )[0]?.MasterProductId
                      }
                      leftEyeMasterProductId={
                        easyReorderData?.ProductDetails?.filter(
                          (item) => item.EyeType === "Left Eye"
                        )[0]?.MasterProductId
                      }
                      otcMasterProductId={
                        easyReorderData?.ProductDetails?.filter(
                          (item) =>
                            item.ProductType === productTypeConstants.OTC
                        )[0]?.MasterProductId
                      }
                      subscriptionId={easyReorderData?.Id}
                      userType={userType}
                    />
                    <ShippingAddress
                      shippingAddress={easyReorderData?.ShippingAddress}
                      subscriptionId={easyReorderData?.Id}
                      userType={userType}
                    />
                    {productTypeCode === orderTypeCode.CONTACT.code && (
                      <PrescriptionBox
                        patientId={patientId}
                        prescriptionExpirationDate={
                          easyReorderData?.PrescriptionExpirationDate
                        }
                        selectedPrescription={easyReorderData?.PrescriptionId}
                        userType={userType}
                        leftEyeSubBrandId={
                          easyReorderData?.ProductDetails?.filter(
                            (item) => item.EyeType === "Left Eye"
                          )[0]?.SubBrandId
                        }
                        rightEyeSubBrandId={
                          easyReorderData?.ProductDetails?.filter(
                            (item) => item.EyeType === "Right Eye"
                          )[0]?.SubBrandId
                        }
                        subscriptionId={easyReorderData?.Id}
                      />
                    )}
                    <PaymentBox
                      cardEndingString={easyReorderData.PaymentMethod}
                      userType={userType}
                      autoshipId={autoShipId}
                    />
                  </div>
                )}
              </div>
            )}
            <div
              className={style.footer}
              onClick={() => setOpenCancelReorderModal(true)}
            >
              <p className={style.reordersaveText}>Cancel Reorder & Save</p>
            </div>
            {openCancelReorderModal && (
              <PrimaryModal
                modalOpen={openCancelReorderModal}
                modalInner={
                  <CancelReorderModal
                    setOpenCancelReorderModal={setOpenCancelReorderModal}
                    userType={userType}
                    autoShipId={autoShipId}
                    setOpenAutoShipSideBar={setOpenAutoShipSideBar}
                    getMyAccountEasyReorder={getMyAccountEasyReorder}
                  />
                }
                cstmStyle={"cancelReorderModal"}
                increaseZIndex={true}
              />
            )}
          </div>
        </Drawer>
      </Fragment>
    </div>
  );
};

export default EasyReorderSidePanel;
