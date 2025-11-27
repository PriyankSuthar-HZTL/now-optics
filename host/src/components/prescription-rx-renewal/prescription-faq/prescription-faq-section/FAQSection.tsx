import styles from "./../prescriptionFAQ.module.scss";
import FAQItem from "../prescription-faq-item/FAQItem";

const FAQSection = ({ faqs }: any) => {
  return (
    <div className={styles.FAQSection}>
      {faqs.map((faq: { KEY: string; Q: string; A: string }) => (
        <FAQItem key={faq.KEY} question={faq.Q} answer={faq.A} />
      ))}
    </div>
  );
};

export default FAQSection;
