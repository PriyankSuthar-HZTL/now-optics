import {
  Alert,
  AlertColor,
  AlertTitle,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import styles from "./DoctorSchedulerTable.module.scss";
import { DoctorSchedulerTableConstants } from "../../constants/doctorSchedulerTable.constants";
import {
  DoctorSchedulerTableHead,
  DoctorTableData,
  DoctorDayShiftInfoDTO,
  EmployeeNameInfoDTO,
  DoctorSchedulerContextDataDTO,
} from "../../types/appointments.types";
import Image from "next/image";
import DoctorSchedulerTools from "../doctorSchedulerTools/DoctorSchedulerTools";

import WeekDateRangePicker from "../weekDateRangePicker/WeekDateRangePicker";
import { DoctorSchedulerContext } from "../../context/DoctorSchedulerContext";
import {
  getDoctorsSchedules,
  getConfigurationByCode,
} from "../../service/doctorScheduler.service";

import {
  DoctorSchedulesResponseDTO,
  TimeSlotDTO,
} from "../../types/doctorSchedulerSevice.types";
import {
  DOCTOR_SCHEDULER_API_DATE_FORMAT,
  NO_RECORD_FOUND,
  DATE_FORMAT,
} from "../../../../host/src/constants/common.constants";
import { ERROR_MESSAGE } from "../../../../host/src/constants/auth.constants";
import AddIcon from "../../../../assets/Images/icons/add.svg";
import DSCancelShiftPrompt from "../dsCancelShiftDailog/DSCancelShiftPrompt";
import { useSnackBar } from "../../context/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "../../../../host/src/constants/common.constants";
import { AddEditScheduleAlertContext } from "../../context/AddEditScheduleAlertContext";
import { AlertMessages } from "../common/AlertMessages/AlertMessages";
import { SideBarContext } from "../../context/SideBarStateContext";
import { MasterLookUpTypesConstant } from "../../constants/masterLookUpType.constants";
import dayjs, { Dayjs } from "dayjs";
import useCurrentDateTime from "../../hooks/useCurrentDateTime";
import { Permission } from "@/constants/doctorScheduler-permission.constants";
import { GetPermissionConfig } from "../../../../host/src/config/permissionConfig";
import { useAppSelector } from "../../../../host/src/store/useStore";
const rowDataInitial: DoctorTableData = {
  id: null,
  employeeName: {
    id: null,
    name: "Open Shifts",
    hours: "0:00",
    IsDoctor: true,
  },
  sunday: [],
  monday: [],
  tuesday: [],
  wednesday: [],
  thursday: [],
  friday: [],
  saturday: [],
};

export interface DoctorSchedulerTablePropsType {
  isTableForVO: boolean; // if ture & cdcView is false, VO data will be renderd without, cancel, edit & and add shift option.
}

const DoctorSchedulerTable = (props: DoctorSchedulerTablePropsType) => {
  const { isTableForVO } = props;
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const { convertDateTimeToStoreTimeZone } = useCurrentDateTime();

  const [canAddShift, canCancelShift, canEditShift] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [
        Permission.ADD_CLINICAL_SCHEDULE,
        Permission.CANCEL_CLINICAL_SCHEDULE,
        Permission.EDIT_CLINICAL_SCHEDULE,
      ],
    })
  ) as boolean[];

  const [isViewModeOnly, setIsViewModeOnly] = useState<boolean>(false);

  const [startDate, setStartDate] = useState<Dayjs>(
    convertDateTimeToStoreTimeZone(dayjs())
  );
  const [searchKey, setSearchKey] = useState<string>("");
  const [addShiftModalOpen, setAddShiftModalOpen] =
    React.useState<boolean>(false);
  const [cancelShiftModalOpen, setCancelShiftModalOpen] =
    React.useState<boolean>(false);

  const [showAddShift, setShowAddShift] = useState<boolean>(true);
  const [docSchedulesData, setDocSchedulesData] = useState<
    DoctorTableData[] | null
  >(null);

  const [filteredData, setfilteredData] = useState<DoctorTableData[] | null>(
    null
  );

  const [cancelAndEditMenuOpen, setCancelAndEditMenuOpen] =
    useState<boolean>(false);

  const [anchorForCancelEdit, setAnchorForCancelEdit] =
    React.useState<null | HTMLElement>(null);

  const cancelEditMenuRef = useRef<HTMLDivElement>(null);
  const [noOfFutureDaysAllowed, setNoOfFutureDaysAllowed] = useState<number>(0);
  const [noOfPastDaysAllowed, setNoOfPastDaysAllowed] = useState<number>(0);
  const [maximumBreakHourAllowedInMin, setMaximumBreakHourAllowedInMin] =
    useState<number>(0); //it's in minute.

  const { data, setData, clearData } = useContext(DoctorSchedulerContext);
  const { alerts, clearAlerts, addAlerts } = useContext(
    AddEditScheduleAlertContext
  );
  const { showSnackBar } = useSnackBar();
  const [seletedSlotData, setSlectedSlotData] =
    useState<DoctorSchedulerContextDataDTO | null>(null);

  const { selectedStoreId } = useContext(SideBarContext);

  const setStartDateCallback = (newValue: Dayjs) => {
    setStartDate(newValue);
  };

  const handleCloseMenu = () => {
    setCancelAndEditMenuOpen(false);
  };

  useEffect(() => {
    if (isTableForVO && !isCDC) {
      // isTableForVo is true & cdcView is false, VO data will be renderd without, cancel, edit & and add shift option.
      setIsViewModeOnly(true);
    } else {
      setIsViewModeOnly(false);
    }
  }, [isCDC, isTableForVO]);

  useEffect(() => {
    setStartDate(convertDateTimeToStoreTimeZone(dayjs()));
  }, [convertDateTimeToStoreTimeZone]);

  const handleOpenMenu = (
    event: React.MouseEvent<HTMLElement>,
    isClickable: boolean,
    empyeeInfo: EmployeeNameInfoDTO,
    slotInfo: DoctorDayShiftInfoDTO
  ) => {
    if (!isClickable) return;
    // set the data to context.
    const dataToSet: DoctorSchedulerContextDataDTO = {
      employeeInfo: { ...empyeeInfo },
      slotInfo: { ...slotInfo },
    };
    setSlectedSlotData(dataToSet);
    if (event?.currentTarget) {
      setAnchorForCancelEdit(event.currentTarget);
      setCancelAndEditMenuOpen(true);
    }
  };

  const timeFormatConverter = (value: string) => {
    if (value) {
      return dayjs("1/1/1 " + value).format("hh:mm a");
    }
    return "";
  };
  const dataMappingFunction = (data: DoctorSchedulesResponseDTO) => {
    let transformedData: DoctorTableData[];
    if (data.Result.length > 0) {
      transformedData = data.Result.map((dataElement, index) => {
        const rowData: DoctorTableData = { ...rowDataInitial };
        const hours = !!dataElement.TotalMinutes
          ? (dataElement.TotalMinutes / 60).toFixed(2)
          : "00:00";
        rowData.id = dataElement?.EmployeeId;

        rowData.employeeName = {
          id: dataElement.EmployeeId,
          name: dataElement.EmployeeName,
          hours: hours,
          IsDoctor: dataElement?.IsDoctor,
        };

        for (
          let index = 0;
          index < dataElement?.ScheduleDateDetail?.length;
          index++
        ) {
          const element = dataElement.ScheduleDateDetail[index];
          const dataDate = dayjs(element.ScheduleDate).format("YYYY-MM-DD");
          const dataDay = dayjs(element.ScheduleDate)
            .format("dddd")
            .toLowerCase();

          const {
            IsRecurring,
            IsDoctorSchedule,
            RecurringPeriodTypeId,
            RecurringPeriodDayNumber,
            RecurringPeriodInterval,
            IsRecurringOnSaturday,
            IsRecurringOnFriday,
            IsRecurringOnThursday,
            IsRecurringOnWednesday,
            IsRecurringOnTuesday,
            IsRecurringOnMonday,
            IsRecurringOnSunday,
            StartDate,
            EndDate,
            NoOfOccurrence,
            VoDistrictAvailability,
            VoStoreAvailability,
          } = element;

          const slots: DoctorDayShiftInfoDTO[] = [];
          element.TimeSlots?.forEach((element: TimeSlotDTO) => {
            const temp: DoctorDayShiftInfoDTO = {
              IsRecurring,
              IsDoctorSchedule,
              scheduleDate: dataDate,
              slotId: element.Id,
              shiftStartTime: element.WhStartTime?.split(":", 2).join(":"),
              shiftEndTime: element.WhEndTime?.split(":", 2).join(":"),
              breakType: "",
              breakStartTime: element.NwhStartTime?.split(":", 2).join(":"),
              breakEndTime: element.NwhEndTime?.split(":", 2).join(":"),
              IsEditable: element.IsEditable,
              IsCancelable: element.IsCancelable,
              RecurringPeriodTypeId,
              RecurringPeriodDayNumber,
              RecurringPeriodInterval,
              IsRecurringOnSaturday,
              IsRecurringOnFriday,
              IsRecurringOnThursday,
              IsRecurringOnWednesday,
              IsRecurringOnTuesday,
              IsRecurringOnMonday,
              IsRecurringOnSunday,
              StartDate,
              EndDate,
              NoOfOccurrence,
              VoStoreAvailability: VoStoreAvailability,
              VoDistrictAvailability: VoDistrictAvailability,
              ClinicalScheduleId: element.ClinicalScheduleId,
            };
            slots.push(temp);
          });
          rowData[dataDay] = slots;
        }
        return rowData;
      });
      return transformedData;
    }
    return null;
  };

  const getTableData = useCallback(() => {
    if (
      !!noOfFutureDaysAllowed &&
      !!noOfPastDaysAllowed &&
      startDate?.isValid()
    ) {
      // calculate startDate, end date;

      let finalStartDate = dayjs(startDate).day(0);
      let finalEndDate = dayjs(startDate).day(6);

      if (
        finalStartDate.isBefore(
          dayjs(new Date()).add(-noOfPastDaysAllowed, "day"),
          "date"
        )
      ) {
        finalStartDate = dayjs(new Date()).add(-noOfPastDaysAllowed, "day");
      }

      if (
        finalEndDate.isAfter(
          dayjs(new Date()).add(noOfFutureDaysAllowed, "day"),
          "date"
        )
      ) {
        finalEndDate = dayjs(new Date()).add(noOfFutureDaysAllowed, "day");
      }

      const dataToPost = {
        StartDate: finalStartDate.format(`${DOCTOR_SCHEDULER_API_DATE_FORMAT}`),
        EndDate: finalEndDate.format(`${DOCTOR_SCHEDULER_API_DATE_FORMAT}`),
        IsVoSchedule: isTableForVO,
      };
      //In case of cdc view selectedStoreId will be 0, only for VO.
      if (isTableForVO && isCDC) {
        getDoctorsSchedules(dataToPost, 0) // storeId = 0;
          .then((response) => {
            const schedules = response.data;
            const transformedData = dataMappingFunction(schedules);
            setDocSchedulesData(transformedData);
            setfilteredData(transformedData);
          })
          .catch((error) => {
            setDocSchedulesData(null);
            setfilteredData(null);
            showSnackBar(
              error.response
                ? error.response.data.Error?.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
          });
      } else if (!isCDC && !!selectedStoreId) {
        getDoctorsSchedules(dataToPost, Number(selectedStoreId))
          .then((response) => {
            const schedules = response.data;
            const transformedData = dataMappingFunction(schedules);
            setDocSchedulesData(transformedData);
            setfilteredData(transformedData);
          })
          .catch((error) => {
            setDocSchedulesData(null);
            setfilteredData(null);
            showSnackBar(
              error.response
                ? error.response.data.Error?.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
          });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    startDate,
    selectedStoreId,
    noOfFutureDaysAllowed,
    noOfPastDaysAllowed,
    isTableForVO,
    isCDC,
  ]);

  useEffect(() => {
    getTableData();
  }, [getTableData]);

  useEffect(() => {
    Promise.all([
      getConfigurationByCode(
        MasterLookUpTypesConstant.CLINICAL_SCHEDULE_PAST_DAYRESTRICTION
      ),
      getConfigurationByCode(
        MasterLookUpTypesConstant.CLINICAL_SCHEDULE_FUTURE_DAYRESTRICTION
      ),
      getConfigurationByCode(
        MasterLookUpTypesConstant.CLINICAL_SCHEDULE_MAXIMUM_ALLOWED_BREAK_HOUR_MIN
      ),
    ])
      .then((res: any) => {
        setNoOfPastDaysAllowed(Number(res[0]?.data?.Result));
        setNoOfFutureDaysAllowed(Number(res[1]?.data?.Result));
        setMaximumBreakHourAllowedInMin(Number(res[2]?.data?.Result));
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = useCallback(() => {
    if (searchKey.length >= 3 && !!docSchedulesData) {
      const filterData = docSchedulesData.filter((data) => {
        return (
          data.employeeName.name
            .toLowerCase()
            .indexOf(searchKey?.toLowerCase()) >= 0
        );
      });
      setfilteredData(filterData);
    } else {
      setfilteredData(docSchedulesData);
    }
  }, [docSchedulesData, searchKey]);

  useEffect(() => {
    handleSearch();
  }, [handleSearch]);

  // Show add shift button based on store timeZone.

  const { storeData } = useContext(SideBarContext);
  useEffect(() => {
    const storetimeZone = storeData?.TimeZone;
    if (startDate?.isValid() && !!storetimeZone) {
      const today = convertDateTimeToStoreTimeZone(dayjs(new Date()));
      const startDateAsPerTimeZone = dayjs(
        convertDateTimeToStoreTimeZone(startDate)
      );
      const endofWeekDate = startDateAsPerTimeZone.day(6);

      if (endofWeekDate.isBefore(today, "date")) {
        setShowAddShift(false);
      } else if (!showAddShift) {
        setShowAddShift(true);
      }
    }
  }, [
    convertDateTimeToStoreTimeZone,
    showAddShift,
    startDate,
    storeData?.TimeZone,
  ]);

  const isEmptyRowClickable = (dayIndex: number) => {
    const calulatedDate = startDate?.day(dayIndex) as Dayjs;
    const today = dayjs(new Date());
    const isClickable =
      !calulatedDate.isBefore(today) ||
      calulatedDate.format(DATE_FORMAT) === today.format(DATE_FORMAT);
    return (
      isClickable &&
      !calulatedDate.isAfter(
        dayjs(new Date()).add(noOfFutureDaysAllowed, "day"),
        "date"
      )
    );
  };

  const addShiftButtonHandler = (
    empyeeInfo: EmployeeNameInfoDTO,
    dayIndex: number
  ) => {
    const dataToSet: DoctorSchedulerContextDataDTO = {
      employeeInfo: { ...empyeeInfo },
      slotInfo: null,
      date: startDate?.day(dayIndex),
    };
    setAddShiftModalOpen(true);
    setData(dataToSet);
  };

  const handleCancelButtonClick = () => {
    // open the popover and
    setData(seletedSlotData);
    setCancelShiftModalOpen(true);
    setCancelAndEditMenuOpen(false);
  };

  const handleEditButtonClick = () => {
    if (seletedSlotData?.slotInfo?.IsEditable) {
      setData(seletedSlotData);
      setAddShiftModalOpen(true);
      setCancelAndEditMenuOpen(false);
    }
  };

  const tableHead = DoctorSchedulerTableConstants.TABLE_HEADS.map(
    (header: DoctorSchedulerTableHead, index) => {
      const dateValue = startDate?.day(index) as Dayjs;
      const isToday =
        startDate?.day(index).format(DATE_FORMAT) ===
        convertDateTimeToStoreTimeZone(dayjs(new Date())).format(DATE_FORMAT);

      return {
        id: header.id,
        name: `${header.name} (${dateValue.month() + 1}/${
          dateValue.date() >= 10 ? dateValue.date() : `0${dateValue.date()}`
        })`,
        dateValue: header.dateValue,
        isToday: isToday,
      };
    }
  );

  return (
    <Box className={`cardSection ${styles.doctorSchedulerTableWrapper}`}>
      {startDate?.isValid() ? (
        <>
          <Box className={styles.alertsWraper}>
            {!!alerts ? (
              <>
                <Alert
                  severity="warning"
                  onClose={() => clearAlerts()}
                  className={styles.alertClass}
                >
                  <AlertTitle>Alert</AlertTitle>
                  <Box className={styles.alertsContentWrapper}>
                    <AlertMessages
                      messageArray={alerts}
                      showCompactVersion={false}
                    />
                  </Box>
                </Alert>
              </>
            ) : (
              <></>
            )}
          </Box>
          <Box className={styles.dateRangeWrapper}>
            <WeekDateRangePicker
              startDate={startDate}
              setStartDate={setStartDateCallback}
              noOfFutureDaysAllowed={noOfFutureDaysAllowed}
              noOfPastDaysAllowed={noOfPastDaysAllowed}
            />
          </Box>

          <Box className={styles.serachAndAddShiftWrapper}>
            <DoctorSchedulerTools
              isViewModeOnly={isViewModeOnly}
              setSearchKey={setSearchKey}
              addShiftModalOpen={addShiftModalOpen}
              setAddShiftModalOpen={setAddShiftModalOpen}
              reFetchData={getTableData}
              showAddShift={showAddShift}
              startDate={startDate}
              noOfFutureDaysAllowed={noOfFutureDaysAllowed}
              maximumAllowedBreakHourInMin={maximumBreakHourAllowedInMin}
              isUsedForVOTable={isTableForVO}
            />
          </Box>

          <Box className={styles.tableWrapper}>
            <div className="iris_table">
              <TableContainer sx={{ overflow: "auto" }}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell
                        className={`${styles.doctorSchedulerTableHead}`}
                        key={"employeeName"}
                      >
                        <div className="">
                          <span
                            className={`tableHeadText ${styles.colorBlack}`}
                          >
                            {DoctorSchedulerTableConstants.EMPLOYEE_NAME}
                          </span>
                        </div>
                      </TableCell>

                      {tableHead.map((header: DoctorSchedulerTableHead) => (
                        <TableCell
                          key={header.id}
                          className={`${styles.doctorSchedulerTableHead} ${
                            header.isToday ? styles.currentDateBackground : null
                          }`}
                        >
                          <div className={styles.alignCenter}>
                            <span className="tableHeadText ">
                              {header.name}
                            </span>
                          </div>
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredData?.map((row: DoctorTableData, index) => {
                      return (
                        <TableRow key={row.id}>
                          <TableCell className="tableRowContent">
                            <Box
                              className={`${styles.doctorSchedulerRowContent} ${styles.alignLeft}`}
                            >
                              <Box>
                                <Typography
                                  className={`${styles.text} ${styles.employeeName}`}
                                >
                                  {row.employeeName.name}
                                </Typography>
                              </Box>
                              <Box>
                                <Typography
                                  className={styles.subText}
                                >{`${DoctorSchedulerTableConstants.HOURS} ${row.employeeName.hours}`}</Typography>
                              </Box>
                            </Box>
                          </TableCell>

                          <TableCell className="tableRowContent">
                            {row.sunday.map(
                              (data: DoctorDayShiftInfoDTO, index) => (
                                <Box
                                  key={data.slotId}
                                  className={`${
                                    styles.doctorSchedulerRowContent
                                  } ${
                                    !isViewModeOnly &&
                                    data.IsCancelable &&
                                    styles.clickable
                                  }`}
                                  onClick={(e) => {
                                    if (
                                      !isViewModeOnly &&
                                      (canEditShift || canCancelShift)
                                    ) {
                                      handleOpenMenu(
                                        e,
                                        data.IsCancelable,
                                        row.employeeName,
                                        row.sunday[index]
                                      );
                                    }
                                  }}
                                >
                                  <Box>
                                    <Typography className={styles.text}>
                                      {`${timeFormatConverter(
                                        data.shiftStartTime
                                      )} - ${timeFormatConverter(
                                        data.shiftEndTime
                                      )}`}
                                    </Typography>
                                  </Box>
                                  {!!data.breakStartTime ? (
                                    <Box className={styles.breakInfoWrapper}>
                                      <Typography className={styles.subText}>
                                        {`${
                                          DoctorSchedulerTableConstants.BREAK
                                        }: ${timeFormatConverter(
                                          data.breakStartTime
                                        )} - ${timeFormatConverter(
                                          data.breakEndTime
                                        )}`}
                                      </Typography>
                                    </Box>
                                  ) : (
                                    <></>
                                  )}
                                </Box>
                              )
                            )}
                            {!!!row.sunday.length &&
                            isEmptyRowClickable(0) &&
                            !isViewModeOnly &&
                            canAddShift ? (
                              <Box
                                className={`${styles.doctorSchedulerRowContent} `}
                              >
                                <IconButton
                                  className={styles.addShfitIconButton}
                                  onClick={() =>
                                    addShiftButtonHandler(row.employeeName, 0)
                                  }
                                >
                                  <Image
                                    src={AddIcon}
                                    height={20}
                                    width={20}
                                    alt="add"
                                  />
                                </IconButton>
                                -
                              </Box>
                            ) : (
                              <></>
                            )}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.monday.map(
                              (data: DoctorDayShiftInfoDTO, index) => (
                                <Box
                                  key={data.slotId}
                                  className={`${
                                    styles.doctorSchedulerRowContent
                                  } ${
                                    !isViewModeOnly &&
                                    data.IsCancelable &&
                                    styles.clickable
                                  }`}
                                  onClick={(e) => {
                                    if (
                                      !isViewModeOnly &&
                                      (canEditShift || canCancelShift)
                                    ) {
                                      handleOpenMenu(
                                        e,
                                        data.IsCancelable,
                                        row.employeeName,
                                        row.monday[index]
                                      );
                                    }
                                  }}
                                >
                                  <Box>
                                    <Typography className={styles.text}>
                                      {`${timeFormatConverter(
                                        data.shiftStartTime
                                      )} - ${timeFormatConverter(
                                        data.shiftEndTime
                                      )}`}
                                    </Typography>
                                  </Box>
                                  {!!data.breakStartTime ? (
                                    <Box className={styles.breakInfoWrapper}>
                                      <Typography className={styles.subText}>
                                        {`${
                                          DoctorSchedulerTableConstants.BREAK
                                        }: ${timeFormatConverter(
                                          data.breakStartTime
                                        )} - ${timeFormatConverter(
                                          data.breakEndTime
                                        )}`}
                                      </Typography>
                                    </Box>
                                  ) : (
                                    <></>
                                  )}
                                </Box>
                              )
                            )}
                            {!!!row.monday.length &&
                            isEmptyRowClickable(1) &&
                            !isViewModeOnly &&
                            canAddShift ? (
                              <Box
                                className={`${styles.doctorSchedulerRowContent}`}
                              >
                                <IconButton
                                  className={styles.addShfitIconButton}
                                  onClick={() =>
                                    addShiftButtonHandler(row.employeeName, 1)
                                  }
                                >
                                  <Image
                                    src={AddIcon}
                                    height={20}
                                    width={20}
                                    alt="add"
                                  />
                                </IconButton>
                                -
                              </Box>
                            ) : (
                              <></>
                            )}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.tuesday.map(
                              (data: DoctorDayShiftInfoDTO, index) => (
                                <Box
                                  key={data.slotId}
                                  className={`${
                                    styles.doctorSchedulerRowContent
                                  } ${
                                    !isViewModeOnly &&
                                    data.IsCancelable &&
                                    styles.clickable
                                  }`}
                                  onClick={(e) => {
                                    if (
                                      !isViewModeOnly &&
                                      (canEditShift || canCancelShift)
                                    ) {
                                      handleOpenMenu(
                                        e,
                                        data.IsCancelable,
                                        row.employeeName,
                                        row.tuesday[index]
                                      );
                                    }
                                  }}
                                >
                                  <Box>
                                    <Typography className={styles.text}>
                                      {`${timeFormatConverter(
                                        data.shiftStartTime
                                      )} - ${timeFormatConverter(
                                        data.shiftEndTime
                                      )}`}
                                    </Typography>
                                  </Box>
                                  {!!data.breakStartTime ? (
                                    <Box className={styles.breakInfoWrapper}>
                                      <Typography className={styles.subText}>
                                        {`${
                                          DoctorSchedulerTableConstants.BREAK
                                        }: ${timeFormatConverter(
                                          data.breakStartTime
                                        )} - ${timeFormatConverter(
                                          data.breakEndTime
                                        )}`}
                                      </Typography>
                                    </Box>
                                  ) : (
                                    <></>
                                  )}
                                </Box>
                              )
                            )}
                            {!!!row.tuesday.length &&
                            isEmptyRowClickable(2) &&
                            !isViewModeOnly &&
                            canAddShift ? (
                              <Box
                                className={`${styles.doctorSchedulerRowContent}`}
                              >
                                <IconButton
                                  className={styles.addShfitIconButton}
                                  onClick={() =>
                                    addShiftButtonHandler(row.employeeName, 2)
                                  }
                                >
                                  <Image
                                    src={AddIcon}
                                    height={20}
                                    width={20}
                                    alt="add"
                                  />
                                </IconButton>
                                -
                              </Box>
                            ) : (
                              <></>
                            )}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.wednesday.map(
                              (data: DoctorDayShiftInfoDTO, index) => (
                                <Box
                                  key={data.slotId}
                                  className={`${
                                    styles.doctorSchedulerRowContent
                                  } ${
                                    !isViewModeOnly &&
                                    data.IsCancelable &&
                                    styles.clickable
                                  }`}
                                  onClick={(e) => {
                                    if (
                                      !isViewModeOnly &&
                                      (canEditShift || canCancelShift)
                                    ) {
                                      handleOpenMenu(
                                        e,
                                        data.IsCancelable,
                                        row.employeeName,
                                        row.wednesday[index]
                                      );
                                    }
                                  }}
                                >
                                  <Box>
                                    <Typography className={styles.text}>
                                      {`${timeFormatConverter(
                                        data.shiftStartTime
                                      )} - ${timeFormatConverter(
                                        data.shiftEndTime
                                      )}`}
                                    </Typography>
                                  </Box>
                                  {!!data.breakStartTime ? (
                                    <Box className={styles.breakInfoWrapper}>
                                      <Typography className={styles.subText}>
                                        {`${
                                          DoctorSchedulerTableConstants.BREAK
                                        }: ${timeFormatConverter(
                                          data.breakStartTime
                                        )} - ${timeFormatConverter(
                                          data.breakEndTime
                                        )}`}
                                      </Typography>
                                    </Box>
                                  ) : (
                                    <></>
                                  )}
                                </Box>
                              )
                            )}
                            {!!!row.wednesday.length &&
                            isEmptyRowClickable(3) &&
                            !isViewModeOnly &&
                            canAddShift ? (
                              <Box
                                className={`${styles.doctorSchedulerRowContent}`}
                              >
                                <IconButton
                                  className={styles.addShfitIconButton}
                                  onClick={() =>
                                    addShiftButtonHandler(row.employeeName, 3)
                                  }
                                >
                                  <Image
                                    src={AddIcon}
                                    height={20}
                                    width={20}
                                    alt="add"
                                  />
                                </IconButton>
                                -
                              </Box>
                            ) : (
                              <></>
                            )}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.thursday.map(
                              (data: DoctorDayShiftInfoDTO, index) => (
                                <Box
                                  key={data.slotId}
                                  className={`${
                                    styles.doctorSchedulerRowContent
                                  } ${
                                    !isViewModeOnly &&
                                    data.IsCancelable &&
                                    styles.clickable
                                  }`}
                                  onClick={(e) => {
                                    if (
                                      !isViewModeOnly &&
                                      (canEditShift || canCancelShift)
                                    ) {
                                      handleOpenMenu(
                                        e,
                                        data.IsCancelable,
                                        row.employeeName,
                                        row.thursday[index]
                                      );
                                    }
                                  }}
                                >
                                  <Box>
                                    <Typography className={styles.text}>
                                      {`${timeFormatConverter(
                                        data.shiftStartTime
                                      )} - ${timeFormatConverter(
                                        data.shiftEndTime
                                      )}`}
                                    </Typography>
                                  </Box>
                                  {!!data.breakStartTime ? (
                                    <Box className={styles.breakInfoWrapper}>
                                      <Typography className={styles.subText}>
                                        {`${
                                          DoctorSchedulerTableConstants.BREAK
                                        }: ${timeFormatConverter(
                                          data.breakStartTime
                                        )} - ${timeFormatConverter(
                                          data.breakEndTime
                                        )}`}
                                      </Typography>
                                    </Box>
                                  ) : (
                                    <></>
                                  )}
                                </Box>
                              )
                            )}
                            {!!!row.thursday.length &&
                            isEmptyRowClickable(4) &&
                            !isViewModeOnly &&
                            canAddShift ? (
                              <Box
                                className={`${styles.doctorSchedulerRowContent}`}
                              >
                                <IconButton
                                  className={styles.addShfitIconButton}
                                  onClick={() =>
                                    addShiftButtonHandler(row.employeeName, 4)
                                  }
                                >
                                  <Image
                                    src={AddIcon}
                                    height={20}
                                    width={20}
                                    alt="add"
                                  />
                                </IconButton>
                                -
                              </Box>
                            ) : (
                              <></>
                            )}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.friday.map(
                              (data: DoctorDayShiftInfoDTO, index) => (
                                <Box
                                  key={data.slotId}
                                  className={`${
                                    styles.doctorSchedulerRowContent
                                  } ${
                                    !isViewModeOnly &&
                                    data.IsCancelable &&
                                    styles.clickable
                                  }`}
                                  onClick={(e) => {
                                    if (
                                      !isViewModeOnly &&
                                      (canEditShift || canCancelShift)
                                    ) {
                                      handleOpenMenu(
                                        e,
                                        data.IsCancelable,
                                        row.employeeName,
                                        row.friday[index]
                                      );
                                    }
                                  }}
                                >
                                  <Box>
                                    <Typography className={styles.text}>
                                      {`${timeFormatConverter(
                                        data.shiftStartTime
                                      )} - ${timeFormatConverter(
                                        data.shiftEndTime
                                      )}`}
                                    </Typography>
                                  </Box>
                                  {!!data.breakStartTime ? (
                                    <Box className={styles.breakInfoWrapper}>
                                      <Typography className={styles.subText}>
                                        {`${
                                          DoctorSchedulerTableConstants.BREAK
                                        }: ${timeFormatConverter(
                                          data.breakStartTime
                                        )} - ${timeFormatConverter(
                                          data.breakEndTime
                                        )}`}
                                      </Typography>
                                    </Box>
                                  ) : (
                                    <></>
                                  )}
                                </Box>
                              )
                            )}
                            {!!!row.friday.length &&
                            isEmptyRowClickable(5) &&
                            !isViewModeOnly &&
                            canAddShift ? (
                              <Box
                                className={`${styles.doctorSchedulerRowContent}`}
                              >
                                <IconButton
                                  className={styles.addShfitIconButton}
                                  onClick={() =>
                                    addShiftButtonHandler(row.employeeName, 5)
                                  }
                                >
                                  <Image
                                    src={AddIcon}
                                    height={20}
                                    width={20}
                                    alt="add"
                                  />
                                </IconButton>
                                -
                              </Box>
                            ) : (
                              <></>
                            )}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.saturday.map(
                              (data: DoctorDayShiftInfoDTO, index) => (
                                <Box
                                  key={data.slotId}
                                  className={`${
                                    styles.doctorSchedulerRowContent
                                  } ${
                                    !isViewModeOnly &&
                                    data.IsCancelable &&
                                    styles.clickable
                                  }`}
                                  onClick={(e) => {
                                    if (
                                      !isViewModeOnly &&
                                      (canEditShift || canCancelShift)
                                    ) {
                                      handleOpenMenu(
                                        e,
                                        data.IsCancelable,
                                        row.employeeName,
                                        row.saturday[index]
                                      );
                                    }
                                  }}
                                >
                                  <Box>
                                    <Typography className={styles.text}>
                                      {`${timeFormatConverter(
                                        data.shiftStartTime
                                      )} - ${timeFormatConverter(
                                        data.shiftEndTime
                                      )}`}
                                    </Typography>
                                  </Box>
                                  {!!data.breakStartTime ? (
                                    <Box className={styles.breakInfoWrapper}>
                                      <Typography className={styles.subText}>
                                        {`${
                                          DoctorSchedulerTableConstants.BREAK
                                        }: ${timeFormatConverter(
                                          data.breakStartTime
                                        )} - ${timeFormatConverter(
                                          data.breakEndTime
                                        )}`}
                                      </Typography>
                                    </Box>
                                  ) : (
                                    <></>
                                  )}
                                </Box>
                              )
                            )}
                            {!!!row.saturday.length &&
                            isEmptyRowClickable(6) &&
                            !isViewModeOnly &&
                            canAddShift ? (
                              <Box
                                className={`${styles.doctorSchedulerRowContent}`}
                              >
                                <IconButton
                                  className={styles.addShfitIconButton}
                                  onClick={() =>
                                    addShiftButtonHandler(row.employeeName, 6)
                                  }
                                >
                                  <Image
                                    src={AddIcon}
                                    height={20}
                                    width={20}
                                    alt="add"
                                  />
                                </IconButton>
                                -
                              </Box>
                            ) : (
                              <></>
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                    {!!!filteredData || !filteredData.length ? (
                      <TableRow>
                        <TableCell
                          colSpan={8}
                          className={styles.noDataFoundWrapper}
                        >
                          <Typography>{NO_RECORD_FOUND}</Typography>
                        </TableCell>
                      </TableRow>
                    ) : (
                      <></>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </div>
          </Box>
          <Menu
            className={styles.cancelEditMenu}
            id="doctor-schduler-cancel-edit-options"
            aria-labelledby="doctor-schduler-cancel-edit-button"
            anchorEl={anchorForCancelEdit}
            open={cancelAndEditMenuOpen}
            onClose={handleCloseMenu}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "left",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "left",
            }}
            ref={cancelEditMenuRef}
          >
            {canCancelShift && (
              <MenuItem
                className={styles.menuItem}
                onClick={handleCancelButtonClick}
              >
                {DoctorSchedulerTableConstants.CANCEL}
              </MenuItem>
            )}
            {canEditShift && (
              <MenuItem
                className={styles.menuItem}
                onClick={handleEditButtonClick}
                disabled={!seletedSlotData?.slotInfo?.IsEditable}
              >
                {DoctorSchedulerTableConstants.EDIT}
              </MenuItem>
            )}
          </Menu>
          {cancelShiftModalOpen && (
            <DSCancelShiftPrompt
              isScheduleForVO={isTableForVO}
              open={cancelShiftModalOpen}
              setOpen={setCancelShiftModalOpen}
              reFetchData={getTableData}
            />
          )}
        </>
      ) : (
        <></>
      )}
    </Box>
  );
};

export default DoctorSchedulerTable;
