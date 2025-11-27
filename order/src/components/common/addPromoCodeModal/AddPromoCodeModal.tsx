import React, { FunctionComponent, useEffect, useState } from "react";
import styles from "./AddPromoCodeModal.module.scss";
import {
  AlertColor,
  Box,
  Button,
  Chip,
  Grid,
  Modal,
  TextField,
  Tooltip,
} from "@mui/material";
import {
  RemovePromotionPayloadType,
  addPromoCodeModalPropsType,
} from "@/types/Cart.types";
import { addPromoCodeModalConstants } from "@/constants/prescription.constants";
import {
  addPromotion,
  getAllApplicablePromotions,
  removePromotion,
} from "@/service/order.service";
import { PromotionDataType } from "@/types/Cart.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import ClearIcon from "@mui/icons-material/Clear";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import AddGTMEvent from "@root/host/src/utils/gtmEvent";
import {
  GA_TAG_EVENTS,
} from "../../../../../host/src/constants/google-analytics.constants";
import { PaperCaptureUploadModalProps } from "@/types/insurance.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import ManagerCredentialModal from "@/components/cart/managerCredentialModal/ManagerCredentialModal";
import PatientSearchByPhoneModal from "@/components/cart/patientSearchByPhoneModal/PatientSearchByPhoneModal";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import EmployeePayrollModal from "@/components/cart/employeePayrollModal/EmployeePayrollModal";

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

const AddPromoCodeModal = ({
  toggle,
  isVisible,
  cartId,
  setCartData,
  cartData,
  userType,
  handleDisplaySnackbar,
}: addPromoCodeModalPropsType) => {
  const [promoCodeText, setPromoCodeText] = useState<string>("");
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const [promotionsData, setPromotionsData] = useState<
    PromotionDataType[] | null
  >(null);
  const [appliedPromoCodes, setAppliedPromoCodes] = useState<
    PromotionDataType[]
  >([]);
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

  const handleClose = () => toggle();

  const handleRemovePromoCode = (
    removePromoFromTextField: boolean,
    index: number,
    promoCode: PromotionDataType
  ) => {
    removeSelectedPromotion(promoCode, removePromoFromTextField, index);
  };

  const removeSelectedPromotion = async (
    promotionCode: PromotionDataType,
    removePromoFromTextField: boolean,
    index: number
  ) => {
    const payload: RemovePromotionPayloadType = {
      CartId: Number(cartId),
      Code: promotionCode.Code,
      PromotionUniqueCode: promotionCode.PromotionUniqueCodeUsed as string,
    };
    const captchaToken = await fetchRecaptchaToken("Remove_Promotion");
    removePromotion(payload, captchaToken as string)
      .then(async (res) => {
        await getAvailablePromotions();
        setCartData && setCartData(res.data.Result);
        handleDisplaySnackbar(
          res.data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((err) => {
        handleDisplaySnackbar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getAvailablePromotions = async () => {
    getAllApplicablePromotions(cartId as string, "", userType as string)
      .then((res) => {
        setPromotionsData(res?.data?.Result);
        const appliedPromos = res?.data?.Result?.filter(
          (promo: PromotionDataType) => promo.IsPromotionApplied
        );
        setAppliedPromoCodes(appliedPromos);
        setPromoCodeText("");
        AddGTMEvent({
          GA_TAG_VARIABLE_PRODUCT: {
            [GA_TAG_EVENTS.VIEW_PROMOTION]: promotionsData,
          },
        });
      })
      .catch((err) => {
        handleDisplaySnackbar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    getAvailablePromotions();
  }, [cartId]);

  const addPromotionInCart = async (code: string) => {
    const token = await fetchRecaptchaToken("Get_All_Available_Promotion");
    addPromotion(
      cartId as string,
      code as string,
      managerPayrollId as string,
      referAFriendPatientId as string,
      employeePayrollId as string,
      undefined,
      undefined,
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
          handleDisplaySnackbar(
            res.data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        } else if (res.data.Result.ShowManagerCredentialModel === true) {
          setOpenPaperCaptureUploadModal(false);
          setOpenManagerCredentialModal(true);
          setCodeApplied(res.data.Result.Code);
          handleDisplaySnackbar(
            res.data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        } else if (res.data.Result.ShowPatientPhoneModel === true) {
          setOpenPaperCaptureUploadModal(false);
          setOpenManagerCredentialModal(false);
          setOpenPatientSearchByPhoneModal(true);
          setCodeApplied(res.data.Result.Code);
          handleDisplaySnackbar(
            res.data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        } else if (res.data.Result.ShowEmployeePayroll_IdModel === true) {
          setOpenPaperCaptureUploadModal(false);
          setOpenManagerCredentialModal(false);
          setOpenPatientSearchByPhoneModal(false);
          setOpenEmployeePayrollModal(true);
          setCodeApplied(res.data.Result.Code);
          handleDisplaySnackbar(
            res.data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        } else {
          setOpenPaperCaptureUploadModal(false);
          setOpenManagerCredentialModal(false);
          setOpenPatientSearchByPhoneModal(false);
          setOpenEmployeePayrollModal(false);
          setManagerPayrollId("");
          setEmployeePayrollId("");
          getAvailablePromotions();
          setCartData && setCartData(res.data.Result);
          handleDisplaySnackbar(
            res.data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        }
      })
      .catch((err) => {
        handleDisplaySnackbar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleApplyClick = (
    promoFromTextField: boolean,
    item?: PromotionDataType,
    index?: number
  ) => {
    const code = promoFromTextField ? promoCodeText : item?.Code;
    addPromotionInCart(code as string);
    AddGTMEvent({
      GA_TAG_VARIABLE_PRODUCT: {
        [GA_TAG_EVENTS.SELECT_PROMOTION]: item,
      },
    });
  };

  return (
    <>
      <Modal
        open={isVisible}
        onClose={toggle}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        data-testid="prescription-addpromocode-modal"
      >
        <div className={styles.innerContainer}>
          <div
            className={styles.closeIconWrapper}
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
          <div className={styles.inputBox}>
            <div style={{ display: "flex" }}>
              {appliedPromoCodes?.map((code, index) => (
                <Chip
                  key={index}
                  label={
                    code?.PromotionUniqueCodeUsed
                      ? code?.PromotionUniqueCodeUsed
                      : code?.Code
                  }
                  onDelete={() => handleRemovePromoCode(true, index, code)}
                  deleteIcon={<ClearIcon />}
                  style={{ margin: "4px" }}
                />
              ))}
            </div>

            <TextField
              placeholder="Enter a promo code"
              value={promoCodeText}
              onChange={(e) => {
                setPromoCodeText(e.target.value);
              }}
              className={styles.textInput}
            />
            <div
              className={styles.applyButton}
              onClick={() => handleApplyClick(true)}
              data-testid="promocode-apply-button"
            >
              {addPromoCodeModalConstants.APPLY}
            </div>
          </div>
          <p className={styles.activeTitle}>
            {!promotionsData
              ? "Loading..."
              : promotionsData && promotionsData.length > 0
              ? addPromoCodeModalConstants.TITLE
              : "No Promotion Found"}
          </p>
          <Grid container spacing={2} className={styles.activePromotionsBox}>
            {promotionsData?.map((promo, index) => {
              return (
                <Grid item xs={12} sm={6} md={4} key={`promocodeCard${index}`}>
                  <Box className={styles.card}>
                    <Tooltip
                      title={promo.DisclaimerMessage}
                      classes={{ tooltip: styles.promoTootltip }}
                    >
                      <p className={styles.cardTitle}>{promo.Code}</p>
                    </Tooltip>
                    <p className={styles.cardDescription}>
                      {promo.Description}
                    </p>
                    <div className={styles.buttonWrapper}>
                      <Button
                        className={`${styles.apply} ${
                          promo.IsPromotionApplied
                            ? styles.applyBtnDisabled
                            : ""
                        }`}
                        onClick={() => handleApplyClick(false, promo, index)}
                        data-testid="prescription-addPromocode-cards-apply"
                        disabled={promo.IsPromotionApplied}
                      >
                        {!promo.IsPromotionApplied
                          ? addPromoCodeModalConstants.APPLY
                          : addPromoCodeModalConstants.APPLIED}
                      </Button>
                      {promo.IsPromotionApplied && (
                        <div
                          onClick={() =>
                            handleRemovePromoCode(false, index, promo)
                          }
                          className={styles.cursorIcon}
                        >
                          <ClearIcon />
                        </div>
                      )}
                    </div>
                  </Box>
                </Grid>
              );
            })}
          </Grid>
          {openPaperCaptureUploadModal && (
            <PrimaryModal
              modalOpen={openPaperCaptureUploadModal}
              setModalOpen={setOpenPaperCaptureUploadModal}
              modalInner={
                <PaperCaptureUploadModal
                  setOpenPaperCaptureUploadModal={
                    setOpenPaperCaptureUploadModal
                  }
                  headingText={"Add Documents"}
                  descriptionText={
                    "Please Upload documents to avail the Promotion benefits."
                  }
                  sectionHeading={"Paper Capture"}
                  patientId={cartData?.PatientId.toString() as string}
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
                setOpenPatientSearchByPhoneModal(
                  !openPatientSearchByPhoneModal
                );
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
        </div>
      </Modal>
    </>
  );
};

export default AddPromoCodeModal;
