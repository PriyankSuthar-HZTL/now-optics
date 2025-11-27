import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";
import { Grid } from "@mui/material";
import { FAQ_DATA, FAQAnswer } from "@/types/easyReorder.types";
import { FAQ_DE, FAQ_EN } from "@/constants/easyReorder.constants";
import CenterHeading from "../CenterHeading/CenterHeading";
import styles from "./FAQ.module.scss";
import { getSessionDetails } from "@/utils/session.utils";
/**
 * Renders a paragraph consisting of styled text segments, including links.
 * Each segment is styled according to its type (e.g., text, link).
 *
 * @param answer - An array of answer segments to render.
 * @param keyPrefix - A unique prefix used for generating element keys.
 * @returns A paragraph element containing spans of translated text or links.
 */
function Paragraph({
  answer,
  keyPrefix,
}: {
  answer: Array<FAQAnswer>;
  keyPrefix: string;
}) {
  const router = useRouter();

  return (
    <p className={`${styles.paragraph}`}>
      {answer.map((subValue, subValueI) => {
        if (subValue.type === "link") {
          return (
            <span
              key={`${keyPrefix}_${subValueI}`}
              className={`${styles[subValue.type]}`}
              aria-label={subValue.label}
              tabIndex={0}
              role="link"
              onClick={() => {
                if (subValue.href === "/my-account/order-history/") {
                  if (getSessionDetails()) {
                    router.push(subValue.href);
                  } else {
                    router.push(`/my-account/?page=my-account-order`);
                  }
                } else if (subValue.href) {
                  router.push(subValue.href);
                }
              }}
            >
              {subValue.label}
            </span>
          );
        } else {
          return (
            <span
              key={`${keyPrefix}_${subValueI}`}
              className={`${styles[subValue.type]}`}
            >
              {subValue.label}
            </span>
          );
        }
      })}
    </p>
  );
}

/**
 * Renders a single FAQ question along with its expandable/collapsible answer content.
 * Displays paragraphs and optional bullet lists under each answer.
 *
 * @param question - The FAQ question data.
 * @param index - Index of the question in the list.
 * @param isActive - Whether the answer is currently visible.
 * @param handleActive - Function to toggle visibility of the answer.
 * @returns A styled container with a clickable question and its expandable content.
 */
function Question({
  question,
  index,
  isActive,
  handleActive,
}: {
  question: FAQ_DATA;
  index: number;
  isActive: boolean;
  handleActive: () => void;
}) {
  return (
    <Grid
      width={"100%"}
      padding={{ xs: 2, sm: 3 }}
      marginY={{ xs: 1.25, sm: 1.5 }}
      className={`${styles.faqContainer}`}
    >
      <Grid
        container
        flexWrap={"nowrap"}
        flexDirection={"row"}
        justifyContent={"space-between"}
        className={`${styles.question}`}
        paddingBottom={isActive ? 2 : 0}
      >
        <span style={{ width: "calc(100% - 50px)" }}>
          {question.questionLabel}
        </span>
        <span
          className={`${styles.plusminus} ${
            isActive ? styles.minus : styles.plus
          }`}
          aria-label="Open Close Icon"
          tabIndex={0}
          role="button"
          onClick={handleActive}
        ></span>
      </Grid>
      {isActive && (
        <Grid>
          {question.answers.map((answer, answerIndex) => {
            return (
              <Grid key={`${index}_${answerIndex}`} paddingBottom={2}>
                <Paragraph
                  answer={answer.value}
                  keyPrefix={`${index}_${answerIndex}`}
                />
                {answer.list?.length ? (
                  <ul className={`${styles.list}`}>
                    {answer.list.map((listValue, listValueIndex) => {
                      return (
                        <li key={`${index}_${answerIndex}_${listValueIndex}`}>
                          <Paragraph
                            answer={listValue}
                            keyPrefix={`${index}_${answerIndex}_${listValueIndex}`}
                          />
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <></>
                )}
              </Grid>
            );
          })}
        </Grid>
      )}
    </Grid>
  );
}

/**
 * Renders the FAQ section of the page, which includes a localized heading
 * and a list of expandable questions. FAQ data is updated dynamically
 * based on the current language (English or German).
 *
 * @param faqData - Initial FAQ data passed as a prop (not used in current logic).
 * @returns A section displaying frequently asked questions with toggled answers.
 */
function FAQ({ faqData }: { faqData: FAQ_DATA[] }) {
  const { t, i18n } = useTranslation();
  const [updatedFAQData, setUpdatedFAQData] = useState(faqData);
  const [activeQ, setActiveQ] = useState<null | number>(null);

  useEffect(() => {
    if (i18n.language === "en") {
      setUpdatedFAQData(FAQ_EN);
    } else {
      setUpdatedFAQData(FAQ_DE);
    }
  }, [i18n.language]);

  return (
    <div className={`${styles.wrapper}`}>
      <Grid
        container
        paddingTop={{ xs: 3, sm: 5 }}
        paddingBottom={{ xs: 5, sm: 15 }}
        paddingX={{ xs: 3, sm: 6, md: 12 }}
        justifyContent={"center"}
        alignItems={"center"}
      >
        <CenterHeading
          heading={t("EASY_REORDER_PAGE.FAQ.HEADING")}
          smallerHeadingForMob={true}
          marginBottom={{ xs: 0, sm: 2, md: 3 }}
        />
        {updatedFAQData.map((question, index) => {
          return (
            <Question
              question={question}
              index={index}
              key={index}
              isActive={activeQ === index}
              handleActive={() => {
                setActiveQ((v) => (v === index ? null : index));
              }}
            />
          );
        })}
      </Grid>
    </div>
  );
}

export default FAQ;
