import { SnackBarProvider } from "../../contexts/Snackbar/SnackbarContext";
import { useEffect, useState } from "react";
import useAxiosLoader from "../../hooks/useAxiosLoader";
import BackdropLoader from "../backdrop_loader/BackdropLoader";
import i18n from "@root/host/src/language/i18n";
import GenericLandingPage, {
  GenericLandingPageProps,
} from "./GenericLandingPage";
import { useTranslation } from "react-i18next";
import dryEyeScreeningConstant from "@/constants/lpConstants/dryEyeScreening.constant";

export const useDryEyeContent = ({
  language: incomingLanguage,
  content,
}: GenericLandingPageProps) => {
  const [incomingLanguageCode, setIncomingLanguageCode] =
    useState<string>(incomingLanguage);
  const { i18n } = useTranslation();
  const [contentValue, setContentValue] = useState<typeof content>(content);

  useEffect(() => {
    if (i18n.language !== incomingLanguageCode) {
      setIncomingLanguageCode(i18n.language);
      setContentValue(dryEyeScreeningConstant.page(i18n.language));
    }
  }, [i18n.language, incomingLanguageCode]);

  return { incomingLanguageCode, contentValue };
};

export default function GenericLandingPageWrapper({
  language,
  content,
}: GenericLandingPageProps) {
  const languageCode =
    typeof window !== "undefined"
      ? (localStorage?.getItem("language") as string)
      : "en";
  const { incomingLanguageCode, contentValue } = useDryEyeContent({
    language,
    content,
  });

  useEffect(() => {
    i18n.changeLanguage(languageCode ? languageCode : "en");
  }, [languageCode]);

  const loading = useAxiosLoader();

  return (
    <SnackBarProvider>
      <BackdropLoader openLoader={loading} />
      <GenericLandingPage
        language={incomingLanguageCode}
        content={contentValue}
      />
    </SnackBarProvider>
  );
}
