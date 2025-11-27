import {
  AlertColor,
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  IconButton,
  InputLabel,
  Radio,
  RadioGroup,
} from "@mui/material";
import React, {
  useContext,
  useEffect,
  useState,
} from "react";

import styles from "./DSCancelShiftPrompt.module.scss";
import { DoctorSchedulerContext } from "../../context/DoctorSchedulerContext";
import {
  Controller,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import CustomSelectInput from "../common/CustomSelectInput/CustomSelectInput";
import closeIcon from "../../../../assets/Images/icons/crossIcon.svg";
import Image from "next/image";
import {
  cancelDoctorSchedule,
  getAllMasterLookupByType,
} from "../../service/doctorScheduler.service";
import { MasterLookUpTypesConstant } from "../../constants/masterLookUpType.constants";
import {
  CancelSchedulePayloadDTO,
  MasterLookUpResultDTO as ReasonDTO,
  SelectOption,
} from "../../types/doctorSchedulerSevice.types";
import {
  Buttontype,
  DSCancelShiftPromptPropsDTO,
  ResonForCancellationFormDTO,
} from "../../types/appointments.types";
import CustomButton from "../common/CustomButton/CustomButton";
import { DSCancelShiftPromptConstants } from "../../constants/dsCancelShiftPrompt.constants";

import { useSnackBar } from "../../context/SnackbarContext";
import {
  DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
} from "../../../../host/src/constants/common.constants";
import { ERROR_MESSAGE } from "../../../../host/src/constants/auth.constants";
import dayjs from "dayjs";
import MultiSelect from "../common/multiselect/MultiSelect";
import { useAppSelector } from "@root/host/src/store/useStore";

// Note : will be using this component for both Doctors & Vo conditionally ( VO cancel prompt will have stores & district multi select it will be enable only in cdc view)
const DSCancelShiftPrompt = (props: DSCancelShiftPromptPropsDTO) => {
  const { open, setOpen, reFetchData, isScheduleForVO } = props;
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);

  const [isBatchCancel, setIsBatchCancel] = useState<boolean>(false);
  const [isYesButtonClicked, setYesButtonClicked] = useState<boolean>(false);
  const [employeeName, setEmployeeName] = useState<string>("");
  const [employeeID, setEmployeeId] = useState<number | null>(null);

  const [slotId, setSlotId] = useState<number | null>(null);
  const [dateString, setDateString] = useState<string>("");
  const [reasonArray, setReasonArray] = useState<ReasonDTO[]>();
  const [storeSelectData, setStoreSelectData] = useState<SelectOption[]>([]);
  const [districtSelectData, setDistrictSelectData] = useState<SelectOption[]>(
    []
  );

  const [storeOptions, setStoreOptions] = useState<SelectOption[]>([]);
  const [districtOptions, setDistrictOptions] = useState<SelectOption[]>([]);
  const [isError, setIsError] = useState<boolean>(false);

  const {
    handleSubmit,
    control,
    reset,
    formState: { isSubmitted },
  } = useForm<ResonForCancellationFormDTO>({
    defaultValues: {
      reasonID: "",
    },
  });

  const { showSnackBar } = useSnackBar();

  // reading context value;
  const {
    data: contextData,
    setData,
    clearData,
  } = useContext(DoctorSchedulerContext);

  const handleCloseDialog = () => {
    clearData();
    setOpen(false);
  };

  useEffect(() => {
    if (!!contextData && open) {
      setEmployeeName(contextData?.employeeInfo.name);
      setEmployeeId(contextData?.employeeInfo?.id as number);
      if (contextData.date) {
      }
      if (contextData?.slotInfo) {
        setSlotId(Number(contextData?.slotInfo?.slotId));
        //set the options and selected data by default all selected for store & district in case of VO schedules
        const listOfDistricts = contextData?.slotInfo?.VoDistrictAvailability
          ?.length
          ? contextData?.slotInfo?.VoDistrictAvailability
          : [];
        const listOfStores = contextData?.slotInfo?.VoStoreAvailability?.length
          ? contextData?.slotInfo?.VoStoreAvailability
          : [];
        setDistrictOptions(listOfDistricts);
        setDistrictSelectData(listOfDistricts);
        setStoreOptions(listOfStores);
        setStoreSelectData(listOfStores);

        setDateString(
          dayjs(new Date(contextData?.slotInfo?.scheduleDate)).format(
            DATE_FORMAT
          )
        );
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contextData && open]);

  useEffect(() => {
    if (!open) {
      setYesButtonClicked(false);
      reset();
      setIsBatchCancel(false);
    }
  }, [open, reset]);

  // getting master lookup list.
  useEffect(() => {
    getAllMasterLookupByType(
      MasterLookUpTypesConstant.CLINICAL_SCHEDULE_CANCEL_REASON
    )
      .then((response) => {
        setReasonArray(response?.data?.Result);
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

  const handleCancelOptionChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!event?.target && !event.target?.value) return;
    const value =
      (event.target as HTMLInputElement).value === "false" ? false : true;
    setIsBatchCancel(value);
  };

  const handleYesButtonClick = () => {
    //check for store, district error;
    if (isCDC && !checkForError()) {
      setYesButtonClicked(true);
    } else if (!isCDC && !isScheduleForVO) {
      setYesButtonClicked(true);
    }
  };

  const handleChangeMultiselectDropDown = (
    newValue: SelectOption[],
    keyName: string
  ) => {
    switch (keyName) {
      case "storeIds":
        setStoreSelectData(newValue);
        break;
      case "districtIds":
        setDistrictSelectData(newValue);
        break;
    }
  };

  const checkForError = () => {
    let error = false;
    if (!districtSelectData?.length && !storeSelectData?.length) {
      setIsError(true);
      error = true;
    } else {
      setIsError(false);
    }
    return error;
  };

  useEffect(() => {
    checkForError();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [districtSelectData, storeSelectData]);

  const onSubmit: SubmitHandler<ResonForCancellationFormDTO> = (data) => {
    const { reasonID } = data;
    if (slotId) {
      const payload: CancelSchedulePayloadDTO = {
        cancelReasonId: Number(reasonID),
        clinicalSchWorkDayId: slotId,
        clinicalScheduleId: contextData?.slotInfo?.ClinicalScheduleId
          ? contextData?.slotInfo?.ClinicalScheduleId
          : 0, // will send 0 null is not accepted.
        isBatchCancel: isBatchCancel,
        isVoSchedule: isScheduleForVO,
        districtIds: districtSelectData?.length
          ? districtSelectData.map((data) => data.Id)
          : [],
        storeIds: storeSelectData?.length
          ? storeSelectData.map((data) => data.Id)
          : [],
      };

      cancelDoctorSchedule(payload)
        .then((response) => {
          handleCloseDialog();
          showSnackBar(
            response.data.Result.Message,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          reFetchData();
        })
        .catch((error) => {
          showSnackBar(
            error.response
              ? error.response.data.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
          handleCloseDialog();
        });
    }
  };

  const recurringEventChoiceJSXConent = (
    <>
      <Box className={styles.closeIconWrapper}>
        <IconButton aria-label="close-icon-button" onClick={handleCloseDialog}>
          <Image src={closeIcon} width={12} height={12} alt="close" />
        </IconButton>
      </Box>
      <DialogTitle className={styles.title}>
        Do you want to cancel {employeeName} schedule for {dateString} ?
      </DialogTitle>

      <DialogContent className={styles.content}>
        {contextData?.slotInfo?.IsRecurring && (
          <FormControl>
            <RadioGroup
              aria-labelledby="edit-recurring-confirmation-group"
              name="edit-recurring-confirmation-radio-buttons-group"
              value={isBatchCancel}
              onChange={handleCancelOptionChange}
            >
              <FormControlLabel
                value={false}
                control={<Radio />}
                label={DSCancelShiftPromptConstants.THIS_EVENT}
              />
              <FormControlLabel
                value={true}
                control={<Radio />}
                label={DSCancelShiftPromptConstants.THIS_AND_UPCOMING_EVENT}
              />
            </RadioGroup>
          </FormControl>
        )}
        {isScheduleForVO && isCDC && (
          <Box className={styles.formGroup}>
            <Grid container spacing={"20px"}>
              <Grid item xs={12} md={6} className={styles.multiselectContainer}>
                <Box>
                  <MultiSelect
                    data-testid="store-test-id"
                    label={
                      <InputLabel
                        className={styles.inputLabel}
                        htmlFor="bIStoreLabel"
                      >
                        Store
                      </InputLabel>
                    }
                    err={{
                      error: isError,
                      errorMessage: "Please select one store or district ",
                    }}
                    changeHandler={handleChangeMultiselectDropDown}
                    list={storeOptions}
                    keyName={"storeIds"}
                    value={storeSelectData}
                    placeHolderText={DSCancelShiftPromptConstants.STORE}
                  />
                </Box>
              </Grid>
              <Grid item xs={12} md={6} className={styles.multiselectContainer}>
                <Box>
                  <MultiSelect
                    data-testid="district-test-id"
                    label={
                      <InputLabel
                        className={styles.inputLabel}
                        htmlFor="bIDistrictLabel"
                      >
                        District
                      </InputLabel>
                    }
                    changeHandler={handleChangeMultiselectDropDown}
                    err={{
                      error: isError,
                      errorMessage: "Please select one store or district ",
                    }}
                    list={districtOptions}
                    keyName={"districtIds"}
                    value={districtSelectData}
                    placeHolderText={DSCancelShiftPromptConstants.DISTRICT}
                  />
                </Box>
              </Grid>
            </Grid>
          </Box>
        )}
      </DialogContent>

      <DialogActions className={styles.dialogActionWrapper}>
        <CustomButton
          buttonLabel={DSCancelShiftPromptConstants.NO}
          buttonType={Buttontype.Secondary}
          clickHandler={handleCloseDialog}
        />
        <CustomButton
          buttonLabel={DSCancelShiftPromptConstants.YES}
          buttonType={Buttontype.Primary}
          clickHandler={handleYesButtonClick}
        />
      </DialogActions>
    </>
  );

  const reasonForCancelJSXContent = (
    <>
      <Box className={styles.closeIconWrapper}>
        <IconButton aria-label="close-icon-button" onClick={handleCloseDialog}>
          <Image src={closeIcon} width={12} height={12} alt="close" />
        </IconButton>
      </Box>
      <DialogTitle className={styles.title}>
        Reason for cancel {employeeName} schedule for {dateString} ?
      </DialogTitle>
      <DialogContent className={styles.content}>
        <form>
          <Controller
            control={control}
            name="reasonID"
            rules={{ required: true }}
            render={({
              field: { onChange, name, value },
              fieldState: { invalid, isDirty },
              formState: { errors },
            }) => (
              <>
                <CustomSelectInput
                  data-testid="reasonID"
                  items={reasonArray?.map((item: ReasonDTO) => {
                    return {
                      name: item.Description,
                      value: item.Id,
                    };
                  })}
                  customselectclass={styles.customselectclass}
                  custommenuliststyle={styles.custommenuliststyle}
                  value={value}
                  onChange={(newValue: string) => {
                    onChange(newValue ? newValue : "");
                  }}
                  outerStyle={styles.outerStyle}
                />
                {errors.reasonID?.type == "required" ? (
                  <FormHelperText className={styles.error}>
                    {DSCancelShiftPromptConstants.REQUIRED}
                  </FormHelperText>
                ) : (
                  ""
                )}
              </>
            )}
          />
        </form>
      </DialogContent>
      <DialogActions
        className={`${styles.dialogActionWrapper} ${styles.justifyEnd}`}
      >
        <CustomButton
          buttonLabel={DSCancelShiftPromptConstants.SUBMIT}
          buttonType={Buttontype.Primary}
          clickHandler={handleSubmit(onSubmit)}
        />
      </DialogActions>
    </>
  );

  return (
    <Dialog open={open} className={styles.cancelShiftDialog}>
      {!isYesButtonClicked
        ? recurringEventChoiceJSXConent
        : reasonForCancelJSXContent}
    </Dialog>
  );
};

export default DSCancelShiftPrompt;
