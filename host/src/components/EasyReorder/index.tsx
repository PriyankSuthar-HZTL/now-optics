import { SnackBarProvider } from "../../contexts/Snackbar/SnackbarContext";
import { useEffect } from "react";
import useAxiosLoader from "../../hooks/useAxiosLoader";
import { useRouter } from "next/router";
import BackdropLoader from "../backdrop_loader/BackdropLoader";
import i18n from "@root/host/src/language/i18n";
import EasyReorder, { EasyReorderProps } from "./EasyReorder";

export default function EasyReorderWrapper({
  apiFailed,
  language,
  contacts,
  allEyeHealth,
  faqData,
  homePageData,
}: {
  apiFailed?: boolean;
} & EasyReorderProps) {
  const languageCode =
    typeof window !== "undefined"
      ? (localStorage?.getItem("language") as string)
      : "en";
  const router = useRouter();
  useEffect(() => {
    if (apiFailed) router.push("/404");
  }, [apiFailed]);

  useEffect(() => {
    i18n.changeLanguage(languageCode ? languageCode : "en");
  }, [languageCode]);

  const loading = useAxiosLoader();

  return (
    <SnackBarProvider>
      <BackdropLoader openLoader={loading} />
      <EasyReorder
        language={language}
        contacts={contacts}
        allEyeHealth={allEyeHealth}
        faqData={faqData}
        homePageData={homePageData}
      />
    </SnackBarProvider>
  );
}
