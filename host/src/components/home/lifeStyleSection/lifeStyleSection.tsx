import { Section } from "@/types/home.types";
import style from "./lifeStyleSection.module.scss";
import ImageWithButton from "../imageWithButton/imageWithButton";
import { useCallback, useMemo } from "react";

const ImgContainer = ({
  sections,
  forMobile,
}: {
  sections: Section[];
  forMobile: boolean;
}) => {
  return (
    <div
      className={`${style.imageContainer} ${
        forMobile ? style.forMobile : style.forDesktop
      }`}
    >
      <div className={style.w40}>
        <div className={style.p05}>
          <ImageWithButton
            borderRadius={true}
            imageAlt={sections[0].Images[0].AltText}
            image={sections[0].Images[0].ImageUrl}
            btnName={sections[0].AnchorText as string}
            btnLink={sections[0].AnchorUrl as string}
            disclaimerBtn={
              (sections[0].DisclaimerBtn || sections[0].Disclaimer) as string
            }
            key={0}
            allowImgClickNavigate={
              sections[0]?.AnchorUrl?.trim() ? true : false
            }
          />
        </div>
      </div>
      <div className={`${style.w40} ${style["d-none"]}`}>
        <div className={style.p05}>
          <ImageWithButton
            borderRadius={true}
            imageAlt={sections[1].Images[0].AltText}
            image={sections[1].Images[0].ImageUrl}
            btnName={sections[1].AnchorText as string}
            btnLink={sections[1].AnchorUrl as string}
            disclaimerBtn={
              (sections[1].DisclaimerBtn || sections[1].Disclaimer) as string
            }
            key={1}
            allowImgClickNavigate={
              sections[1]?.AnchorUrl?.trim() ? true : false
            }
          />
        </div>
      </div>
      <div className={style.w20}>
        <div className={`${style.p05} ${style["w-50"]}`}>
          <ImageWithButton
            borderRadius={true}
            imageAlt={sections[2].Images[0].AltText}
            image={sections[2].Images[0].ImageUrl}
            btnName={sections[2].AnchorText as string}
            btnLink={sections[2].AnchorUrl as string}
            disclaimerBtn={
              (sections[2].DisclaimerBtn || sections[2].Disclaimer) as string
            }
            key={2}
            allowImgClickNavigate={
              sections[2]?.AnchorUrl?.trim() ? true : false
            }
          />
        </div>
        <div className={`${style.p05} ${style["w-50"]}`}>
          <ImageWithButton
            borderRadius={true}
            imageAlt={sections[3].Images[0].AltText}
            image={sections[3].Images[0].ImageUrl}
            btnName={sections[3].AnchorText as string}
            btnLink={sections[3].AnchorUrl as string}
            disclaimerBtn={
              (sections[3].DisclaimerBtn || sections[3].Disclaimer) as string
            }
            key={3}
            allowImgClickNavigate={
              sections[3]?.AnchorUrl?.trim() ? true : false
            }
          />
        </div>
      </div>
    </div>
  );
};

const LifeStyleSection = ({ pageData }: { pageData: Section[] }) => {
  const sortSections = useCallback(
    (forMobile: boolean) => {
      return [...pageData].sort((a: Section, b: Section) => {
        return (
          Number((a?.Description ?? "").split("__")[forMobile ? 1 : 0]) -
          Number((b?.Description ?? "").split("__")[forMobile ? 1 : 0])
        );
      });
    },
    [pageData]
  );

  const sectionsMob = useMemo(() => sortSections(true), [sortSections]);
  const sections = useMemo(() => sortSections(false), [sortSections]);

  return (
    <>
      <div className={style.lifeStyleSectionContainer}>
        <div className={style.headerContainer}>
          <h1>{sections[0].Heading}</h1>
          <p>{sections[0].SubHeading}</p>
        </div>
        <ImgContainer sections={sections} forMobile={false} />
        <ImgContainer sections={sectionsMob} forMobile={true} />
      </div>
    </>
  );
};

export default LifeStyleSection;
