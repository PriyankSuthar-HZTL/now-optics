import React, { useCallback, useContext, useEffect, useState } from "react";
import {
  Scheduler,
  DayView,
  SchedulerDataChangeEvent,
  SchedulerFooterProps,
  SchedulerHeaderProps,
} from "@progress/kendo-react-scheduler";
import { AlertColor, Box, Grid } from "@mui/material";
import dayjs from "dayjs";
import dynamic from "next/dynamic";
import styles from "./SchedulerComponent.module.scss";

import {
  SchdeulerResourcesDTO,
  SchedulerComponentPropsDTO,
  SchdeulerResourceDataType,
  SchedulerDataItemDTO,
  SchedulerOrientation,
  SchedulerSetupDTO,
  DocsInfoTypeDTO,
} from "../../types/appointments.types";
import {
  AppointmentDetailDTO,
  AppointmentsResultDTO,
  ExamRoomDTO,
  ReservationDataDTO,
  TimeSlot,
} from "../../types/appointmentsService.types";

import { SchedulerComponentConstants } from "../../constants/schedulerComponent.constants";
import { SchedulerCustomItemConstants } from "../../constants/schedulerCustomItem.constants";
import { Permission } from "@/constants/appointments-permission.constants";
import {
  DATE_FORMAT,
  DOCTOR_SCHEDULER_API_DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
} from "../../../../host/src/constants/common.constants";
import { ERROR_MESSAGE } from "../../../../host/src/constants/auth.constants";

import { Props } from "../../../../host/src/components/sidebar/SideBar";
import { SideBarContext } from "../../context/SideBarStateContext";
import { ChangeStoreReschedulePrompt } from "../changeStoreReschedulePrompt/ChangeStoreReschedulePrompt";
import { useSnackBar } from "../../context/SnackbarContext";

import {
  getAllAppointmentsForDate,
  getNotesWithDocInfo,
} from "../../service/appointments.service";
import { AddEditAppointmentContext } from "../../context/AddEditAppointmentContext";
import { CutPasteAppointmentContext } from "@/context/CutPasteAppointmentContext";
import { useAppSelector } from "../../../../host/src/store/useStore";
import { GetPermissionConfig } from "../../../../host/src/config/permissionConfig";
import { timezoneConverter } from "../../../../host/src/utils/timezone.utils";
import getUniqueId from "../../utils/commonUtils";

import SchedulerTabs from "../schedulerTabs/SchedulerTabs";
import SchedulerDoctorsInfo from "../schedlerDoctorsInfo/SchedulerDoctorsInfo";
import SchedulerNotes from "../notes/SchedulerNotes";
import PatientCheckIn from "../patientCheckIn/PatientCheckIn";
import PendingReshedule from "../pendingReshedule/PendingReschedule";
import KeyIndicators from "../keyIndicators/KeyIndicators";
import { SchedulerCustomItem } from "./schedulerCustomItem/SchedulerCustomItem";
import CustomDatePicker from "../common/CustomDatePicker/CustomDatePicker";
import SchedulerAddAppointment from "./SchedulerAddAppointment/SchedulerAddAppointment";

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
  isOnlySlotSelection: false,
  patientId: null,
  appointmentStatusCategoryId: null,
  appointmentStatusCategoryCode: null,
  isNonEyeExamType: false,
  appointmentTypeId: null,
  backgroundColor: "",
  onSiteDoctorRequired: false,
  associatedWithStoreId: null,
  // allowed past time hours for add &  edit appointments;
  addPastAppointmentUpto: "",
  editPastAppointmentUpto: "",
  currentTimeAsPerServer: "",
  pastDateTimeValueAllowed: "",
  notes: "",
};

export default function SchedulerComponent(props: SchedulerComponentPropsDTO) {
  const { date, setDate } = props;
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

  const [schedulerSetupData, setSchedulerSetupData] =
    useState<SchedulerSetupDTO>({
      startTime: SchedulerComponentConstants.startTime,
      endTime: SchedulerComponentConstants.endTime,
      slotInterval: 15,
      serverDateTime: dayjs(new Date()),
    });
  const [slotInterval, setSlotInterval] = useState<number>(20);
  //Dynamic resources based on exam rooms number and name
  const [resources, setResources] = useState<SchdeulerResourcesDTO>([]);
  const { showSnackBar } = useSnackBar();
  const { storeData } = useContext(SideBarContext);

  const [doctorsNames, setdoctorsNames] = useState<DocsInfoTypeDTO>({
    onSiteDoctorName: "",
    remoteDoctorName: "",
  });
  const [notes, setNotes] = useState<string[]>([]);
  const [countOfAppointmentsInOneRow, setCountOfAppointmentsInOneRow] =
    useState<number | null>(null);
  const {
    changeStoreOpen,
    setSidBarOpen,
    sideBarOpen,
    selectedStoreId,
    changeStoreSelecteCallBack,
  } = useContext(SideBarContext);

  // Get doctor info and notes based on storeId and .
  useEffect(() => {
    if (!!date && !!selectedStoreId) {
      const dateToString = date.format(DOCTOR_SCHEDULER_API_DATE_FORMAT);
      getNotesWithDocInfo(selectedStoreId, dateToString)
        .then((response) => {
          const docsInfo: DocsInfoTypeDTO = {
            onSiteDoctorName: response?.data?.Result?.OnSiteDoctorNames
              ? response?.data?.Result?.OnSiteDoctorNames
              : "",
            remoteDoctorName: response?.data?.Result?.RemoteDoctorNames
              ? response?.data?.Result?.RemoteDoctorNames
              : "",
          };
          setdoctorsNames(docsInfo);
          setNotes(response?.data?.Result?.Notes);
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
  }, [dayjs(date).format(DOCTOR_SCHEDULER_API_DATE_FORMAT), selectedStoreId]);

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
          dayjs(data.end) <= dayjs(timeDateStamp2)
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

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabIndexValue(newValue);
  };

  const { isChanged, setIsChanged } = useContext(AddEditAppointmentContext);
  const {
    isPasted,
    resetCutPasteAppointmentContext,
    setTargetedSlotData,
    setAppointementId,
    setIsDragDrop,
  } = useContext(CutPasteAppointmentContext);

  const handleDragDrop = React.useCallback(
    ({ updated }: SchedulerDataChangeEvent) => {
      //check if dragged slot is not disabled.
      if (
        !updated[0].isDummySlot &&
        !updated[0].isReservation &&
        updated[0].currentTimeAsPerServer &&
        updated[0].addPastAppointmentUpto &&
        updated[0].editPastAppointmentUpto &&
        !dayjs(dayjs(updated[0].currentTimeAsPerServer)).isAfter(
          dayjs(updated[0].addPastAppointmentUpto),
          "minute"
        ) &&
        !dayjs(dayjs(updated[0].currentTimeAsPerServer)).isAfter(
          dayjs(updated[0].editPastAppointmentUpto),
          "minute"
        )
      ) {
        // find and check if target slot is not disabled.
        const targetSlots = data.filter((item: SchedulerDataItemDTO) => {
          return (
            item.examRoom === updated[0].examRoom &&
            new Date(item.start).getTime() ===
            new Date(updated[0].start).getTime() &&
            new Date(item.end).getTime() ===
            new Date(updated[0].end).getTime() &&
            item?.doubleBook === updated[0].doubleBook &&
            item.availability === SchedulerCustomItemConstants.AVAILABLE
          );
        });

        if (
          !!targetSlots?.length &&
          targetSlots[0].availability ===
          SchedulerCustomItemConstants.AVAILABLE &&
          targetSlots[0].currentTimeAsPerServer &&
          targetSlots[0].addPastAppointmentUpto &&
          !dayjs(targetSlots[0].currentTimeAsPerServer).isAfter(
            dayjs(targetSlots[0].addPastAppointmentUpto),
            "minute"
          )
        ) {
          // Drag and drop allowed
          setIsDragDrop(true);
          setAppointementId(updated[0]?.id as number);
          setTargetedSlotData(targetSlots[0] as SchedulerDataItemDTO);
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filteredData]
  );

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
      ExamRoomData?.forEach((value: ExamRoomDTO, index) => {
        const examRoomId = value.StoreExamRoomId;
        totalCountOfAppointments =
          totalCountOfAppointments + value?.MaximumDoubleBookingAllowed;
        const tempResource: SchdeulerResourceDataType = {
          examRoomId: examRoomId,
          examRoomTitle: value.Title,
        };
        resourceArr.push(tempResource);

        const timeSlots = value.TimeSlots;
        timeSlots?.forEach((item: TimeSlot) => {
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

          // check if slots time has been passed, marking the slot as passed bcz it is passed behind the serve time.
          const isTimePassed = dayjs(dayjs(start)).isBefore(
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
                // need to add allowed hours to the endTime so that
                tempItem.editPastAppointmentUpto = dayjs(dayjs(start))
                  .add(Number(EditPastAppointmentUpto), "hours")
                  .format();
                tempItem.addPastAppointmentUpto = dayjs(dayjs(start))
                  .add(Number(AddPastAppointmentUpto), "hours")
                  .format();
                tempItem.pastDateTimeValueAllowed = pastDateTimeAllowedValue;

                tempItem.currentTimeAsPerServer =
                  presentDateTimeAsPerServer.format();
                tempItem.availability = SchedulerCustomItemConstants.BOOKED;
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
                tempItem.editPastAppointmentUpto = dayjs(dayjs(start))
                  .add(Number(EditPastAppointmentUpto), "hours")
                  .format();
                tempItem.addPastAppointmentUpto = dayjs(dayjs(start))
                  .add(Number(AddPastAppointmentUpto), "hours")
                  .format();
                tempItem.pastDateTimeValueAllowed = pastDateTimeAllowedValue;

                tempItem.currentTimeAsPerServer =
                  presentDateTimeAsPerServer.format();
                tempItem.laneId = item.Lane;
                tempItem.availability = SchedulerCustomItemConstants.RESERVED;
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
                tempItem.associatedWithStoreId = StoreId;
                //Background color of reservation can be set by uncommenting below line.
                // tempItem.backgroundColor = reservationDataItem?.BackgroundColor;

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
              tempItem.addPastAppointmentUpto = dayjs(dayjs(start))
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
              tempItem.addPastAppointmentUpto = dayjs(dayjs(start))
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

  const fetchSchedulerData = useCallback(() => {
    if (selectedStoreId && date) {
      getAllAppointmentsForDate(
        Number(selectedStoreId),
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
  }, [selectedStoreId, dayjs(date).format(DOCTOR_SCHEDULER_API_DATE_FORMAT)]);

  useEffect(() => {
    fetchSchedulerData();
  }, [fetchSchedulerData]);

  useEffect(() => {
    if (isPasted) {
      fetchSchedulerData();
      resetCutPasteAppointmentContext();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPasted]);

  useEffect(() => {
    if (isChanged && !!selectedStoreId && !!date) {
      setCountOfAppointmentsInOneRow(null);
      getAllAppointmentsForDate(
        Number(selectedStoreId),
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
          setIsChanged(false);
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
  }, [isChanged, selectedStoreId, date]);

  const [getPatientCheckInPermisison, getPendingResPermisison] = useAppSelector(
    (state: any) =>
      GetPermissionConfig({
        ...state,
        permissionName: [
          Permission.GET_PATIENT_CHECKIN_GRID,
          Permission.GET_PENDING_RESCHEDULE_GRID,
        ],
      })
  ) as boolean[];

  return (
    <Box className={`cardSection ${styles.schedulerComponentWrapper}`}>
      <Grid spacing={2} container>
        <Grid item xs={12} md={9.25}>
          <CustomDatePicker date={date} dateChangeHandler={setDate} />
          <Box>
            <SchedulerTabs
              selectedTab={tabIndexValue}
              handleTabChange={handleTabChange}
            />
            <Box sx={{ overflowX: "auto" }}>
              <Scheduler
                header={(props: SchedulerHeaderProps) => <></>}
                footer={(props: SchedulerFooterProps) => <></>}
                className={`${
                  filteredData?.length
                    ? styles.workingDay
                    : styles.nonWorkingDay
                  } scheduler`}
                group={{
                  resources: SchedulerComponentConstants.group.resources,
                  orientation: SchedulerComponentConstants.group
                    .orientation as SchedulerOrientation,
                }}
                resources={resources}
                data={filteredData}
                item={SchedulerCustomItem} //SchedulerCustomItem component is responisbile for view of appointment & slot otions
                // Editable props for addding event and editing data.
                onDataChange={handleDragDrop}
                editable={{
                  add: false,
                  remove: false,
                  drag: true,
                  resize: false,
                  select: false,
                  edit: true,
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
                  maxHeight: 500,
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
                  workWeekStart={0} //Sunday
                  workWeekEnd={6} //Saturday
                />
              </Scheduler>
            </Box>
          </Box>
        </Grid>
        <Grid item xs={12} md={2.75}>
          <Box>
            {getPatientCheckInPermisison ? <PatientCheckIn /> : <></>}
            {getPendingResPermisison ? <PendingReshedule /> : <></>}
          </Box>
          <Box className={styles.schedulerNotesSection}>
            <SchedulerNotes notes={notes} />
          </Box>
          <Box className={styles.doctorsInfoSection}>
            <SchedulerDoctorsInfo
              onSiteDoctorName={doctorsNames.onSiteDoctorName}
              remoteDoctorName={doctorsNames.remoteDoctorName}
            />
          </Box>
        </Grid>
      </Grid>
      <Box className={styles.keyIndicatorsSection}>
        <KeyIndicators />
      </Box>
      {sideBarOpen && <SideBar
        anchor="left"
        sideBarOC={sideBarOpen}
        setSideBarOC={() => setSidBarOpen(false)}
        changeStoreOpen={changeStoreOpen}
        showSnackBar={showSnackBar}
        changeStoreSelectCallBack={changeStoreSelecteCallBack}
      />}
      <ChangeStoreReschedulePrompt />
      <SchedulerAddAppointment />
    </Box>
  );
}
