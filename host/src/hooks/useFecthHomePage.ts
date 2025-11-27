import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { useEffect, useState } from "react";
import { GetSOHomePageData } from "@root/host/src/service/common.service";
import { HomePageDTO } from "@/types/home.types";
import { useTranslation } from "react-i18next";

export interface UseHomePageDataProps {
  homePageData: HomePageDTO;
  incomingLanguage: string;
}

export const useFecthHomePageData = ({
  incomingLanguage,
  homePageData,
}: UseHomePageDataProps) => {
  const [incomingLanguageCode, setIncomingLanguageCode] =
    useState<string>(incomingLanguage);
  const { i18n } = useTranslation();
  const [pageData, setPageData] = useState<HomePageDTO>(
    homePageData as HomePageDTO
  );
  const { showSnackBar } = useSnackBar();
  const languageCode =
    typeof window !== "undefined"
      ? (localStorage?.getItem("language") as string)
      : "en";

  const getHomePageData = () => {
    GetSOHomePageData(languageCode)
      .then((res) => {
        setPageData(res.data.Result);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Description
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    if (i18n.language !== incomingLanguageCode) {
      setIncomingLanguageCode(i18n.language);
      getHomePageData();
    }
  }, [i18n.language, incomingLanguageCode]);

  return pageData;
};
