import { Accordion, AccordionDetails, AccordionSummary, Box } from "@mui/material";
import React from "react";
import IconSVG from "../../../iconsvg/IconSVG";
import style from "./Faq.module.scss"

export interface FAQItem {
    question: string;
    answer: string;
}

interface Props {
    heading: string;
    faqs: FAQItem[];
}

export const FAQ = ({ heading, faqs }: Props): JSX.Element => {
    const [activeQuestion, setActiveQuestion] = React.useState<number | null>(
        null
    );

    const toggleQuestion = (question: number): void =>
        setActiveQuestion((prev) => (prev === question ? null : question));

    return (
        <Box className={style.faqContainer}>
            <Box className={style.heading} dangerouslySetInnerHTML={{ __html: heading }} />

            <section className={style.faq}>
                {faqs.map(({ answer, question }, index) => (
                    <Box key={question}>
                        <Accordion
                            style={{ boxShadow: "none" }}
                            expanded={activeQuestion === index}
                            onChange={() => toggleQuestion(index)}
                        >
                            <AccordionSummary
                                expandIcon={
                                    activeQuestion !== index ? (
                                        <IconSVG
                                            width="30"
                                            height="20"
                                            viewBox="0 0 30 30"
                                            fill="#687689"
                                            name="plus_icon"
                                        />
                                    ) : (
                                        <IconSVG
                                            width="30"
                                            height="20"
                                            viewBox="0 0 30 30"
                                            fill="#687689"
                                            name="minus_icon"
                                        />
                                    )
                                }
                            >
                                <p
                                    className={style.item__question}
                                    dangerouslySetInnerHTML={{ __html: question }}
                                />
                            </AccordionSummary>

                            <AccordionDetails
                                classes={{ root: style["item__answer"] }}
                                dangerouslySetInnerHTML={{ __html: answer }}
                            />
                        </Accordion>
                    </Box>
                ))}
            </section>
        </Box>
    );
};

FAQ.DisplayName = "FAQ";
