import { Button } from "@mui/material";
import style from "../specialOffers.module.scss";
import IconSVG from "@/components/iconsvg/IconSVG";
import { useRouter } from "next/router";
import Image from "next/image";
import { ISpecial_Offer_Page } from "@/constants/specialOffersConstants";
import useResponsive from "@/hooks/useResponsive";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import i18n from "@root/host/src/language/i18n";
import { useTranslation } from "react-i18next";

interface ISpecialOffer {
  data: ISpecial_Offer_Page;
}

const SpecialOffer = (props: ISpecialOffer) => {
  const { t } = useTranslation();
  const router = useRouter();
  const hasReached = useResponsive();
  const [isSpanish, setIsSpanish] = useState(false);
  const wrapperEle = useRef<null | HTMLDivElement>(null);

  useEffect(() => {
    setIsSpanish(i18n.language == "de" ? true : false);
  }, [i18n.language]);

  const { contentAfter, contentBefore, contentESAfter, contentESBefore } =
    useMemo(() => {
      const contentAll: Array<string | undefined | null> = (
        props.data.content ?? ""
      ).split("###CTA###");
      const contentESAll: Array<string | undefined | null> = (
        props.data.content_es ?? ""
      ).split("###CTA###");

      return {
        contentBefore: contentAll[0] ?? "",
        contentAfter: contentAll[1] ?? "",
        contentESBefore: contentESAll[0] ?? "",
        contentESAfter: contentESAll[1] ?? "",
      };
    }, [props.data]);

  const booEyeExam = useCallback(() => {
    router.push("/book-eye-exam/");
  }, [router]);
  const scheduleExam = useCallback(() => {
    router.push("/schedule-exam/");
  }, [router]);

  useEffect(() => {
    setTimeout(() => {
      if (wrapperEle.current) {
        wrapperEle.current
          .querySelectorAll(`[data-button-cta-book-eye-exam]`)
          .forEach((ele) => {
            (ele as HTMLButtonElement).removeEventListener("click", booEyeExam);
            (ele as HTMLButtonElement).addEventListener("click", booEyeExam);
          });
        wrapperEle.current
          .querySelectorAll(`[data-button-cta-schedule-exam]`)
          .forEach((ele) => {
            (ele as HTMLButtonElement).removeEventListener(
              "click",
              scheduleExam
            );
            (ele as HTMLButtonElement).addEventListener("click", scheduleExam);
          });
      }
    }, 0);
  }, [router, props.data, booEyeExam, scheduleExam, isSpanish]);

  return (
    <div
      ref={wrapperEle}
      className={style.specialOffersContainer}
      style={{ backgroundColor: props.data.backgroundColor }}
    >
      <Image
        onClick={() =>
          props.data.imageIsClickable
            ? router.push(props.data.imageClickRoute)
            : ""
        }
        className={style.offerBanner}
        style={{
          cursor: `${props.data.imageIsClickable ? "pointer" : ""}`,
        }}
        width={1915}
        height={463}
        layout="responsive"
        src={
          hasReached.md
            ? isSpanish && props.data.image_es
              ? props.data.image_es
              : props.data.image
            : isSpanish && props.data.image_mobile_es
            ? props.data.image_mobile_es
            : props.data.image_mobile
        }
        alt={props.data.alt}
      />
      <div className={style.gridContainer}>
        <div className={style.contentContainer}>
          <div
            className={style.content}
            dangerouslySetInnerHTML={{
              __html:
                isSpanish && contentESBefore ? contentESBefore : contentBefore,
            }}
          ></div>
          {props.data.cta !== "" || props.data.cta_es ? (
            <Button
              className={style.appointmentBtn}
              endIcon={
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
              }
              onClick={() => router.push(props.data.ctaRoute)}
              data-testid="BookEyeExam"
            >
              {isSpanish && props.data.cta_es
                ? props.data.cta_es
                : props.data.cta}
            </Button>
          ) : null}
          {(contentAfter || contentESAfter) && (
            <div
              className={style.content}
              dangerouslySetInnerHTML={{
                __html:
                  isSpanish && contentESAfter ? contentESAfter : contentAfter,
              }}
            ></div>
          )}
        </div>
      </div>

      <div
        className={`${style.disclaimer_wrapper} ${
          props.data.showHRBeforeDesclaimer === false ? style.removeBorder : ""
        }`}
      >
        <div
          className={style.disclaimer}
          dangerouslySetInnerHTML={{
            __html:
              isSpanish && props.data.disclaimer_es
                ? props.data.disclaimer_es
                : props.data.disclaimer,
          }}
        />
      </div>
    </div>
  );
};

export default SpecialOffer;
