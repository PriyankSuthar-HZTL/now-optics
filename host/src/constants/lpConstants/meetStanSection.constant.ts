import { Section } from "@/types/home.types";
import { getTenantDetails } from "@/utils/tenant.utils";

const BASE_IMAGE_URL = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

const meetStanEs: Section = {
  Type: "MeetStanSection",
  Heading: "Este Es Stan",
  SubHeading: "",
  Description: `Los pingüinos, conocidos por su apariencia elegante, sus fuertes lazos familiares y su forma aerodinámica, reflejan como ${
    getTenantDetails().name
  } se dedica a ofrecer cuidado de la vista excepcional, contando con un proceso rápido y simple de adquirir nuevas gafas con receta.`,
  Images: [
    {
      ImageUrl:
        BASE_IMAGE_URL +
        "transform/6f4da834-2fe0-40b4-b2ca-91cc752d2032/WEB_SO_HomePage_Meet-STAN",
      IsMobileOnly: false,
      AltText: "",
    },
  ],
  AnchorUrl: "",
  AnchorText: "",
  Products: [],
  Disclaimer: "",
  DisclaimerBtn: null,
};

const meetStanEn: Section = {
  Type: "MeetStanSection",
  Heading: "Meet Stan",
  SubHeading: "",
  Description: `Penguins, known for their stylish appearance, strong family bonds and streamlined design, mirror ${
    getTenantDetails().name
  }'s dedication to providing exceptional eye care and making the process of getting new prescription eyewear quick and easy.`,
  Images: [
    {
      ImageUrl:
        BASE_IMAGE_URL +
        "transform/6f4da834-2fe0-40b4-b2ca-91cc752d2032/WEB_SO_HomePage_Meet-STAN",
      IsMobileOnly: false,
      AltText: "",
    },
  ],
  AnchorUrl: "",
  AnchorText: "",
  Products: [],
  Disclaimer: "",
  DisclaimerBtn: null,
};

export default function (lang: string) {
  return lang === "en" ? meetStanEn : meetStanEs;
}
