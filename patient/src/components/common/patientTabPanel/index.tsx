import "@root/assets/styles/globals.scss";
import PatientTabPanel from "@/components/common/patientTabPanel/PatientTabPanel";
import { links } from "@/constants/PatientBreadcrumb.constansts";
import dynamic from "next/dynamic";
import { FunctionComponent, useEffect, useState } from "react";
import {
  BreadcrumbLink,
  BreadcrumbProps,
} from "@root/host/src/types/Breadcrumb.types";
import styles from "./PatientTabPanel.module.scss";
import {
  SnackBarProvider,
  useSnackBar,
} from "../../../contexts/Snackbar/SnackbarContext";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { useRouter } from "next/router";
import { PatientDataTabPanelDTO } from "@/types/Patient.types";
import {
  NUMBER_OF_SEARCH_RECORD,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { GetPatientSearchData } from "@root/host/src/service/search.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { AlertColor } from "@mui/material";

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

export default function Home() {
  const router = useRouter();
  const loading = useAxiosLoader();
  const [queryParams, setQueryParams] = useState<PatientDataTabPanelDTO>();
  const [value, setValue] = useState(0);
  const { showSnackBar } = useSnackBar();
  const [breadcrumbPatientData, setBreadcrumbPatientData] =
    useState<string>("");

  const getPatientNameWithId = (id: string) => {
    GetPatientSearchData(id, NUMBER_OF_SEARCH_RECORD)
      .then((res) => {
        if (res.data && res.data.Result && res.data.Result.length > 0) {
          const { FirstName, LastName, Id } = res.data.Result[0];
          setBreadcrumbPatientData(`${FirstName} ${LastName}, ${Id}`);
          setQueryParams({
            id: res.data.Result[0]?.Id,
            FirstName: res.data.Result[0]?.FirstName,
            LastName: res.data.Result[0]?.LastName,
            Dob: res.data.Result[0]?.Dob,
            Email: res.data.Result[0]?.Email,
            PhoneNumber: res.data.Result[0]?.PhoneNumber?.PhoneNumber,
            IsdCode: res.data.Result[0]?.PhoneNumber?.IsdCode,
          });
        }
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    if (router?.query?.id) {
      getPatientNameWithId(router.query?.id as string);
    }
  }, [router?.query?.id]);

  useEffect(() => {
    if (router?.isReady) {
      const newBreadcrumbLink: BreadcrumbLink = {
        label: breadcrumbPatientData,
        href: "/",
      };
      let isValueExists = links.some(
        (link) => link.label === newBreadcrumbLink.label
      );
      if (!isValueExists) {
        links.pop();
        links.push(newBreadcrumbLink);
      }
    }
    if (router.query?.tab_index !== undefined) {
      setValue(Number(router.query?.tab_index));
    }
  }, [router.query, router?.isReady, breadcrumbPatientData]);

  return (
    <SnackBarProvider>
      <BackdropLoader openLoader={loading} />
      <div className={styles.patientMainContainer}>
        {/* Home component from patient */}
        <Breadcrumb links={links} />
        <PatientTabPanel
          patientData={queryParams as PatientDataTabPanelDTO}
          value={value}
          setValue={setValue}
        />
      </div>
    </SnackBarProvider>
  );
}
