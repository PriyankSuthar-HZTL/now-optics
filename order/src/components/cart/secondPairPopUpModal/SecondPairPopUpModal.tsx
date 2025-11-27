import styles from "./SecondPairPopUpModal.module.scss";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  get2ndPairCartPopUp,
  update2ndPairPopUpForCartPatientAndGuest,
} from "@/service/cart.service";
import { SecondPairPopUpModalProps } from "@/types/Cart.types";
import { AlertColor, Button } from "@mui/material";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import { FunctionComponent, useEffect, useState } from "react";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const SecondPairPopUpModal = (props: SecondPairPopUpModalProps) => {
  const { cartId, userType, fetchRecaptchaToken } = props;
  const { showSnackBar } = useSnackBar();
  const router = useRouter();

  const [htmlContent, setHtmlContent] = useState("");

  const get2ndPairPopUpDataForCart = () => {
    get2ndPairCartPopUp(userType)
      .then((res) => {
        setHtmlContent(res?.data?.Result);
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

  const update2ndPairPopUpForCart = async () => {
    const token = await fetchRecaptchaToken("Update_Loyalty_Club_Patient");

    update2ndPairPopUpForCartPatientAndGuest(cartId, userType, token as string)
      .then((res) => {})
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
    get2ndPairPopUpDataForCart();
  }, []);

  const handleClose = () => {
    props.setShow2ndPairPopUp(false);
    update2ndPairPopUpForCart();
  };

  return (
    <div className={styles.modalContainer}>
      <div className={styles.closeIconWrapper} onClick={() => handleClose()}>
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
            router.push("/catalog/eyeglasses/");
          }}
        >
          Find 2<sup>nd</sup>&nbsp;Pair
        </Button>
      </div>
    </div>
  );
};

export default SecondPairPopUpModal;
