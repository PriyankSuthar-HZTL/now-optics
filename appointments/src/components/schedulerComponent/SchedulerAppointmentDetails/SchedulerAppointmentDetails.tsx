import CustomInput from "../../common/CustomInput/CustomInput";
import { AlertColor, Box, Button, FormHelperText, Grid } from "@mui/material";
import React, { useCallback, useContext, useEffect, useState } from "react";
import {
  AppointmentsDetailsConstants,
  OnSiteDoctorRequired,
} from "../../../constants/appointmentDetails.constants";
import styles from "../SchedulerAppointmentDetails.module.scss";
import CustomSelectInput from "../../common/CustomSelectInput/CustomSelectInput";
import { getAllMasterLookupByType } from "../../../service/doctorScheduler.service";

import { MasterLookUpTypesConstant } from "../../../constants/masterLookUpType.constants";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import {
  DATE_TIME_FORMAT,
  APPOINTMENT_SCHEDULER_API_DATE_FORMAT_2,
  SNACKBAR_COLOR_TYPE,
} from "../../../../../host/src/constants/common.constants";
import { useSnackBar } from "../../../context/SnackbarContext";
import { MasterLookUpResultDTO as ReasonDTO } from "../../../types/doctorSchedulerSevice.types";
import {
  createAppointment,
  createReservation,
  deleteReservation,
  editAppointment,
  geAlltAppointmentTypesByLane,
} from "../../../service/appointments.service";
import {
  AppoitmentTypeAsPerLaneDTO as AppointmentTypeDTO,
  CreateAppointmentBodyDataDTO,
  CreateReservationBodyDataDTO,
} from "../../../types/appointmentsService.types";
import {
  MenuItemDTO,
  SchedulerAppointmentDetailsPropsDTO,
  SchedulerAppointmentFormDTO,
} from "../../../types/appointments.types";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import dayjs from "dayjs";
import CustomDateTimePicker from "../../common/CutomDateTimePicker/CustomDateTimePicker";
import { SideBarContext } from "../../../context/SideBarStateContext";
import { AddEditAppointmentContext } from "../../../context/AddEditAppointmentContext";
import { useRouter } from "next/router";
import { formatPhonNumber } from "@/utils/formatText";

const initialFormData: SchedulerAppointmentFormDTO = {
  PatientName: "",
  Reference: "",
  PatientAge: 0,
  PhoneNumber: "",
  AppointmentTypeId: "",
  AppointmentDateAndTime: null,
  OnSiteDoctorRequired: "",
  ReasonForInHouseDoctor: "",
  SpecialNeedsId: "",
  Notes: "",
  CallReferenceNumber: null,
};

export default function SchedulerAppointmentDetails(
  props: SchedulerAppointmentDetailsPropsDTO
) {
  const {
    slotInfoData,
    patientData,
    appointmentDetails,
    closeModal,
    isEdit,
    isReschedule,
  } = props;
  const [appointmentTypesList, setAppointmentTypesList] = useState<
    AppointmentTypeDTO[]
  >([]);
  const [specialNeedsOptions, setSpecialNeedsOptions] = useState<ReasonDTO[]>(
    []
  );
  const [resonsForDoctorVisit, setResonsForDoctorVisit] = useState<ReasonDTO[]>(
    []
  );

  const [patientId, setPatientId] = useState<number | null>(null);
  const [reservationIdTemp, setReservationIdTemp] = useState<number | null>(
    null
  );

  const [appointmentId, setAppointmentId] = useState<number | null>(null);
  const [isCallRefReadOnly, setIsCallRefReadOnly] = useState<boolean>(false);
  const { showSnackBar } = useSnackBar();

  const {
    setReservationId: setReservationIdToAddEditContext,
    setIsDoneAddEdit,
  } = useContext(AddEditAppointmentContext);

  const { selectedStoreId: mainStoreSlectedId } = useContext(SideBarContext);

  // default Behaviour,when ever add/edit appointment is open at first reservationSlot = null, isDoneEditing = false;
  useEffect(() => {
    setReservationIdToAddEditContext(null);
    setIsDoneAddEdit(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { handleSubmit, control, watch, setValue, reset } =
    useForm<SchedulerAppointmentFormDTO>({
      mode: "onChange",
      defaultValues: { ...initialFormData },
    });

  // getting master lookup list.
  useEffect(() => {
    // Get Reasons for Inhouse doctor visits
    getAllMasterLookupByType(
      MasterLookUpTypesConstant.ONSITE_DOCTORS_REQUIRED_REASON
    )
      .then((response) => {
        setResonsForDoctorVisit(response?.data?.Result);
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });

    // Get options for the special needs
    getAllMasterLookupByType(MasterLookUpTypesConstant.SPECIAL_NEED_REASON)
      .then((response) => {
        setSpecialNeedsOptions(response?.data?.Result);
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

  useEffect(() => {
    if (!!patientData && !!slotInfoData) {
      //first set patient deatils and appointment date time.
      setValue("PatientName", patientData?.patientName, {
        shouldTouch: true,
        shouldValidate: true,
      });
      setValue(
        "PhoneNumber",
        formatPhonNumber(patientData?.patientPhoneNumber),
        {
          shouldTouch: true,
          shouldValidate: true,
        }
      );
      setValue("PatientAge", patientData?.patientAge, {
        shouldTouch: true,
        shouldValidate: true,
      });

      setValue("AppointmentDateAndTime", dayjs(slotInfoData?.start), {
        shouldTouch: true,
        shouldValidate: true,
      });
      setPatientId(patientData?.patientId);

      //Set appintmentDetails.
      if ((isEdit || isReschedule) && !!appointmentDetails) {
        setValue("Notes", appointmentDetails?.Note, {
          shouldTouch: true,
          shouldValidate: true,
        });

        setValue("Reference", String(appointmentDetails?.Reference), {
          shouldTouch: true,
          shouldValidate: true,
        });

        setValue(
          "CallReferenceNumber",
          !!appointmentDetails?.CallReference
            ? appointmentDetails?.CallReference
            : null,
          {
            shouldTouch: true,
            shouldValidate: true,
          }
        );
        setValue(
          "ReasonForInHouseDoctor",
          !!appointmentDetails?.ReasonForInHouseDoctorId
            ? `${appointmentDetails?.ReasonForInHouseDoctorId}`
            : "",
          {
            shouldTouch: true,
            shouldValidate: true,
          }
        );
        setValue(
          "OnSiteDoctorRequired",
          appointmentDetails?.OnSiteDoctorRequired ? "1" : "0",
          {
            shouldTouch: true,
            shouldValidate: true,
          }
        );
        setValue(
          "SpecialNeedsId",
          !!appointmentDetails?.SpecialNeedsId
            ? String(appointmentDetails?.SpecialNeedsId)
            : "",
          { shouldTouch: true, shouldValidate: true }
        );
        setValue(
          "AppointmentTypeId",
          !!appointmentDetails?.AppointmentTypeId
            ? String(appointmentDetails?.AppointmentTypeId)
            : "",
          { shouldTouch: true, shouldValidate: true }
        );
        setAppointmentId(appointmentDetails?.Id);
      } else if (
        !isEdit &&
        !isReschedule &&
        !!patientData?.createdAtStoreNumber
      ) {
        setValue("Reference", String(patientData.createdAtStoreNumber), {
          shouldTouch: true,
          shouldValidate: true,
        });
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [patientData, slotInfoData, appointmentDetails, isEdit, isReschedule]);

  const getAllAppointTypesByLaneHandler = useCallback(() => {
    if (!!slotInfoData?.laneId) {
      const laneId = slotInfoData?.laneId;
      geAlltAppointmentTypesByLane(laneId as string)
        .then((response) => {
          setAppointmentTypesList(response?.data?.Result);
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
  }, [slotInfoData?.laneId]);

  useEffect(() => {
    getAllAppointTypesByLaneHandler();
  }, [getAllAppointTypesByLaneHandler]);

  const isOnSiteDoctorRequired = watch("OnSiteDoctorRequired");

  useEffect(() => {
    if (isOnSiteDoctorRequired == "0") {
      setValue("ReasonForInHouseDoctor", "");
    }
  }, [isOnSiteDoctorRequired, setValue]);

  const { setIsChanged } = useContext(AddEditAppointmentContext);

  const deleteReservationID = async (id: number) => {
    if (id) {
      await deleteReservation(String(id))
        .then((response) => {
          // set reservation to null;
          setReservationIdToAddEditContext(null);
          setReservationIdTemp(null);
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
  };

  const onSubmit: SubmitHandler<SchedulerAppointmentFormDTO> = async (data) => {
    // delete if any reservation is there;
    if (reservationIdTemp) {
      await deleteReservationID(reservationIdTemp);
    }
    // create reservation;
    const createReservationPayload: CreateReservationBodyDataDTO = {
      AppointmentDateAndTime: data?.AppointmentDateAndTime?.format(
        APPOINTMENT_SCHEDULER_API_DATE_FORMAT_2
      ) as string,
      AppointmentTypeId: data.AppointmentTypeId,
      OnSiteDoctorRequired: Number(data.OnSiteDoctorRequired),
      PatientId: Number(patientId),
      StoreExamRoomId: String(slotInfoData?.examRoom),
    };
    // In case of edit appointment we have to send AppointmentId as well in payload for reservation creation.
    if ((isEdit || isReschedule) && appointmentId) {
      createReservationPayload.AppointmentId = Number(appointmentId);
    }
    let reservationId: number | null = null;
    try {
      const response = await createReservation(createReservationPayload);
      reservationId = response?.data?.Result?.ReservationId || null;
      // set reservation Id to the context and state;
      setReservationIdToAddEditContext(reservationId);
      setReservationIdTemp(reservationId);
    } catch (error: any) {
      showSnackBar(
        error.response?.data?.Error?.Message ||
          ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      return; // Exit early if there's an error creating the reservation
    }
    // if reservation created then create or edit appointment;
    if (!!reservationId) {
      const payload: CreateAppointmentBodyDataDTO = {
        PatientId: String(patientId),
        AppointmentDateAndTime: data?.AppointmentDateAndTime?.format(
          APPOINTMENT_SCHEDULER_API_DATE_FORMAT_2
        ) as string,
        AppointmentTypeId: data.AppointmentTypeId,
        ReservationId: Number(reservationId),
        // ExamRoom we have to get from slotInfoData from scheduler dataItem.
        StoreExamRoomId: String(slotInfoData?.examRoom),
        // TODO: check if this can send as null.
        CallReferenceNumber: !!data.CallReferenceNumber
          ? String(data.CallReferenceNumber)
          : "0",
        OnSiteDoctorRequired: Number(data.OnSiteDoctorRequired),
        ReasonForInHouseDoctor: !!data.ReasonForInHouseDoctor
          ? String(data.ReasonForInHouseDoctor)
          : null,
        SpecialNeedsId: !!data.SpecialNeedsId
          ? String(data.SpecialNeedsId)
          : null,
        Notes: data.Notes,
        CreatedByStoreId: Number(mainStoreSlectedId), //this will always be selected store at website.
      };
      try {
        if (isEdit || isReschedule) {
          const response = await editAppointment(
            String(appointmentId),
            payload
          );
          showSnackBar(
            response?.data?.SuccessMessage ||
              "Appointment updated successfully.",
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          // Reset context and state
          setReservationIdToAddEditContext(null);
          setIsChanged(true);
          setIsDoneAddEdit(true);
          reset();
          closeModal();

          if (Object.keys(router?.query).length) {
            router.replace("/appointments");
          }
        } else {
          const response = await createAppointment(payload);
          showSnackBar(
            response?.data?.SuccessMessage ||
              "Appointment created successfully.",
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );

          // Reset context and state
          setReservationIdToAddEditContext(null);
          setIsChanged(true);
          setIsDoneAddEdit(true);
          reset();
          closeModal();

          // if book appointment was redirected from ringCentral;
          const isRingCentralOpen = sessionStorage.getItem(
            "IsRingCentActionPopUpOpen"
          );
          if (
            router?.query?.isRingCentral === "true" &&
            isRingCentralOpen === "true"
          ) {
            router.replace({
              pathname: "/appointments",
              query: {
                closeRingCentralPopUp: true,
                AppointmentId: response.data.Result.AppointmentId,
              },
            });
          } else if (Object.keys(router?.query)?.length) {
            router.replace("/appointments");
          }
        }
      } catch (error: any) {
        showSnackBar(
          error.response?.data?.Error?.Message ||
            ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        // Cleanup: delete reservation if appointment creation/edit fails
        if (reservationId) {
          await deleteReservationID(reservationId);
        }
      }
    }
  };

  const router = useRouter();
  useEffect(() => {
    //get query parmans and get the customer phone number and set it to search input. (?store_number=0027&cust_ph=9911489970&call_id=300000006182363)
    if (!!router?.query && !!router?.query?.call_id) {
      const callReferenceId = router?.query?.call_id;
      setValue("CallReferenceNumber", Number(callReferenceId as string), {
        shouldTouch: true,
        shouldValidate: true,
      });
      const isRingCentralOpen = sessionStorage.getItem(
        "IsRingCentActionPopUpOpen"
      );
      if (
        router?.query?.isRingCentral === "true" &&
        isRingCentralOpen === "true"
      ) {
        !isCallRefReadOnly && setIsCallRefReadOnly(true);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.query]);

  return (
    <Box className={styles.appointmentDetailsWrapper}>
      <form>
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Controller
              control={control}
              name="PatientName"
              rules={{ required: true, validate: (value) => !!value }}
              render={({
                field: { onChange, name, value, onBlur },
                fieldState: { invalid, isDirty },
                formState: { errors },
              }) => (
                <>
                  <CustomInput
                    onOpen={onBlur}
                    value={value}
                    onChange={(newValue: string) => {
                      onChange(newValue);
                    }}
                    label={AppointmentsDetailsConstants.patientName}
                    disabled={true}
                  />
                  {errors.PatientName?.type == "required" ? (
                    <FormHelperText className={styles.error}>
                      Please enter a valid patient name.
                    </FormHelperText>
                  ) : (
                    ""
                  )}
                </>
              )}
            />
          </Grid>
          <Grid item xs={6}>
            <Controller
              control={control}
              name="Reference"
              rules={{ required: false }}
              render={({
                field: { onChange, name, value, onBlur },
                fieldState: { invalid, isDirty },
                formState: { errors },
              }) => (
                <>
                  <CustomInput
                    value={value}
                    onChange={(newValue: string) => {
                      onChange(newValue);
                    }}
                    label={AppointmentsDetailsConstants?.reference}
                    disabled={true}
                  />
                  {errors?.Reference?.type == "required" ? (
                    <FormHelperText className={styles.error}>
                      Please enter a valid reference.
                    </FormHelperText>
                  ) : (
                    ""
                  )}
                </>
              )}
            />
          </Grid>
          <Grid item xs={6}>
            <Controller
              control={control}
              name="PatientAge"
              rules={{ required: false }}
              render={({
                field: { onChange, name, value, onBlur },
                fieldState: { invalid, isDirty },
                formState: { errors },
              }) => (
                <>
                  <CustomInput
                    value={value}
                    onChange={(newValue: string) => {
                      onChange(newValue);
                    }}
                    label={AppointmentsDetailsConstants?.patientAge}
                    disabled={true}
                  />
                  {errors?.PatientAge?.type == "required" ? (
                    <FormHelperText className={styles.error}>
                      Please enter valid age.
                    </FormHelperText>
                  ) : (
                    ""
                  )}
                </>
              )}
            />
          </Grid>
          <Grid item xs={6}>
            <Controller
              control={control}
              name="PhoneNumber"
              rules={{ required: false }}
              render={({
                field: { onChange, name, value, onBlur },
                fieldState: { invalid, isDirty },
                formState: { errors },
              }) => (
                <>
                  <CustomInput
                    value={value}
                    onChange={(newValue: string) => {
                      onChange(newValue);
                    }}
                    label={AppointmentsDetailsConstants.phoneNumber}
                    disabled={true}
                  />
                  {errors?.PhoneNumber?.type == "required" ? (
                    <FormHelperText className={styles.error}>
                      Please enter a valid phone number.
                    </FormHelperText>
                  ) : (
                    ""
                  )}
                </>
              )}
            />
          </Grid>
          <Grid item xs={6}>
            <Controller
              control={control}
              name="AppointmentDateAndTime"
              rules={{ required: true, validate: (value) => value?.isValid() }}
              render={({
                field: { onChange, name, value, onBlur },
                fieldState: { invalid, isDirty },
                formState: { errors },
              }) => (
                <>
                  <CustomDateTimePicker
                    format={DATE_TIME_FORMAT}
                    onChange={(newValue: Date) => onChange(newValue)}
                    value={value}
                    disabled={isReschedule ? false : true}
                    label={AppointmentsDetailsConstants?.appointmentDateTime}
                    minutesStep={slotInfoData?.slotIntervalTime}
                    minDateTime={
                      slotInfoData?.pastDateTimeValueAllowed
                        ? dayjs(slotInfoData?.pastDateTimeValueAllowed)
                        : dayjs()
                    }
                  />
                  {(errors?.AppointmentDateAndTime?.type == "required" ||
                    errors?.AppointmentDateAndTime?.type == "validate") && (
                    <FormHelperText className={styles.error}>
                      Please enter an valid appointment date time value.
                    </FormHelperText>
                  )}
                </>
              )}
            />
          </Grid>
          <Grid item xs={6}>
            <Controller
              control={control}
              name="AppointmentTypeId"
              rules={{ required: true, validate: (value) => !!value }}
              render={({
                field: { onChange, name, value, onBlur },
                fieldState: { invalid, isDirty },
                formState: { errors },
              }) => (
                <>
                  <CustomSelectInput
                    items={appointmentTypesList?.map(
                      (item: AppointmentTypeDTO) => {
                        return {
                          name: item.Name,
                          value: item.Id,
                        };
                      }
                    )}
                    onOpen={onBlur}
                    value={value}
                    onChange={(newValue: string) => {
                      onChange(newValue ? newValue : "");
                    }}
                    label={AppointmentsDetailsConstants.appointmentType}
                  />
                  {errors?.AppointmentTypeId?.type == "required" ? (
                    <FormHelperText className={styles.error}>
                      Please select an appointment type.
                    </FormHelperText>
                  ) : (
                    ""
                  )}
                </>
              )}
            />
          </Grid>
          <Grid item xs={6}>
            <Controller
              control={control}
              name="OnSiteDoctorRequired"
              rules={{ required: true }}
              render={({
                field: { onChange, name, value, onBlur },
                fieldState: { invalid, isDirty },
                formState: { errors },
              }) => (
                <>
                  <CustomSelectInput
                    items={OnSiteDoctorRequired?.map((item: MenuItemDTO) => {
                      return {
                        name: item.name,
                        value: item.value,
                      };
                    })}
                    onOpen={onBlur}
                    value={value}
                    onChange={(newValue: string) => {
                      onChange(newValue ? newValue : "");
                    }}
                    label={AppointmentsDetailsConstants.onSiteDoctor}
                  />
                  {errors?.OnSiteDoctorRequired?.type == "required" ? (
                    <FormHelperText className={styles.error}>
                      Please select an option.
                    </FormHelperText>
                  ) : (
                    ""
                  )}
                  {!errors?.OnSiteDoctorRequired && Number(value) === 1 && (
                    <FormHelperText className={styles.info}>
                      {AppointmentsDetailsConstants.ONSITE_DOCTOR_NOTE}
                    </FormHelperText>
                  )}
                </>
              )}
            />
          </Grid>
          <Grid item xs={6}>
            <Controller
              control={control}
              disabled={isOnSiteDoctorRequired == "0"}
              name="ReasonForInHouseDoctor"
              rules={{ required: !!Number(isOnSiteDoctorRequired) }}
              render={({
                field: { onChange, name, value, onBlur },
                fieldState: { invalid, isDirty },
                formState: { errors },
              }) => (
                <>
                  <CustomSelectInput
                    disabled={isOnSiteDoctorRequired == "0"}
                    items={resonsForDoctorVisit?.map((item: ReasonDTO) => {
                      return {
                        name: item.Description,
                        value: item.Id,
                      };
                    })}
                    value={value}
                    onChange={(newValue: string) => {
                      onChange(newValue ? newValue : "");
                    }}
                    label={AppointmentsDetailsConstants?.reasonForInHouseVisit}
                  />
                  {errors?.ReasonForInHouseDoctor?.type == "required" ? (
                    <FormHelperText className={styles.error}>
                      Please enter a valid reason.
                    </FormHelperText>
                  ) : (
                    ""
                  )}
                </>
              )}
            />
          </Grid>
          <Grid item xs={6}>
            <Controller
              control={control}
              name="SpecialNeedsId"
              rules={{ required: false }}
              render={({
                field: { onChange, name, value, onBlur },
                fieldState: { invalid, isDirty },
                formState: { errors },
              }) => (
                <>
                  <CustomSelectInput
                    items={specialNeedsOptions?.map((item: ReasonDTO) => {
                      return {
                        name: item.Description,
                        value: item.Id,
                      };
                    })}
                    onOpen={onBlur}
                    value={value}
                    onChange={(newValue: string) => {
                      onChange(newValue ? newValue : "");
                    }}
                    label={AppointmentsDetailsConstants?.specialNeeds}
                  />
                  {errors?.SpecialNeedsId?.type == "required" ? (
                    <FormHelperText className={styles.error}>
                      Please select an option.
                    </FormHelperText>
                  ) : (
                    ""
                  )}
                </>
              )}
            />
          </Grid>

          <Grid item xs={6}>
            <Controller
              control={control}
              name="CallReferenceNumber"
              rules={{ required: false }}
              render={({
                field: { onChange, name, value },
                fieldState: { invalid, isDirty },
                formState: { errors },
              }) => (
                <>
                  <CustomInput
                    readOnly={isCallRefReadOnly}
                    type={"number"}
                    value={value}
                    readOn
                    onChange={(newValue: string) => {
                      onChange(newValue);
                    }}
                    label={AppointmentsDetailsConstants.callReference}
                    disabled={isCallRefReadOnly || isEdit}
                  />
                  {errors?.CallReferenceNumber?.type == "required" ? (
                    <FormHelperText className={styles.error}>
                      Please enter a valid call reference number.
                    </FormHelperText>
                  ) : (
                    ""
                  )}
                </>
              )}
            />
          </Grid>
          <Grid item xs={12}>
            <Controller
              control={control}
              name="Notes"
              rules={{ required: false }}
              render={({
                field: { onChange, name, value, onBlur },
                fieldState: { invalid, isDirty },
                formState: { errors },
              }) => (
                <>
                  <CustomInput
                    value={value}
                    onChange={(newValue: string) => {
                      onChange(newValue);
                    }}
                    multiline
                    inputProps={{
                      maxlength: AppointmentsDetailsConstants.NOTE_MAX_LENGTH,
                    }}
                    label={AppointmentsDetailsConstants?.note}
                  />
                  {errors?.Notes?.type == "required" ? (
                    <FormHelperText className={styles.error}>
                      Please enter note.
                    </FormHelperText>
                  ) : (
                    ""
                  )}
                </>
              )}
            />
          </Grid>
          <Grid item xs={6}></Grid>

          <Grid item xs={6}>
            <Box className={styles.confirmButtonWrapper}>
              <Button
                className={styles.confirmButton}
                variant="outlined"
                onClick={handleSubmit(onSubmit)}
              >
                {AppointmentsDetailsConstants.confirm}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
}
