export interface FAQAnswer {
  type: "link" | "normal" | "bold";
  label: string;
  href?: string;
}

export interface FAQ_DATA {
  questionLabel: string;
  answers: Array<{
    type: "p" | "ul";
    value: Array<FAQAnswer>;
    /**
     * `undefined` in case of type: `p`
     */
    list?: Array<Array<FAQAnswer>>;
  }>;
}
