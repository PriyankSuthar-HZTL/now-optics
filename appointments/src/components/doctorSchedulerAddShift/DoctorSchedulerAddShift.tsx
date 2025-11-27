import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import AppointmentModal from "../common/AppointmentsModal/AppointmentModal";
import {
  Box,
  Divider,
  FormHelperText,
  Typography,
  AlertColor,
  Alert,
  AlertTitle,
  TextField,
  FormControl,
  Grid,
  InputLabel,
} from "@mui/material";

import arrowDown from "../../../../assets/Images/icons/arrow-down.svg";

import styles from "./DoctorSchedulerAddShift.module.scss";
import CustomSelectInput from "../common/CustomSelectInput/CustomSelectInput";
import CustomDateInput from "../common/CustomDateInput/CustomDateInput";
import { useForm, SubmitHandler, Controller } from "react-hook-form";
import dayjs, { Dayjs } from "dayjs";
import {
  DATE_FORMAT,
  DOCTOR_SCHEDULER_API_DATE_FORMAT,
} from "../../../../host/src/constants/common.constants";
import { AddShifConstants } from "../../constants/addShift.constants";
import {
  AddDoctorShiftFormDTO,
  AddShiftPropsDTO,
  AddShiftRecurrenceDataDTO,
  Buttontype,
  DesginationDTO,
  ScheduleForDTO,
} from "../../types/appointments.types";
import CustomRecurrence from "../customRecurrence/CustomRecurrence";
import CustomTimePicker from "../common/CustomTimePicker/CustomTimePicker";
import { compareTime } from "../../utils/customMonthlyDateOptions";
import {
  getAllDoctorsByStoreId,
  getAllVirtualOpticiansByStoreId,
  addDoctorSchedule,
  editDoctorSchedule,
  getAllMasterLookupByType,
  getStoresForDoctorsVo,
  getDistrictsForDoctorsVo,
} from "../../service/doctorScheduler.service";
import { DoctorSchedulerContext } from "../../context/DoctorSchedulerContext";
import {
  AddDoctorScheduleBodyDTO,
  MasterLookUpResultDTO,
  DoctorListItemDTO,
  EditDoctorScheduleBodyDTO,
  ResponseByDateDTO,
  SelectOption,
} from "../../types/doctorSchedulerSevice.types";
import EditShitconfirmationDialog from "../dsEditShiftConfirmationDailog/DSEditShiftConfirmationDialog";
import CustomButton from "../common/CustomButton/CustomButton";

import { useSnackBar } from "../../context/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "../../../../host/src/constants/common.constants";
import { ERROR_MESSAGE } from "../../../../host/src/constants/auth.constants";
import { AddEditScheduleAlertContext } from "../../context/AddEditScheduleAlertContext";
import { AlertMessages } from "../common/AlertMessages/AlertMessages";
import { SideBarContext } from "../../context/SideBarStateContext";
import { MasterLookUpTypesConstant } from "../../constants/masterLookUpType.constants";
import { Autocomplete } from "@mui/material";
import MultiSelect from "../common/multiselect/MultiSelect";
import { DSCancelShiftPromptConstants } from "@/constants/dsCancelShiftPrompt.constants";
import { useAppSelector } from "@root/host/src/store/useStore";
import Image from "next/image";

const initialDataForRecurrence = {
  IsRecurring: false,
  RecurringPeriodTypeId: 0,
  RecurringPeriodInterval: 0,
  RecurringPeriodDayNumber: 0,
  IsRecurringOnSunday: false,
  IsRecurringOnMonday: false,
  IsRecurringOnTuesday: false,
  IsRecurringOnWednesday: false,
  IsRecurringOnThursday: false,
  IsRecurringOnFriday: false,
  IsRecurringOnSaturday: false,
  NoOfOccurrence: 0,
  StartDate: "",
  EndDate: "",
};

const initialCustomErrors = {
  error: false,
  errorfields: {
    desgination: "",
    selectedDoctorId: "",
    scheduleFor: "",
    onSiteShiftStartTime: "",
    onSiteShiftEndTime: "",
    fromDate: "",
    toDate: "",
    breakStartTime: "",
    breakEndTime: "",
  },
};

const AddShift = (props: AddShiftPropsDTO) => {
  const {
    addShiftOpen,
    setAddShift,
    reFetchData,
    startDate,
    noOfFutureDaysAllowed,
    maximumAllowedBreakHourInMin,
    isUsedForVOSchedule,
  } = props;
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);

  const [recurrenceModal, setRecurrenceModal] = useState<boolean>(false);
  const [editConfirmationModal, setEditConfirmationModal] =
    useState<boolean>(false);

  const [listItemForSelectedDesignation, setlistItemForSelectedDesignation] =
    useState<DoctorListItemDTO[] | null>([]);
  const [recurrenceTypes, setRecurrenceTypes] = useState<
    MasterLookUpResultDTO[] | null
  >(null);

  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [isBreakHourEditable, setIsBreakHourEditable] = useState<boolean>(true);
  const [selectedEmployee, setSelectedEmployee] =
    useState<DoctorListItemDTO | null>(null);
  const [slotId, setSlotId] = useState<string | number>("");
  const [isBatchEdit, setIsBatchEdit] = React.useState<boolean>(false);
  const [recurrenceData, setRecurrenceData] =
    useState<AddShiftRecurrenceDataDTO>({ ...initialDataForRecurrence });

  const [customErrors, setcustomErrors] = useState({
    ...initialCustomErrors,
  });

  const [onSaveErrorMessages, setOnSaveErrorMessages] = useState<string[]>([]);
  const [breakHourWarning, setBreakHourWarning] = useState<string | null>(null);

  const customSelectRef = useRef(null);

  const { showSnackBar } = useSnackBar();
  const handleAddShiftModalClose = () => {
    reset();
    clearData();
    setcustomErrors({
      ...initialCustomErrors,
    });
    setOnSaveErrorMessages([]);
    setAddShift(false);
    setIsBreakHourEditable(true);
  };

  const { storeData } = useContext(SideBarContext);

  const [initialFormData, setInitialFormData] = useState<AddDoctorShiftFormDTO>(
    {
      desgination: "",
      selectedDoctorId: "",
      scheduleFor: AddShifConstants.NO_REPEAT,
      fromDate: dayjs(new Date()),
      toDate: dayjs(new Date()),
      onSiteShiftStartTime: null,
      onSiteShiftEndTime: null,
      breakStartTime: null,
      breakEndTime: null,
      DistrictIds: [],
      StoreIds: [],
    }
  );

  const { data: contextData, clearData } = useContext(DoctorSchedulerContext);
  const { addAlerts } = useContext(AddEditScheduleAlertContext);
  const { selectedStoreId } = useContext(SideBarContext);

  //for store & district multi select( used for VO schedules  only).
  const [storeSelectData, setStoreSelectData] = useState<SelectOption[]>([]);
  const [districtSelectData, setDistrictSelectData] = useState<SelectOption[]>(
    []
  );
  const [storeOptions, setStoreOptions] = useState<SelectOption[]>([]);
  const [districtOptions, setDistrictOptions] = useState<SelectOption[]>([]);

  const handleChangeMultiselectDropDown = (
    newValue: SelectOption[],
    keyName: string
  ) => {
    switch (keyName) {
      case "store":
        setStoreSelectData(newValue);
        break;
      case "district":
        setDistrictSelectData(newValue);
        break;
    }
  };

  const {
    handleSubmit,
    control,
    watch,
    formState: { errors, touchedFields },
    getFieldState,
    setValue,
    getValues,
    clearErrors,
    reset,
  } = useForm<AddDoctorShiftFormDTO>({
    mode: "all",
    defaultValues: { ...initialFormData },
  });

  // for Edit confirmation prompt;
  const handleEditOptionChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (event?.target && event?.target?.value) {
      setIsBatchEdit(event.target.value === "false" ? false : true);
    }
  };

  // For initialising the form with slot info with context value.
  useEffect(() => {
    //set the desgination initially;
    setValue(
      "desgination",
      isUsedForVOSchedule
        ? String(AddShifConstants.DESIGNATIONS[1].designationId)
        : String(AddShifConstants.DESIGNATIONS[0].designationId),
      { shouldTouch: true, shouldValidate: true }
    );
    if (!!contextData && addShiftOpen) {
      const { employeeInfo, slotInfo, date } = contextData;
      const dataToSet = { ...initialFormData };
      const employeeInfoTemp = listItemForSelectedDesignation?.find(
        (item) => item.userId === employeeInfo.id
      );
      employeeInfoTemp && setSelectedEmployee(employeeInfoTemp);
      if (!!slotInfo) {
        //set list of availbitlity for stores & districts;
        const stores = slotInfo?.VoStoreAvailability
          ? slotInfo?.VoStoreAvailability
          : [];
        const districts = slotInfo?.VoDistrictAvailability
          ? slotInfo?.VoDistrictAvailability
          : [];

        setStoreSelectData(stores);
        setDistrictSelectData(districts);
        setValue(
          "StoreIds",
          stores?.map((data) => data.Id),
          {
            shouldTouch: true,
            shouldValidate: true,
          }
        );

        setValue(
          "DistrictIds",
          districts?.map((data) => data.Id),
          {
            shouldTouch: true,
            shouldValidate: true,
          }
        );

        // set the data to form.
        dataToSet.fromDate = dayjs(slotInfo.scheduleDate);
        dataToSet.toDate = dayjs(slotInfo?.EndDate);
        dataToSet.onSiteShiftStartTime = dayjs(
          new Date(slotInfo.scheduleDate).setHours(
            Number(slotInfo.shiftStartTime?.split(":")[0]),
            Number(slotInfo.shiftStartTime?.split(":")[1]),
            0,
            0
          )
        );
        dataToSet.onSiteShiftEndTime = dayjs(
          new Date(slotInfo.scheduleDate).setHours(
            Number(slotInfo.shiftEndTime?.split(":")[0]),
            Number(slotInfo.shiftEndTime?.split(":")[1]),
            0,
            0
          )
        );

        if (slotInfo.breakStartTime) {
          dataToSet.breakStartTime = dayjs(
            new Date(slotInfo.scheduleDate).setHours(
              Number(slotInfo.breakStartTime?.split(":")[0]),
              Number(slotInfo.breakStartTime?.split(":")[1]),
              0,
              0
            )
          );
        }
        if (slotInfo.breakEndTime) {
          dataToSet.breakEndTime = dayjs(
            new Date(slotInfo.scheduleDate).setHours(
              Number(slotInfo.breakEndTime?.split(":")[0]),
              Number(slotInfo.breakEndTime?.split(":")[1]),
              0,
              0
            )
          );
        }

        setValue("selectedDoctorId", String(employeeInfo.id), {
          shouldTouch: true,
          shouldValidate: true,
        });
        setValue("fromDate", dataToSet.fromDate, {
          shouldTouch: true,
          shouldValidate: true,
        });
        setValue("toDate", dataToSet.toDate, {
          shouldTouch: true,
          shouldValidate: true,
        });
        setValue("onSiteShiftStartTime", dataToSet.onSiteShiftStartTime, {
          shouldTouch: true,
          shouldValidate: true,
        });
        setValue("onSiteShiftEndTime", dataToSet.onSiteShiftEndTime, {
          shouldTouch: true,
          shouldValidate: true,
        });
        if (dataToSet.breakStartTime) {
          setValue("breakStartTime", dataToSet.breakStartTime, {
            shouldTouch: true,
            shouldValidate: true,
          });
        }

        if (dataToSet.breakEndTime) {
          setValue("breakEndTime", dataToSet.breakEndTime, {
            shouldTouch: true,
            shouldValidate: true,
          });
        }

        setSlotId(slotInfo?.slotId ? slotInfo.slotId : "");
        setValue(
          "scheduleFor",
          slotInfo.IsRecurring
            ? AddShifConstants.CUSTOM
            : AddShifConstants.NO_REPEAT,
          { shouldTouch: true, shouldValidate: true }
        );
        setIsEdit(true);
        setIsBreakHourEditable(slotInfo?.IsEditable);

        // set recurrence data;

        setRecurrenceData({
          IsRecurring: slotInfo?.IsRecurring,
          RecurringPeriodTypeId: slotInfo?.RecurringPeriodTypeId,
          RecurringPeriodInterval: slotInfo?.RecurringPeriodInterval,
          RecurringPeriodDayNumber: slotInfo?.RecurringPeriodDayNumber,
          IsRecurringOnSunday: slotInfo?.IsRecurringOnSunday,
          IsRecurringOnMonday: slotInfo?.IsRecurringOnMonday,
          IsRecurringOnTuesday: slotInfo?.IsRecurringOnTuesday,
          IsRecurringOnWednesday: slotInfo?.IsRecurringOnWednesday,
          IsRecurringOnThursday: slotInfo?.IsRecurringOnThursday,
          IsRecurringOnFriday: slotInfo?.IsRecurringOnFriday,
          IsRecurringOnSaturday: slotInfo?.IsRecurringOnSaturday,
          NoOfOccurrence: slotInfo?.NoOfOccurrence,
          StartDate: slotInfo?.StartDate,
          EndDate: slotInfo?.EndDate,
        });
      } else if (!!date) {
        // if it is empty slot then set the date.
        dataToSet.fromDate = dayjs(date);
        dataToSet.toDate = dayjs(date);
        setValue("fromDate", dataToSet.fromDate, {
          shouldTouch: true,
          shouldValidate: true,
        });
        setValue("toDate", dataToSet.toDate, {
          shouldTouch: true,
          shouldValidate: true,
        });

        setValue("selectedDoctorId", String(employeeInfo?.id), {
          shouldTouch: true,
          shouldValidate: true,
        });

        setIsEdit(false);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    addShiftOpen,
    contextData?.employeeInfo,
    contextData?.date,
    contextData?.slotInfo,
    initialFormData,
    reset,
    setValue,
    listItemForSelectedDesignation,
    isUsedForVOSchedule,
  ]);

  // for setting week first day as from date.
  useEffect(() => {
    if (
      startDate?.isValid() &&
      addShiftOpen &&
      startDate?.day(0)?.isAfter(dayjs(new Date()), "date") &&
      !contextData
    ) {
      setValue("fromDate", startDate.day(0), {
        shouldTouch: true,
        shouldValidate: true,
      });
    }
  }, [startDate, addShiftOpen, setValue, contextData]);

  // getting the form data to add validation based on useEffect hook.
  const toDate = watch("toDate");
  const fromDate = watch("fromDate");
  const onSiteShiftStartTime = watch("onSiteShiftStartTime");
  const onSiteShiftEndTime = watch("onSiteShiftEndTime");
  const breakStartTime = watch("breakStartTime");
  const breakEndTime = watch("breakEndTime");
  const designation = watch("desgination");
  const selectedDoctorId = watch("selectedDoctorId");
  const scheduleFor = watch("scheduleFor");
  const StoreIdsList = watch("StoreIds");
  const DistrictIdsList = watch("DistrictIds");

  const getStoreAndDistrictList = async () => {
    if (selectedDoctorId) {
      await getStoresForDoctorsVo(Number(selectedDoctorId))
        .then((res) => {
          setStoreOptions(res?.data?.Result);
        })
        .catch((error) => {
          showSnackBar(
            error?.response
              ? error.response.data.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
      await getDistrictsForDoctorsVo(Number(selectedDoctorId))
        .then((res) => {
          setDistrictOptions(res?.data?.Result);
        })
        .catch((error) => {
          showSnackBar(
            error?.response
              ? error.response.data.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  useEffect(() => {
    if (selectedDoctorId && addShiftOpen && isCDC) {
      getStoreAndDistrictList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDoctorId, addShiftOpen, isCDC]);

  useEffect(() => {
    if (
      selectedDoctorId &&
      listItemForSelectedDesignation &&
      listItemForSelectedDesignation.length > 0 &&
      !listItemForSelectedDesignation?.find(
        (doctor: DoctorListItemDTO) =>
          Number(doctor.userId) === Number(selectedDoctorId)
      )
    ) {
      setValue("selectedDoctorId", "");
      setSelectedEmployee(null);
    }
  }, [listItemForSelectedDesignation, selectedDoctorId, setValue]);

  // fetching doctor and virtual doctor list based on storeId
  useEffect(() => {
    if (!isUsedForVOSchedule && !isCDC && selectedStoreId) {
      let storeId = Number(selectedStoreId);
      getAllDoctorsByStoreId(storeId)
        .then((response) => {
          setlistItemForSelectedDesignation(response?.data?.Result);
        })
        .catch((error) => {
          showSnackBar(
            error.response
              ? error.response.data.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else if (isUsedForVOSchedule && isCDC) {
      getAllVirtualOpticiansByStoreId(0)
        .then((response) => {
          setlistItemForSelectedDesignation(response?.data?.Result);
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
  }, [selectedStoreId, isUsedForVOSchedule, isCDC]);

  // getting master lookup list.
  useEffect(() => {
    getAllMasterLookupByType(
      MasterLookUpTypesConstant.CLINICAL_SCHEDULE_RECURRING_TYPE
    )
      .then((response) => {
        setRecurrenceTypes(response?.data?.Result);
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

  // for opening the recurrence modal
  const monthOptionClickHandler = (event: React.MouseEvent<HTMLElement>) => {
    event.persist();
    if (
      event?.currentTarget?.dataset?.value === "custom" &&
      recurrenceModal === false
    ) {
      setRecurrenceModal(true);
    }
  };

  const onSubmitformValidation = useCallback(() => {
    let error = false;
    const errorFields = {
      desgination: "",
      selectedDoctorId: "",
      scheduleFor: "",
      onSiteShiftStartTime: "",
      onSiteShiftEndTime: "",
      fromDate: "",
      toDate: "",
      breakStartTime: "",
      breakEndTime: "",
    };

    if (designation === "") {
      errorFields.desgination = "Please select designation.";
    }
    if (selectedDoctorId === "") {
      errorFields.selectedDoctorId = "Please select name.";
    }
    if (scheduleFor === "") {
      errorFields.scheduleFor = "Please select schedule for";
    }
    if (fromDate === null || (fromDate && !fromDate.isValid())) {
      errorFields.fromDate = "Please enter a valid from date";
    } else if (
      fromDate.isBefore(new Date(), "date") ||
      fromDate.isAfter(
        dayjs(new Date()).add(noOfFutureDaysAllowed, "day"),
        "date"
      )
    ) {
      errorFields.fromDate = `Please select a date between ${dayjs(
        new Date()
      ).format(DATE_FORMAT)} to ${dayjs(new Date())
        .add(noOfFutureDaysAllowed, "day")
        .format(DATE_FORMAT)}`;
    }

    if (toDate === null || (toDate && !toDate.isValid())) {
      errorFields.toDate = "Please enter a valid to date";
    } else if (
      toDate.isBefore(new Date(), "date") ||
      (toDate.isAfter(
        dayjs(new Date()).add(noOfFutureDaysAllowed, "day"),
        "date"
      ) &&
        scheduleFor === AddShifConstants.CUSTOM)
    ) {
      errorFields.toDate = `Please select a date between ${dayjs(
        new Date()
      ).format(DATE_FORMAT)} to ${dayjs(new Date())
        .add(noOfFutureDaysAllowed, "day")
        .format(DATE_FORMAT)}`;
    }

    if (
      onSiteShiftStartTime === null ||
      (onSiteShiftStartTime && !onSiteShiftStartTime.isValid())
    ) {
      errorFields.onSiteShiftStartTime = "Please enter a valid time";
    }
    if (
      onSiteShiftEndTime === null ||
      (onSiteShiftEndTime && !onSiteShiftEndTime.isValid())
    ) {
      errorFields.onSiteShiftEndTime = "Please enter a valid time";
    }

    if (!!breakStartTime) {
      if (
        breakStartTime === null ||
        (breakStartTime && !breakStartTime.isValid())
      ) {
        errorFields.breakStartTime = "Please enter a valid time";
      }

      if (breakEndTime === null || (breakEndTime && !breakEndTime.isValid())) {
        errorFields.breakEndTime = "Please enter a valid time";
      }
    }

    if (
      fromDate?.isValid() &&
      toDate?.isValid() &&
      fromDate.isAfter(toDate, "date")
    ) {
      errorFields.fromDate = AddShifConstants.ERRORS.FROM_DATE;
      errorFields.toDate = AddShifConstants.ERRORS.TO_DATE;
    }

    // shift start time should be less than shift end time;
    if (
      onSiteShiftEndTime?.isValid() &&
      onSiteShiftStartTime?.isValid() &&
      compareTime(onSiteShiftStartTime, onSiteShiftEndTime, ">=")
    ) {
      errorFields.onSiteShiftStartTime = AddShifConstants.ERRORS.SHIFT_START;
      errorFields.onSiteShiftEndTime = AddShifConstants.ERRORS.SHIFT_END;
    }

    // break start time  & break end time should between shift start and shift end time;
    if (!!breakStartTime) {
      if (
        breakStartTime?.isValid() &&
        onSiteShiftEndTime?.isValid() &&
        onSiteShiftStartTime?.isValid() &&
        (compareTime(breakStartTime, onSiteShiftStartTime, "<=") ||
          compareTime(breakStartTime, onSiteShiftEndTime, ">="))
      ) {
        errorFields.breakStartTime =
          AddShifConstants.ERRORS.BREAK_START_INBETWEEN;
      } else if (
        breakStartTime?.isValid() &&
        breakEndTime?.isValid() &&
        compareTime(breakStartTime, breakEndTime, ">=")
      ) {
        errorFields.breakStartTime = AddShifConstants.ERRORS.BREAK_START;
      }

      if (
        breakEndTime?.isValid() &&
        onSiteShiftEndTime?.isValid() &&
        onSiteShiftStartTime?.isValid() &&
        (compareTime(breakEndTime, onSiteShiftStartTime, "<=") ||
          compareTime(breakEndTime, onSiteShiftEndTime, ">="))
      ) {
        errorFields.breakEndTime = AddShifConstants.ERRORS.BREAK_END_INBETWEEN;
      } else if (
        breakStartTime?.isValid() &&
        breakEndTime?.isValid() &&
        compareTime(breakStartTime, breakEndTime, ">=")
      ) {
        errorFields.breakEndTime = AddShifConstants.ERRORS.BREAK_END;
      } else if (
        breakStartTime?.isValid() &&
        breakEndTime?.isValid() &&
        maximumAllowedBreakHourInMin &&
        breakEndTime.hour() * 60 +
          breakEndTime.minute() -
          (breakStartTime.hour() * 60 + breakStartTime.minute()) >
          maximumAllowedBreakHourInMin
      ) {
        setBreakHourWarning(
          AddShifConstants.ERRORS.BREAK_END_LIMIT_EXCEED.replace(
            "{0}",
            `${maximumAllowedBreakHourInMin / 60} ${
              maximumAllowedBreakHourInMin / 60 > 1 ? "hours" : "hour"
            }`
          )
        );
      } else if (
        breakStartTime?.isValid() &&
        breakEndTime?.isValid() &&
        maximumAllowedBreakHourInMin &&
        breakEndTime.hour() * 60 +
          breakEndTime.minute() -
          (breakStartTime.hour() * 60 + breakStartTime.minute()) <=
          maximumAllowedBreakHourInMin
      ) {
        setBreakHourWarning(null);
      }
    } else {
      errorFields.breakEndTime = "";
      errorFields.breakStartTime = "";
    }

    for (const [key, value] of Object.entries(errorFields)) {
      if (!!value) {
        error = true;
      }
    }
    setcustomErrors({ error: error, errorfields: errorFields });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    designation,
    selectedDoctorId,
    scheduleFor,
    fromDate,
    noOfFutureDaysAllowed,
    maximumAllowedBreakHourInMin,
    toDate,
    onSiteShiftStartTime,
    onSiteShiftEndTime,
    breakStartTime,
    breakEndTime,
    errors,
  ]);

  useEffect(() => {
    if (
      fromDate !== null &&
      fromDate.isValid() &&
      scheduleFor === AddShifConstants.NO_REPEAT &&
      !fromDate.isSame(toDate)
    ) {
      setValue("toDate", fromDate, {
        shouldTouch: true,
        shouldValidate: true,
      });
    }
  }, [fromDate, setValue, scheduleFor, toDate]);

  // Handling erros based on form values
  const formValidatonOntype = useCallback(() => {
    const customErrorTemp = customErrors;
    let error = false;
    const errorFields = {
      ...customErrorTemp.errorfields,
    };

    const { isTouched: desginationTouched } = getFieldState("desgination");
    const { isTouched: selectedDoctorIdTouched } =
      getFieldState("selectedDoctorId");
    const { isTouched: scheduleForTouched } = getFieldState("scheduleFor");
    const { isTouched: fromDateTouched } = getFieldState("fromDate");
    const { isTouched: toDateTouched } = getFieldState("toDate");
    const { isTouched: onSiteShiftStartTimeTouched } = getFieldState(
      "onSiteShiftStartTime"
    );
    const { isTouched: onSiteShiftEndTimeTouched } =
      getFieldState("onSiteShiftEndTime");
    const { isTouched: breakStartTimeTouched } =
      getFieldState("breakStartTime");
    const { isTouched: breakEndTimeTouched } = getFieldState("breakEndTime");

    if (designation !== "") {
      errorFields.desgination = "";
    } else if (desginationTouched && designation === "") {
      errorFields.desgination = "Please select designation.";
    }

    if (selectedDoctorId !== "") {
      errorFields.selectedDoctorId = "";
    } else if (selectedDoctorIdTouched && selectedDoctorId === "") {
      errorFields.selectedDoctorId = "Please select name.";
    }

    if (scheduleFor !== "") {
      errorFields.scheduleFor = "";
    } else if (scheduleForTouched && scheduleFor === "") {
      errorFields.scheduleFor = "Please select schedule for";
    }

    if (onSiteShiftStartTime?.isValid()) {
      errorFields.onSiteShiftStartTime = "";
    } else if (
      onSiteShiftStartTimeTouched &&
      !onSiteShiftStartTime?.isValid()
    ) {
      errorFields.onSiteShiftStartTime = "Please enter a valid time";
    }

    if (onSiteShiftEndTime?.isValid()) {
      errorFields.onSiteShiftEndTime = "";
    } else if (onSiteShiftEndTimeTouched && !onSiteShiftEndTime?.isValid()) {
      errorFields.onSiteShiftEndTime = "Please enter a valid time";
    }

    if (!!breakStartTime) {
      if (breakStartTime?.isValid()) {
        errorFields.breakStartTime = "";
      } else if (breakStartTimeTouched && !breakStartTime?.isValid()) {
        errorFields.breakStartTime = "Please enter a valid time";
      }

      if (breakEndTime?.isValid()) {
        errorFields.breakEndTime = "";
      } else if (breakEndTimeTouched && !breakEndTime?.isValid()) {
        errorFields.breakEndTime = "Please enter a valid time";
      }
    }

    if (fromDate?.isValid()) {
      if (
        !fromDate.isBefore(new Date(), "date") &&
        !fromDate.isAfter(
          dayjs(new Date()).add(noOfFutureDaysAllowed, "day"),
          "date"
        )
      ) {
        errorFields.fromDate = "";
      } else {
        errorFields.fromDate = `Please select a date between ${dayjs(
          new Date()
        ).format(DATE_FORMAT)} to ${dayjs(new Date())
          .add(noOfFutureDaysAllowed, "day")
          .format(DATE_FORMAT)}`;
      }
    } else if (fromDateTouched && !fromDate?.isValid()) {
      errorFields.fromDate = "Please enter a valid from date";
    }

    if (toDate?.isValid()) {
      if (
        !toDate.isBefore(new Date(), "date") &&
        !toDate.isAfter(
          dayjs(new Date()).add(noOfFutureDaysAllowed, "day"),
          "date"
        )
      ) {
        errorFields.toDate = "";
      } else if (scheduleFor === AddShifConstants.CUSTOM) {
        errorFields.toDate = `Please select a date between ${dayjs(
          new Date()
        ).format(DATE_FORMAT)} to ${dayjs(new Date())
          .add(noOfFutureDaysAllowed, "day")
          .format(DATE_FORMAT)}`;
      } else {
      }
    } else if (toDateTouched && !toDate?.isValid()) {
      errorFields.toDate = "Please enter a valid to date";
    }

    if (
      fromDateTouched &&
      fromDate?.isValid() &&
      scheduleFor === AddShifConstants.NO_REPEAT &&
      !fromDate?.isSame(toDate)
    ) {
      setValue("toDate", fromDate, {
        shouldTouch: true,
        shouldValidate: true,
      });
    }

    if (
      fromDateTouched &&
      fromDate?.isValid() &&
      toDate?.isValid() &&
      scheduleFor !== AddShifConstants.NO_REPEAT &&
      fromDate.isAfter(toDate, "date")
    ) {
      errorFields.fromDate = AddShifConstants.ERRORS.FROM_DATE;
      errorFields.toDate = AddShifConstants.ERRORS.TO_DATE;
    }

    // shift start time should be less than shift end time;
    if (
      onSiteShiftStartTimeTouched &&
      onSiteShiftEndTimeTouched &&
      onSiteShiftEndTime?.isValid() &&
      onSiteShiftStartTime?.isValid() &&
      compareTime(onSiteShiftStartTime, onSiteShiftEndTime, ">=")
    ) {
      errorFields.onSiteShiftStartTime = AddShifConstants.ERRORS.SHIFT_START;
      errorFields.onSiteShiftEndTime = AddShifConstants.ERRORS.SHIFT_END;
    }

    // break start time  & break end time should between shift start and shift end time;
    if (!!breakStartTime) {
      if (
        breakStartTimeTouched &&
        breakStartTime?.isValid() &&
        onSiteShiftEndTime?.isValid() &&
        onSiteShiftStartTime?.isValid() &&
        (compareTime(breakStartTime, onSiteShiftStartTime, "<=") ||
          compareTime(breakStartTime, onSiteShiftEndTime, ">="))
      ) {
        errorFields.breakStartTime =
          AddShifConstants.ERRORS.BREAK_START_INBETWEEN;
      } else if (
        breakStartTimeTouched &&
        breakEndTimeTouched &&
        breakStartTime?.isValid() &&
        breakEndTime?.isValid() &&
        compareTime(breakStartTime, breakEndTime, ">=")
      ) {
        errorFields.breakStartTime = AddShifConstants.ERRORS.BREAK_START;
      }

      if (
        breakEndTimeTouched &&
        breakEndTime?.isValid() &&
        onSiteShiftEndTime?.isValid() &&
        onSiteShiftStartTime?.isValid() &&
        (compareTime(breakEndTime, onSiteShiftStartTime, "<=") ||
          compareTime(breakEndTime, onSiteShiftEndTime, ">="))
      ) {
        errorFields.breakEndTime = AddShifConstants.ERRORS.BREAK_END_INBETWEEN;
      } else if (
        breakEndTimeTouched &&
        breakStartTimeTouched &&
        breakStartTime?.isValid() &&
        breakEndTime?.isValid() &&
        compareTime(breakStartTime, breakEndTime, ">=")
      ) {
        errorFields.breakEndTime = AddShifConstants.ERRORS.BREAK_END;
      } else if (
        breakEndTimeTouched &&
        breakStartTimeTouched &&
        breakStartTime?.isValid() &&
        breakEndTime?.isValid() &&
        maximumAllowedBreakHourInMin &&
        breakEndTime.hour() * 60 +
          breakEndTime.minute() -
          (breakStartTime.hour() * 60 + breakStartTime.minute()) >
          maximumAllowedBreakHourInMin
      ) {
        setBreakHourWarning(
          AddShifConstants.ERRORS.BREAK_END_LIMIT_EXCEED.replace(
            "{0}",
            `${maximumAllowedBreakHourInMin / 60} ${
              maximumAllowedBreakHourInMin / 60 > 1 ? "hours" : "hour"
            }`
          )
        );
      } else if (
        breakEndTimeTouched &&
        breakStartTimeTouched &&
        breakStartTime?.isValid() &&
        breakEndTime?.isValid() &&
        maximumAllowedBreakHourInMin &&
        breakEndTime.hour() * 60 +
          breakEndTime.minute() -
          (breakStartTime.hour() * 60 + breakStartTime.minute()) <=
          maximumAllowedBreakHourInMin
      ) {
        setBreakHourWarning(null);
      }
    } else {
      errorFields.breakEndTime = "";
      errorFields.breakStartTime = "";
    }

    for (const [key, value] of Object.entries(errorFields)) {
      if (!!value) {
        error = true;
      }
    }

    if (DistrictIdsList?.length || StoreIdsList?.length) {
      clearErrors("DistrictIds");
      clearErrors("StoreIds");
    }
    setcustomErrors({ error: error, errorfields: { ...errorFields } });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    getFieldState,
    touchedFields,
    designation,
    selectedDoctorId,
    scheduleFor,
    fromDate,
    toDate,
    onSiteShiftStartTime,
    onSiteShiftEndTime,
    breakStartTime,
    breakEndTime,
    maximumAllowedBreakHourInMin,
    DistrictIdsList,
    StoreIdsList,
  ]);

  useEffect(() => {
    formValidatonOntype();
  }, [formValidatonOntype]);

  const updateEndDate = (date: Dayjs) => {
    if (scheduleFor === AddShifConstants.CUSTOM) {
      setValue("toDate", dayjs(date.format(DATE_FORMAT)), {
        shouldTouch: true,
        shouldValidate: true,
      });
    }
  };

  const onSubmit: SubmitHandler<AddDoctorShiftFormDTO> = (data) => {
    // form submit logic;
    onSubmitformValidation();
    const {
      desgination,
      selectedDoctorId,
      scheduleFor,
      fromDate,
      toDate,
      onSiteShiftStartTime,
      onSiteShiftEndTime,
      breakStartTime,
      breakEndTime,
      DistrictIds,
      StoreIds,
    } = data;

    if (!customErrors.error && !isEdit) {
      let addShiftBodyData: AddDoctorScheduleBodyDTO = {
        StartDate: fromDate.format(DOCTOR_SCHEDULER_API_DATE_FORMAT),
        EndDate: toDate.format(DOCTOR_SCHEDULER_API_DATE_FORMAT),
        WHStartTime: onSiteShiftStartTime?.format("HH:mm") as string,
        WHEndTime: onSiteShiftEndTime?.format("HH:mm") as string,
        NWHStartTime: breakStartTime?.format("HH:mm") as string,
        NWHEndTime: breakEndTime?.format("HH:mm") as string,
        DoctorId: Number(selectedDoctorId),
        StoreId: Number(selectedStoreId),
        IsRecurring: Number(recurrenceData?.IsRecurring),
        RecurringPeriodTypeId: Number(recurrenceData?.RecurringPeriodTypeId),
        RecurringPeriodInterval: Number(
          recurrenceData?.RecurringPeriodInterval
        ),
        RecurringPeriodDayNumber: Number(
          recurrenceData?.RecurringPeriodDayNumber
        ),
        NoOfOccurrence: Number(recurrenceData?.NoOfOccurrence),
        IsRecurringOnSunday: Number(recurrenceData?.IsRecurringOnSunday),
        IsRecurringOnMonday: Number(recurrenceData?.IsRecurringOnMonday),
        IsRecurringOnTuesday: Number(recurrenceData?.IsRecurringOnTuesday),
        IsRecurringOnWednesday: Number(recurrenceData?.IsRecurringOnWednesday),
        IsRecurringOnThursday: Number(recurrenceData?.IsRecurringOnThursday),
        IsRecurringOnFriday: Number(recurrenceData?.IsRecurringOnFriday),
        IsRecurringOnSaturday: Number(recurrenceData?.IsRecurringOnSaturday),
        IsDoctorSchedule: !isUsedForVOSchedule ? 1 : 0,
        DistrictIds: DistrictIds?.length ? DistrictIds : [],
        StoreIds: StoreIds?.length ? StoreIds : [],
      };
      if (!breakStartTime) {
        delete addShiftBodyData.NWHStartTime;
        delete addShiftBodyData.NWHEndTime;
      }
      addDoctorSchedule(addShiftBodyData)
        .then((response) => {
          if (!response.data.Result.IsAllSuccess) {
            // Handle logic for showing alert!!
            const errorResponsesByDate =
              response.data.Result.Responses.slice(1);
            addAlerts(errorResponsesByDate);
          }
          setOnSaveErrorMessages([]);
          showSnackBar(
            response.data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          reFetchData();
          handleAddShiftModalClose();
        })
        .catch((error) => {
          if (
            error?.response?.data?.Result?.Responses &&
            error?.response?.data?.Result?.Responses?.length > 0
          ) {
            const errorArrayByDate = error?.response?.data?.Result?.Responses;
            const transformedAlerts = errorArrayByDate.map(
              (item: ResponseByDateDTO) => {
                const message = `${
                  item.WorkDate
                    ? dayjs(item.WorkDate).format(DATE_FORMAT)
                    : "Message"
                } : ${item.Message}`;
                return message;
              }
            );
            setOnSaveErrorMessages(transformedAlerts);
          } else {
            setOnSaveErrorMessages([]);
            showSnackBar(
              error.response
                ? error.response.data.Error?.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
          }
        });
    } else if (!customErrors.error && isEdit) {
      let editShiftBodyData: EditDoctorScheduleBodyDTO = {
        StartDate: fromDate.format(DOCTOR_SCHEDULER_API_DATE_FORMAT),
        EndDate: toDate.format(DOCTOR_SCHEDULER_API_DATE_FORMAT),
        WHStartTime: onSiteShiftStartTime?.format("HH:mm") as string,
        WHEndTime: onSiteShiftEndTime?.format("HH:mm") as string,
        NWHStartTime: breakStartTime?.format("HH:mm") as string,
        NWHEndTime: breakEndTime?.format("HH:mm") as string,
        DoctorId: Number(selectedDoctorId),
        StoreId: Number(selectedStoreId),
        IsRecurring: Number(recurrenceData?.IsRecurring),
        RecurringPeriodTypeId: Number(recurrenceData?.RecurringPeriodTypeId),
        RecurringPeriodInterval: Number(
          recurrenceData?.RecurringPeriodInterval
        ),
        RecurringPeriodDayNumber: Number(
          recurrenceData?.RecurringPeriodDayNumber
        ),
        NoOfOccurrence: Number(recurrenceData?.NoOfOccurrence),
        IsRecurringOnSunday: Number(recurrenceData?.IsRecurringOnSunday),
        IsRecurringOnMonday: Number(recurrenceData?.IsRecurringOnMonday),
        IsRecurringOnTuesday: Number(recurrenceData?.IsRecurringOnTuesday),
        IsRecurringOnWednesday: Number(recurrenceData?.IsRecurringOnWednesday),
        IsRecurringOnThursday: Number(recurrenceData?.IsRecurringOnThursday),
        IsRecurringOnFriday: Number(recurrenceData?.IsRecurringOnFriday),
        IsRecurringOnSaturday: Number(recurrenceData?.IsRecurringOnSaturday),
        IsDoctorSchedule: !isUsedForVOSchedule ? 1 : 0,
        DistrictIds: DistrictIds?.length ? DistrictIds : [],
        StoreIds: StoreIds?.length ? StoreIds : [],
        ClinicalSchWorkDayId: Number(slotId),
        IsBatchEdit: isBatchEdit,
      };

      if (!breakStartTime) {
        delete editShiftBodyData.NWHStartTime;
        delete editShiftBodyData.NWHEndTime;
      }

      if (
        !!contextData &&
        !!contextData?.slotInfo &&
        contextData?.slotInfo?.IsRecurring === false &&
        editShiftBodyData.IsRecurring === Number(true)
      ) {
        editShiftBodyData.IsBatchEdit = true;
      }

      editDoctorSchedule(editShiftBodyData)
        .then((response) => {
          if (!response.data.Result.IsAllSuccess) {
            // Handle logic for showing alert!!
            const errorResponsesByDate =
              response.data.Result.Responses.slice(1);
            addAlerts(errorResponsesByDate);
          }
          setOnSaveErrorMessages([]);

          showSnackBar(
            response.data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          setEditConfirmationModal(false);
          handleAddShiftModalClose();
          reFetchData();
        })
        .catch((error) => {
          setEditConfirmationModal(false);
          if (
            error?.response?.data?.Result?.Responses &&
            error?.response?.data?.Result?.Responses?.length > 0
          ) {
            const errorArrayByDate = error?.response?.data?.Result?.Responses;

            const transformedAlerts = errorArrayByDate.map(
              (item: ResponseByDateDTO) => {
                const message = `${
                  item.WorkDate
                    ? dayjs(item.WorkDate).format(DATE_FORMAT)
                    : "Message"
                } : ${item.Message}`;
                return message;
              }
            );
            setOnSaveErrorMessages(transformedAlerts);
          } else {
            showSnackBar(
              error.response
                ? error.response.data.Error?.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
          }
        });
    } else {
      setOnSaveErrorMessages([]);
      onSubmitformValidation();
      formValidatonOntype();
    }
  };

  const saveButtonHandler = (data: AddDoctorShiftFormDTO) => {
    if (!!contextData?.slotInfo?.IsRecurring && !customErrors.error) {
      setEditConfirmationModal(true);
    } else {
      onSubmit(data);
    }
  };

  // for resetting and clear form fields
  useEffect(() => {
    return () => {
      if (!addShiftOpen) {
        setIsEdit(false);
        setSlotId("");
        reset();
        setRecurrenceData({ ...initialDataForRecurrence });
        setcustomErrors({
          error: false,
          errorfields: {
            desgination: "",
            selectedDoctorId: "",
            scheduleFor: "",
            onSiteShiftStartTime: "",
            onSiteShiftEndTime: "",
            fromDate: "",
            toDate: "",
            breakStartTime: "",
            breakEndTime: "",
          },
        });
        setBreakHourWarning(null);
      }
    };
  }, [addShiftOpen, clearData, reset]);

  const addShiftForm = (
    <>
      <Box className={styles.addShiftFormWrapper}>
        <form>
          <Box className={styles.alertsWraper}>
            {onSaveErrorMessages?.length > 0 ? (
              <>
                <Alert
                  severity="error"
                  onClose={() => setOnSaveErrorMessages([])}
                  className={styles.alertClass}
                >
                  <AlertTitle>Error</AlertTitle>
                  <Box className={styles.alertsContentWrapper}>
                    <AlertMessages
                      messageArray={onSaveErrorMessages}
                      showCompactVersion={false}
                    />
                  </Box>
                </Alert>
              </>
            ) : (
              <></>
            )}
          </Box>
          <Box className={styles.displayFlexWithColumn}>
            <CustomRecurrence
              recurrenceTypes={recurrenceTypes}
              openPopOver={recurrenceModal}
              setOpenPopOver={setRecurrenceModal}
              anchorElement={
                customSelectRef?.current ? customSelectRef.current : null
              }
              updateEndDate={updateEndDate}
              fromDate={fromDate}
              toDate={toDate}
              numberOfFutureDaysAllowed={noOfFutureDaysAllowed}
              setRecurrenceData={setRecurrenceData}
              recurrenceData={recurrenceData}
            />

            <Box>
              <Controller
                control={control}
                name="desgination"
                rules={{
                  required: true,
                  validate: (value) => !!value,
                }}
                disabled
                render={({
                  field: { onChange, name, value, onBlur },
                  fieldState: { invalid, isDirty },
                  formState: { errors },
                }) => (
                  <>
                    <CustomSelectInput
                      required={true}
                      disabled={true}
                      onOpen={onBlur}
                      label={AddShifConstants.LABEL.DESIGNATION}
                      items={AddShifConstants.DESIGNATIONS?.map(
                        (item: DesginationDTO) => {
                          return {
                            name: item.designationName,
                            value: item.designationId,
                          };
                        }
                      )}
                      value={value}
                      onChange={(newValue: string) => {
                        onChange(newValue ? newValue : "");
                      }}
                      labelStyle={styles.labelStyle}
                    />
                  </>
                )}
              />
              {customErrors.errorfields.desgination !== "" ? (
                <FormHelperText className={styles.error}>
                  {customErrors.errorfields.desgination}
                </FormHelperText>
              ) : (
                <></>
              )}
            </Box>
            <Box>
              <Controller
                control={control}
                name="selectedDoctorId"
                rules={{
                  required: true,
                  validate: (value) => !!value,
                }}
                render={({
                  field: { onChange, name, value, onBlur },
                  fieldState: { invalid, isDirty },
                }) => (
                  <>
                    <FormControl
                      fullWidth
                      className={styles.customSchedulerAutoCompleteInputWrapper}
                    >
                      <Box className={styles.customAutoCompleteLabelWrapper}>
                        <label className={styles.customSelectLabel}>
                          {AddShifConstants.LABEL.NAME}
                        </label>
                      </Box>
                      <Autocomplete
                        id="selectedEmployee"
                        popupIcon={
                          <Image
                            src={arrowDown}
                            alt={"arrow-down"}
                            width={12}
                            height={24}
                          />
                        }
                        options={
                          listItemForSelectedDesignation as DoctorListItemDTO[]
                        }
                        getOptionLabel={(listItemForSelectedDesignation) =>
                          listItemForSelectedDesignation.FullName
                        }
                        isOptionEqualToValue={(option, value) => {
                          return option.userId === value.userId;
                        }}
                        noOptionsText={"No employee found"}
                        renderOption={(
                          props,
                          listItemForSelectedDesignation
                        ) => (
                          <Box
                            component={"li"}
                            {...props}
                            key={listItemForSelectedDesignation.userId}
                          >
                            {listItemForSelectedDesignation.FullName}
                          </Box>
                        )}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            placeholder="Select"
                            className={styles.customAutoCompleteInput}
                          />
                        )}
                        value={selectedEmployee}
                        onChange={(
                          event: any,
                          newValue: DoctorListItemDTO | null
                        ) => {
                          setSelectedEmployee(newValue);
                          onChange(newValue ? newValue?.userId : "");
                        }}
                      />
                    </FormControl>
                  </>
                )}
              />
              {customErrors.errorfields.selectedDoctorId !== "" ? (
                <FormHelperText className={styles.error}>
                  {customErrors.errorfields.selectedDoctorId}
                </FormHelperText>
              ) : (
                <></>
              )}
            </Box>
          </Box>
          <Box className={styles.subFormWrapper}>
            <Box>
              <Controller
                control={control}
                rules={{
                  required: true,
                  validate: (value) => !!value,
                }}
                name="scheduleFor"
                render={({
                  field: { onChange, name, value, onBlur },
                  fieldState: { invalid, isDirty },
                  formState: { errors },
                }) => (
                  <>
                    <CustomSelectInput
                      ref={customSelectRef}
                      label={AddShifConstants.LABEL.SCHEDULE_FOR}
                      items={AddShifConstants.SCHEDULE_FOR?.map(
                        (item: ScheduleForDTO) => {
                          return {
                            name: item.name,
                            value: item.value,
                          };
                        }
                      )}
                      value={value}
                      onClose={monthOptionClickHandler}
                      onOpen={onBlur}
                      onChange={(newValue: string) => {
                        onChange(newValue ? newValue : "");
                      }}
                      labelStyle={styles.labelStyle}
                      outerStyle={styles.outerStyleScheduleFor}
                    />
                  </>
                )}
              />
              {customErrors.errorfields.scheduleFor !== "" ? (
                <FormHelperText className={styles.error}>
                  {customErrors.errorfields.scheduleFor}
                </FormHelperText>
              ) : (
                <></>
              )}
            </Box>
            <Divider
              component={"div"}
              orientation="horizontal"
              className={styles.divider}
            />
            <Box className={styles.displayFlexWithColumn}>
              <Box>
                <Controller
                  control={control}
                  name="fromDate"
                  rules={{
                    required: true,
                    validate: (value: Dayjs, formValues) =>
                      !!value &&
                      value.isValid() &&
                      !value.isAfter(formValues.toDate, "date") &&
                      !value.isBefore(dayjs(new Date()), "date") &&
                      !value.isAfter(
                        dayjs(new Date()).add(noOfFutureDaysAllowed, "day"),
                        "date"
                      ),
                  }}
                  render={({
                    field: { onChange, name, value, onBlur },
                    fieldState: { invalid, isDirty },
                    formState: { errors },
                  }) => (
                    <>
                      <CustomDateInput
                        labelStyle={styles.labelStyle}
                        label={AddShifConstants.LABEL.FROM_DATE}
                        value={value}
                        onChange={(date: Dayjs) => {
                          onChange(date);
                          onBlur();
                        }}
                        onOpen={onBlur}
                        format={DATE_FORMAT}
                        minDate={dayjs(new Date().setHours(0, 0, 0, 0))}
                        maxDate={dayjs(new Date().setHours(23, 59, 0, 0)).add(
                          noOfFutureDaysAllowed,
                          "day"
                        )}
                        customDatePickerStyle={
                          customErrors.errorfields.fromDate
                            ? styles.hasError
                            : ""
                        }
                      />
                    </>
                  )}
                />
                {customErrors.errorfields.fromDate !== "" ? (
                  <FormHelperText className={styles.error}>
                    {customErrors.errorfields.fromDate}
                  </FormHelperText>
                ) : (
                  <></>
                )}
              </Box>
              <Box>
                <Controller
                  control={control}
                  name="toDate"
                  rules={{
                    required: true,
                    validate: (value: Dayjs, formValues) =>
                      !!value &&
                      value.isValid() &&
                      !value.isBefore(formValues.fromDate, "date") &&
                      !value.isBefore(dayjs(new Date()), "date") &&
                      !value.isAfter(
                        dayjs(new Date()).add(noOfFutureDaysAllowed, "day"),
                        "date"
                      ),
                  }}
                  render={({
                    field: { onChange, name, value, onBlur },
                    fieldState: { invalid, isDirty },
                    formState: { errors },
                  }) => (
                    <>
                      <CustomDateInput
                        labelStyle={styles.labelStyle}
                        label={AddShifConstants.LABEL.TO_DATE}
                        value={value}
                        onChange={(date: Dayjs) => {
                          onChange(date);
                          onBlur();
                        }}
                        onOpen={onBlur}
                        disabled={scheduleFor === AddShifConstants.NO_REPEAT}
                        format={DATE_FORMAT}
                        minDate={dayjs(new Date().setHours(0, 0, 0, 0))}
                        maxDate={dayjs(new Date().setHours(23, 59, 0, 0)).add(
                          noOfFutureDaysAllowed,
                          "day"
                        )}
                        customDatePickerStyle={
                          customErrors.errorfields.toDate ? styles.hasError : ""
                        }
                      />
                    </>
                  )}
                />
                {customErrors.errorfields.toDate !== "" ? (
                  <FormHelperText className={styles.error}>
                    {customErrors.errorfields.toDate}
                  </FormHelperText>
                ) : (
                  <></>
                )}
              </Box>
            </Box>
            <Typography className={styles.subHeading}>
              {AddShifConstants.ON_SITE_TIME}
            </Typography>
            <Box className={styles.displayFlexWithColumn}>
              <Box>
                <Controller
                  control={control}
                  name="onSiteShiftStartTime"
                  rules={{
                    required: true,
                    validate: (value, formValues) =>
                      !!value &&
                      value.isValid() &&
                      compareTime(
                        value,
                        formValues?.onSiteShiftEndTime as Dayjs,
                        "<"
                      ),
                  }}
                  render={({
                    field: { onChange, name, value, onBlur },
                    fieldState: { invalid, isDirty },
                    formState: { errors },
                  }) => (
                    <>
                      <CustomTimePicker
                        label={`${AddShifConstants.LABEL.FROM} *`}
                        labelStyle={styles.labelStyle}
                        value={value}
                        onChange={(newValue: Dayjs) => {
                          onChange(newValue);
                          onBlur();
                        }}
                        onOpen={onBlur}
                        timeSteps={AddShifConstants.TIME_RANGES}
                        customTimePickerStyle={
                          customErrors.errorfields.onSiteShiftStartTime
                            ? styles.hasError
                            : ""
                        }
                      />
                    </>
                  )}
                />
                {customErrors.errorfields.onSiteShiftStartTime !== "" ? (
                  <FormHelperText className={styles.error}>
                    {customErrors.errorfields.onSiteShiftStartTime}
                  </FormHelperText>
                ) : (
                  <></>
                )}
              </Box>
              <Box>
                <Controller
                  control={control}
                  name="onSiteShiftEndTime"
                  rules={{
                    required: true,
                    validate: (value, formValues) =>
                      !!value &&
                      value.isValid() &&
                      compareTime(
                        value,
                        formValues?.onSiteShiftStartTime as Dayjs,
                        ">"
                      ),
                  }}
                  render={({
                    field: { onChange, name, value, onBlur },
                    fieldState: { invalid, isDirty },
                    formState: { errors },
                  }) => (
                    <>
                      <>
                        <CustomTimePicker
                          label={`${AddShifConstants.LABEL.TO} *`}
                          labelStyle={styles.labelStyle}
                          value={value}
                          onChange={(newValue: Dayjs) => {
                            onChange(newValue);
                            onBlur();
                          }}
                          onOpen={onBlur}
                          timeSteps={AddShifConstants.TIME_RANGES}
                          customTimePickerStyle={
                            customErrors.errorfields.onSiteShiftEndTime
                              ? styles.hasError
                              : ""
                          }
                        />
                      </>
                    </>
                  )}
                />
                {customErrors.errorfields.onSiteShiftEndTime !== "" ? (
                  <FormHelperText className={styles.error}>
                    {customErrors.errorfields.onSiteShiftEndTime}
                  </FormHelperText>
                ) : (
                  <></>
                )}
              </Box>
            </Box>

            <Divider
              component={"div"}
              orientation="horizontal"
              className={styles.divider1}
            />

            <Typography className={styles.subHeading1}>
              {AddShifConstants.BREAK_HOUR}
            </Typography>
            <Box className={styles.displayFlexWithColumn}>
              <Box>
                <Controller
                  control={control}
                  name="breakStartTime"
                  rules={{
                    required: false,
                    validate: (value, formValues) => {
                      if (!!value) {
                        return (
                          value.isValid() &&
                          compareTime(
                            value,
                            formValues.breakEndTime as Dayjs,
                            "<"
                          ) &&
                          compareTime(
                            value,
                            formValues.onSiteShiftStartTime as Dayjs,
                            ">"
                          ) &&
                          compareTime(
                            value,
                            formValues.onSiteShiftEndTime as Dayjs,
                            "<"
                          )
                        );
                      } else {
                        return true;
                      }
                    },
                  }}
                  render={({
                    field: { onChange, name, value, onBlur },
                    fieldState: { invalid, isDirty },
                    formState: { errors },
                  }) => (
                    <>
                      <CustomTimePicker
                        label={AddShifConstants.LABEL.FROM}
                        labelStyle={styles.labelStyle}
                        value={value}
                        disabled={!isBreakHourEditable}
                        onChange={(newValue: Dayjs) => {
                          onChange(newValue);
                          let breakEndTimeTemp = newValue?.isValid()
                            ? newValue.add(
                                maximumAllowedBreakHourInMin,
                                "minutes"
                              )
                            : null;
                          if (newValue?.isValid() || !newValue) {
                            setValue("breakEndTime", breakEndTimeTemp, {
                              shouldTouch: true,
                              shouldValidate: true,
                            });
                          }
                          breakHourWarning && setBreakHourWarning(null);
                          onBlur();
                        }}
                        onOpen={onBlur}
                        timeSteps={AddShifConstants.TIME_RANGES}
                        customTimePickerStyle={
                          customErrors.errorfields.breakStartTime
                            ? styles.hasError
                            : ""
                        }
                      />
                    </>
                  )}
                />
                {customErrors.errorfields.breakStartTime !== "" ? (
                  <FormHelperText className={styles.error}>
                    {customErrors.errorfields.breakStartTime}
                  </FormHelperText>
                ) : (
                  <></>
                )}
              </Box>
              <Box>
                <Controller
                  control={control}
                  name="breakEndTime"
                  rules={{
                    required: !!breakStartTime,
                    validate: (value, formValues) => {
                      if (!!formValues.breakStartTime) {
                        return (
                          !!value &&
                          value.isValid() &&
                          compareTime(
                            value,
                            formValues.breakStartTime as Dayjs,
                            ">"
                          ) &&
                          compareTime(
                            value,
                            formValues.onSiteShiftStartTime as Dayjs,
                            ">"
                          ) &&
                          compareTime(
                            value,
                            formValues.onSiteShiftEndTime as Dayjs,
                            "<"
                          )
                        );
                      } else {
                        return true;
                      }
                    },
                  }}
                  render={({
                    field: { onChange, name, value, onBlur },
                    fieldState: { invalid, isDirty },
                    formState: { errors },
                  }) => (
                    <>
                      <CustomTimePicker
                        label={AddShifConstants.LABEL.TO}
                        labelStyle={styles.labelStyle}
                        value={value}
                        onChange={(newValue: Dayjs) => {
                          onChange(newValue);
                          onBlur();
                        }}
                        onOpen={onBlur}
                        disabled={!isBreakHourEditable}
                        timeSteps={AddShifConstants.TIME_RANGES}
                        customTimePickerStyle={
                          customErrors.errorfields.breakEndTime
                            ? styles.hasError
                            : ""
                        }
                      />
                    </>
                  )}
                />
                {customErrors.errorfields.breakEndTime !== "" ? (
                  <FormHelperText className={styles.error}>
                    {customErrors.errorfields.breakEndTime}
                  </FormHelperText>
                ) : !!breakHourWarning ? (
                  <FormHelperText className={styles.info}>
                    {breakHourWarning}
                  </FormHelperText>
                ) : (
                  <></>
                )}
              </Box>
            </Box>

            {isCDC && isUsedForVOSchedule && (
              <>
                <Divider
                  component={"div"}
                  orientation="horizontal"
                  className={styles.divider1}
                />
                <Typography className={styles.subHeading1}>
                  {AddShifConstants.AVAILABILITY}
                </Typography>
                <Grid container spacing={"20px"}>
                  <Grid
                    item
                    xs={12}
                    md={6}
                    className={styles.multiselectContainer}
                  >
                    <Controller
                      control={control}
                      name="StoreIds"
                      rules={{
                        required: !getValues("DistrictIds")?.length,
                      }}
                      render={({
                        field: { onChange, name, value, onBlur },
                        fieldState: { invalid, isDirty },
                        formState: { errors },
                      }) => (
                        <Box>
                          <MultiSelect
                            data-testid="store-test-id"
                            label={
                              <InputLabel
                                className={styles.multiSelectInputLabel}
                                htmlFor="bIStoreLabel"
                              >
                                Store
                              </InputLabel>
                            }
                            changeHandler={(newValue) => {
                              handleChangeMultiselectDropDown(
                                newValue,
                                "store"
                              );
                              onChange(
                                newValue?.map((data: SelectOption) => data.Id)
                              );
                            }}
                            list={storeOptions}
                            keyName={"store"}
                            value={storeSelectData}
                            placeHolderText={DSCancelShiftPromptConstants.STORE}
                            err={{
                              error: errors?.StoreIds?.type == "required",
                              errorMessage: "Please select a store or district",
                            }}
                          />
                        </Box>
                      )}
                    />
                  </Grid>
                  <Grid
                    item
                    xs={12}
                    md={6}
                    className={styles.multiselectContainer}
                  >
                    <Controller
                      control={control}
                      name="DistrictIds"
                      rules={{
                        required: !getValues("StoreIds")?.length,
                      }}
                      render={({
                        field: { onChange, name, value, onBlur },
                        fieldState: { invalid, isDirty },
                        formState: { errors },
                      }) => (
                        <Box>
                          <MultiSelect
                            data-testid="district-test-id"
                            label={
                              <InputLabel
                                className={styles.multiSelectInputLabel}
                                htmlFor="bIDistrictLabel"
                              >
                                District
                              </InputLabel>
                            }
                            changeHandler={(newValue) => {
                              handleChangeMultiselectDropDown(
                                newValue,
                                "district"
                              );
                              onChange(
                                newValue?.map((data: SelectOption) => data.Id)
                              );
                            }}
                            err={{
                              error: errors?.DistrictIds?.type == "required",
                              errorMessage: "Please select a district or store",
                            }}
                            list={districtOptions}
                            keyName={"district"}
                            value={districtSelectData}
                            placeHolderText={
                              DSCancelShiftPromptConstants.DISTRICT
                            }
                          />
                        </Box>
                      )}
                    />
                  </Grid>
                </Grid>
              </>
            )}
          </Box>
        </form>
      </Box>
    </>
  );

  const modalFooterContnet = (
    <>
      <Box className={styles.saveButtonWrapper}>
        <CustomButton
          buttonLabel={AddShifConstants.SAVE}
          buttonType={Buttontype.Primary}
          clickHandler={handleSubmit(saveButtonHandler, onSubmitformValidation)}
        />
      </Box>
    </>
  );

  return (
    <>
      <AppointmentModal
        open={addShiftOpen}
        handleClose={handleAddShiftModalClose}
        modalHeading={
          isEdit
            ? AddShifConstants.EDIT_DOCTOR_SCHEDULE
            : AddShifConstants.ADD_DOCTOR_SCHEDULE
        }
        modalConent={addShiftForm}
        footerContent={modalFooterContnet}
        customClass={styles.addShiftContnetWrapper}
      />
      <EditShitconfirmationDialog
        open={editConfirmationModal}
        setOpen={setEditConfirmationModal}
        isBatchEdit={isBatchEdit}
        handleEditOptionChange={handleEditOptionChange}
        saveButtonHandler={onSubmit}
        handleSubmit={handleSubmit}
      />
    </>
  );
};

export default AddShift;
