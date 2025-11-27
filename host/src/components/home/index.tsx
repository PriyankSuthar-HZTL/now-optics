import { SnackBarProvider } from "../../contexts/Snackbar/SnackbarContext";
import { useEffect } from "react";
import { useRouter } from "next/router";
import { HomePageDTO } from "@/types/home.types";
import i18n from "@root/host/src/language/i18n";
import HomePage from "./homePage";

export default function Home({
  homePageData,
  apiFailed,
  incomingLang
}: {
  homePageData: HomePageDTO;
  apiFailed?: boolean;
  incomingLang: string;
}) {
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

  return (
    <SnackBarProvider>
      <HomePage homePageData={homePageData} incomingLanguage={incomingLang} />
    </SnackBarProvider>
  );
}
