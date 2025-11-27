import React, { useCallback, useContext, useEffect, useState } from "react";
import {
  Scheduler,
  DayView,
  SchedulerFooterProps,
  SchedulerHeaderProps,
} from "@progress/kendo-react-scheduler";

import { AlertColor, Box, Button, Typography } from "@mui/material";
import SchedulerTabs from "../schedulerTabs/SchedulerTabs";
import { SchedulerComponentConstants } from "../../constants/schedulerComponent.constants";
import styles from "./ReschedulerComponent.module.scss";
import {
  SchdeulerResourcesDTO,
  SchdeulerResourceDataType,
  SchedulerDataItemDTO,
  SchedulerOrientation,
  StoreDataDTO,
  SchedulerSetupDTO,
} from "../../types/appointments.types";
import { SchedulerCustomItem } from "./schedulerCustomItem/SchedulerCustomItem";
import { SchedulerCustomItemConstants } from "../../constants/schedulerCustomItem.constants";
import dayjs, { Dayjs } from "dayjs";
import CustomDatePicker from "../common/CustomDatePicker/CustomDatePicker";
import dynamic from "next/dynamic";
import { Props } from "../../../../host/src/components/sidebar/SideBar";
import { SideBarContext } from "../../context/SideBarStateContext";
import { useSnackBar } from "../../context/SnackbarContext";
import {
  AppointmentDetailDTO,
  AppointmentsResultDTO,
  ExamRoomDTO,
  ReservationDataDTO,
  TimeSlot,
} from "../../types/appointmentsService.types";
import { getAllAppointmentsForDate } from "../../service/appointments.service";
import {
  APPOINTMENT_SELECT_STORE_ACTION,
  DATE_FORMAT,
  DOCTOR_SCHEDULER_API_DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
} from "../../../../host/src/constants/common.constants";
import getUniqueId from "../../utils/commonUtils";
import { ERROR_MESSAGE } from "../../../../host/src/constants/auth.constants";
import { AddEditAppointmentContext } from "../../context/AddEditAppointmentContext";
import AppointmentModal from "../common/AppointmentsModal/AppointmentModal";
import { ChangeStoreAppReschedulerContext } from "@/context/ChangeStoreAppReschedulerContext";
import { PendingRescheduleConstants } from "@/constants/pendingReschedule.constants";
import useCurrentDateTime from "@/hooks/useCurrentDateTime";
import { timezoneConverter } from "../../../../host/src/utils/timezone.utils";

const SideBar = dynamic(() => import("host/SideBar"), {
  ssr: false,
}) as React.FunctionComponent<Props>;

const initialResources: SchdeulerResourcesDTO = [
  {
    name: "Exam Rooms",
    data: [],
    field: "examRoom",
    valueField: "examRoomId",
    textField: "examRoomTitle",
    colorField: "color",
  },
];

const initialItemData: SchedulerDataItemDTO = {
  id: null,
  start: "",
  startTimezone: "",
  end: "",
  endTimezone: "",
  isAllDay: false,
  title: "",
  description: "",
  recurrenceRule: null,
  recurrenceId: null,
  recurrenceExceptions: null,
  availability: "",
  examRoom: null,
  hasSpecialNeeds: false,
  examType: "",
  appointmentStatus: "",
  appointmentStatusId: null,
  // indicators key for marking slots
  isReservation: false,
  isTimePassed: false,
  isDummySlot: false,
  laneId: "",
  isMaximumDoubleBookingLeft: false,
  slotIntervalTime: 0,
  schedulerStartTime: null,
  schedulerEndTime: null,
  isOnlySlotSelection: true,

  patientId: null,
  appointmentStatusCategoryId: null,
  appointmentStatusCategoryCode: null,
  isNonEyeExamType: false,
  appointmentTypeId: null,
  backgroundColor: "",
  onSiteDoctorRequired: false,
  associatedWithStoreId: null,
  addPastAppointmentUpto: "",
  editPastAppointmentUpto: "",
  currentTimeAsPerServer: "",
  pastDateTimeValueAllowed: "",
  notes: "",
};

export interface ReschedulerComponentPropsDTO {
  dateProvided: Dayjs;
}

const ReschedulerComponent = (props: ReschedulerComponentPropsDTO) => {
  const { dateProvided } = props;

  const { convertDateTimeToStoreTimeZone } = useCurrentDateTime();

  const [date, setDate] = useState<Dayjs>(() => {
    if (!!dateProvided) {
      return dateProvided;
    }
    return convertDateTimeToStoreTimeZone(dayjs());
  });

  //Initalize the rescheduler context.
  const [data, setData] = useState<SchedulerDataItemDTO[]>([]);
  const [filteredData, setfilteredData] = useState<SchedulerDataItemDTO[]>([]);

  // regarding Scheduler date time zone setup;
  const [schedulerDate, setSchdeulerDate] = useState<Date>(new Date());

  const [tabIndexValue, setTabIndexValue] = React.useState<number>(
    SchedulerComponentConstants.FULL_DAY
  );
  const [shifTiming, setShifTiming] = useState({
    startTime: SchedulerComponentConstants.startTime,
    endTime: SchedulerComponentConstants.endTime,
  });
  const [countOfAppointmentsInOneRow, setCountOfAppointmentsInOneRow] =
    useState<number | null>(null);
  const [schedulerSetupData, setSchedulerSetupData] =
    useState<SchedulerSetupDTO>({
      startTime: SchedulerComponentConstants.startTime,
      endTime: SchedulerComponentConstants.endTime,
      slotInterval: 15,
      serverDateTime: dayjs(new Date()),
    });

  const {
    isSlotSelected,
    appointmentId,
    selectedStoreData,
    schedulerSlotData,
    reSetContext,
    openRescheduleModal,
    setOpenCloseRescheduleModal,
    actionType,
  } = useContext(ChangeStoreAppReschedulerContext);

  //Dynamic resources based on exam rooms number and name
  const [resources, setResources] = useState<SchdeulerResourcesDTO>([]);
  const { showSnackBar } = useSnackBar();
  const { storeData } = useContext(SideBarContext);

  const { setSidBarOpen, setChangeStoreOpen } = useContext(SideBarContext);
  const {
    setAppointmentId,
    setSchedulerSlotData,
    setOpenCloseAddEditModal,
    setIsReschedule,
    setSelectedStoreData,
  } = useContext(AddEditAppointmentContext);

  //   data mapping
  const dataMapping = (data: AppointmentsResultDTO) => {
    const {
      ExamRoomData,
      StartTime,
      EndTime,
      CurrentDateTimeAsPerStore,
      TimeSlotInterval,
      StoreId,
      AddPastAppointmentUpto,
      EditPastAppointmentUpto,
    } = data;

    const tempResources = [...initialResources];
    const schedulerItems: SchedulerDataItemDTO[] = [];
    let totalCountOfAppointments = 0;

    const presentDateTimeAsPerServer = dayjs(
      new Date(CurrentDateTimeAsPerStore)
    );
    const pastDateTimeAllowedValue = dayjs(new Date(CurrentDateTimeAsPerStore))
      ?.subtract(Number(AddPastAppointmentUpto), "hour")
      .format();
    if (!!ExamRoomData.length) {
      const resourceArr: SchdeulerResourceDataType[] = [];
      ExamRoomData.forEach((value: ExamRoomDTO, index) => {
        const examRoomId = value.StoreExamRoomId;
        totalCountOfAppointments =
          totalCountOfAppointments + value?.MaximumDoubleBookingAllowed;
        const tempResource: SchdeulerResourceDataType = {
          examRoomId: examRoomId,
          examRoomTitle: value.Title,
        };
        resourceArr.push(tempResource);

        const timeSlots = value.TimeSlots;
        timeSlots.forEach((item: TimeSlot) => {
          const start = new Date(
            new Date(date.toISOString()).toLocaleString("en-US", {
              timeZone: timezoneConverter(storeData?.TimeZoneCode as string),
            })
          );
          start.setHours(
            Number(item.ScheduleTime.split(":")[0]),
            Number(item.ScheduleTime.split(":")[1]),
            0,
            0
          );
          const end = new Date(
            new Date(date.toISOString()).toLocaleString("en-US", {
              timeZone: timezoneConverter(storeData?.TimeZoneCode as string),
            })
          );
          end.setHours(
            Number(item.ScheduleTime.split(":")[0]),
            Number(item.ScheduleTime.split(":")[1]) + TimeSlotInterval,
            0,
            0
          );

          // check if slots time has been passed;
          const isTimePassed = dayjs(dayjs(end)).isBefore(
            dayjs(presentDateTimeAsPerServer),
            "minute"
          );

          let actualDoubleBooking = item.DoubleBookingAllowed;

          if (item?.AppointmentData || item?.ReservationData) {
            const appointmentsArrLength = item?.AppointmentData?.length
              ? item?.AppointmentData?.length
              : 0;
            const reservationArrLength = item?.ReservationData?.length
              ? item?.ReservationData?.length
              : 0;
            const totalItems = appointmentsArrLength + reservationArrLength;

            //For mapping appintments data
            item.AppointmentData?.forEach(
              (appointmentDetailItem: AppointmentDetailDTO) => {
                let tempItem = { ...initialItemData };
                tempItem.editPastAppointmentUpto = dayjs(start)
                  .add(Number(EditPastAppointmentUpto), "hours")
                  .format();
                tempItem.addPastAppointmentUpto = dayjs(dayjs(start))
                  .add(Number(AddPastAppointmentUpto), "hours")
                  .format();
                tempItem.pastDateTimeValueAllowed = pastDateTimeAllowedValue;
                tempItem.currentTimeAsPerServer =
                  presentDateTimeAsPerServer.format();
                tempItem.laneId = item.Lane;
                tempItem.id = appointmentDetailItem.AppointmentId;
                tempItem.start = start;
                tempItem.end = end;
                tempItem.examRoom = examRoomId;
                tempItem.isTimePassed = isTimePassed;
                tempItem.title = appointmentDetailItem.PatientName;
                tempItem.examType = appointmentDetailItem.AppointmentType;
                tempItem.hasSpecialNeeds =
                  !!appointmentDetailItem?.SpecialNeeds;
                tempItem.appointmentStatus =
                  appointmentDetailItem.AppointmentStatus;
                tempItem.appointmentStatusId =
                  appointmentDetailItem.AppointmentStatusId;
                // check if maximum double book exahusted.
                tempItem.isMaximumDoubleBookingLeft =
                  actualDoubleBooking - totalItems > 0 ? true : false;
                // passing scheduler setup info to slots.
                tempItem.slotIntervalTime = TimeSlotInterval;
                tempItem.schedulerStartTime = dayjs(
                  new Date(date.utc().format(DATE_FORMAT)).setHours(
                    Number(StartTime.split(":")[0]),
                    Number(StartTime.split(":")[1]),
                    0,
                    0
                  )
                );
                tempItem.schedulerEndTime = dayjs(
                  new Date(date.utc().format(DATE_FORMAT)).setHours(
                    Number(StartTime.split(":")[0]),
                    Number(StartTime.split(":")[1]),
                    0,
                    0
                  )
                );

                tempItem.patientId = appointmentDetailItem?.PatientId;
                tempItem.appointmentStatusCategoryId =
                  appointmentDetailItem?.AppointmentStatusCategoryId;
                tempItem.notes = appointmentDetailItem?.Notes;
                tempItem.appointmentStatusCategoryCode =
                  appointmentDetailItem?.AppointmentStatusCategoryCode;
                tempItem.appointmentTypeId =
                  appointmentDetailItem?.AppointmentTypeId;
                tempItem.isNonEyeExamType =
                  appointmentDetailItem.IsNonEyeExamType;
                tempItem.backgroundColor =
                  appointmentDetailItem?.BackgroundColor;
                tempItem.onSiteDoctorRequired =
                  appointmentDetailItem?.OnSiteDoctorRequired;
                tempItem.associatedWithStoreId = StoreId;

                // push the item into schedulerItems Array
                schedulerItems.push({ ...tempItem });
              }
            );

            //For mapping reservation data
            item.ReservationData?.forEach(
              (reservationDataItem: ReservationDataDTO) => {
                let tempItem = { ...initialItemData };
                tempItem.editPastAppointmentUpto = dayjs(start)
                  .add(Number(EditPastAppointmentUpto), "hours")
                  .format();
                tempItem.addPastAppointmentUpto = dayjs(dayjs(start))
                  .add(Number(AddPastAppointmentUpto), "hours")
                  .format();
                tempItem.pastDateTimeValueAllowed = pastDateTimeAllowedValue;
                tempItem.currentTimeAsPerServer =
                  presentDateTimeAsPerServer.format();
                tempItem.laneId = item.Lane;
                tempItem.id = reservationDataItem.ReservationId;
                tempItem.title = reservationDataItem.ReservedByName;
                tempItem.examType = reservationDataItem.AppointmentType;
                tempItem.start = start;
                tempItem.end = end;
                tempItem.examRoom = examRoomId;
                tempItem.isReservation = true;
                tempItem.isTimePassed = isTimePassed;
                tempItem.slotIntervalTime = TimeSlotInterval;
                tempItem.schedulerStartTime = dayjs(
                  new Date(date.utc().format(DATE_FORMAT)).setHours(
                    Number(StartTime.split(":")[0]),
                    Number(StartTime.split(":")[1]),
                    0,
                    0
                  )
                );
                tempItem.schedulerEndTime = dayjs(
                  new Date(date.utc().format(DATE_FORMAT)).setHours(
                    Number(StartTime.split(":")[0]),
                    Number(StartTime.split(":")[1]),
                    0,
                    0
                  )
                );
                //Background color of reservation can be set by uncommenting below line.
                // tempItem.backgroundColor = reservationDataItem?.BackgroundColor;
                tempItem.associatedWithStoreId = StoreId;

                // push the item into schedulerItems Array
                schedulerItems.push({ ...tempItem });
              }
            );
            actualDoubleBooking = actualDoubleBooking - totalItems;

            // this to make sure slot item numbers are the same as MaximumDoubleBookingAllowed
            for (
              let i = 0;
              i < value?.MaximumDoubleBookingAllowed - totalItems;
              i++
            ) {
              let tempItem = { ...initialItemData };
              tempItem.addPastAppointmentUpto = dayjs(start)
                .add(Number(AddPastAppointmentUpto), "hours")
                .format();
              tempItem.pastDateTimeValueAllowed = pastDateTimeAllowedValue;
              tempItem.currentTimeAsPerServer =
                presentDateTimeAsPerServer.format();
              tempItem.laneId = item.Lane;
              tempItem.id = getUniqueId();
              tempItem.start = start;
              tempItem.end = end;
              tempItem.isDummySlot = true;
              tempItem.isTimePassed = isTimePassed;
              tempItem.examRoom = examRoomId;
              tempItem.availability = item.IsAvailable
                ? SchedulerCustomItemConstants.AVAILABLE
                : SchedulerCustomItemConstants.NOT_AVAILABLE;
              if (!!actualDoubleBooking) {
                actualDoubleBooking = actualDoubleBooking - 1;
              } else {
                tempItem.availability =
                  SchedulerCustomItemConstants.NOT_AVAILABLE;
              }
              tempItem.slotIntervalTime = TimeSlotInterval;
              tempItem.schedulerStartTime = dayjs(
                new Date(date.utc().format(DATE_FORMAT)).setHours(
                  Number(StartTime.split(":")[0]),
                  Number(StartTime.split(":")[1]),
                  0,
                  0
                )
              );
              tempItem.schedulerEndTime = dayjs(
                new Date(date.utc().format(DATE_FORMAT)).setHours(
                  Number(StartTime.split(":")[0]),
                  Number(StartTime.split(":")[1]),
                  0,
                  0
                )
              );
              tempItem.associatedWithStoreId = StoreId;

              // push the item into schedulerItems Array
              schedulerItems.push({ ...tempItem });
            }
          } else {
            for (let i = 0; i < value.MaximumDoubleBookingAllowed; i++) {
              let tempItem = { ...initialItemData };
              tempItem.addPastAppointmentUpto = dayjs(start)
                .add(Number(AddPastAppointmentUpto), "hours")
                .format();
              tempItem.pastDateTimeValueAllowed = pastDateTimeAllowedValue;
              tempItem.currentTimeAsPerServer =
                presentDateTimeAsPerServer.format();
              tempItem.laneId = item.Lane;
              tempItem.id = getUniqueId();
              tempItem.start = start;
              tempItem.end = end;
              tempItem.examRoom = examRoomId;
              tempItem.isDummySlot = true;
              tempItem.isTimePassed = isTimePassed;
              tempItem.availability = item.IsAvailable
                ? SchedulerCustomItemConstants.AVAILABLE
                : SchedulerCustomItemConstants.NOT_AVAILABLE;

              if (!!actualDoubleBooking) {
                actualDoubleBooking = actualDoubleBooking - 1;
              } else {
                tempItem.availability =
                  SchedulerCustomItemConstants.NOT_AVAILABLE;
              }
              tempItem.slotIntervalTime = TimeSlotInterval;
              tempItem.schedulerStartTime = dayjs(
                new Date(date.utc().format(DATE_FORMAT)).setHours(
                  Number(StartTime.split(":")[0]),
                  Number(StartTime.split(":")[1]),
                  0,
                  0
                )
              );
              tempItem.schedulerEndTime = dayjs(
                new Date(date.utc().format(DATE_FORMAT)).setHours(
                  Number(StartTime.split(":")[0]),
                  Number(StartTime.split(":")[1]),
                  0,
                  0
                )
              );

              tempItem.associatedWithStoreId = StoreId;

              // push the item into schedulerItems Array
              schedulerItems.push({ ...tempItem });
            }
          }
        });
      });
      tempResources[0].data = resourceArr;
      setCountOfAppointmentsInOneRow(totalCountOfAppointments);
      return { resources: tempResources, schedulerItems };
    }
    return {
      resources: tempResources,
      schedulerItems,
    };
  };

  //   Get data as per storeId and date.
  const fetchSchedulerData = useCallback(() => {
    if (selectedStoreData?.Id && openRescheduleModal) {
      getAllAppointmentsForDate(
        Number(selectedStoreData?.Id),
        dayjs(date).format(DOCTOR_SCHEDULER_API_DATE_FORMAT)
      )
        .then((response) => {
          const {
            StartTime,
            EndTime,
            CurrentDateTimeAsPerStore,
            TimeSlotInterval,
            ExamRoomData,
          } = response?.data?.Result;

          //set scheduler setupInfo;
          setSchedulerSetupData({
            startTime: StartTime,
            endTime: EndTime,
            serverDateTime: dayjs(new Date(CurrentDateTimeAsPerStore)),
            slotInterval: TimeSlotInterval,
          });
          // setDate(new Date(CurrentDateTimeAsPerStore));
          setShifTiming({
            startTime: StartTime,
            endTime: EndTime,
          });
          const { resources, schedulerItems } = dataMapping(
            response?.data?.Result
          );
          setResources(resources);
          setData(schedulerItems);
          setSchdeulerDate(
            new Date(response?.data?.Result?.CurrentDateTimeAsPerStore)
          );
          setfilteredData(schedulerItems);
        })
        .catch((error) => {
          setResources([]);
          setData([]);
          showSnackBar(
            error.response
              ? error.response.data.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date, selectedStoreData, openRescheduleModal]);

  useEffect(() => {
    fetchSchedulerData();
  }, [fetchSchedulerData]);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabIndexValue(newValue);
  };

  const handleChangeStore = () => {
    if (actionType === APPOINTMENT_SELECT_STORE_ACTION.RESCHEDULE) {
      // close rescheduler modal, clear the scheduler data and set sidebar open = true, with changeStore=true;
      setOpenCloseRescheduleModal(false);
      setData([]);
      setfilteredData([]);
      setResources([]);
      setChangeStoreOpen(true); // true to change store
      setSidBarOpen(true);
    } else if (actionType === APPOINTMENT_SELECT_STORE_ACTION.CREATE) {
      // this will open the sidebar with book an appointment options not chnage store;
      setOpenCloseRescheduleModal(false);
      setData([]);
      setfilteredData([]);
      setResources([]);
      setChangeStoreOpen(false); //false to select store window.
      setSidBarOpen(true);
    }
  };

  const handleReschedulerModalClose = () => {
    // clear data and fitler data;
    setData([]);
    setfilteredData([]);
    setResources([]);
    setOpenCloseRescheduleModal(false);
    reSetContext();
  };

  useEffect(() => {
    let filerData: SchedulerDataItemDTO[] = [];
    if (tabIndexValue === SchedulerComponentConstants.MORNING) {
      filerData = data.filter((data: SchedulerDataItemDTO) => {
        // get date and add time to the date object and compare;
        let tempDate = dayjs(data.start);
        let timeDateStamp = new Date(
          tempDate.year(),
          tempDate.month(),
          tempDate.date(),
          12
        );
        return dayjs(data.end) <= dayjs(timeDateStamp);
      });
      setShifTiming({
        startTime: schedulerSetupData.startTime,
        endTime: "12:00",
      });
    } else if (tabIndexValue === SchedulerComponentConstants.AFTERNOON) {
      filerData = data.filter((data: SchedulerDataItemDTO) => {
        let tempDate = dayjs(data.start);
        let timeDateStamp1 = new Date(
          tempDate.year(),
          tempDate.month(),
          tempDate.date(),
          12
        );
        let timeDateStamp2 = new Date(
          tempDate.year(),
          tempDate.month(),
          tempDate.date(),
          16
        );
        return (
          dayjs(data.start) >= dayjs(timeDateStamp1) &&
          dayjs(data.end) < dayjs(timeDateStamp2)
        );
      });
      setShifTiming({
        startTime: "12:00",
        endTime: "16:00",
      });
    } else if (tabIndexValue === SchedulerComponentConstants.EVENING) {
      filerData = data.filter((data: SchedulerDataItemDTO) => {
        let tempDate = dayjs(data.start);
        let timeDateStamp = new Date(
          tempDate.year(),
          tempDate.month(),
          tempDate.date(),
          16
        );
        return dayjs(data.start) >= dayjs(timeDateStamp);
      });
      setShifTiming((oldShift) => ({
        startTime: "16:00",
        endTime: schedulerSetupData.endTime,
      }));
    } else {
      filerData = data;
      setShifTiming({
        startTime: schedulerSetupData.startTime,
        endTime: schedulerSetupData.endTime,
      });
    }
    setfilteredData(filerData);
  }, [
    data,
    schedulerSetupData.endTime,
    schedulerSetupData.startTime,
    tabIndexValue,
  ]);

  let modalContent = (
    <>
      <Box className={styles.reSchedulerComponentWrapper}>
        <Box className={styles.storeInfoWrapper}>
          <Box className={styles.storeNameWrapper}>
            <Typography>
              {PendingRescheduleConstants.STORE_NAME}&nbsp;
              {selectedStoreData?.WebDescription}
            </Typography>
          </Box>
          <Box className={styles.storeIdWrapper}>
            <Typography>
              {PendingRescheduleConstants.STORE_ID}&nbsp;
              {selectedStoreData?.StoreNumber}
            </Typography>
          </Box>
          <Box className={styles.changeStoreWrapper}>
            <Button
              variant="text"
              className={styles.changeStoreButton}
              onClick={handleChangeStore}
            >
              {PendingRescheduleConstants.CHANGE_STORE}
            </Button>
          </Box>
        </Box>
        <CustomDatePicker date={date} dateChangeHandler={setDate} />
        <Box>
          <SchedulerTabs
            selectedTab={tabIndexValue}
            handleTabChange={handleTabChange}
          />
          <Box className={styles.reSchedulerWrapper}>
            <Scheduler
              header={(props: SchedulerHeaderProps) => <></>}
              footer={(props: SchedulerFooterProps) => <></>}
              className={`${
                filteredData?.length ? styles.workingDay : styles.nonWorkingDay
              } scheduler`}
              group={{
                resources: SchedulerComponentConstants.group.resources,
                orientation: SchedulerComponentConstants.group
                  .orientation as SchedulerOrientation,
              }}
              resources={resources}
              data={filteredData}
              item={SchedulerCustomItem}
              // Editable props for addding event and editing data.
              // onDataChange={handleDataChange}
              editable={{
                add: false,
                remove: false,
                drag: false,
                resize: false,
                select: false,
                edit: false,
              }}
              defaultView={"day"}
              date={
                new Date(
                  new Date(date.toISOString()).toLocaleString("en-US", {
                    timeZone: timezoneConverter(
                      storeData?.TimeZoneCode as string
                    ),
                  })
                )
              }
              style={{
                minWidth: `${
                  countOfAppointmentsInOneRow
                    ? SchedulerComponentConstants.MIN_WIDTH_OF_APPOINTMET *
                      (countOfAppointmentsInOneRow + 1)
                    : 0
                }px`,
                maxHeight: "50vh",
              }}
            >
              <DayView
                className={styles.schedulerDayView}
                numberOfDays={SchedulerComponentConstants.numberOfDays}
                slotDuration={schedulerSetupData.slotInterval}
                slotDivisions={SchedulerComponentConstants.slotDivisions}
                startTime={shifTiming.startTime}
                endTime={shifTiming.endTime}
                workDayStart={shifTiming.startTime}
                workDayEnd={shifTiming.endTime}
                currentTimeMarker={false}
              />
            </Scheduler>
          </Box>
        </Box>
      </Box>
    </>
  );

  useEffect(() => {
    if (
      isSlotSelected &&
      !!schedulerSlotData &&
      !!appointmentId &&
      !!selectedStoreData
    ) {
      //open the add/edit/rescheuler modal set the data;
      setSchedulerSlotData(schedulerSlotData);
      setAppointmentId(appointmentId);
      setSelectedStoreData(selectedStoreData as StoreDataDTO);
      setOpenCloseAddEditModal(true);
      setIsReschedule(true);
      // close rescheduler slot selection modal,
      handleReschedulerModalClose();
    } else if (
      isSlotSelected &&
      !!schedulerSlotData &&
      !!selectedStoreData &&
      actionType === APPOINTMENT_SELECT_STORE_ACTION.CREATE
    ) {
      //open the add/edit modal set slotdata, storedata;
      setSchedulerSlotData(schedulerSlotData);
      setSelectedStoreData(selectedStoreData as StoreDataDTO);
      handleReschedulerModalClose();
      setOpenCloseAddEditModal(true);
      setChangeStoreOpen(true); //now that slot is selected need to set the changeStoreOpen key to true.
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSlotSelected, schedulerSlotData, appointmentId, selectedStoreData]);

  return (
    <>
      <AppointmentModal
        open={openRescheduleModal}
        handleClose={handleReschedulerModalClose}
        modalHeading={
          actionType === APPOINTMENT_SELECT_STORE_ACTION.RESCHEDULE
            ? SchedulerComponentConstants.RESCHEDULE_APPOINTMENT
            : SchedulerComponentConstants.BOOK_APPOINTMENT
        }
        modalConent={modalContent}
        footerContent={null}
        customClass={styles.addShiftContnetWrapper}
      />
    </>
  );
};

export default ReschedulerComponent;
