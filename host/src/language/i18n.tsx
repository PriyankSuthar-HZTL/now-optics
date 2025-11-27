import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
// TODO in future
// import Backend from 'i18next-http-backend';

import translationEN from "../../public/locales/en/translation.json";
import translationDE from "../../public/locales/de/translation.json";
import { getTenantDetails } from "../utils/tenant.utils";

const resources = {
  en: {
    translation: translationEN,
  },
  de: {
    translation: translationDE,
  },
};

i18n
  // .use(Backend) // TODO in future
  .use(LanguageDetector)
  .use(initReactI18next)
  .use({
    type: "postProcessor",
    name: "brandReplacer",
    process(value: any) {
      if (typeof value === "string") {
        return value.replaceAll("###BRAND_NAME###", getTenantDetails().name);
      }
      return value;
    },
  })
  .init({
    resources,
    fallbackLng: "en",
    debug: true,
    lng: "en",
    interpolation: {
      escapeValue: false,
    },
    postProcess: ["brandReplacer"],
  });

export default i18n;
