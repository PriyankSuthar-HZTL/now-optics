import {
  Backdrop,
  Box,
  Button,
  CircularProgress,
  FormHelperText,
  TextField,
  Typography,
  styled,
} from "@mui/material";
import React, { FunctionComponent, useEffect, useState } from "react";
import style from "../GuidedAgent.module.scss";
import { Controller, useForm } from "react-hook-form";
import { PatientDetailsForm } from "@/types/patient-details.types";
import { INPUT_MASK, isEmailValidRegex, isMobileNumberValidRegex, isNameValidRegex, USER_TYPE } from "@root/host/src/constants/common.constants";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { useMaskInput } from "@root/host/src/hooks/useMaskInput";
import { useRouter } from "next/router";
import { ScheduleEntry } from "@root/host/src/types/rxRenewal.types";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import VideocamOutlinedIcon from "@mui/icons-material/VideocamOutlined";
import { ImageUrlConstants } from "@root/host/src/constants/image.url.constants";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "60px !important", // Adjust the value as needed
  },
}));

interface Props {
  setPatientDetails: (patient: PatientDetailsForm) => void;
  userType: string;
  currentStep: number;
  setCurrentStep: (data: number) => void;
  isBusinessHours: boolean;
  agentUnAvailable: boolean;
  setAgentUnAvailable: (data: boolean) => void;
  ecUnavailableMessage: string;
  buisnessHourMessage: string;
  timingConfig: ScheduleEntry[];
  setIsGuidedSalesAgentEnabled: React.Dispatch<React.SetStateAction<boolean>>;
}
function PatientDetailForm(props: Props) {
  const [waitingForEyeCareSpecialist, setWaitingForEyeCareSpecialist] =
    useState(false);
  const router = useRouter();


  const methods = useForm<PatientDetailsForm>({
    defaultValues: {
      FirstName: "",
      email: "",
      MobileNumber: "",
    },
    mode: "onSubmit",
  });

  const { value: makskedPhoneNumber, ref: maskedPhoneNumberRef, setValue } =
    useMaskInput(
    INPUT_MASK.MOBILE_NUMBER,
    methods.getValues("MobileNumber"),
    (unmaskedValue: string) => {
      methods.setValue("MobileNumber", unmaskedValue);
    }
  );


  useEffect(() => {
    methods.register("FirstName", {
      required: {
        value: true,
        message: ERROR_MESSAGE.FIRST_NAME,
      },
      validate: (data) => {
        return isNameValidRegex.test(data) ? true : ERROR_MESSAGE.INVALID_FIRSTNAME
      }
    });

    methods.register("email", {
      required: {
        value: true,
        message: ERROR_MESSAGE.EMAIL_ID,
      },
      validate: (email) =>
        isEmailValidRegex.test(email) ||
        ERROR_MESSAGE.EMAIL_ID,
    });
    methods.register("MobileNumber", {
      validate: (phoneNumber) =>
        phoneNumber
          ? isMobileNumberValidRegex.test(phoneNumber) ||
            ERROR_MESSAGE.INVALID_PHONE
          : ERROR_MESSAGE.PHONE_NUMBER,
    });
  }, []);

  useEffect(() => {
    if (props.userType === USER_TYPE.PATIENT) {
      const user = localStorage.getItem("user");
      if (user) {
        const patientData = JSON.parse(user) as PatientDetailsForm;
        methods.setValue(
          "FirstName",
          `${patientData.FirstName} ${patientData.LastName}`
        );
        methods.setValue("email", patientData.email);
        methods.setValue("MobileNumber", patientData.MobileNumber);
        setValue(patientData.MobileNumber)
      }
    }
  }, [methods, props]);

  const handleSubmit = (data: PatientDetailsForm) => {
    setWaitingForEyeCareSpecialist(true);
    if (props.userType === USER_TYPE.PATIENT) {
      const user = localStorage.getItem("user");
      if (user) {
        const patientData = JSON.parse(user) as PatientDetailsForm;
        props.setPatientDetails(patientData);
      }
    } else {
      props.setPatientDetails(data);
    }
  };

  const patientDetailsFormText = () => {
    const pathName = router.pathname;

    if (pathName.includes('/contacts') ||
      pathName.includes('/daily-contacts') ||
      pathName.includes('/monthly-contacts') ||
      pathName.includes('/bi-weekly-contacts')) {
      return <>
          <Typography className={style.title}>
            Our live Eye Care Specialist can
          </Typography>
          <Typography className={style.title}>
            help recommend the best contact lenses for you.
          </Typography>
          {/* <br /> */}
          {/* {props.userType !== USER_TYPE.PATIENT && (
            <Typography className={style.title}>
              Provide your info below to get started.
            </Typography>
          )} */}
          {/* <br /> */}
        </>

    } else if (pathName.includes('/vision-supplements') ||
      pathName.includes('/eye-care-products') ||
      pathName.includes('/all-eye-health-products') ||
      pathName.includes("computer-blue-light-filtering-glasses")) {
      return <>
          <Typography className={style.title}>
            Our live Eye Care Specialist can
          </Typography>
          <Typography className={style.title}>
            help recommend the best eye health products.
          </Typography>
          {/* <br /> */}
          {/* {props.userType !== USER_TYPE.PATIENT && (
            <Typography className={style.title}>
              Provide your info below to get started.
            </Typography>
          )} */}
          {/* <br /> */}
        </>

    } else if (pathName.includes('/cart')) {
      return <>
          <Typography className={style.title}>
            Do you need help checking out or
          </Typography>
          <Typography className={style.title}>
            uploading your prescription?
          </Typography>
          {/* <br /> */}
          {/* {props.userType !== USER_TYPE.PATIENT && (
            <Typography className={style.title}>
              Provide your info below to get started.
            </Typography>
          )} */}
          {/* <br /> */}
        </>
    } else {
      return <>
          <Typography className={style.title}>
            Our live Eye Care Specialist can
          </Typography>
          <Typography className={style.title}>
            help recommend the best frames and lenses for you.
          </Typography>
          {/* <br /> */}
          {/* {props.userType !== USER_TYPE.PATIENT && (
            <Typography className={style.title}>
              Provide your info below to get started.
            </Typography>
          )} */}
          {/* <br /> */}
        </>
    }
  }
  /**
   *  check current day on est
   * @param day
   * @returns
   */

  const isCurrentDay = (day: string) => {
    const now = new Date();
    const estTime = new Date(
      now.toLocaleString("en-US", { timeZone: "America/New_York" })
    );
    const currentDay = estTime.toLocaleString("en-US", { weekday: "long" });

    return day === currentDay;
  }

  return (
    <Box
      className={`${style.patientDetailFormContainer} ${(waitingForEyeCareSpecialist && !props.agentUnAvailable) && style.loadingContainer
      }`}
      component={"div"}
    >
      <Box className={style.patientDetailFormHeader}>
        <img
          className={style.personImage}
          src={ImageUrlConstants.AI_CHATBOT.GUIDED_SALES_AGENT_ICON}
          width={97}
          height={97}
          alt="assistant"
        />
        <Button
          className={style.closeButton}
          sx={{ minWidth: "0px" }}
          onClick={() => {
            props.currentStep > -1
              ? props.setCurrentStep(-1)
              : props.setCurrentStep(0);
            props.setIsGuidedSalesAgentEnabled(false);
          }}
        >
          <IconSVG
            width="12"
            height="12"
            viewBox="0 0 16 16"
            fill="#ff6200"
            name="arrow_thin_left"
          />
          <span className={style.backText}>BACK</span>
        </Button>
        {props.isBusinessHours ? (
          !props.agentUnAvailable ? <>{waitingForEyeCareSpecialist ? <>
                  <Typography className={style.title}>
                    All our Eye Care Specialists are assisting other
                  </Typography>
                  <Typography className={style.title}>
                    customers, your wait time is 2 minutes or less.
                  </Typography>
                  <br />
          </> : patientDetailsFormText()}</> :
            <Typography className={style.title}>
              {props.ecUnavailableMessage || ''}
            </Typography>
        ) : (
          <>
            <Typography className={style.title}>
              {props.buisnessHourMessage || ''}
            </Typography>
            <Box className={style.storeHoursContainer}>
              <Box>
                  {props.timingConfig.map(
                    (data) => {
                  return (
                        <Box
                          key={data.Day}
                          className={style.storeHoursTimingItem}
                        >
                      <Box className={style.day}>
                        <p
                          className={
                            isCurrentDay(data.Day)
                              ? style.highlightedDay
                              : style.normalDay
                          }
                        >
                          {data.Day?.slice(0, 3)}
                        </p>
                      </Box>
                      <Box className={style.status}>
                        <p
                          className={
                            isCurrentDay(data.Day)
                              ? style.highlightedStatus
                              : style.normalStatus
                          }
                        >
                              {data.Closed ? <span className={style.closed}>CLOSED</span> :
                                <span className={style.time}>{data.StartTime} to {data.EndTime}</span>}
                        </p>
                      </Box>
                    </Box>
                  );
                    }
                  )}
              </Box>

              <Box className={style.storeHoursVerticalBar}></Box>
            </Box>
          </>
        )}
      </Box>
      {props.isBusinessHours && !props.agentUnAvailable ? (
        <Box component={"div"} className={style.patientDetailForm}>
          {waitingForEyeCareSpecialist ? (
            <CircularProgress className={style.loadingIndicator} />
          ) : (
            <form onSubmit={methods.handleSubmit(handleSubmit)}>
              <Controller
                name="FirstName"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <div className={style.formControl}>
                    <CustomTextField
                      margin="normal"
                      variant="outlined"
                      fullWidth
                      id="name"
                      placeholder="First Name"
                      autoComplete="off"
                      name="name"
                      className={
                        props.userType === USER_TYPE.PATIENT
                          ? `${style.textInput} ${style.disabled}`
                          : style.textInput
                      }
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      error={!!fieldState?.error}
                      disabled={props.userType === USER_TYPE.PATIENT}
                    />
                    {!!fieldState?.error && (
                      <FormHelperText className={style.error}>
                        {fieldState?.error?.message}
                      </FormHelperText>
                    )}
                  </div>
                )}
              />
              <Controller
                name="MobileNumber"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <div className={style.formControl}>
                    <CustomTextField
                      margin="normal"
                      variant="outlined"
                      fullWidth
                      id="phone"
                      placeholder="Phone"
                      autoComplete="off"
                      name="phone"
                      className={
                        props.userType === USER_TYPE.PATIENT
                          ? `${style.textInput} ${style.disabled}`
                          : style.textInput
                      }
                      value={makskedPhoneNumber}
                      onBlur={field.onBlur}
                      error={!!fieldState?.error}
                      disabled={props.userType === USER_TYPE.PATIENT}
                      inputRef={maskedPhoneNumberRef}
                    />
                    {!!fieldState?.error && (
                      <FormHelperText className={style.error}>
                        {fieldState?.error?.message}
                      </FormHelperText>
                    )}
                  </div>
                )}
              />
              <Controller
                name="email"
                control={methods.control}
                render={({ field, fieldState }) => (
                  <div className={style.formControl}>
                    <CustomTextField
                      margin="normal"
                      variant="outlined"
                      fullWidth
                      id="email"
                      placeholder="Email Address"
                      autoComplete="off"
                      name="email"
                      className={
                        props.userType === USER_TYPE.PATIENT
                          ? `${style.textInput} ${style.disabled}`
                          : style.textInput
                      }
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      error={!!fieldState?.error}
                      disabled={props.userType === USER_TYPE.PATIENT}
                    />
                    {!!fieldState?.error && (
                      <FormHelperText className={style.error}>
                        {fieldState?.error?.message}
                      </FormHelperText>
                    )}
                  </div>
                )}
              />
              <Button
                type="submit"
                className={style.startButton}
                disabled={waitingForEyeCareSpecialist}
              >
                Start Video Call
                <VideocamOutlinedIcon className={style.videoIcon} />
              </Button>
            </form>
          )}
        </Box>
      ) : null}

      {
        <Backdrop
          sx={{
            color: "#afb0b3",
            zIndex: (theme) => theme.zIndex.modal + 1,
            position: "absolute",
            backgroundColor: "rgba(255, 255, 255, 0.5)",
          }}
          open={waitingForEyeCareSpecialist && !props.agentUnAvailable}
        >
          {/* <CircularProgress color="inherit" /> */}
        </Backdrop>
      }
    </Box>
  );
}

export default PatientDetailForm;
