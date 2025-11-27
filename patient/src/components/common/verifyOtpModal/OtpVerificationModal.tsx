import * as React from "react";
import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import style from "./OtpVerificationModal.module.scss";
import { OtpDTO, OtpVerficationDTO } from "@/types/MyAccount.types";
import { KEYBOARD_KEYS, otpConstants } from "@/constants/account.constants";
import { Divider, FormHelperText, Modal } from "@mui/material";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { DEBOUNCE_TIME } from "@root/host/src/constants/common.constants";
import { DEMOGRAPHICS_ERROR_MESSAGE } from "@/constants/patientDemographics.constants";
import { formatPhoneNumber } from "@/utils/formatText";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

export default function OtpVerificationModal({ props }: OtpVerficationDTO) {
  const [emailOtpFormValues, setEmailOtpFormValues] =
    React.useState<OtpDTO>(otpConstants);
  const [phoneOtpformValues, setPhoneOtpFormValues] =
    React.useState<OtpDTO>(otpConstants);
  const [seconds, setSeconds] = React.useState(300);
  const handlePhoneOtpChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target as HTMLInputElement;
    setPhoneOtpFormValues({
      ...phoneOtpformValues,
      [name]: {
        ...phoneOtpformValues[name as keyof typeof phoneOtpformValues],
        value,
        error: false,
      },
    });
  };

  const handleEmailOtpChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target as HTMLInputElement;
    setEmailOtpFormValues({
      ...emailOtpFormValues,
      [name]: {
        ...emailOtpFormValues[name as keyof typeof emailOtpFormValues],
        value,
        error: false,
      },
    });
  };

  React.useEffect(() => {
    let interval: any = null;
    if (seconds > 0) {
      interval = setInterval(() => {
        setSeconds(seconds - 1);
      }, DEBOUNCE_TIME);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [seconds]);

  const formatTime = (time: any) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  const validateEmailOtp = () => {
    const formFields = Object.keys(emailOtpFormValues);
    let newFormValues = { ...emailOtpFormValues };
    let emailVerified = false;
    for (let index = 0; index < formFields.length; index++) {
      const currentField = formFields[index];
      const currentValue =
        emailOtpFormValues[currentField as keyof typeof emailOtpFormValues]
          .value;
      if (!currentValue) {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof emailOtpFormValues],
            error: true,
          },
        };
      } else {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof emailOtpFormValues],
            error: false,
          },
        };
        emailVerified = true;
      }
    }
    setEmailOtpFormValues(newFormValues);
    return emailVerified;
  };

  const validatePhoneOtp = () => {
    const formFields = Object.keys(phoneOtpformValues);
    let newFormValues = { ...phoneOtpformValues };
    let phoneVerified = false;
    for (let index = 0; index < formFields.length; index++) {
      const currentField = formFields[index];
      const currentValue =
        phoneOtpformValues[currentField as keyof typeof phoneOtpformValues]
          .value;
      if (!currentValue) {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof phoneOtpformValues],
            error: true,
          },
        };
      } else {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof phoneOtpformValues],
            error: false,
          },
        };
        phoneVerified = true;
      }
    }
    setPhoneOtpFormValues(newFormValues);
    return phoneVerified;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let emailOtpValidated = validateEmailOtp();
    let phoneOtpValidated = validatePhoneOtp();

    props?.isPhoneNumberUpdate &&
      phoneOtpValidated &&
      props?.isEmailUpdate &&
      emailOtpValidated;

    if (props?.isPhoneNumberUpdate && props?.isEmailUpdate) {
      if (emailOtpValidated && phoneOtpValidated) {
        props?.validateOtpByEmailOrMobile(
          emailOtpFormValues,
          phoneOtpformValues
        );
      }
    } else if (props?.isPhoneNumberUpdate && phoneOtpValidated) {
      props?.validateOtpByEmailOrMobile(emailOtpFormValues, phoneOtpformValues);
    } else if (props?.isEmailUpdate && emailOtpValidated) {
      props?.validateOtpByEmailOrMobile(emailOtpFormValues, phoneOtpformValues);
    }
  };

  const inputfocus = (elmnt: React.KeyboardEvent<HTMLInputElement>) => {
    if (
      elmnt.key === KEYBOARD_KEYS.DELETE ||
      elmnt.key === KEYBOARD_KEYS.BACKSPACE ||
      elmnt.key === KEYBOARD_KEYS.ARROWLEFT
    ) {
      const next = (elmnt.target as HTMLInputElement).tabIndex * 2 - 4;
      if (next > -2) {
        (elmnt.target as HTMLFormElement).form.elements[next].focus();
      }
    } else if (elmnt.key === KEYBOARD_KEYS.TAB) {
      return;
    } else {
      const next = (elmnt.target as HTMLInputElement).tabIndex * 2;
      if (next < 24) {
        (elmnt.target as HTMLFormElement).form.elements[next].focus();
      }
    }
  };

  const onResendOtp = () => {
    if (props?.resendOtpOnEmailOrMobile) {
      setSeconds(300);
      props.resendOtpOnEmailOrMobile();
    }
  };

  const emailFormFields = Object.keys(emailOtpFormValues);
  const isEmailOtpError = !emailFormFields.every(
    (current: string) => !emailOtpFormValues?.[current]?.error
  );

  const phoneFormFields = Object.keys(phoneOtpformValues);
  const isPhoneOtpError = !phoneFormFields.every(
    (current: string) => !phoneOtpformValues?.[current]?.error
  );

  return (
    <Modal open={props.otpVerificationModal}>
      <Box className={style.otpContainer} data-testid="otp-phone-email">
        <CssBaseline />
        <Box className={style.otpBox}>
          <div className={style.otpHeaderWrapper}>
            <div>
              <Typography component="h1" variant="h5" className={style.otpHead}>
                Verification Code Validation
              </Typography>
            </div>
            <div
              onClick={() => props.setOtpVerificationModal(false)}
              className={style.crossIcon}
            >
              <IconSVG
                width="12"
                height="12"
                viewBox="0 0 15 15"
                fill="#4d4d4d"
                name="modal_cross"
              />
            </div>
          </div>
          <Divider />
          <Box className={style.otpModal}>
            <Box className={style.otpMessageContainer}>
              <Typography className={style.otpMessage}>
                Update Profile
              </Typography>

              <Typography className={style.otpMessageBottom}>
                {props.isPhoneNumberUpdate &&
                  !props.isEmailUpdate &&
                  `A Verification code has been sent to your phone number (${props?.phoneNumber?.slice(
                    0,
                    3
                  )}) ${props?.phoneNumber?.slice(
                    3,
                    6
                  )}-${props?.phoneNumber?.slice(6)}`}
                {props.isEmailUpdate &&
                  !props.isPhoneNumberUpdate &&
                  `A Verification code has been sent to your email ${props.email}`}
                {props.isPhoneNumberUpdate &&
                  props.isEmailUpdate &&
                  `A Verification code has been sent to your phone number ${formatPhoneNumber(
                    props.phoneNumber,
                    false
                  )} and your email ${props.email}`}
              </Typography>
              <Typography className={style.otpMessage}>
                {props.isEmailUpdate &&
                  !props.isPhoneNumberUpdate &&
                  `Please enter the Verification code below to validate your Email.`}
                {props.isPhoneNumberUpdate &&
                  !props.isEmailUpdate &&
                  `Please enter the Verification code below to validate your Mobile.`}
                {props.isPhoneNumberUpdate &&
                  props.isEmailUpdate &&
                  `Please enter the Verification code below to validate your Email and Mobile.`}
              </Typography>
            </Box>
            <Box>
              <Box
                component="form"
                onSubmit={handleSubmit}
                noValidate
                className={style.formFields}
              >
                {props.isPhoneNumberUpdate && (
                  <Box>
                    <Typography className={style.otpTypeHeading}>
                      Phone Number
                    </Typography>
                    <Box className={style.otpFormGroup}>
                      {Object.entries(phoneOtpformValues).map((formItem, i) => (
                        <TextField
                          margin="normal"
                          key={i}
                          required
                          id={formItem[0]}
                          name={formItem[0]}
                          type="number"
                          autoFocus={i === 0}
                          className={style.textInput}
                          value={formItem[1].value}
                          onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                            e.target.value = Math.max(
                              0,
                              parseInt(e.target.value)
                            )
                              .toString()
                              .slice(0, 1);
                          }}
                          onChange={handlePhoneOtpChange}
                          error={formItem[1].error}
                          onKeyUp={(e) =>
                            inputfocus(
                              e as React.KeyboardEvent<HTMLInputElement>
                            )
                          }
                          inputProps={{
                            tabIndex: i + 1,
                            "data-testid": `phone-otp-input-${i + 1}`,
                          }}
                        />
                      ))}
                    </Box>
                    <Box>
                      {isPhoneOtpError && (
                        <FormHelperText
                          className={style.OtpError}
                          error={isPhoneOtpError}
                          data-testid={"patient-info-error-phone-otp"}
                        >
                          {DEMOGRAPHICS_ERROR_MESSAGE.PHONE_OTP_REQUIRED}
                        </FormHelperText>
                      )}
                    </Box>
                  </Box>
                )}
                {props.isEmailUpdate && (
                  <Box>
                    <Typography className={style.otpTypeHeading}>
                      Email
                    </Typography>
                    <Box className={style.otpFormGroup}>
                      {Object.entries(emailOtpFormValues).map((formItem, i) => (
                        <TextField
                          margin="normal"
                          key={i}
                          required
                          id={formItem[0]}
                          name={formItem[0]}
                          type="number"
                          autoFocus={
                            !props.isPhoneNumberUpdate &&
                            props.isEmailUpdate &&
                            i === 0
                          }
                          className={style.textInput}
                          value={formItem[1].value}
                          onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                            e.target.value = Math.max(
                              0,
                              parseInt(e.target.value)
                            )
                              .toString()
                              .slice(0, 1);
                          }}
                          data-testid={`email-otp-input-${i + 1}`}
                          onChange={handleEmailOtpChange}
                          error={formItem[1].error}
                          onKeyUp={(e) =>
                            inputfocus(
                              e as React.KeyboardEvent<HTMLInputElement>
                            )
                          }
                          inputProps={{
                            tabIndex: Number(
                              `${
                                props.isPhoneNumberUpdate && props.isEmailUpdate
                                  ? i + 7
                                  : i + 1
                              }`
                            ),
                            "data-testid": `email-otp-input-${i + 1}`,
                          }}
                        />
                      ))}
                    </Box>
                    <Box>
                      {isEmailOtpError && (
                        <FormHelperText
                          className={style.OtpError}
                          error={isEmailOtpError}
                          data-testid={"patient-info-error-phone-otp"}
                        >
                          {DEMOGRAPHICS_ERROR_MESSAGE.EMAIL_OTP_REQUIRED}
                        </FormHelperText>
                      )}
                    </Box>
                  </Box>
                )}
                <div className={style.otpFooter}>
                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    className={style.otpBtn}
                    data-testid="verify-btn"
                    tabIndex={
                      props.isEmailUpdate && props.isPhoneNumberUpdate ? 13 : 7
                    }
                  >
                    Verify
                  </Button>
                  <Grid container className={style.otpBottomContainer}>
                    <Grid item xs alignItems="center" justifyContent="center">
                      <Typography className={style.otpExpire}>
                        {seconds
                          ? `The Verification code will be expire in ${formatTime(
                              seconds
                            )}`
                          : `The Verification code has expired`}
                      </Typography>
                      <Button
                        className={style.otpFormLink}
                        tabIndex={
                          props.isEmailUpdate && props.isPhoneNumberUpdate
                            ? 14
                            : 8
                        }
                        onClick={onResendOtp}
                        data-testid="resend-otp"
                      >
                        Resend Verification code
                      </Button>
                    </Grid>
                  </Grid>
                </div>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Modal>
  );
}
