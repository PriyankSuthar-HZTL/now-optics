import { Box, Container, Typography, Button, AlertColor } from "@mui/material";
import SchedulerComponent from "../schedulerComponent/SchedulerComponent";
import styles from "./Appointments.module.scss";
import { AppointmentsConstants } from "../../constants/appointments.constants";
import AppointmentsDetails from "../appointmentsDetails/AppointmentsDetails";
import { BreadcrumbProps } from "../../../../host/src/types/Breadcrumb.types";

import dynamic from "next/dynamic";
import {
  FunctionComponent,
  useContext,
  useEffect,
  useState,
} from "react";
import { SnackBarProvider, useSnackBar } from "../../context/SnackbarContext";
import dayjs, { Dayjs } from "dayjs";
import SideBarContextProvider, {
  SideBarContext,
} from "../../context/SideBarStateContext";
import useAxiosLoader from "../../hooks/useAxiosLoader";
import { AddEditAppointmentContextProvider } from "../../context/AddEditAppointmentContext";
import ReschedulerComponent from "../schedulerComponent/ReschedulerComponent";
import { ChangeStoreAppReschedulerContextProvider } from "../../context/ChangeStoreAppReschedulerContext";

import { useRouter } from "next/router";
import {
  GetUserStoreDetails,
  GeStoresByStoreNumber,
} from "../../service/appointments.service";
import { GetStoresByStoreNumberResultDTO } from "@/types/appointmentsService.types";
import { STORE_ERROR_MESSAGE } from "../../../../host/src/constants/store.constants";
import {
  AppEvents,
  DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
} from "../../../../host/src/constants/common.constants";
import { CutPasteAppointmentContextProvider } from "@/context/CutPasteAppointmentContext";
import { SchedulerStoreSelectActionTypeDTO } from "../../../../host/src/types/SideBar.types";
import { AppointmentsSetupDataContextProvider } from "@/context/AppointmentsSetupDataContext";
import { Permission } from "@/constants/appointments-permission.constants";
import usePermission from "../../../../host/src/hooks/usePermission";
import { GetPermissionConfig } from "../../../../host/src/config/permissionConfig";
import { useAppSelector } from "../../../../host/src/store/useStore";

import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import useCurrentDateTime from "@/hooks/useCurrentDateTime";
dayjs.extend(utc);
dayjs.extend(timezone);

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as React.FunctionComponent<BreadcrumbProps>;
import { timezoneConverter } from "../../../../host/src/utils/timezone.utils";

function Appointments() {
  usePermission({
    PAGE: [Permission.GET_POS_APPOINTMENTS],
    TABS: [],
  });
  const [open, setOpen] = useState<boolean>(false);
  const [schedulerDate, setSchedulerDate] = useState<Dayjs | null>(null);

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const { showSnackBar } = useSnackBar();
  const {
    storeData,
    setStoreData,
    resetContext: resSetSideBarContext,
    changeStoreSelecteCallBack,
  } = useContext(SideBarContext);

  const router = useRouter();

  const { convertDateTimeToStoreTimeZone } = useCurrentDateTime();

  useEffect(() => {
    // if store openning date is in the future set the secheduler start date to store opening date
    if (storeData) {
      let storeOpeningDate = dayjs.tz(
        storeData?.StoreOpeningDateTime,
        timezoneConverter(storeData?.TimeZoneCode)
      );

      let currentDateTime = convertDateTimeToStoreTimeZone(dayjs());
      if (storeOpeningDate.isAfter(currentDateTime, "day")) {
        setSchedulerDate(storeOpeningDate);
      } else {
        let currentDateTime = convertDateTimeToStoreTimeZone(dayjs());
        if (!schedulerDate) {
          setSchedulerDate(currentDateTime);
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storeData, convertDateTimeToStoreTimeZone]);

  const getStoreDetailsById = (storeId: string) => {
    if (storeId) {
      GetUserStoreDetails(storeId, dayjs().format(DATE_FORMAT))
        .then(({ data }) => {
          resSetSideBarContext();
          setStoreData(data?.Result);
          localStorage.setItem("selectedStore", JSON.stringify(data?.Result));
          window.dispatchEvent(new Event(AppEvents.STORE_CHANGE));
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err.response?.data?.Error?.Description
              : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  //Example query params string from five 9 =>  ?store_number=0027&cust_ph=9911489970&call_id=300000006182363
  useEffect(() => {
    //First fetch store id and then get store deatils.
    if (
      !!router?.query &&
      !!router?.query?.store_number &&
      !!router?.query?.cust_ph &&
      !!router?.query?.call_id
    ) {
      const storeNumberToset = router?.query?.store_number;
      GeStoresByStoreNumber(storeNumberToset as string)
        .then(({ data }) => {
          const storesArray = data?.Result;
          const foundStore = storesArray?.find(
            (item: GetStoresByStoreNumberResultDTO) => {
              return item.Code === storeNumberToset;
            }
          );
          if (!!foundStore) {
            getStoreDetailsById(String(foundStore?.Id));
          }
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Description
              : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else if (
      !!router?.query &&
      !!router?.query?.actionType &&
      !!router?.query.storeIdToLoad
    ) {
      // Book an appointment redirect.
      GetUserStoreDetails(
        String(router?.query?.storeIdToLoad),
        dayjs().format(DATE_FORMAT)
      )
        .then(({ data }) => {
          // set the store data to sidebar context.
          changeStoreSelecteCallBack(
            data?.Result,
            router?.query?.actionType as SchedulerStoreSelectActionTypeDTO
          );
          // Remove the query params;
          const { pathname, query } = router;
          delete router?.query?.actionType;
          delete router?.query?.storeIdToLoad;
          router.replace({ pathname, query }, undefined, { shallow: true });
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err.response?.data?.Error?.Description
              : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.query]);

  const [getAppointmentDaySummaryPermisison] = useAppSelector((state: any) =>
    GetPermissionConfig({
      ...state,
      permissionName: [Permission.GET_APPOINTMENTS_DAY_SUMMARY],
    })
  ) as boolean[];

  return (
    <div className={styles.appointmentsPage}>
      <Box className={styles.appointmentsBreadcrumbsWrapper}>
        <Breadcrumb
          key={"appointment-breadCrumb"}
          links={AppointmentsConstants.LINKS}
        ></Breadcrumb>
      </Box>
      <Container className={styles.appointmentsWrapper}>
        {schedulerDate?.isValid() ? (
          <>
            <Box className={styles.appointmentsheadingWrapper}>
              <Typography
                variant="h2"
                gutterBottom
                className="iris_table_heading"
              >
                {AppointmentsConstants.APPOINTMENTS}
              </Typography>
              {getAppointmentDaySummaryPermisison ? (
                <>
                  <Button
                    className={styles.seeDetailsButton}
                    onClick={handleOpen}
                  >
                    {AppointmentsConstants.SEE_DETAILS}
                  </Button>
                </>
              ) : (
                <></>
              )}
            </Box>
            <Box>
              <SchedulerComponent
                date={schedulerDate as Dayjs}
                setDate={
                  setSchedulerDate as React.Dispatch<
                    React.SetStateAction<Dayjs>
                  >
                }
              />
            </Box>
            <AppointmentsDetails
              open={open}
              handleClose={handleClose}
              date={dayjs(schedulerDate)}
            />
            <ReschedulerComponent dateProvided={schedulerDate} />
          </>
        ) : (
          <></>
        )}
      </Container>
    </div>
  );
}

const AppointmentsWrapper = () => {
  const loading = useAxiosLoader();
  return (
    <>
      <BackdropLoader openLoader={loading} />
      <SnackBarProvider>
        <AppointmentsSetupDataContextProvider>
          <SideBarContextProvider>
            <AddEditAppointmentContextProvider>
              <ChangeStoreAppReschedulerContextProvider>
                <CutPasteAppointmentContextProvider>
                  <Appointments />
                </CutPasteAppointmentContextProvider>
              </ChangeStoreAppReschedulerContextProvider>
            </AddEditAppointmentContextProvider>
          </SideBarContextProvider>
        </AppointmentsSetupDataContextProvider>
      </SnackBarProvider>
    </>
  );
};

export default AppointmentsWrapper;
