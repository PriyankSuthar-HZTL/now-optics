import { useRouter } from "next/router";
import { LPContentArray } from "@/constants/lpConstants/dryEyeScreening.constant";
import meetStanSectionConstant from "@/constants/lpConstants/meetStanSection.constant";
import { Button } from "@mui/material";
import MeetStanSection from "@/components/home/meetStanSection/meetStanSection";
import DryEyePopup from "./DryEyePopup";
import styles from "./GenericLandingPage.module.scss";

/**
 * Props for the `GenericLandingPage` component.
 */
export interface GenericLandingPageProps {
  /** The active language code (e.g., "en", "de") from server-side. */
  language: string;
  /** All content. */
  content: Array<LPContentArray>;
}

/**
 * The main layout component for the landing page.
 */
function GenericLandingPage({ language, content }: GenericLandingPageProps) {
  const router = useRouter();

  return (
    <div className={styles.wrapper}>
      <div className={styles.contentArea}>
        {content.map((v, i) => {
          switch (v.type) {
            case "button":
              return (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  {v.scope?.includes("DRY_EYE_BOOK_EYE_EXAM") ? (
                    <DryEyePopup contentValue={v} />
                  ) : (
                    <Button
                      className={`${styles.redirect}`}
                      aria-label={v.value}
                      tabIndex={0}
                      onClick={() => router.push(v.anchorLink ?? "")}
                    >
                      {v.value}
                    </Button>
                  )}
                </div>
              );
            case "html":
              return (
                <div
                  key={i}
                  className={`${v.applyContainer ? styles.container : ""}`}
                  dangerouslySetInnerHTML={{ __html: v.value }}
                ></div>
              );
            default:
              return <div key={i}></div>;
          }
        })}
      </div>
      <MeetStanSection pageData={[meetStanSectionConstant(language)]} />
    </div>
  );
}

export default GenericLandingPage;
