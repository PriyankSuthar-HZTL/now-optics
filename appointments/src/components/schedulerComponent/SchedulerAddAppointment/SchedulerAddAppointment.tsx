import AppointmentModal from "../../common/AppointmentsModal/AppointmentModal";
import React, { useContext, useEffect } from "react";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import { AlertColor, Box, Button, Typography } from "@mui/material";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import {
  SchedulerDataItemDTO,
  TabPanelProps,
  PatientDataDTO,
} from "../../../types/appointments.types";
import styles from "./SchedulerAddAppointment.module.scss";
import dynamic from "next/dynamic";
import SchedulerAppointmentDetails from "../SchedulerAppointmentDetails/SchedulerAppointmentDetails";
import SearchPatient from "../../../components/searchPatient/SearchPatient";
import { SchedulerComponentConstants } from "../../../constants/schedulerComponent.constants";
import { PatientDetailsDTO } from "../../../types/addPatientModal.types";
import { SideBarContext } from "../../../context/SideBarStateContext";
import { AddEditAppointmentContext } from "../../../context/AddEditAppointmentContext";
import { getAppointmentById } from "../../../service/appointments.service";
import { useSnackBar } from "../../../context/SnackbarContext";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "../../../../../host/src/constants/common.constants";
import { GetappointmentByIdResultDTO } from "@/types/appointmentsService.types";
import dayjs from "dayjs";
import { ChangeStoreAppReschedulerContext } from "@/context/ChangeStoreAppReschedulerContext";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role={SchedulerComponentConstants.walkinTabPanelRole}
      hidden={value !== index}
      id={`${SchedulerComponentConstants.walkinTabPanelId}-${index}`}
      aria-labelledby={`${SchedulerComponentConstants.walkinTabPanelId}-${index}`}
      {...other}
    >
      {value === index && <Box>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `${SchedulerComponentConstants.walkinTabId}-${index}`,
    "aria-controls": `${SchedulerComponentConstants.walkinTabPanelId}-${index}`,
  };
}

const SchedulerAddAppointment = () => {
  const {
    setIsDoneAddEdit,
    schedulerSlotData: slotInfoData,
    isEdit,
    isReschedule,
    appointmentId,
    openAddEditModal: openAddAppointmentModal,
    setOpenCloseAddEditModal: closeAddAppointmentModal,
    selectedStoreData,
    reservationId,
    deleteReservationHandler,
  } = useContext(AddEditAppointmentContext);
  const { setAppointmentId } = useContext(ChangeStoreAppReschedulerContext);
  const { setSidBarOpen, setChangeStoreOpen } = useContext(SideBarContext);
  const { showSnackBar } = useSnackBar();

  const [value, setTabValue] = React.useState<number>(() => {
    if (isReschedule || isEdit) {
      return SchedulerComponentConstants.appointmentDetailsTabIndex;
    }
    return SchedulerComponentConstants.searchPatientTabIndex;
  });
  const [patientData, setPatientData] = React.useState<PatientDataDTO | null>(
    null
  );

  const [appointmentDetails, setAppointmentDetails] =
    React.useState<GetappointmentByIdResultDTO | null>(null);

  useEffect(() => {
    // Set appointmentDetails and patient details and date time from response getAppointmentById;
    if (
      (isEdit || isReschedule) &&
      !!appointmentId &&
      (value as number) ===
        SchedulerComponentConstants.appointmentDetailsTabIndex
    ) {
      getAppointmentById(String(appointmentId))
        .then((response) => {
          const appointmentData = response?.data?.Result;
          const patientData: PatientDataDTO = {
            patientId: appointmentData?.PatientId,
            patientName: appointmentData?.FormattedPatientName,
            patientAge: appointmentData?.PatientAge,
            patientPhoneNumber: appointmentData?.PhoneNumber,
            createdAtStoreNumber: appointmentData?.Reference,
          };
          setPatientData(patientData);
          setAppointmentDetails(appointmentData);
        })
        .catch((error) => {
          showSnackBar(
            error.response
              ? error.response.data.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appointmentId, isEdit, isReschedule, value]);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    if (!isEdit || !isReschedule) {
      //Allowoing only for add appointment
      if (
        !!reservationId &&
        newValue === SchedulerComponentConstants.searchPatientTabIndex
      ) {
        //Reservation already created,delete it then change the tab to serach patient;
        deleteReservationHandler(() => {
          setPatientData(null);
          setTabValue(newValue);
        });
      } else if (
        !reservationId &&
        !!patientData &&
        newValue === SchedulerComponentConstants.searchPatientTabIndex
      ) {
        setPatientData(null);
        setTabValue(newValue);
      } else {
        showSnackBar(
          SchedulerComponentConstants.SELECT_AN_PATIENT_ERROR,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      }
    }
  };

  const handleSelectPatient = (data: PatientDetailsDTO) => {
    if (!!data) {
      const dob = dayjs(data?.Dob);
      const currentDate = dayjs(slotInfoData?.start);
      const patientAge = currentDate.diff(dob, "year", true);
      const patientData: PatientDataDTO = {
        patientId: data?.Id,
        patientName: `${data?.LastName}, ${data?.FirstName}`,
        patientAge: Math.floor(patientAge),
        patientPhoneNumber: data?.PhoneNumber?.PhoneNumber,
        createdAtStoreNumber: data?.CreatedAtStoreNumber as number,
      };
      setPatientData(patientData);
      setTabValue(SchedulerComponentConstants.appointmentDetailsTabIndex);
    }
  };

  const handleChangeStore = () => {
    if (isEdit || isReschedule) {
      // Set the appointment data to the rescheduleAppointment context.
      setAppointmentId(appointmentDetails?.Id as number);
      setChangeStoreOpen(true); // opening the change store sidebar.
      setSidBarOpen(true);
      closeAddAppointmentModal(false);
      setPatientData(null);
      setAppointmentDetails(null);
      closeAddAppointmentModal(false);
    }
  };

  useEffect(() => {
    if ((isEdit || isReschedule) && openAddAppointmentModal) {
      setTabValue(SchedulerComponentConstants.appointmentDetailsTabIndex);
    }
  }, [isEdit, openAddAppointmentModal, isReschedule]);

  const closeModalHandler = async () => {
    setPatientData(null);
    setAppointmentDetails(null);
    setTabValue(SchedulerComponentConstants.searchPatientTabIndex);
    setIsDoneAddEdit(true);
    closeAddAppointmentModal(false);
  };

  const modalConent = (
    <>
      <Box className={styles.walkInFormWrapper}>
        <Box className={styles.storeInfoWrapper}>
          <Box className={styles.storeNameWrapper}>
            <Typography>
              {SchedulerComponentConstants.storeName}
              {selectedStoreData?.WebDescription}
            </Typography>
          </Box>
          <Box className={styles.storeIdWrapper}>
            <Typography>
              {SchedulerComponentConstants.storeNumber}
              {selectedStoreData?.StoreNumber}
            </Typography>
          </Box>
          <Box className={styles.changeStoreWrapper}>
            {(isEdit || isReschedule) && (
              <Button
                variant="text"
                className={styles.changeStoreButton}
                onClick={handleChangeStore}
              >
                {SchedulerComponentConstants.changeStore}
              </Button>
            )}
          </Box>
        </Box>
        <Box className={styles.walkInAppointmentTabsWrapper}>
          <Box>
            <Tabs
              value={value}
              visibleScrollbar={false}
              className={styles.walkInAppointmentTabs}
              aria-label={
                SchedulerComponentConstants.walkinTabsPanelAriaLabelBy
              }
              TabIndicatorProps={{
                style: { height: "1.5px" },
              }}
              onChange={handleTabChange}
            >
              {!isReschedule && !isEdit && (
                <Tab
                  className={
                    value === SchedulerComponentConstants.searchPatientTabIndex
                      ? styles.walkInAppointmentSelectedTab
                      : styles.walkInAppointmentTab
                  }
                  label={SchedulerComponentConstants.searchPatient}
                  {...a11yProps(
                    SchedulerComponentConstants.searchPatientTabIndex
                  )}
                  value={SchedulerComponentConstants.searchPatientTabIndex}
                />
              )}
              <Tab
                className={
                  value ===
                  SchedulerComponentConstants.appointmentDetailsTabIndex
                    ? styles.walkInAppointmentSelectedTab
                    : styles.walkInAppointmentTab
                }
                label={SchedulerComponentConstants.appointmentDetails}
                {...a11yProps(
                  SchedulerComponentConstants.appointmentDetailsTabIndex
                )}
                value={SchedulerComponentConstants.appointmentDetailsTabIndex}
              />
            </Tabs>
          </Box>

          {!isReschedule && !isEdit && (
            <TabPanel
              value={value}
              index={SchedulerComponentConstants.searchPatientTabIndex}
            >
              <Box className={styles.searchPatientTabPanelWrapper}>
                <SearchPatient
                  handleSelectPatient={handleSelectPatient}
                  date={slotInfoData?.start as Date}
                />
              </Box>
            </TabPanel>
          )}

          <TabPanel
            value={value}
            index={SchedulerComponentConstants.appointmentDetailsTabIndex}
          >
            <Box className={styles.appointmentDetailsTabPanelWrapper}>
              <SchedulerAppointmentDetails
                slotInfoData={slotInfoData as SchedulerDataItemDTO}
                patientData={patientData as PatientDataDTO}
                closeModal={closeModalHandler}
                isEdit={!!isEdit}
                isReschedule={isReschedule as boolean}
                appointmentDetails={
                  appointmentDetails as GetappointmentByIdResultDTO
                }
                selectedStoreId={selectedStoreData?.Id as number}
              />
            </Box>
          </TabPanel>
        </Box>
      </Box>
    </>
  );

  return (
    <AppointmentModal
      open={openAddAppointmentModal}
      handleClose={closeModalHandler}
      modalHeading={
        isEdit
          ? SchedulerComponentConstants.EDIT_APPOINTMENT
          : isReschedule
          ? SchedulerComponentConstants.RESCHEDULE_APPOINTMENT
          : SchedulerComponentConstants.SCHEDULE_WALK_IN_APPOINTMENT
      }
      modalConent={modalConent}
      footerContent={null}
      customClass={styles.addAppointmentModal}
    />
  );
};

export default SchedulerAddAppointment;
