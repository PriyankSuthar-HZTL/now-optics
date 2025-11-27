import { Accordion, AccordionSummary, AccordionDetails, Typography, Box } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { useState } from "react";
// import style from "./faqItem.module.scss";
import style from "../prescriptionFAQ.module.scss"

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem = ({ question, answer }: FAQItemProps) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <Accordion
      expanded={expanded}
      onChange={() => setExpanded(!expanded)}
      className={style.accordionContainer}
    >
      <AccordionSummary
        expandIcon={
          <Box className={style.expandIconBox}>
            {expanded ? <RemoveIcon fontSize="small" /> : <AddIcon fontSize="small" />}
          </Box>
        }
        className={style.accordionSummary}
      >
        <Typography className={style.questionText}>{question}</Typography>
      </AccordionSummary>

      <AccordionDetails className={style.accordionDetails}>
            <Typography className={style.answerText} dangerouslySetInnerHTML={{ __html: answer }}></Typography>
      </AccordionDetails>
    </Accordion>
  );
};

export default FAQItem;
