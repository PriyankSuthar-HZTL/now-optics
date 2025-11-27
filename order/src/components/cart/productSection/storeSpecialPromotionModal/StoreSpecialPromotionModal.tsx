import {
  PromotionDataType,
  RemovePromotionPayloadType,
  StoreSpecialPromotionModalProps,
  managerDiscountConfigDataType,
} from "@/types/Cart.types";
import style from "./StoreSpecialPromotion.module.scss";
import {
  AlertColor,
  Button,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
} from "@mui/material";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { FunctionComponent, useEffect, useState } from "react";
import {
  addPromotion,
  getAllApplicablePromotions,
  getManagerDiscountConfig,
  removePromotion,
} from "@/service/order.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import ClearIcon from "@mui/icons-material/Clear";
import React from "react";
import { PaperCaptureUploadModalProps } from "@/types/insurance.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import ManagerCredentialModal from "../../managerCredentialModal/ManagerCredentialModal";
import PatientSearchByPhoneModal from "../../patientSearchByPhoneModal/PatientSearchByPhoneModal";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import EmployeePayrollModal from "../../employeePayrollModal/EmployeePayrollModal";
import ManagerDiscountModal from "../../managerDiscountModal/ManagerDiscountModal";
import { getAllConfigurations } from "@root/host/src/service/common.service";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const PaperCaptureUploadModal = dynamic(
  () => import("patient/PaperCaptureUploadModal"),
  { ssr: false }
) as React.FunctionComponent<PaperCaptureUploadModalProps>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const StoreSpecialPrmotionModal = (props: StoreSpecialPromotionModalProps) => {
  const { showSnackBar } = useSnackBar();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const { setInStoreSpecialPromotionModal, cartId, setCartData, userType } =
    props;
  const [promotionsData, setPromotionsData] = useState<
    PromotionDataType[] | null
  >(null);

  const [openPaperCaptureUploadModal, setOpenPaperCaptureUploadModal] =
    React.useState(false);
  const [paperCaptureCategoryResponse, setPaperCaptureCategoryResponse] =
    React.useState({
      PaperCaptureCategoryId: 0,
      PromoCodeApplied: "",
    });
  const [openManagerCredentialModal, setOpenManagerCredentialModal] =
    React.useState(false);
  const [managerPayrollId, setManagerPayrollId] = React.useState("");
  const [codeApplied, setCodeApplied] = React.useState("");
  const [openPatientSearchByPhoneModal, setOpenPatientSearchByPhoneModal] =
    React.useState(false);
  const [referAFriendPatientId, setReferAFriendPatientId] = React.useState<
    string | null
  >(null);
  const [openEmployeePayrollModal, setOpenEmployeePayrollModal] =
    React.useState(false);
  const [employeePayrollId, setEmployeePayrollId] = React.useState("");
  const [openManagerDiscountModal, setOpenManagerDiscountModal] =
    React.useState(false);
  const [managerDiscountAmount, setManagerDiscountAmount] = React.useState("");
  const [managerDiscountPayrollId, setManagerDiscountPayrollId] =
    React.useState("");
  const [managerDiscountConfigData, setManagerDiscountConfigData] =
    useState<managerDiscountConfigDataType | null>(null);
  const [
    userTypeCodesForManagerCredential,
    setUserTypeCodesForManagerCredential,
  ] = useState<string[]>([]);

  const handleClose = () => setInStoreSpecialPromotionModal(false);

  const getInStoreSpecialPromotions = async () => {
    getAllApplicablePromotions(cartId, "true", userType as string)
      .then((res) => {
        setPromotionsData(res?.data?.Result);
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

  const getInStoreSpecialMgDiscConfiguration = async () => {
    getManagerDiscountConfig()
      .then((res) => {
        setManagerDiscountConfigData(res?.data?.Result);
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

  const getAllUserTypeCodesForManagerCredential = async () => {
    getAllConfigurations("UserTypeCodesForManagerCredential")
      .then((res) => {
        setUserTypeCodesForManagerCredential(res?.data?.Result.split(","));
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

  useEffect(() => {
    getInStoreSpecialPromotions();
    getInStoreSpecialMgDiscConfiguration();
    getAllUserTypeCodesForManagerCredential();
  }, [cartId]);

  const addPromotionInCart = async (promotionCode: string) => {
    const token = await fetchRecaptchaToken("Get_All_Available_Promotion");
    addPromotion(
      cartId as string,
      promotionCode,
      managerPayrollId as string,
      referAFriendPatientId as string,
      employeePayrollId as string,
      managerDiscountPayrollId,
      managerDiscountAmount,
      token
    )
      .then((res) => {
        if (res.data.Result.ShowPaperCaptureModel === true) {
          setOpenPaperCaptureUploadModal(true);
          setPaperCaptureCategoryResponse({
            PaperCaptureCategoryId:
              res.data.Result.RequiredPaperCaptureCategoryId,
            PromoCodeApplied: res.data.Result.Code,
          });
          showSnackBar(
            res.data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        } else if (res.data.Result.ShowManagerCredentialModel === true) {
          setOpenPaperCaptureUploadModal(false);
          setOpenManagerCredentialModal(true);
          setCodeApplied(res.data.Result.Code);
          showSnackBar(
            res.data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        } else if (res.data.Result.ShowPatientPhoneModel === true) {
          setOpenPaperCaptureUploadModal(false);
          setOpenManagerCredentialModal(false);
          setOpenPatientSearchByPhoneModal(true);
          setCodeApplied(res.data.Result.Code);
          showSnackBar(
            res.data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        } else if (res.data.Result.ShowEmployeePayroll_IdModel === true) {
          setOpenPaperCaptureUploadModal(false);
          setOpenManagerCredentialModal(false);
          setOpenPatientSearchByPhoneModal(false);
          setOpenEmployeePayrollModal(true);
          setCodeApplied(res.data.Result.Code);
          showSnackBar(
            res.data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        } else {
          setOpenPaperCaptureUploadModal(false);
          setOpenManagerCredentialModal(false);
          setOpenPatientSearchByPhoneModal(false);
          setOpenEmployeePayrollModal(false);
          setOpenManagerDiscountModal(false);
          setManagerDiscountAmount("");
          setCartData(res.data.Result);
          showSnackBar(
            res.data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          getInStoreSpecialPromotions();
        }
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

  const handleApplyClick = (item: PromotionDataType, index: number) => {
    if (item.IsEnabledForManagerDiscount) {
      setOpenManagerDiscountModal(true);
      setCodeApplied(item.Code);
    } else if (item.Code) {
      addPromotionInCart(item.Code);
    }
  };

  const removeSelectedPromotion = async (promotionCode: PromotionDataType) => {
    const payload: RemovePromotionPayloadType = {
      CartId: Number(cartId),
      Code: promotionCode.Code,
      PromotionUniqueCode: promotionCode.PromotionUniqueCodeUsed as string,
    };
    const captchaToken = await fetchRecaptchaToken("Remove_Promotion");
    removePromotion(payload, captchaToken as string)
      .then((res) => {
        setCartData(res.data.Result);
        showSnackBar(
          res.data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getInStoreSpecialPromotions();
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
  const handleCancelClick = (item: PromotionDataType, index: number) => {
    removeSelectedPromotion(item);
  };

  let totalPurchasePriceForManagerDiscount: number = 0;

  if (props.cartData) {
    const totalRetail = props.cartData?.TotalRetail ?? 0;
    const totalPromotion = props.cartData?.TotalPromotion ?? 0;
    const totalDiscount = props.cartData?.TotalDiscount ?? 0;
    const totalLoyaltyClubBenefit =
      props.cartData?.TotalLoyaltyClubBenefit ?? 0;
    const totalInsuranceSaving = props.cartData?.TotalInsuranceSaving ?? 0;

    totalPurchasePriceForManagerDiscount =
      totalRetail -
      totalPromotion -
      totalDiscount -
      totalLoyaltyClubBenefit -
      totalInsuranceSaving;
  }

  return (
    <>
      <div className={style.storeSpecialPromotionModalContainer}>
        <div className={style.headingwrapper}>
          <h1 className={style.headingText}>Store Special Promotions</h1>
          <div
            className={style.closeIconWrapper}
            onClick={handleClose}
            data-testid="close-icon"
          >
            <IconSVG
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="#4d4d4d"
              name="modal_cross"
            />
          </div>
        </div>
        <Divider className={style.lineColor} />
        {promotionsData && promotionsData.length > 0 ? (
          <TableContainer className={style.tableContainer}>
            <Table>
              {
                <TableHead>
                  <TableRow>
                    <TableCell className={style.tableHeadContent}>
                      Code
                    </TableCell>
                    <TableCell className={style.tableHeadContent}>
                      Description
                    </TableCell>
                  </TableRow>
                </TableHead>
              }
              <TableBody>
                {promotionsData && promotionsData.length > 0
                  ? promotionsData.map((item, index) => (
                      <TableRow key={index}>
                        <Tooltip
                          title={item?.DisclaimerMessage}
                          classes={{ tooltip: style.promoTootltip }}
                        >
                          <TableCell
                            className={`${style.tableRowContent} ${style.codeValue}`}
                          >
                            {item.Code}
                          </TableCell>
                        </Tooltip>
                        <TableCell
                          className={`${style.tableRowContent} ${style.descriptionValue}`}
                        >
                          {item.Description}
                        </TableCell>
                        <TableCell
                          className={`${style.tableRowContent} ${style.tableButtonContent}`}
                        >
                          <Button
                            className={`${style.applyPromoBtn} ${
                              item.IsPromotionApplied
                                ? style.applyPromoBtnDisabled
                                : ""
                            }`}
                            onClick={() => handleApplyClick(item, index)}
                            disabled={item.IsPromotionApplied}
                          >
                            <div className={style.promotionIconWrapper}>
                              <IconSVG
                                width="16"
                                height="16"
                                viewBox="0 0 20 16"
                                fill="#13111a"
                                name="promotion_icon"
                              />
                            </div>
                            {!item.IsPromotionApplied ? "Apply" : "Applied"}
                          </Button>
                          {item.IsPromotionApplied && (
                            <div
                              className={style.cursorIcon}
                              onClick={() => handleCancelClick(item, index)}
                            >
                              <ClearIcon />
                            </div>
                          )}
                        </TableCell>
                      </TableRow>
                    ))
                  : promotionsData &&
                    promotionsData.length === 0 && (
                      <TableRow
                        className={style.noRecordFoundText}
                        sx={{
                          "&:last-child td, &:last-child th": { border: 0 },
                        }}
                      >
                        <TableCell colSpan={6} data-testid="empty-cell">
                          No Promotion found
                        </TableCell>
                      </TableRow>
                    )}
              </TableBody>
            </Table>
          </TableContainer>
        ) : promotionsData && promotionsData.length === 0 ? (
          <div className={style.noRecordFoundText}>No Promotions Found</div>
        ) : (
          <div className={style.noRecordFoundText}>Loading...</div>
        )}
        {openPaperCaptureUploadModal && (
          <PrimaryModal
            modalOpen={openPaperCaptureUploadModal}
            setModalOpen={setOpenPaperCaptureUploadModal}
            modalInner={
              <PaperCaptureUploadModal
                setOpenPaperCaptureUploadModal={setOpenPaperCaptureUploadModal}
                headingText={"Add Documents"}
                descriptionText={
                  "Please Upload documents to avail the Promotion benefits."
                }
                sectionHeading={"Paper Capture"}
                patientId={props.cartData?.PatientId.toString() as string}
                dragNDropText={"documents"}
                isPaperCaptureFromPromotionsModal={true}
                paperCaptureCategoryResponse={paperCaptureCategoryResponse}
                addPromotionInCart={addPromotionInCart}
                cartId={cartId as string}
                fetchRecaptchaToken={fetchRecaptchaToken}
              />
            }
            cstmStyle={"patientPaperCaptureUploadModal"}
          />
        )}
        {openManagerCredentialModal && (
          <ManagerCredentialModal
            toggle={() => {
              setManagerPayrollId("");
              setOpenManagerCredentialModal(!openManagerCredentialModal);
            }}
            isVisible={openManagerCredentialModal}
            managerPayrollId={managerPayrollId}
            setManagerPayrollId={setManagerPayrollId}
            codeApplied={codeApplied}
            addPromotionInCart={addPromotionInCart}
          />
        )}
        {openPatientSearchByPhoneModal && (
          <PatientSearchByPhoneModal
            toggle={() => {
              setOpenPatientSearchByPhoneModal(!openPatientSearchByPhoneModal);
            }}
            isVisible={openPatientSearchByPhoneModal}
            addPromotionInCart={addPromotionInCart}
            setReferAFriendPatientId={setReferAFriendPatientId}
            referAFriendPatientId={referAFriendPatientId}
            codeApplied={codeApplied}
          />
        )}
        {openEmployeePayrollModal && (
          <EmployeePayrollModal
            toggle={() => {
              setEmployeePayrollId("");
              setOpenEmployeePayrollModal(!openEmployeePayrollModal);
            }}
            isVisible={openEmployeePayrollModal}
            employeePayrollId={employeePayrollId}
            setEmployeePayrollId={setEmployeePayrollId}
            codeApplied={codeApplied}
            addPromotionInCart={addPromotionInCart}
          />
        )}
        {openManagerDiscountModal && (
          <ManagerDiscountModal
            toggle={() => {
              setManagerDiscountAmount("");
              setOpenManagerDiscountModal(!openManagerDiscountModal);
            }}
            isVisible={openManagerDiscountModal}
            managerDiscountAmount={managerDiscountAmount}
            setManagerDiscountAmount={setManagerDiscountAmount}
            managerDiscountConfigData={managerDiscountConfigData}
            codeApplied={codeApplied}
            addPromotionInCart={addPromotionInCart}
            totalPurchasePrice={totalPurchasePriceForManagerDiscount}
            setManagerDiscountPayrollId={setManagerDiscountPayrollId}
            managerDiscountPayrollId={managerDiscountPayrollId}
            userTypeCodesForManagerCredential={
              userTypeCodesForManagerCredential
            }
          />
        )}
      </div>
    </>
  );
};

export default StoreSpecialPrmotionModal;
