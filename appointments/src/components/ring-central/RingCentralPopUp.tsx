import React, { FunctionComponent, useEffect, useState } from "react";
import Draggable from "react-draggable";
import {
  AlertColor,
  Box,
  Button,
  FormHelperText,
  TextField,
} from "@mui/material";
import { useRouter } from "next/router";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import dynamic from "next/dynamic";
import Image from "next/image";

import { SNACKBAR_COLOR_TYPE } from "../../../../host/src/constants/common.constants";
import { GET_DEPOSITION_REASON_TYPE } from "@/constants/ringCentral.constants";
import { ERROR_MESSAGE } from "../../../../host/src/constants/auth.constants";
import { formatPhoneNumber } from "../../../../host/src/utils/common.utils";
import style from "./RingCentralPopUp.module.scss";

import {
  addNewNote,
  getNotesCategory,
  postRingCentralReportEvent,
} from "@/service/ringCentral.service";
import {
  AddNewNoteType,
  RingCentralCallReportDTO,
  RingCentralFormDTO,
} from "@/types/ringCentral.types";
import { getAllMasterLookupByType } from "@/service/doctorScheduler.service";
import { MasterLookUpResultDTO } from "@/types/doctorSchedulerSevice.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import CustomSelectInput from "../common/CustomSelectInput/CustomSelectInput";
import { RingCentralPopUpDTO } from "@root/host/src/types/ringCentral.types";
import { removeISDCode } from "@/utils/commonUtils";
import CopyIcon from "@root/assets/Images/icons/copy.svg";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const initialFormData: RingCentralFormDTO = {
  ReasonForCall: "",
  Remark: null,
};

const RingCentralPopUp = (props: RingCentralPopUpDTO) => {
  const { ringCentralData, open, close, showSnackBar } = props;
  const { PatientId, PhoneNumber, Id } = ringCentralData;
  const phoneNumberTrimmed = removeISDCode(PhoneNumber);

  const [depositionReasonOptions, setDepositionReasonOptions] = useState<
    MasterLookUpResultDTO[]
  >([]);

  const router = useRouter();

  const { handleSubmit, control, watch, setValue, reset } =
    useForm<RingCentralFormDTO>({
      mode: "onChange",
      defaultValues: { ...initialFormData },
    });

  const handlePatientIdClick = () => {
    router.replace(`/patient/${PatientId}`);
  };

  const handleBookAppointment = () => {
    reset();
    const queryParams = new URLSearchParams({
      store_number: ringCentralData?.StoreNumber || "",
      cust_ph: phoneNumberTrimmed || "",
      call_id: phoneNumberTrimmed || "",
      isRingCentral: "true",
    });
    router.push(`/appointments/?${queryParams.toString()}`);
  };

  const getReasonOptions = async () => {
    try {
      const response = await getAllMasterLookupByType(
        GET_DEPOSITION_REASON_TYPE
      );
      setDepositionReasonOptions(response.data.Result);
    } catch (err: any) {
      const errorMessage = err.response
        ? err.response.data.Error.Message
        : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;

      showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
    }
  };

  useEffect(() => {
    getReasonOptions();
  }, []);

  const reasonForCallId = watch("ReasonForCall");
  const handleCopy = () => {
    navigator.clipboard.writeText(ringCentralData?.PhoneNumber).then(
      () => {
        showSnackBar(
          "Number copied to clipboard!",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      },
      (err) => {
        showSnackBar(
          "Failed to copy number: ",
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      }
    );
  };

  const postCallReport = async (callReportData: RingCentralCallReportDTO) => {
    const { AppointmentId, Id, PatientNoteId } = callReportData;
    if (!Id) {
      return;
    }
    try {
      const response = await postRingCentralReportEvent(callReportData);
      showSnackBar(
        response?.data?.SuccessMessage,
        SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
      );
      if (AppointmentId) {
        router.replace("/appointments");
      }
      close();
    } catch (err: any) {
      const errorMessage = err.response
        ? err.response.data.Error.Message
        : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;

      showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
    }
  };

  const onSubmit: SubmitHandler<RingCentralFormDTO> = async (data) => {
    // save patient note & call report OR call report only.
    const { StoreId, PatientId, Id } = ringCentralData;
    const { ReasonForCall, Remark } = data;

    if (!Id) return;
    try {
      let patientNoteId;
      if (PatientId) {
        // Fetch notes category to get the store call category
        const response = await getNotesCategory();
        const storeCallCategory = response.data.Result.find(
          (item: MasterLookUpResultDTO) =>
            item.Code === "Store Call" || item.Description === "Store Call"
        );
        if (!storeCallCategory) return;

        // Find reason for call description
        const reasonForCall = depositionReasonOptions.find(
          (item: MasterLookUpResultDTO) => item.Id === ReasonForCall
        );

        // Prepare data for adding a new note
        const addNoteData: AddNewNoteType = {
          createdAtStoreId: Number(StoreId),
          isManualAction: false,
          note: `${reasonForCall?.Description} : ${Remark}`,
          patientId: Number(PatientId),
          patientNoteCategoryId: storeCallCategory.Id,
        };
        // Add new note
        const addNoteResponse = await addNewNote(addNoteData);
        patientNoteId = addNoteResponse.data.Result;
      }

      // Prepare data for call reporting
      const callReportData: RingCentralCallReportDTO = {
        Id: Number(ringCentralData?.Id),
        PatientNoteId: patientNoteId ?? null,
        AppointmentId: null,
        ReasonForCallId: Number(ReasonForCall),
        Remark: String(Remark),
      };
      // Post call report
      await postCallReport(callReportData);
      reset();
      // clean query parmas if user already has clicked on book appointment.
      const { pathname, query } = router;
      if (
        query?.store_number &&
        query?.cust_ph &&
        query?.call_id &&
        query?.isRingCentral
      ) {
        router.replace({ pathname, query: {} });
      }
    } catch (err: any) {
      const errorMessage = err.response
        ? err.response.data.Error.Message
        : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
      showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
    }
  };

  useEffect(() => {
    const { closeRingCentralPopUp, AppointmentId } = router?.query;

    if (
      router.pathname === "/appointments" &&
      closeRingCentralPopUp === "true" &&
      AppointmentId
    ) {
      // Prepare data for call reporting
      const callReportData: RingCentralCallReportDTO = {
        Id: Number(ringCentralData?.Id),
        PatientNoteId: null,
        AppointmentId: Number(AppointmentId),
        ReasonForCallId: null,
        Remark: "",
      };
      // call report
      postCallReport(callReportData);
    }
  }, [router?.query]);

  const getNumber = (phoneNumber: string) => {
    let formateedPhoneNo = removeISDCode(phoneNumber);
    return formatPhoneNumber(formateedPhoneNo, false);
  };

  return (
    <>
      {open && (
        <Draggable
          handle={".modal-header-drag"}
          bounds="body"
          cancel={style.modalBody}
        >
          <Box className={style.modal}>
            <Box className={`${style.modalHeader} modal-header-drag`}>
              <h4 className={style.modalHeaderTitle}>Call In Progress</h4>
            </Box>
            <Box className={style.modalBody}>
              <Box className={style.callerInfoWrapper}>
                <Box
                  component={"span"}
                  className={style.phoneNumber}
                  onClick={handleCopy}
                  style={{ cursor: "pointer", userSelect: "none" }}
                >
                  {getNumber(PhoneNumber)}
                  <Image src={CopyIcon} height={18} width={18} alt={"copy"} />
                </Box>

                {ringCentralData?.PatientId && (
                  <Box component={"span"} className={style.patientIdWrapper}>
                    <Button
                      type="button"
                      variant="text"
                      className={style.patientIdButton}
                      onClick={handlePatientIdClick}
                    >
                      {ringCentralData?.PatientId}
                    </Button>
                  </Box>
                )}
              </Box>
              <Box className={style.ringCentralAction}>
                <Button
                  className={style.appointmentBtn}
                  aria-label="appointments"
                  tabIndex={0}
                  endIcon={
                    <IconSVG
                      width="8"
                      height="11"
                      viewBox="0 0 10 15"
                      fill="none"
                      name="arrow_right"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  }
                  onClick={handleBookAppointment}
                  data-testid="Appointments"
                >
                  Book Appointment
                </Button>
                <Box component={"form"}>
                  <Controller
                    control={control}
                    name="ReasonForCall"
                    rules={{ required: false }}
                    render={({
                      field: { onChange, name, value, onBlur },
                      fieldState: { invalid, isDirty },
                      formState: { errors },
                    }) => (
                      <>
                        <CustomSelectInput
                          items={depositionReasonOptions?.map(
                            (item: MasterLookUpResultDTO) => {
                              return {
                                name: item.Description,
                                value: item.Id,
                              };
                            }
                          )}
                          onOpen={onBlur}
                          value={value}
                          onChange={(newValue: string) => {
                            onChange(newValue ? newValue : "");
                          }}
                          label={""}
                        />
                        {errors?.ReasonForCall?.type == "required" ? (
                          <FormHelperText className={style.error}>
                            Please select an option.
                          </FormHelperText>
                        ) : (
                          ""
                        )}
                      </>
                    )}
                  />

                  {reasonForCallId && (
                    <>
                      <Controller
                        control={control}
                        name="Remark"
                        rules={{ required: !!reasonForCallId }}
                        render={({
                          field: { onChange, name, value, onBlur },
                          fieldState: { invalid, isDirty },
                          formState: { errors },
                        }) => (
                          <Box className={style.addRemarkFieldWrapper}>
                            <TextField
                              fullWidth
                              multiline
                              rows={3}
                              type={"text"}
                              value={value}
                              onChange={(newValue) => {
                                onChange(newValue);
                              }}
                              placeholder={"Add Remark *"}
                              className={style.remarkNote}
                            />
                            {errors?.Remark?.type == "required" ? (
                              <FormHelperText className={style.error}>
                                Please enter remark.
                              </FormHelperText>
                            ) : (
                              ""
                            )}
                          </Box>
                        )}
                      />

                      <Box className={style.submitButtonWrapper}>
                        <Button
                          className={style.saveDeposition}
                          aria-label="saveButton"
                          data-testid="saveDeposition"
                          onClick={handleSubmit(onSubmit)}
                        >
                          Save
                        </Button>
                      </Box>
                    </>
                  )}
                </Box>
              </Box>
            </Box>
          </Box>
        </Draggable>
      )}
    </>
  );
};

export default RingCentralPopUp;
