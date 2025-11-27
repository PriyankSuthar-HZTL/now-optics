import styles from "./LoyaltyPopUpModal.module.scss";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  getLoyaltyClubCartPopUp,
  updateLoyaltyClubCartPopUp,
  updateLoyaltyClubCartPopUpForPatient,
} from "@/service/cart.service";
import { LoyaltyPopUpModalProps } from "@/types/Cart.types";
import { AlertColor, Button } from "@mui/material";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { FunctionComponent, useEffect, useState } from "react";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const LoyaltyPopUpModal = (props: LoyaltyPopUpModalProps) => {
  const { patientId, cartId, userType, fetchRecaptchaToken } = props;
  const [loyaltyClubId, setLoyaltyClubId] = useState<string>("");
  const { showSnackBar } = useSnackBar();

  const [htmlContent, setHtmlContent] = useState("");

  const getPopUpDataForCart = () => {
    getLoyaltyClubCartPopUp(patientId, cartId, userType)
      .then((res) => {
        setHtmlContent(res.data.Result.CartPopupMessage);
        setLoyaltyClubId(res.data.Result.LoyaltyClubId);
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

  const updateLoyaltyPopUpForCart = async () => {
    const token = await fetchRecaptchaToken("Update_Loyalty_Club_Patient");
    if (userType === USER_TYPE.ASSOCIATE) {
      updateLoyaltyClubCartPopUp(cartId)
        .then((res) => {
          showSnackBar(
            res.data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else if (userType === USER_TYPE.PATIENT) {
      updateLoyaltyClubCartPopUpForPatient(cartId, token as string)
        .then((res) => {
          showSnackBar(
            res.data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  useEffect(() => {
    getPopUpDataForCart();
  }, []);

  const handleClose = () => {
    props.setCartLoyaltyPopUp(false);
    updateLoyaltyPopUpForCart();
  };

  return (
    <div className={styles.modalContainer}>
      <div className={styles.closeIconWrapper} onClick={handleClose}>
        <IconSVG
          width="12"
          height="12"
          viewBox="0 0 15 15"
          fill="#4d4d4d"
          name="modal_cross"
          className={styles.closeIcon}
        />
      </div>
      <div dangerouslySetInnerHTML={{ __html: htmlContent }}></div>
      <div className={styles.buttonContainer}>
        <Button
          className={styles.useLoyaltyBenefitButton}
          onClick={() => {
            if (loyaltyClubId) {
              props.handleRedeemedLoyaltyPoint(Number(loyaltyClubId), null);
            }
          }}
        >
          Use Loyalty Benefit
        </Button>
      </div>
    </div>
  );
};

export default LoyaltyPopUpModal;
