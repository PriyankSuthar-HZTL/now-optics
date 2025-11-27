import style from "./BrandTransition.module.scss";
import React from "react";
import { Box, Button } from "@mui/material";
import IconSVG from "@/components/iconsvg/IconSVG";
import { ImageUrlConstants } from "@/constants/image.url.constants";
import Image from "next/image";
import { useRouter } from "next/router";
import PrimaryModal from "../primary_modal/PrimaryModal";
import Link from "next/link";
import { ITenantDetails } from "@/types/tenant.types";

enum WEBSITES {
  MYEYELAB = "myeyelab",
  FRAMEGENIE = "framegenie",
}

const BrandTransitionModal = (props: { tenantDetails: ITenantDetails }) => {
  const router = useRouter();
  const { query } = router;
  const [showBrandTransitionModal, setShowBrandTransitionModal] =
    React.useState(false);
  const [redirectedFromWebsiteName, setRedirectedFromWebsiteName] =
    React.useState("");
  const [redirectedFromWebsiteLogo, setRedirectedFromWebsiteLogo] =
    React.useState("");

  React.useEffect(() => {
    const queryParamsData = (
      (query.redirectedfrom as string) || ""
    ).toLowerCase();
    if (
      queryParamsData &&
      (queryParamsData == WEBSITES.MYEYELAB ||
        queryParamsData == WEBSITES.FRAMEGENIE)
    ) {
      setRedirectdFromWebsiteNameAndLogo(queryParamsData);
      setShowBrandTransitionModal(true);
    }
  }, [query]);

  const setRedirectdFromWebsiteNameAndLogo = (brand: string) => {
    switch (brand) {
      case WEBSITES.MYEYELAB:
        setRedirectedFromWebsiteName("My Eyelab's");
        setRedirectedFromWebsiteLogo(melLogo);
        break;

      case WEBSITES.FRAMEGENIE:
        setRedirectedFromWebsiteName("FrameGenie's");
        setRedirectedFromWebsiteLogo(framegenieLogo);
        break;

      default:
        break;
    }
  };

  const handleClose = () => {
    setShowBrandTransitionModal(false);
  };
  const soLogo = props.tenantDetails.logoURL;
  const melLogo = ImageUrlConstants.TRANSITION.MYEYELAB;
  const framegenieLogo = ImageUrlConstants.TRANSITION.FRAMEGENIE;

  return (
    <PrimaryModal
      modalOpen={showBrandTransitionModal}
      setModalOpen={setShowBrandTransitionModal}
      modalInner={
        <Box className={style.modalWrapper}>
          <Box className={style.modalHeader}>
            <Button onClick={handleClose}>
              <IconSVG
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="var(--black)"
                name="modal_cross"
              />
            </Button>
          </Box>
          <Box className={style.modalBody}>
            <div className={style.brandLogo}>
              <Image
                src={redirectedFromWebsiteLogo}
                alt="logo"
                layout="responsive"
                width={144}
                height={55}
              />
              <Image
                className={style.soLogo}
                src={soLogo}
                alt="logo"
                layout="responsive"
                width={128}
                height={55}
              />
            </div>
            <p>
              Welcome to {props.tenantDetails.name}, {redirectedFromWebsiteName}{" "}
              sister brand.
              <br />
              <br />
              <br />
              Find your perfect fit from over{" "}
              <Link
                onClick={handleClose}
                href={`/catalog/eyeglasses/`}
                className={style.externalLink}
              >
                1,500 unique frames
              </Link>{" "}
              and top-brand{" "}
              <Link
                onClick={handleClose}
                href={`/catalog/contacts/`}
                className={style.externalLink}
              >
                contact lenses
              </Link>{" "}
              at the best prices.
            </p>
            <div className={style.btnContainer}>
              <Button
                type="submit"
                fullWidth
                variant="contained"
                className={style.updateBtn}
                onClick={handleClose}
              >
                Continue
              </Button>
            </div>
          </Box>
        </Box>
      }
      cstmStyle={"brandTransitionModal"}
    />
  );
};

export default BrandTransitionModal;
