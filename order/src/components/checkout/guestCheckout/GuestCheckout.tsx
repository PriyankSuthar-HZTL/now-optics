import dynamic from "next/dynamic";

import { SignInPropsDTO } from "@root/host/src/types/auth.type";

import style from "./GuestCheckout.module.scss";
import ContinueAsGuest from "./ContinueAsGuest/ContinueAsGuest";
import { AlertColor } from "@mui/material";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import i18n from "@root/host/src/language/i18n";

const LoginForm = dynamic(() => import("host/LoginForm"), {
  ssr: false,
}) as React.FunctionComponent<SignInPropsDTO>;

const GuestCheckout = () => {
  const { showSnackBar } = useSnackBar();
  const setSnackBar = (message: string, type: AlertColor) => {
    showSnackBar(message, type);
  };

  return (
    <div className={style.guestCheckout}>
      <div className={style.guestCheckoutContainer}>
        <h2 className={style.heading}>Guest Checkout</h2>

        <div className={style.checkoutInnerContainer}>
          <div className={style.leftSection}>
            <ContinueAsGuest />
          </div>
          <div className={style.rightSection}>
            <LoginForm
              setSnackBar={setSnackBar}
              formHead={"Login"}
              formMessage={"Already have an account? Login now!"}
              cstmStyles="sideBar"
              cstmRender="guestCheckout"
              shouldRedirectToCheckout={true}
              t={i18n.t}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuestCheckout;
