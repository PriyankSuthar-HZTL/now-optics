import React, { useEffect, useMemo } from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import { pageDataPropsDTO } from "@/types/home.types";
import i18n from "@root/host/src/language/i18n";
import { Box, Button, Grid, Popper, Typography } from "@mui/material";
import style from "./leftContentBanner.module.scss";

const LeftContentBanner = (props: pageDataPropsDTO) => {
  const router = useRouter();

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popper" : undefined;

  const { pageData, brand, sliderIndex } = props;
  const {
    Heading,
    Images,
    SubHeading,
    Description,
    AnchorText,
    AnchorUrl,
    Disclaimer,
    DisclaimerBtn,
  } = pageData || {};

  useEffect(() => setAnchorEl(null), [sliderIndex]);

  const anchors: Array<{ text: string; url: string }> = useMemo(() => {
    try {
      const texts = JSON.parse(AnchorText ?? "[]");
      const urls = JSON.parse(AnchorUrl ?? "[]");
      return urls.map((url: string, index: number) => ({
        text: texts[index] ?? "[URL]",
        url,
      }));
    } catch (e) {
      return AnchorUrl?.trim()
        ? [
          {
            text: AnchorText ?? "[URL]",
            url: AnchorUrl,
          },
        ]
        : [];
    }
  }, [AnchorText, AnchorUrl]);

  return (
    <Box className={`${style.leftBannerWrapper} ${props.isPpc ? style.ppcBannerWrapper : ''}`}>
      <picture className={`${style.bgImg}`}>
        <source
          media="(max-width: 768px)"
          srcSet={Images && Images.length > 0 ? Images[1]?.ImageUrl : ""}
        />
        <Image
          alt=""
          src={Images && Images.length > 0 ? Images[0]?.ImageUrl : ""}
          width={1500}
          height={571}
          loading="lazy"
        />
      </picture>
      <Box className={`${style.container}`}>
        <Box className={`${style.leftBannerContents} brandEyeExamContents`}>
          <>
            {Heading && (
              <Typography
                component={"h1"}
                className={`${style.headingMain} ${style.heading}`}
                dangerouslySetInnerHTML={{ __html: Heading }}
              ></Typography>
            )}
            {SubHeading && (
              <Box
                className={`${style.subHeading} ${style.heading}`}
                dangerouslySetInnerHTML={{ __html: SubHeading }}
              />
            )}
            {Description && (
              <Box
                className={style.description}
                dangerouslySetInnerHTML={{ __html: Description as string }}
              ></Box>
            )}
          </>

          {(anchors.length || Disclaimer) && (
            <Box className={`leftBannerBottom ${style.leftBannerBottom}`}>
              <Grid
                container
                sx={{
                  justifyContent: "start",
                  alignItems: "start",
                  flexDirection: "row",
                  gap: 2,
                  "@media (max-width: 768px)": {
                    justifyContent: "center",
                    alignItems: "center",
                    flexDirection: "column",
                    gap: 1,
                  },
                }}
              >
                {anchors.map((v, i) => (
                  <Button
                    key={v.url}
                    className={style.appointmentBtn}
                    aria-label={v.text}
                    tabIndex={0}
                    onClick={() => router.push(v.url)}
                    data-testid="BookEyeExam"
                  >
                    <span>{v.text}</span>
                  </Button>
                ))}
              </Grid>

              {Disclaimer && (
                <Button
                  aria-describedby={id}
                  className={`${style.disclaimerBtn}`}
                  onClick={handleClick}
                >
                  {DisclaimerBtn ?? i18n.t("HOME_PAGE.SEE_OFFER_DETAILS")}
                </Button>
              )}
              {Disclaimer && (
                <Popper
                  id={id}
                  open={open}
                  anchorEl={anchorEl}
                  placement="bottom-start"
                  className={style.popperContainer}
                >
                  <Box
                    className={"popperDiv popperDivMob"}
                    dangerouslySetInnerHTML={{ __html: Disclaimer as string }}
                  ></Box>
                </Popper>
              )}
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default LeftContentBanner;
