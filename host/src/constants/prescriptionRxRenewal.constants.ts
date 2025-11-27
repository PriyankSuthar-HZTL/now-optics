import { getTenantDetails } from "@root/host/src/utils/tenant.utils";

export const PRESCRIPTION_RX_RENEWAL = {
  VISION_TEST_SECTION_HEADER_TEXT: "TEST YOUR VISION IN LESS THAN 10 MINUTES!",
  VISION_TEST_SECTION_DESCRIPTION_TEXT:
    "As leaders in ocular telehealth we are now using this time-tested technology to make your eye care experience better than ever.",
  THIRD_PARTY_RX_RENEWAL_URL: `/eyetest/index.php?p={0}`,
};

export const PRESCRIPTION_RX_RENEWAL_FAQ: () => {
  KEY: string;
  Q: string;
  A: string;
}[] = () => [
  {
    KEY: "1",
    Q: "Is Prescription Renewal a real eye exam?",
    A: `We provide you with a real vision test to check if your vision has changed from your current prescription.Your results from the vision test are reviewed by a certified and licensed doctor in your state who will renew your prescription if all looks good. 
                  <br /><br />Prescription Renewal is not a comprehensive eye exam and cannot check the health of your eyes.If we find your vision has changed, we will refer you for a comprehensive eye exam at one of our <a href="/schedule-exam"  style="color: #002e6d;">nearby locations. </a>`,
  },
  {
    KEY: "2",
    Q: "When is Prescription Renewal Available?",
    A: "Our guided experience is available from Monday through Saturday 10:00 am - 6:00 pm EST."
  },
  {
    KEY: "3",
    Q: "Do I need my current prescription?",
    A: "Yes, the doctor needs to know what prescription to renew. Unless you got your prescription from us, we’ll need you to provide a photo of your doctor's signed prescription.",
  },
  {
    KEY: "4",
    Q: "I can still see out of my current eyewear, but my prescription expired. Can you help?",
    A: "Yes, that’s exactly what we do. Our independent eye doctors will review your results and renew your prescription for you if all looks good so you can buy your new contacts or glasses right away.",
  },
  {
    KEY: "5",
    Q: "Is Prescription Renewal the same thing as a comprehensive eye exam?",
    A: "No. Prescription Renewal only checks how well you see, and does not provide a full examination of your vision health.",
  },
  {
    KEY: "6",
    Q: "Will a real eye doctor review my vision test?",
    A: "Yes! The results of your vision test will be reviewed by an independent eye care doctor licensed in your state, and they will issue your prescription if everything looks good.",
  },
  {
    KEY: "7",
    Q: "Can I use my phone or mobile device?",
    A: "No. Prescription Renewal requires you to be on a laptop or desktop computer to be able to have the best experience and get accurate results on your test.",
  },
  {
    KEY: "8",
    Q: "What do I need to renew my prescription?",
    A: "You will need internet access, 6 feet of space, and a desktop or laptop computer with a webcam and microphone. Make sure to be in a well-lit, quiet area. You will also need to wear your current eyewear and have your current doctor’s signed prescription handy. No head or face coverings.",
  },
  {
    KEY: "9",
    Q: "What computer permissions are needed?",
    A: "Our vision test requires microphone and camera access so our live technician can hear you and guide you on screen.",
  },
  {
    KEY: "10",
    Q: "Do I need to wear my eyewear during Prescription Renewal?",
    A: "Yes. You will be asked to read letters on a digital eye chart as part of the vision test. This helps the doctor know if your current prescription is still providing you with clear, accurate vision.",
  },
  {
    KEY: "11",
    Q: "Is Prescription Renewal Free?",
    A: "Your vision test is free when you purchase contacts or glasses with us, otherwise it’s $20.",
  },
  {
    KEY: "12",
    Q: "Is there an age restriction for Prescription Renewal?",
    A: "Yes. Prescription renewal is only valid for patients between the ages of 18 and 65 years old. If you are out of that age range, we suggest you schedule an in-store eye exam.",
  },
  {
    KEY: "13",
    Q: "Can I submit my receipt for prescription renewal to my insurance provider for reimbursement?",
    A: `No. Insurance only covers a comprehensive eye exam and this is a renewal, but the exam is free when you purchase your eyewear with ${
      getTenantDetails().name
    }.`,
  },
  {
    KEY: "14",
    Q: "I still have further questions about Prescription Renewal, who can I call?",
    A: `Our customer service team will be more than happy to help you at <a href="tel:8002644037}">(800) 264-4037</a>.`,
  },
];

export const BEGIN_ONLINE_VISION_TEST_STEPS: string[] = [
  "Have your current eyewear with you.",
  "Ensure you have 5 feet of space between you and your computer or laptop.",
  "If your webcam is independent of your device, secure the webcam directly on top of the monitor.",
  "Enable access to your webcam and microphone by selecting “Allow” when prompted.",
];
