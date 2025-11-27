import * as React from "react";
import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import style from "./MobileOtpModal.module.scss";
import { OtpDTO, MobileOtpDTO } from "../../../types/common.types";
import { KEYBOARD_KEYS } from "../../../constants/account.constants";
import { AlertColor, FormHelperText, Modal } from "@mui/material";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { Divider } from "@mui/material";
import {
  patientRelationshipSendOtp,
  patientRelationshipValidateOtp,
  updatePatientRelationship,
  validateOtpUpdateRelationshipConsent,
} from "@/service/relationships.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  DEBOUNCE_TIME,
  INPUT_MASK,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  PatientDataTabPanelDTO,
  UpdateRelationshipPayloadType,
  unlinkPatientRelationshipPayloadType,
} from "@/types/Patient.types";
import { IMask } from "react-imask";
import { getDefaultStoreIdFromLocalStorage } from "@root/host/src/utils/common.utils";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const INITIAL_STATE = {
  otp1: {
    value: "",
    error: false,
  },
  otp2: {
    value: "",
    error: false,
  },
  otp3: {
    value: "",
    error: false,
  },
  otp4: {
    value: "",
    error: false,
  },
  otp5: {
    value: "",
    error: false,
  },
  otp6: {
    value: "",
    error: false,
  },
};

export default function MobileOtp({ props }: MobileOtpDTO) {
  const [otpError, setOtpError] = React.useState("");
  const [seconds, setSeconds] = React.useState(300);
  const { showSnackBar } = useSnackBar();

  const [formValues, setFormValues] = React.useState<OtpDTO>(INITIAL_STATE);
  const [storeId, setStoreId] = React.useState<string | null>(null);
  const maskedMobile = IMask.createMask({
    mask: INPUT_MASK.MOBILE_NUMBER,
  });
  maskedMobile.resolve(props.mobileNumber as string);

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

  React.useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreId(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      );
    }
  }, [typeof window !== "undefined" && localStorage]);

  const formatTime = (time: any) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setOtpError("");
    const { name, value } = e.target as HTMLInputElement;

    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value,
        error: false,
      },
    });
  };

  const onUpdatePatientRelationship = async (data: PatientDataTabPanelDTO) => {
    const payload: UpdateRelationshipPayloadType = {
      Id: props.rowDataForUnlink?.Id as number,
      PatientId: Number(props?.patientId),
      RelatedToPatientId: props?.rowDataForUnlink?.RelatedPatientId as number,
      RelationshipTypeId: props?.relationshipTypeId as number,
      IsReverseRelationshipSelected:
        props?.isReverseRelationshipSelected as boolean,
      IsConsentProvided: props?.isConsentProvided as boolean,
      Phone: {
        IsdCode: props.isdCode,
        PhoneNumber: props.mobileNumber,
      },
      storeId: storeId ? Number(storeId) : Number(getDefaultStoreIdFromLocalStorage()),
    };
    await updatePatientRelationship(payload)
      .then((res) => {
        setFormValues(INITIAL_STATE);
        setSeconds(300);
        showSnackBar(
          res.data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const onValidateOtpUpdateRelationshipConsent = async (
    data: PatientDataTabPanelDTO
  ) => {
    const payload: unlinkPatientRelationshipPayloadType = {
      patientId: Number(props?.patientId),
      otp:
        formValues.otp1.value +
        formValues.otp2.value +
        formValues.otp3.value +
        formValues.otp4.value +
        formValues.otp5.value +
        formValues.otp6.value,
      phone: {
        phoneNumber: props?.mobileNumber,
        isdCode: props?.isdCode,
      },
      relatedToPatient: props?.rowDataForUnlink?.RelatedPatientId,
      IsConsentProvide: props?.isConsentProvided,
      storeId: storeId ? Number(storeId) : Number(getDefaultStoreIdFromLocalStorage()),
    };
    await validateOtpUpdateRelationshipConsent(payload)
      .then((response) => {
        props.setMobileOtpModal(false);
        props.setAddNewRelationModal && props.setAddNewRelationModal(false);
        props.setIsAddEditRelationship &&
          props.setIsAddEditRelationship(!props.isAddEditRelationship);
        showSnackBar(
          response?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleResendOtp = () => {
    if (props?.otpSendForAddRelation) {
      patientRelationshipSendOtpForConsent();
    } else if (props?.otpSendForEditRelation) {
      onUpdatePatientRelationship(props?.patientData as PatientDataTabPanelDTO);
    }
  };

  const patientRelationshipSendOtpForConsent = async () => {
    const payload: unlinkPatientRelationshipPayloadType = {
      patientId: props?.relatedPatientDataBySearch?.Id as number,
      phone: {
        phoneNumber: props?.mobileNumber,
        isdCode: props?.isdCode,
      },
    };
    await patientRelationshipSendOtp(payload)
      .then((res) => {
        setFormValues(INITIAL_STATE);
        setSeconds(300);
        showSnackBar(
          res.data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const patientRelationshipValidateOtpForConsent = async (
    data: PatientDataTabPanelDTO
  ) => {
    const payload: unlinkPatientRelationshipPayloadType = {
      patientId: Number(data?.id),
      otp:
        formValues.otp1.value +
        formValues.otp2.value +
        formValues.otp3.value +
        formValues.otp4.value +
        formValues.otp5.value +
        formValues.otp6.value,
      phone: {
        phoneNumber: props?.mobileNumber,
        isdCode: props?.isdCode,
      },
      relatedToPatient: props?.relatedPatientDataBySearch?.Id,
      storeId: Number(storeId),
    };
    await patientRelationshipValidateOtp(payload)
      .then((response) => {
        props.setMobileOtpModal(false);
        props.setPatientId && props.setPatientId(response.data.Result);
        props.setIsAddEditRelationship &&
          props.setIsAddEditRelationship(!props.isAddEditRelationship);
        props.setAddRelationSuccessModal &&
          props.setAddRelationSuccessModal(false);
        props.setAddNewRelationModal && props.setAddNewRelationModal(false);
        showSnackBar(
          response?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formFields = Object.keys(formValues);
    let newFormValues = { ...formValues };
    for (let index = 0; index < formFields.length; index++) {
      const currentField = formFields[index];
      const currentValue =
        formValues[currentField as keyof typeof formValues].value;
      if (!currentValue) {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof formValues],
            error: true,
          },
        };
      } else {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof formValues],
            error: false,
          },
        };
      }
    }
    setFormValues(newFormValues);
    if (
      !newFormValues.otp1.error &&
      !newFormValues.otp2.error &&
      !newFormValues.otp3.error &&
      !newFormValues.otp4.error &&
      !newFormValues.otp5.error &&
      !newFormValues.otp6.error
    ) {
      props?.otpSendForAddRelation
        ? patientRelationshipValidateOtpForConsent(
            props?.patientData as PatientDataTabPanelDTO
          )
        : props?.otpSendForEditRelation &&
          onValidateOtpUpdateRelationshipConsent(
            props?.patientData as PatientDataTabPanelDTO
          );
    } else {
      setOtpError(ERROR_MESSAGE.OTP_ERROR);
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
      if (next < 12) {
        (elmnt.target as HTMLFormElement).form.elements[next].focus();
      }
    }
  };

  return (
    <Modal open={props.mobileOtpModal}>
      <Box className={style.otpContainer}>
        <CssBaseline />
        <Box className={style.otpBox}>
          <div className={style.otpHeaderWrapper}>
            <div>
              <Typography component="h1" variant="h5" className={style.otpHead}>
                Verification Code Validation
              </Typography>
            </div>
            <div
              onClick={() => props.setMobileOtpModal(false)}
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
              <Typography className={style.otpMessageBottom}>
                A Verification Code has been sent to {maskedMobile.value}
                . <br />
                Please enter the Verification Code to{" "}
                {!props.otpSendForAddRelation
                  ? `verify your phone number.`
                  : `give your profile access.`}
              </Typography>
            </Box>
            <Box
              component="form"
              onSubmit={handleSubmit}
              noValidate
              className={style.formFields}
            >
              <Box className={style.otpFormGroup}>
                {Object.entries(formValues).map((formItem, i) => (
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
                    data-testid={`otp-input-${i + 1}`}
                    onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                      e.target.value = Math.max(0, parseInt(e.target.value))
                        .toString()
                        .slice(0, 1);
                    }}
                    onChange={handleChange}
                    error={formItem[1].error}
                    onKeyUp={(e) =>
                      inputfocus(e as React.KeyboardEvent<HTMLInputElement>)
                    }
                    inputProps={{ tabIndex: i + 1 }}
                  />
                ))}
              </Box>
              {otpError && (
                <FormHelperText
                  className={style.OtpError}
                  error={true}
                  data-testid={"otp-error"}
                >
                  {otpError}
                </FormHelperText>
              )}
              <Grid container className={style.otpBottomContainer}>
                <Grid item xs alignItems="center" justifyContent="center">
                  <Typography className={style.otpExpire}>
                    {seconds
                      ? `The Verification Code will be expire in ${formatTime(
                          seconds
                        )}`
                      : `The Verification Code  has expired`}
                  </Typography>
                  <Button
                    className={style.otpFormLink}
                    onClick={handleResendOtp}
                    data-testid="resend-button"
                    tabIndex={7}
                  >
                    Resend Verification Code
                  </Button>
                </Grid>
              </Grid>
              <Button
                type="submit"
                fullWidth
                variant="contained"
                className={style.otpBtn}
                tabIndex={8}
              >
                Verify
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </Modal>
  );
}
