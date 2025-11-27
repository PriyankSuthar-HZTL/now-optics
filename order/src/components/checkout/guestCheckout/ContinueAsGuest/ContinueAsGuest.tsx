import { useRouter } from "next/router";
import { Button } from "@mui/material";
import style from "./ContinueAsGuest.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { FunctionComponent } from "react";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const ContinueAsGuest = () => {
  const router = useRouter();

  const onContinueAsGuest = () => {
    router.push("/checkout");
  };

  return (
    <div className={style.continueAsGuest}>
      <div className={style.details}>
        <span>
          Still haven&apos;t set up your account? No problem, just use our guest
          checkout.
        </span>
        <span className={style.secondPara}>
          You will still be able to create one when finished.
        </span>
      </div>
      <Button
        type="submit"
        fullWidth
        variant="contained"
        className={style.continueAsGuestButton}
        data-testid="login-btn"
        onClick={onContinueAsGuest}
      >
        <span>CONTINUE AS GUEST</span>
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
      </Button>
    </div>
  );
};

export default ContinueAsGuest;
