import Image from "next/image";
import { useRouter } from "next/router";
import { Button } from "@mui/material";
import { TenantHomePageDTO, TenantHomePageSection } from "@/types/tenant.types";
import IconSVG from "@/components/iconsvg/IconSVG";
import styles from "./TenantHome.module.scss";
import { CSSProperties, useMemo } from "react";

/**
 * Renders a styled navigation button that redirects to a specific link when clicked.
 * Uses MUI's Button component and includes a right arrow icon.
 */
function LinkButton({
  style,
  name,
  link,
}: {
  style?: CSSProperties;
  name: string;
  link: string;
}) {
  const router = useRouter();

  return (
    <Button
      className={styles.appointmentBtn}
      style={style}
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
      onClick={() => router.push(link)}
      data-testid={name}
    >
      {name}
    </Button>
  );
}

/**
 * Displays the introductory hero section with a background image, heading, and subheading.
 * Typically used as the top banner of the home page.
 */
function IntroSection({ value }: { value: TenantHomePageSection }) {
  return (
    <div
      className={`${styles.heroSectionWrapper}`}
      style={{
        backgroundImage: `url(${value.Images[0].ImageUrl})`,
      }}
    >
      <div className={`${styles.heroSectionContainer}`}>
        <h2>{value.Heading}</h2>
        <p>{value.SubHeading}</p>
      </div>
    </div>
  );
}

/**
 * Renders a section containing only text content such as heading, description, and optional CTA button.
 * Allows for optional background color and spacing control.
 */
function DescOnlySection({
  value,
  keys,
  removeMarginBottom,
}: {
  value: TenantHomePageSection;
  keys: Array<string>;
  removeMarginBottom: boolean;
}) {
  return (
    <div className={`${styles.wwsfSectionWrapper}`}>
      <div
        className={`${styles.wwsfSectionContainer}`}
        style={{
          backgroundColor: keys[1] ? `#${keys[1]}` : undefined,
          marginBottom: removeMarginBottom ? "0" : undefined,
          position: "relative",
        }}
      >
        <div className={`${styles.wwsfGrid} ${styles.container}`}>
          <div className={`${styles.wwsfSectionDesc} ${styles.descOnly}`}>
            {value?.Heading?.trim() ? (
              <div
                className={`${styles.wwsfSectionHeading}`}
                dangerouslySetInnerHTML={{
                  __html: value.Heading,
                }}
              ></div>
            ) : (
              <></>
            )}
            {value?.Description?.trim() ? (
              <div
                dangerouslySetInnerHTML={{
                  __html: value.Description,
                }}
              ></div>
            ) : (
              <></>
            )}
            {value?.AnchorText === "BOOK_EYE_EXAM" && (
              <LinkButton
                style={{ marginTop: "30px", marginBottom: "30px" }}
                link="/book-eye-exam"
                name="Book Eye Exam"
              />
            )}
            {value?.AnchorText === "FIND_A_STORE" && (
              <LinkButton
                style={{ marginTop: "30px", marginBottom: "30px" }}
                link="/book-eye-exam"
                name="Find a Store"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Displays a section with both text and image, supporting different layout orientations
 * for desktop and mobile views. Includes support for CTA buttons.
 */
function DescImgSection({
  value,
  keys,
  removeMarginBottom,
}: {
  value: TenantHomePageSection;
  keys: Array<string>;
  removeMarginBottom: boolean;
}) {
  const position = (keys[1] || "ImgRight") as "ImgLeft" | "ImgRight";
  const positionMobile = (keys[2] || "ImgBottom") as "ImgTop" | "ImgBottom";

  const textSection = (
    <div
      className={`${styles.wwsfGrid2} ${
        styles[value.Images[0].IsMobileOnly ? "mobile" : "both"]
      }`}
    >
      <div className={`${styles.wwsfSectionDesc} ${styles[position]}`}>
        {value?.Heading?.trim() ? (
          <div
            className={`${styles.wwsfSectionHeading}`}
            dangerouslySetInnerHTML={{
              __html: value.Heading,
            }}
          ></div>
        ) : (
          <></>
        )}
        {value?.Description?.trim() ? (
          <div
            dangerouslySetInnerHTML={{
              __html: value.Description,
            }}
          ></div>
        ) : (
          <></>
        )}
        {value?.AnchorText === "BOOK_EYE_EXAM" && (
          <LinkButton
            style={{ marginTop: "30px", marginBottom: "30px" }}
            link="/book-eye-exam"
            name="Book Eye Exam"
          />
        )}
        {value?.AnchorText === "FIND_A_STORE" && (
          <LinkButton
            style={{ marginTop: "30px", marginBottom: "30px" }}
            link="/book-eye-exam"
            name="Find a Store"
          />
        )}
      </div>
    </div>
  );

  const imageSection = (classNameValue: string) => (
    <div
      className={`${styles.wwsfGrid2} ${
        styles[value.Images[0].IsMobileOnly ? "mobile" : "both"]
      } ${classNameValue}`}
    >
      <Image
        alt={value.Images[0].AltText}
        loading="lazy"
        width={1428}
        height={1520}
        decoding="async"
        className={`${styles.wwsfSectionImage} ${
          styles[value.Images[0].IsMobileOnly ? "mobile" : "both"]
        }`}
        src={value.Images[0].ImageUrl}
      />
    </div>
  );

  return (
    <div className={`${styles.wwsfSectionWrapper}`}>
      <div
        className={`${styles.wwsfSectionContainer} ${styles[position]}`}
        style={{
          marginBottom: removeMarginBottom ? "0" : undefined,
        }}
      >
        <div
          className={`${styles.wwsfGrid} ${
            styles[value.Images[0].IsMobileOnly ? "mobile" : "both"]
          }`}
        >
          {(position === "ImgLeft" || positionMobile === "ImgTop") &&
            imageSection(
              position === "ImgLeft" && positionMobile === "ImgTop"
                ? ""
                : positionMobile === "ImgTop"
                ? styles.forMobile
                : styles.forDesktop
            )}
          {textSection}
          {(positionMobile === "ImgBottom" || position === "ImgRight") &&
            imageSection(
              positionMobile === "ImgBottom" && position === "ImgRight"
                ? ""
                : positionMobile === "ImgBottom"
                ? styles.forMobile
                : styles.forDesktop
            )}
        </div>
      </div>
    </div>
  );
}

/**
 * Main entry component for rendering the tenant-specific home page.
 * Dynamically selects and renders sections (Intro, Description, Description+Image)
 * based on structured page data.
 */
function TenantHome({ homePageData }: { homePageData: TenantHomePageDTO }) {
  const hpdEntries = useMemo(
    () => Object.entries(homePageData),
    [homePageData]
  );

  return (
    <div className={styles.pageWrapper}>
      {hpdEntries.map(([keyName, value], index) => {
        const keys = keyName.split("__");
        keys.pop();
        const key = keys[0];

        switch (key) {
          case "IntroSection":
            return <IntroSection key={keyName} value={value[0]} />;
          case "DescOnlySection":
            return (
              <DescOnlySection
                key={keyName}
                value={value[0]}
                keys={keys}
                removeMarginBottom={index + 1 === hpdEntries.length}
              />
            );
          case "DescImgSection":
            const nextKeys = (
              hpdEntries[index + 1] ? hpdEntries[index + 1][0] : ""
            ).split("__");
            nextKeys.pop();
            const nextKey = nextKeys[0];
            const removeMarginBottom =
              (nextKey === "DescOnlySection" && nextKeys[1]) ||
              index + 1 === hpdEntries.length
                ? true
                : false;

            return (
              <DescImgSection
                key={keyName}
                value={value[0]}
                keys={keys}
                removeMarginBottom={removeMarginBottom}
              />
            );
          default:
            return <div key={keyName}></div>;
        }
      })}
    </div>
  );
}

export default TenantHome;
