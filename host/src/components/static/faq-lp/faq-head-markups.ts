import { ITenantDetailsInCookies } from "@root/host/src/types/tenant.types";

export const FaqHeadMarkups = (
  tenantDetails: ITenantDetailsInCookies,
  origin: string
) => `
[
  {
    "@context": "http://schema.org",
    "@type": "QAPage",
    "mainEntity": {
      "@type": "Question",
      "name": "Where are you located?",
      "text": "Where are you located?",
      "answerCount": 1,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "${tenantDetails.name} is rapidly expanding! Please check our location page or contact us directly at (877) 518-5788 for additional information about our store locations including hours of operation and booking an eye exam.",
        "url": "${origin}/faq/"
      }
    }
  },
  {
    "@context": "http://schema.org",
    "@type": "QAPage",
    "mainEntity": {
      "@type": "Question",
      "name": "What forms of payment do you accept?",
      "text": "What forms of payment do you accept?",
      "answerCount": 2,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "In-store we accept credit cards, debit cards,cash, checks, Apple Pay, CareCredit, FSA/HSA and most vision insurance. We also provide financing and buy now, pay later options in-store. Online, we accept credit cards and debit cards.",
        "url": "${origin}/faq/"
      }
    }
  },
  {
    "@context": "http://schema.org",
    "@type": "QAPage",
    "mainEntity": {
      "@type": "Question",
      "name": "Can I bring a prescription from another doctor and just purchase the glasses from you?",
      "text": "Can I bring a prescription from another doctor and just purchase the glasses from you?",
      "answerCount": 3,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. You can use your prescription from another doctor at ${tenantDetails.name} as long as your prescription is valid. Our specialists can help you complete your order accordingly.",
        "url": "${origin}/faq/"
      }
    }
  },
  {
    "@context": "http://schema.org",
    "@type": "QAPage",
    "mainEntity": {
      "@type": "Question",
      "name": "Can I bring in my own frames and just purchase the lenses?",
      "text": "Can I bring in my own frames and just purchase the lenses?",
      "answerCount": 4,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We can use your own frame to mount new lenses provided that we inspect the frame condition to ensure that we can supply new lenses.",
        "url": "${origin}/faq/"
      }
    }
  },
  {
    "@context": "http://schema.org",
    "@type": "QAPage",
    "mainEntity": {
      "@type": "Question",
      "name": "Do you carry designer frames?",
      "text": "Do you carry designer frames?",
      "answerCount": 5,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We carry designer frames, brands vary by location. Please visit your local store if you're searching for a specific brand. With our large selection of more than 1,500 frames, you're sure to find a frame that fits your style.",
        "url": "${origin}/faq/"
      }
    }
  },
  {
    "@context": "http://schema.org",
    "@type": "QAPage",
    "mainEntity": {
      "@type": "Question",
      "name": "How do I clean my glasses?",
      "text": "How do I clean my glasses?",
      "answerCount": 6,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Start by holding the frames under a faucet of warm water. Get your fingers soapy and GENTLY rub the lenses and the frame. This will remove grease and dirt without scratching the lenses. Next, gently dab your lenses with a clean soft cloth until dry. Rubbing dry lenses vigorously can easily scratch them, so be careful. You can also purchase a lens cleaning kit at ${tenantDetails.name}.",
        "url": "${origin}/faq/"
      }
    }
  },
  {
    "@context": "http://schema.org",
    "@type": "QAPage",
    "mainEntity": {
      "@type": "Question",
      "name": "Which frame shape is best for my face shape?",
      "text": "Which frame shape is best for my face shape?",
      "answerCount": 7,      
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The simple rule is to select a pair of frames that serves as a contrast to your face shape and the size of the frame is scaled to fit your face. For a square face, choose oval or round frames to soften the jawline, rimless or semi-rimless are great options too. For a round or oval face shape, select frames that are angular shaped such as square, rectangular, or cat-eye to help provide more definition. If you have a heart-shaped face, select frames with a narrow, bottom-heavy frame, round or square with rounded edges, cat-eye works too. In the end, the best tip is to try everything and wear what makes you feel good. You might surprise yourself.",
        "url": "${origin}/faq/"
      }
    }
  },
  {
    "@context": "http://schema.org",
    "@type": "QAPage",
    "mainEntity": {
      "@type": "Question",
      "name": "How do I adjust my frames?",
      "text": "How do I adjust my frames?",
      "answerCount": 8,         
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We can adjust and clean your frames for free in-store. Visit us at your convenience. If you don't have a local store nearby, you can adjust your eyewear by yourself with these easy instructions.
If your glasses are sitting too low on your nose:
For Wireframe glasses: Use your thumbs to push your nose pads closer together until they fit snugly against the sides of your nose.
For Plastic/Acetate glasses: Run warm water for 30 seconds over the part of your frame you want to bend in order to soften it. Next, bend inward at the bridge, the hinges or the bend of your temple arms to make the frame fit more snugly to your face.
If your glasses are pinching your nose:
For Wireframe glasses: Use your thumbs to spread the nose pads out until they fit comfortably.
For Plastic/Acetate glasses: Run warm tap water over your glasses until they are pliable (this should take about 30 seconds) and then bend the nose piece outward slowly until it fits comfortably on the bridge of your nose.",
        "url": "${origin}/faq/"
      }
    }
  },
  {
    "@context": "http://schema.org",
    "@type": "QAPage",
    "mainEntity": {
      "@type": "Question",
      "name": "What is my PD (Pupillary Distance)?",
      "text": "What is my PD (Pupillary Distance)?",
      "answerCount": 9,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Your pupillary distance or PD is the distance between the centers of your pupils. It determines where you look through the lens of your glasses.",
        "url": "${origin}/faq/"
      }
    }
  },
  {
    "@context": "http://schema.org",
    "@type": "QAPage",
    "mainEntity": {
      "@type": "Question",
      "name": "How do I order glasses online?",
      "text": "How do I order glasses online?",
      "answerCount": 10,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Shopping on stantonoptical.com is easy with the help of our live eye care specialist online. To place an online order you will need your up-to-date prescription (check the expiration date on your prescription), pupillary distance (PD), and your credit card information.",
        "url": "${origin}/faq/"
      }
    }
  },
  {
    "@context": "http://schema.org",
    "@type": "QAPage",
    "mainEntity": {
      "@type": "Question",
      "name": "Can I order contacts online?",
      "text": "Can I order contacts online?",
      "answerCount": 11,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, we sell contacts online and in-store. Get 20% off when you buy 3 or more boxes.",
        "url": "${origin}/faq/"
      }
    }
  },
  {
    "@context": "http://schema.org",
    "@type": "QAPage",
    "mainEntity": {
      "@type": "Question",
      "name": "Is the eye exam really free?",
      "text": "Is the eye exam really free?",
      "answerCount": 12,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, the eye exam is free* with the purchase of glasses. A contact lens exam typically costs $99 ($109 in AR, AK, OK)** and includes prescriptions for both contacts and glasses, and a free pair of trial lenses. *In-store, you will be charged for the cost of the eye exam, but will receive a credit against the value and/or BOGO 2 pair offers equal to the lesser of the cost of the eye exam or $59 ($89 AK). **Exam pricing may vary by state, contact us or visit the store for more details.",
        "url": "${origin}/faq/"
      }
    }
  },
  {
    "@context": "http://schema.org",
    "@type": "QAPage",
    "mainEntity": {
      "@type": "Question",
      "name": "Do you have a loyalty program?",
      "text": "Do you have a loyalty program?",
      "answerCount": 13,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, we have two loyalty clubs available in-store. The Frame Club is available when you purchases glasses in-store. For a $49 membership fee, you will receive four free frames to be redeemed over the next year. You can also transfer your frames to friends and family. Plus, receive 50% off lenses (including coatings and add ons).
The Contacts Club is available when you purchase a contact lens exam in-store. For a $20 membership fee, you will receive next year's contact lens exam for free (a $99 value)*, 20% off your annual contact lens supply, and 50% off frames and lenses (including coatings and add ons).",
        "url": "${origin}/faq/"
      }
    }
  },
  {
    "@context": "http://schema.org",
    "@type": "QAPage",
    "mainEntity": {
      "@type": "Question",
      "name": "How much does an eye exam cost?",
      "text": "How much does an eye exam cost?",
      "answerCount": 14,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The eye exam is free with the purchase of glasses. Without insurance or eyeglass purchase, the cost of the eye exam is $59 ($89 in AK). A contact lens exam typically costs $99 ($109 in AK, AR and OK)* and includes prescriptions for both contacts and glasses, and a free pair of trial lenses. *Exam pricing may vary by state, visit or call your local store for more details. Eye exams are provided by independent doctors of optometry or ophthalmology. ${tenantDetails.name}� does not perform eye exams.",
        "url": "${origin}/faq/"
      }
    }
  },
  {
    "@context": "http://schema.org",
    "@type": "QAPage",
    "mainEntity": {
      "@type": "Question",
      "name": "How much does a contact lens exam cost?",
      "text": "How much does a contact lens exam cost?",
      "answerCount": 15,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A contact lens exam typically costs $99 ($109 in AK, AR and OK)* and includes prescriptions for both contacts and glasses, and a free pair of trial lenses. *Exam pricing may vary by state, visit or call your local store for more details. Eye exams are provided by independent doctors of optometry or ophthalmology. ${tenantDetails.name}� does not perform eye exams.",
        "url": "${origin}/faq/"
      }
    }
  },
  {
    "@context": "http://schema.org",
    "@type": "QAPage",
    "mainEntity": {
      "@type": "Question",
      "name": "What does my eye exam include?",
      "text": "What does my eye exam include?",
      "answerCount": 16,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "There are two parts to the exam. The prescreening tests provide the doctor with a comprehensive assessment of your vision health and screens for more serious eye conditions, and your Acuities and Refraction exam that measures for your eyeglass and/or contact lens prescription. The following tests are included in your prescreening: Autorefraction, Keratometry, Tonometry, Retinal Evaluation Visual Fields, Acuities & Refraction.",
        "url": "${origin}/faq/"
      }
    }
  },
  {
    "@context": "http://schema.org",
    "@type": "QAPage",
    "mainEntity": {
      "@type": "Question",
      "name": "What should I bring to my eye exam?",
      "text": "What should I bring to my eye exam?",
      "answerCount": 17,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "There are three things you should bring to your eye exam: 1. Your current eyewear (glasses or contacts) 2. Your current prescription (if you have it) 3. Insurance card (if applicable).",
        "url": "${origin}/faq/"
      }
    }
  },
  {
    "@context": "http://schema.org",
    "@type": "QAPage",
    "mainEntity": {
      "@type": "Question",
      "name": "How long does it take for an eye exam?",
      "text": "How long does it take for an eye exam?",
      "answerCount": 18,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The overall eye exam, including your pre-test, takes approximately 25 minutes.",
        "url": "${origin}/faq/"
      }
    }
  },
  {
    "@context": "http://schema.org",
    "@type": "QAPage",
    "mainEntity": {
      "@type": "Question",
      "name": "Is Prescription Renewal a real eye exam?",
      "text": "Is Prescription Renewal a real eye exam?",
      "answerCount": 19,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We provide you with a real vision test to check if your vision has changed from your current prescription. Your results from the vision test are reviewed by a certified and licensed doctor in your state who will renew your prescription if all looks good.
Prescription Renewal is not a comprehensive eye exam and cannot check the health of your eyes. If we find your vision has changed, we will refer you for a comprehensive eye exam at one of our nearby locations.",
        "url": "${origin}/faq/"
      }
    }
  },
  {
    "@context": "http://schema.org",
    "@type": "QAPage",
    "mainEntity": {
      "@type": "Question",
      "name": "I can still see out of my current eyewear, but my prescription expired. Can you help?",
      "text": "I can still see out of my current eyewear, but my prescription expired. Can you help?",
      "answerCount": 20,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, that's exactly what we do. Our independent eye doctors will review your results and renew your prescription for you if all looks good so you can buy your new contacts or glasses right away.",
        "url": "${origin}/faq/"
      }
    }
  },
{
    "@context": "http://schema.org",
    "@type": "QAPage",
    "mainEntity": {
      "@type": "Question",
      "name": "What is a hybrid or telehealth eye exam?",
      "text": "What is a hybrid or telehealth eye exam?",
      "answerCount": 21,
      "acceptedAnswer": { 
        "@type": "Answer",
        "text": "It is the same eye exam you would receive with an Optometrist, the only difference is the no doctor-to-patient contact.",
        "url": "${origin}/faq/"
      }
    }
  },
  {
    "@context": "http://schema.org",
    "@type": "QAPage",
    "mainEntity": {
      "@type": "Question",
      "name": "Is Prescription Renewal the same thing as a comprehensive eye exam?",
      "text": "Is Prescription Renewal the same thing as a comprehensive eye exam?",
      "answerCount": 22,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Prescription Renewal only checks how well you see, and does not provide a full examination of your vision health.",
        "url": "${origin}/faq/"
      }
    }
  },
  {
    "@context": "http://schema.org",
    "@type": "QAPage",
    "mainEntity": {
      "@type": "Question",
      "name": "What do I need to renew my prescription?",
      "text": "What do I need to renew my prescription?",
      "answerCount": 23,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You will need internet access, 6 feet of space, and a desktop or laptop computer with a webcam and microphone. Make sure to be in a well-lit, quiet area. You will also need to wear your current eyewear and have your current doctor�s signed prescription handy. No head or face coverings.",
        "url": "${origin}/faq/"
      }
    }
  }
]
`;
