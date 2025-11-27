import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { getTenantDetails } from "@root/host/src/utils/tenant.utils";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import RemoveRoundedIcon from "@mui/icons-material/RemoveRounded";
import styles from "./ScheduleExam.module.scss";
import { FaqQnA } from "@/constants/findStore.constants";

export const FAQ = (): JSX.Element => {
  const [activeQuestion, setActiveQuestion] = React.useState<number | null>(
    null
  );
  const [brandName, setBrandName] = useState("");

  useEffect(() => {
    setBrandName(getTenantDetails().name);
  }, []);

  const toggleQuestion = (question: number): void =>
    setActiveQuestion((prev) => (prev === question ? null : question));

  return (
    <section className={`${styles.faq}`}>
      <h2 className={`${styles.heading}`}>Frequently Asked Questions</h2>
      {FaqQnA.map(({ answer, question }, index) => (
        <Box key={question}>
          <Accordion
            expanded={activeQuestion === index}
            onChange={() => toggleQuestion(index)}
            className={styles.item}
          >
            <AccordionSummary
              expandIcon={
                activeQuestion !== index ? (
                  <AddRoundedIcon width="24" height="24" />
                ) : (
                  <RemoveRoundedIcon width="24" height="24" />
                )
              }
              classes={{
                content: styles.item__question,
                root: styles.item__root,
                expandIconWrapper: styles.item__expand,
              }}
            >
              <p dangerouslySetInnerHTML={{ __html: question }} />
            </AccordionSummary>

            <AccordionDetails
              classes={{ root: styles.item__answer }}
              dangerouslySetInnerHTML={{
                __html: answer.replaceAll("###BRAND_NAME###", brandName),
              }}
            />
          </Accordion>
        </Box>
      ))}
    </section>
  );
};

FAQ.DisplayName = "FAQ";
