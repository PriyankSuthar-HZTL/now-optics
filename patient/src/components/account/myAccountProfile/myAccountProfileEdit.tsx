import React, { useEffect, useState } from "react";
import style from "./MyAccountProfileEdit.module.scss";
import {
  Box,
  FormControlLabel,
  Paper,
  RadioGroup,
  Typography,
  Button,
  FormHelperText,
} from "@mui/material";
import { AlertColor } from "@mui/material";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DesktopDatePicker } from "@mui/x-date-pickers";
import Input from "../../../components/common/input";
import Radio from "@mui/material/Radio";
import SelectInput from "../../../components/common/selectinput";
import OtpVerificationModal from "@/components/common/verifyOtpModal/OtpVerificationModal";

import {
  MyAccountContextDTO,
  MyAccountProfileEditFormDTO,
  MyAccountProfileEditPropsDTO,
  OtpDTO,
  OtpVerificationPropsType,
  updateProfileDataDTO,
} from "@/types/MyAccount.types";
import {
  ISD_CODE,
  SNACKBAR_COLOR_TYPE,
  isEmailValidRegex,
  isNameValidRegex,
  DATE_FORMAT,
  INPUT_MASK,
} from "@root/host/src/constants/common.constants";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import dayjs from "dayjs";
import {
  myAccountResendOTP,
  myAccountVerifyOTP,
  updateMyAccountProfile,
} from "@/service/myAccountProfile.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  OtpVerificationPayload,
  ResendOtpPayload,
} from "@/types/demographics.types";
import {
  getAllMasterLookupByType,
  getAllMasterSetupByType,
} from "@root/host/src/service/common.service";
import { useMyAccount } from "@/contexts/MyAccount/MyAccountContext";
import { getDefaultStoreIdFromLocalStorage, nameFieldValidator } from "@root/host/src/utils/common.utils";
import { DATE_TIME_FORMAT_WITHOUT_TIMEZONE } from "@/constants/patientDemographics.constants";
import { useMaskInput } from "@root/host/src/hooks/useMaskInput";

function MyAccountProfileEdit(props: MyAccountProfileEditPropsDTO) {
  const [otpVerificationModal, setOtpVerificationModal] =
    React.useState<boolean>(false);
  const { showSnackBar } = useSnackBar();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const [isOtpVerified, setIsOtpVerified] = React.useState<boolean>(false);
  const [genderOptions, setGenderOptions] = useState([]);
  const [languageOptions, setLanguageOptions] = useState([]);
  const [countryCodeOptions, setCountryCodeOptions] = useState([]);
  const loggedInUserData: MyAccountContextDTO | undefined = useMyAccount();

  const [phones, setPhones] = React.useState<number>(0);
  const [isPhoneNumberUpdate, setIsPhoneNumberUpdate] =
    React.useState<boolean>(false);
  const [isEmailUpdate, setIsEmailUpdate] = React.useState<boolean>(false);
  const [profileUpdateModal, setProfileUpdateModal] =
    React.useState<boolean>(false);
  const [formValues, setFormValues] =
    React.useState<MyAccountProfileEditFormDTO>({
      firstName: {
        value: props.profileData.firstName,
        error: false,
        errorMessage: ERROR_MESSAGE.FIRST_NAME,
      },
      lastName: {
        value: props.profileData.lastName,
        error: false,
        errorMessage: ERROR_MESSAGE.LAST_NAME,
      },
      dob: {
        value: dayjs(props.profileData.dob),
        error: false,
        errorMessage: ERROR_MESSAGE.DOB,
      },
      gender: {
        value: props.profileData.gender === "Male" ? "M" : "F",
        error: false,
        errorMessage: ERROR_MESSAGE.GENDER,
      },
      primaryPhoneIsdCode: {
        value: props.profileData.phoneNumber
          ? props.profileData.phoneNumber.split(" ")[0]
          : ISD_CODE,
        error: false,
        errorMessage: "",
      },
      secondaryPhoneIsdCode: {
        value: props.profileData.secondaryPhoneNumber
          ? props.profileData.secondaryPhoneNumber.split(" ")[0]
          : ISD_CODE,
        error: false,
        errorMessage: "",
      },
      primaryPhoneNumber: {
        value: props.profileData.phoneNumber.split(" ")[1],
        error: false,
        errorMessage: ERROR_MESSAGE.MOBILE_NUMBER,
      },
      secondaryPhoneNumber: {
        value: props.profileData.secondaryPhoneNumber
          ? props.profileData.secondaryPhoneNumber?.split(" ")[1]
          : null,
        error: false,
        errorMessage: "",
      },
      email: {
        value: props.profileData.email,
        error: false,
        errorMessage: ERROR_MESSAGE.EMAIL_ID,
      },
      preferredLanguage: {
        value: props.profileData?.languageCode
          ? props.profileData.languageCode
          : "",
        error: false,
        errorMessage: "Please select preferred language",
      },
    });
  const dobMinDate = new Date(
    dayjs().year() - 100,
    dayjs().month(),
    dayjs().date()
  );
  const joinOtpValues = (otpData: OtpDTO): string => {
    return Object.values(otpData).reduce(
      (acc, otpDigit) => acc + otpDigit.value,
      ""
    );
  };
  const getOtpPayload = (
    emailOtp: OtpDTO,
    mobileOtp: OtpDTO
  ): OtpVerificationPayload => {
    const mobileOTP = joinOtpValues(mobileOtp);
    const emailOTP = joinOtpValues(emailOtp);
    let payload: OtpVerificationPayload = {
      patientId: Number(props.patientId),
      emailOtp: "",
      phoneOtp: "",
      storeId: Number(props.storeId)
        ? Number(props.storeId)
        : Number(getDefaultStoreIdFromLocalStorage()),
    };

    if (isEmailUpdate && isPhoneNumberUpdate) {
      payload = {
        patientId: Number(props.patientId),
        email: formValues.email.value,
        emailOtp: emailOTP,
        phoneOtp: mobileOTP,
        phone: {
          isdCode: formValues.primaryPhoneIsdCode.value,
          phoneNumber: formValues.primaryPhoneNumber.value,
        },
        storeId: Number(props.storeId)
          ? Number(props.storeId)
          : Number(getDefaultStoreIdFromLocalStorage()),
      };
    } else if (isPhoneNumberUpdate) {
      payload = {
        patientId: Number(props.patientId),
        phoneOtp: mobileOTP,
        phone: {
          isdCode: formValues.primaryPhoneIsdCode.value,
          phoneNumber: formValues.primaryPhoneNumber.value,
        },
        storeId: Number(props.storeId)
          ? Number(props.storeId)
          : Number(getDefaultStoreIdFromLocalStorage()),
      };
    } else if (isEmailUpdate) {
      payload = {
        patientId: Number(props.patientId),
        email: formValues.email.value,
        emailOtp: emailOTP,
        phone: null,
        phoneOtp: null,
        storeId: Number(props.storeId)
          ? Number(props.storeId)
          : Number(getDefaultStoreIdFromLocalStorage()),
      };
    }
    return payload;
  };
  async function verifyMyaccountOtp(emailOtp: OtpDTO, mobileOtp: OtpDTO) {
    const payload = getOtpPayload(emailOtp, mobileOtp);
    const token = await fetchRecaptchaToken("My_Account_Verify_Otp");
    myAccountVerifyOTP(payload, token)
      .then((response) => {
        if (
          response?.data?.Result?.EmailVerified &&
          response?.data?.Result?.PhoneVerified
        ) {
          showSnackBar(
            response?.data?.Result?.EmailSuccessMsg,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          setTimeout(() => {
            showSnackBar(
              response?.data?.Result?.PhoneSuccessMsg,
              SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
            );
          }, 1000);
          setIsEmailUpdate(false);
          setIsPhoneNumberUpdate(false);
        } else if (response?.data?.Result?.EmailVerified) {
          showSnackBar(
            response?.data?.Result?.EmailSuccessMsg,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          setIsEmailUpdate(false);
        } else if (response?.data?.Result?.PhoneVerified) {
          showSnackBar(
            response?.data?.Result?.PhoneSuccessMsg,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          setIsPhoneNumberUpdate(false);
        }
        props.setEditProfile(false);
        showSnackBar(
          response.data?.Message
            ? response.data?.Message
            : "Profile updated successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((error) => {
        if (error?.response?.data?.Result) {
          if (isEmailUpdate && isPhoneNumberUpdate) {
            if (
              error?.response?.data?.Result?.EmailVerified &&
              error?.response?.data?.Result?.PhoneVerified
            ) {
              showSnackBar(
                error?.response?.data?.Result?.EmailSuccessMsg,
                SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
              );
              setTimeout(() => {
                showSnackBar(
                  error?.response?.data?.Result?.PhoneSuccessMsg,
                  SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
                );
              }, 1000);
              setIsEmailUpdate(false);
              setIsPhoneNumberUpdate(false);
            } else if (
              error?.response?.data?.Result?.EmailVerified &&
              error?.response?.data?.Result?.PhoneVerified === false
            ) {
              showSnackBar(
                error?.response?.data?.Result?.EmailSuccessMsg,
                SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
              );

              setTimeout(() => {
                showSnackBar(
                  error.response
                    ? error?.response?.data?.Result?.PhoneFailureMsg
                    : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
                  SNACKBAR_COLOR_TYPE.ERROR as AlertColor
                );
              }, 1000);
              setIsPhoneNumberUpdate(true);
              setIsEmailUpdate(false);
            } else if (
              error?.response?.data?.Result?.EmailVerified === false &&
              error?.response?.data?.Result?.PhoneVerified
            ) {
              showSnackBar(
                error?.response?.data?.Result?.PhoneSuccessMsg,
                SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
              );
              setTimeout(() => {
                showSnackBar(
                  error.response
                    ? error?.response?.data?.Result?.EmailFailureMsg
                    : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
                  SNACKBAR_COLOR_TYPE.ERROR as AlertColor
                );
              }, 1000);
              setIsPhoneNumberUpdate(false);
              setIsEmailUpdate(true);
            } else if (
              error?.response?.data?.Result?.EmailVerified === false &&
              error?.response?.data?.Result?.PhoneVerified === false
            ) {
              showSnackBar(
                error.response
                  ? error?.response?.data?.Result?.PhoneFailureMsg
                  : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
                SNACKBAR_COLOR_TYPE.ERROR as AlertColor
              );
              setTimeout(() => {
                showSnackBar(
                  error.response
                    ? error?.response?.data?.Result?.EmailFailureMsg
                    : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
                  SNACKBAR_COLOR_TYPE.ERROR as AlertColor
                );
                setIsEmailUpdate(true);
                setIsPhoneNumberUpdate(true);
              }, 1000);
            }
          } else if (isEmailUpdate) {
            if (error?.response?.data?.Result?.EmailVerified) {
              showSnackBar(
                error?.response?.data?.Result?.EmailSuccessMsg,
                SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
              );
              setIsEmailUpdate(false);
            } else {
              showSnackBar(
                error.response
                  ? error?.response?.data?.Result?.EmailFailureMsg
                  : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
                SNACKBAR_COLOR_TYPE.ERROR as AlertColor
              );
            }
          } else if (isPhoneNumberUpdate) {
            if (error?.response?.data?.Result?.PhoneVerified) {
              showSnackBar(
                error?.response?.data?.Result?.PhoneSuccessMsg,
                SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
              );
              setIsPhoneNumberUpdate(false);
            } else {
              showSnackBar(
                error.response
                  ? error?.response?.data?.Result?.PhoneFailureMsg
                  : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
                SNACKBAR_COLOR_TYPE.ERROR as AlertColor
              );
            }
          }
        } else {
          showSnackBar(
            error.response
              ? error?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        }
      });
  }

  async function resendMyAccountOtp() {
    let payload: ResendOtpPayload = {
      patientId: Number(props.patientId),
      email: formValues.email.value,
      phone: {
        isdCode: formValues.primaryPhoneIsdCode.value,
        phoneNumber: formValues.primaryPhoneNumber.value,
      },
      storeId: Number(props.storeId)
        ? Number(props.storeId)
        : Number(getDefaultStoreIdFromLocalStorage()),
    };
    if (isEmailUpdate && isPhoneNumberUpdate) {
      payload = {
        patientId: Number(props.patientId),
        email: formValues.email.value,
        phone: {
          isdCode: formValues.primaryPhoneIsdCode.value,
          phoneNumber: formValues.primaryPhoneNumber.value,
        },
        storeId: Number(props.storeId)
          ? Number(props.storeId)
          : Number(getDefaultStoreIdFromLocalStorage()),
      };
    } else if (isPhoneNumberUpdate) {
      payload = {
        patientId: Number(props.patientId),
        phone: {
          isdCode: formValues.primaryPhoneIsdCode.value,
          phoneNumber: formValues.primaryPhoneNumber.value,
        },
        storeId: Number(props.storeId)
          ? Number(props.storeId)
          : Number(getDefaultStoreIdFromLocalStorage()),
      };
    } else if (isEmailUpdate) {
      payload = {
        patientId: Number(props.patientId),
        email: formValues.email.value,
        storeId: Number(props.storeId)
          ? Number(props.storeId)
          : Number(getDefaultStoreIdFromLocalStorage()),
      };
    }
    const token = await fetchRecaptchaToken("My_Account_Resend_Otp");
    myAccountResendOTP(payload, token)
      .then((response) => {
        showSnackBar(
          response?.data?.Message
            ? response?.data?.Message
            : "OTP sent successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  }

  const otpVerficationModalProps: OtpVerificationPropsType = {
    otpVerificationModal: otpVerificationModal,
    setOtpVerificationModal: setOtpVerificationModal,
    profileUpdateModal: profileUpdateModal,
    setProfileUpdateModal: setProfileUpdateModal,
    isOtpVerified: isOtpVerified,
    setIsOtpVerified: setIsOtpVerified,
    isPhoneNumberUpdate: isPhoneNumberUpdate,
    isEmailUpdate: isEmailUpdate,
    phoneNumber: formValues.primaryPhoneNumber.value,
    email: formValues.email.value,
    validateOtpByEmailOrMobile: verifyMyaccountOtp,
    resendOtpOnEmailOrMobile: resendMyAccountOtp,
  };

  const handleInputChange = (event: any) => {
    const { name, value } = event.target;
    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value,
        error: false,
      },
    });
  };

  const updateProfile = async () => {
    const profileData: updateProfileDataDTO = {
      firstName: nameFieldValidator(formValues.firstName.value),
      lastName: nameFieldValidator(formValues.lastName.value),
      dob: dayjs(formValues.dob.value).format(
        DATE_TIME_FORMAT_WITHOUT_TIMEZONE
      ),
      email: formValues.email.value,
      genderCode: formValues.gender.value,
      preferredLanguageCode: formValues.preferredLanguage.value,
      storeId: Number(props.storeId)
        ? Number(props.storeId)
        : Number(getDefaultStoreIdFromLocalStorage()),
      id: Number(props.patientId),
      primaryPhoneNo: {
        isdCode: formValues.primaryPhoneIsdCode.value,
        phoneNumber: formValues.primaryPhoneNumber.value,
      },
    };
    if (formValues.secondaryPhoneNumber?.value) {
      profileData.secondaryPhoneNo = {
        isdCode: formValues.secondaryPhoneIsdCode?.value as string,
        phoneNumber: formValues.secondaryPhoneNumber.value,
      };
    }
    const token = await fetchRecaptchaToken("My_Account_Update_Profile");
    updateMyAccountProfile(profileData, token)
      .then((res) => {
        const result = res?.data?.Result;
        loggedInUserData?.setName(
          profileData?.firstName + " " + profileData?.lastName
        );
        if (
          loggedInUserData?.authData?.PatientId ===
          (result?.PatientId).toString()
        ) {
          if (typeof window !== "undefined") {
            const localStorageData = JSON.parse(
              localStorage?.getItem("user") as string
            );
            const newData = {
              ...localStorageData,
              FirstName: profileData?.firstName,
              LastName: profileData?.lastName,
            };
            localStorage.setItem("updatedUser", JSON.stringify(newData));
          }
        }
        if (result.IsEmailOtpGenerated) {
          setIsEmailUpdate(true);
        }
        if (result.IsPhoneOtpGenerated) {
          setIsPhoneNumberUpdate(true);
        }
        if (result.IsEmailOtpGenerated || result.IsPhoneOtpGenerated) {
          setOtpVerificationModal(true);
        } else {
          props.setEditProfile(false);
          showSnackBar(
            res.data?.Message
              ? res.data?.Message
              : "Profile updated successfully",
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        }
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

  const getGenderOptions = async (type: string) => {
    getAllMasterLookupByType(type)
      .then((response) => {
        if (response?.status === 200) {
          setGenderOptions(response?.data?.Result);
        }
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getLanguageOptions = async (type: string) => {
    getAllMasterLookupByType(type)
      .then((response) => {
        if (response?.status === 200) {
          setLanguageOptions(response?.data?.Result);
        }
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getCountryCodeOptions = async (type: string) => {
    getAllMasterSetupByType(type)
      .then((response) => {
        if (response?.status === 200) {
          setCountryCodeOptions(response?.data?.Result);
        }
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  function handleSubmit(event: React.FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const formFields = Object.keys(formValues);
    let newFormValues = { ...formValues };
    for (let index = 0; index < formFields.length; index++) {
      const currentField = formFields[index];
      const currentValue =
        formValues[currentField as keyof typeof formValues]?.value;
      if (!currentValue && currentField !== "secondaryPhoneNumber") {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof formValues],
            error: true,
          },
        };
      } else if (currentField === "email" && currentValue !== "") {
        if (!isEmailValidRegex.test(currentValue as string)) {
          newFormValues.email.errorMessage = ERROR_MESSAGE.INVALID_EMAIL;
          newFormValues.email.error = true;
        }
      } else if (currentField === "firstName" && currentValue !== "") {
        if ((currentValue as string).trim().length === 0) {
          newFormValues.firstName.errorMessage =
            ERROR_MESSAGE.INVALID_FIRSTNAME;
          newFormValues.firstName.error = true;
        }
        if (
          !isNameValidRegex.test(nameFieldValidator(currentValue as string))
        ) {
          newFormValues.firstName.errorMessage =
            ERROR_MESSAGE.INVALID_FIRSTNAME;
          newFormValues.firstName.error = true;
        }
      } else if (currentField === "lastName" && currentValue !== "") {
        if ((currentValue as string).trim().length === 0) {
          newFormValues.lastName.errorMessage = ERROR_MESSAGE.INVALID_LASTNAME;
          newFormValues.lastName.error = true;
        }
        if (
          !isNameValidRegex.test(nameFieldValidator(currentValue as string))
        ) {
          newFormValues.lastName.errorMessage = ERROR_MESSAGE.INVALID_LASTNAME;
          newFormValues.lastName.error = true;
        }
      } else if (
        currentField === "secondaryPhoneNumber" &&
        currentValue !== ""
      ) {
        if (
          typeof currentValue === "string" &&
          currentValue.length < 10 &&
          newFormValues.secondaryPhoneNumber
        ) {
          newFormValues.secondaryPhoneNumber.errorMessage =
            ERROR_MESSAGE.MOBILE_NUMBER_LENGTH_MESSAGE;
          newFormValues.secondaryPhoneNumber.error = true;
        }
      } else if (
        currentField === "dob" &&
        currentValue &&
        currentValue !== ""
      ) {
        if (
          !dayjs(currentValue).isValid() ||
          currentValue > dayjs() ||
          currentValue < dayjs(dobMinDate)
        ) {
          newFormValues.dob.errorMessage = ERROR_MESSAGE.INVALID_DOB;
          newFormValues.dob.error = true;
        }
      } else if (
        currentField === "primaryPhoneNumber" &&
        typeof currentValue === "string" &&
        currentValue.length < 10
      ) {
        newFormValues.primaryPhoneNumber.errorMessage =
          ERROR_MESSAGE.MOBILE_NUMBER_LENGTH_MESSAGE;
        newFormValues.primaryPhoneNumber.error = true;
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
      !newFormValues.firstName.error &&
      !newFormValues.lastName.error &&
      !newFormValues.email.error &&
      !newFormValues.primaryPhoneNumber.error &&
      !newFormValues.dob.error &&
      !newFormValues.gender.error &&
      !newFormValues.preferredLanguage.error &&
      !newFormValues.secondaryPhoneNumber?.error
    ) {
      updateProfile();
    }
  }
  useEffect(() => {
    getLanguageOptions("LanguageType");
    getGenderOptions("Gender");
    getCountryCodeOptions("country/countrycode");
    if (props?.profileData?.secondaryPhoneNumber) {
      setPhones(2);
    }
  }, []);

  const handleWheelEvent = (e: React.WheelEvent<HTMLInputElement>) => {
    e.preventDefault();
    (e.target as HTMLInputElement).blur();
  };

  const {
    value: makskedPrimaryPhoneNumber,
    ref: maskedPrimaryPhoneNumberRef,
    setValue: setPrimaryPhoneNumber,
  } = useMaskInput(
    INPUT_MASK.MOBILE_NUMBER,
    formValues.primaryPhoneNumber.value,
    (unmaskedValue) => {
      setFormValues({
        ...formValues,
        primaryPhoneNumber: {
          ...formValues.primaryPhoneNumber,
          value: unmaskedValue,
          error: false,
        },
      });
    }
  );

  const {
    value: makskedSecondaryPhoneNumber,
    ref: maskedSecondaryPhoneNumberRef,
    setValue: setSecondaryPhoneNumberPhoneNumber,
  } = useMaskInput(
    INPUT_MASK.MOBILE_NUMBER,
    formValues?.secondaryPhoneNumber?.value || "",
    (unmaskedValue) => {
      if (formValues.secondaryPhoneNumber) {
        setFormValues({
          ...formValues,
          secondaryPhoneNumber: {
            ...formValues.secondaryPhoneNumber,
            value: unmaskedValue,
            error: false,
          },
        });
      }
    }
  );

  // Todo will uncomment if doesnt work with react-imask upgraded library
  // useEffect(() => {
  //   if (props.profileData.phoneNumber) {
  //     setPrimaryPhoneNumber(props.profileData.phoneNumber.split(" ")[1]);
  //   }

  //   if (props.profileData.secondaryPhoneNumber) {
  //     setSecondaryPhoneNumberPhoneNumber(
  //       props.profileData.secondaryPhoneNumber.split(" ")[1]
  //     );
  //   }
  // }, [props.profileData]);

  return (
    <Paper className={style.profileEditWrapper} data-testid="edit-profile">
      <Box
        className={style.editInnerWrapper}
        component="form"
        onSubmit={handleSubmit}
        data-testid="form"
        noValidate
        data-tesid="form"
      >
        <h2 className="iris_table_heading">Account Profile</h2>
        {languageOptions && countryCodeOptions && (
          <Box className={style.profileEditBody}>
            <Input
              name="firstName"
              placeholder="First Name"
              className={style.profileEditInput}
              value={formValues.firstName.value}
              data-testid="first-name"
              maxLength={100}
              autoFocus={true}
              onChange={handleInputChange}
              error={formValues.firstName.error}
              helperText={formValues.firstName.errorMessage}
              label="First Name *"
            />
            <Input
              name="lastName"
              placeholder="Last Name"
              data-testid="last-name"
              maxLength={100}
              className={style.profileEditInput}
              value={formValues.lastName.value}
              onChange={handleInputChange}
              error={formValues.lastName.error}
              helperText={formValues.lastName.errorMessage}
              label="Last Name *"
            />
            <div className={style.dobWrapper}>
              <div>
                <label className={style.label}>Date of Birth *</label>
              </div>

              <LocalizationProvider dateAdapter={AdapterDayjs}>
                {" "}
                <DesktopDatePicker
                  className={`${style.textInput} ${style.dobPicker}`}
                  value={formValues.dob.value}
                  minDate={dayjs(dobMinDate)}
                  maxDate={dayjs()}
                  data-testid="dob"
                  format={DATE_FORMAT}
                  onChange={(newValue) => {
                    if (
                      (newValue && newValue > dayjs()) ||
                      (newValue && newValue < dayjs(dobMinDate))
                    ) {
                      setFormValues({
                        ...formValues,
                        dob: {
                          value: newValue,
                          error: true,
                          errorMessage: ERROR_MESSAGE.INVALID_DOB,
                        },
                      });
                    } else {
                      setFormValues({
                        ...formValues,
                        dob: {
                          value: newValue,
                          error: false,
                          errorMessage: ERROR_MESSAGE.INVALID_DOB,
                        },
                      });
                    }
                  }}
                  slotProps={{
                    textField: {
                      inputProps: {
                        "data-testid": "add-new-check-check-date-input",
                      },
                      error: formValues.dob.error,
                      helperText:
                        formValues.dob.error && formValues.dob.errorMessage,
                    },
                  }}
                />
              </LocalizationProvider>
            </div>

            <Box className={style.genderWrapper}>
              <RadioGroup
                row
                aria-labelledby="demo-radio-buttons-group-label"
                defaultValue="female"
                name="gender"
                data-testid="gender"
                className={`${style.genderInput} ${style.radioGroup}`}
                onChange={handleInputChange}
                value={formValues.gender.value}
              >
                <FormControlLabel
                  value="F"
                  control={<Radio />}
                  label="Female"
                />
                <FormControlLabel value="M" control={<Radio />} label="Male" />
              </RadioGroup>
              <FormHelperText className={style.genderErrorText}>
                {formValues.gender.error && formValues.gender.errorMessage}
              </FormHelperText>
            </Box>
            <Input
              placeholder="Email"
              className={style.profileEditInput}
              name="email"
              value={formValues.email.value}
              onChange={handleInputChange}
              error={formValues.email.error}
              helperText={formValues.email.errorMessage}
              label="Email *"
              data-testid="email"
            />
            <Input
              name="zipCode"
              placeholder="Zip Code"
              className={style.profileEditInput}
              disabled={true}
              value={props.profileData.zipCode}
              label="Zip Code"
              disableStyle={true}
            />
            {countryCodeOptions.length > 1 && (
              <Box className={style.inputPhoneType}>
                <span>Primary Phone Number *</span>
                <Box>
                  <SelectInput
                    options={countryCodeOptions.map((item: any) => {
                      return {
                        label: `${item.IsdCode} (${item.Code})`,
                        value: item.IsdCode,
                      };
                    })}
                    value={formValues?.primaryPhoneIsdCode?.value}
                    onChange={(event) => {
                      const { value } = event.target;
                      setFormValues({
                        ...formValues,
                        primaryPhoneIsdCode: {
                          value: value as string,
                          error: false,
                          errorMessage: formValues?.primaryPhoneIsdCode
                            ?.errorMessage as string,
                        },
                      });
                    }}
                  />
                  <Input
                    placeholder="Enter Phone Number"
                    name="primaryPhoneNumber"
                    value={makskedPrimaryPhoneNumber}
                    ref={maskedPrimaryPhoneNumberRef}
                    error={formValues.primaryPhoneNumber.error}
                    className={`${style.profileEditInput} ${style.mobileInput}`}
                    data-testid="primary-phone-number"
                    type="text"
                    pattern="[0-9]*"
                    maxLength={14}
                  />
                </Box>
                <FormHelperText className={style.errorText}>
                  {formValues.primaryPhoneNumber.error &&
                    formValues.primaryPhoneNumber.errorMessage}
                </FormHelperText>
                {phones < 1 && (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "flex-end",
                      alignContent: "flex-end",
                      alignItems: "flex-end",
                      cursor: "pointer",
                    }}
                  >
                    <Typography
                      onClick={() => setPhones(1)}
                      data-testid="add-phone-number"
                    >
                      + Add phone number
                    </Typography>
                  </Box>
                )}
              </Box>
            )}
            {phones > 0 && countryCodeOptions.length > 1 && (
              <Box className={style.inputPhoneType}>
                <span>Secondary Phone Number</span>
                <Box data-testid="secondary-phone-number">
                  <SelectInput
                    options={countryCodeOptions.map((item: any) => {
                      return {
                        label: `${item.IsdCode} (${item.Code})`,
                        value: item.IsdCode,
                      };
                    })}
                    value={formValues?.secondaryPhoneIsdCode?.value}
                    onChange={(event) => {
                      const { value } = event.target;
                      setFormValues({
                        ...formValues,
                        secondaryPhoneIsdCode: {
                          value: value as string,
                          error: false,
                          errorMessage: formValues?.secondaryPhoneIsdCode
                            ?.errorMessage as string,
                        },
                      });
                    }}
                  />
                  <Input
                    placeholder="Enter Phone Number"
                    name="secondaryPhoneNumber"
                    value={makskedSecondaryPhoneNumber}
                    ref={maskedSecondaryPhoneNumberRef}
                    className={`${style.profileEditInput} ${style.mobileInput}`}
                    error={formValues.secondaryPhoneNumber?.error}
                    type="text"
                    pattern="[0-9]*"
                    maxLength={14}
                  />
                </Box>
                <FormHelperText className={style.errorText}>
                  {formValues.secondaryPhoneNumber?.error &&
                    formValues.secondaryPhoneNumber.errorMessage}
                </FormHelperText>
              </Box>
            )}

            {languageOptions.length > 1 && (
              <div
                className={`${style.languageInput} ${style.formInputGridItem}`}
              >
                <SelectInput
                  onChange={(event) => {
                    const { value } = event.target;
                    setFormValues({
                      ...formValues,
                      preferredLanguage: {
                        value: value as string,
                        error: false,
                        errorMessage: formValues.preferredLanguage.errorMessage,
                      },
                    });
                  }}
                  placeholder="Preferred Language"
                  name="preferredLanguage"
                  options={languageOptions.map((item: any) => {
                    return { label: item?.Description, value: item.Code };
                  })}
                  value={formValues.preferredLanguage.value}
                  error={formValues.preferredLanguage.error}
                  label="Preferred Language"
                  className={style.languageSelectInput}
                />
              </div>
            )}
          </Box>
        )}{" "}
        <Box>
          <Button
            className={style.profileUpdateButton}
            type="submit"
            data-testid="submit-btn"
          >
            Update
          </Button>
        </Box>
      </Box>
      {otpVerificationModal && (
        <OtpVerificationModal props={otpVerficationModalProps} />
      )}
    </Paper>
  );
}

export default MyAccountProfileEdit;
