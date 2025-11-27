import Image from "next/image";
import dayjs from "dayjs";
import { FunctionComponent, useState, useEffect } from "react";
import {
  useForm,
  Controller,
  UseFormSetError,
  UseFormSetValue,
} from "react-hook-form";

import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import ErrorIcon from "@root/assets/Images/icons/error.svg";
import CircleFilledWithTick from "@root/assets/Images/icons/circleFilledWithTick.svg";
import {
  Box,
  Button,
  FormHelperText,
  TextField,
  Typography,
  AlertColor,
} from "@mui/material";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import {
  PatientInformationValuesType,
  PatientInformationProps,
  NewPhoneEmailType,
} from "@/types/demographics.types";
import { OtpDTO } from "@/types/MyAccount.types";
import { demographicsInfoFormValidator } from "@/utils/validation";
import {
  DEMOGRAPHICS_ERROR_MESSAGE,
  DATE_TIME_FORMAT_WITHOUT_TIMEZONE,
} from "@/constants/patientDemographics.constants";
import OtpVerificationModal from "@/components/common/verifyOtpModal/OtpVerificationModal";
import {
  resendOtpOnEmailOrMobile,
  validateOtpByEmailOrMobile,
} from "@/service/demographics.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { getAgeFromBirthDate } from "@/utils/getAge";
import {
  getAllMasterLookupByType,
  getAllMasterSetupByType,
} from "@root/host/src/service/common.service";
import { nameFieldValidator } from "@root/host/src/utils/common.utils";

import styles from "./Information.module.scss";
import { useAppSelector } from "@root/host/src/store/useStore";
import { formatPhoneNumber } from "@root/host/src/utils/common.utils";

export const onSubmitPatientInformation = (
  values: PatientInformationValuesType,
  setError: UseFormSetError<any>,
  onSubmit: (values: PatientInformationValuesType) => void,
  setNewPhoneAndEmail: React.Dispatch<React.SetStateAction<NewPhoneEmailType>>,
  setValue: UseFormSetValue<any>
) => {
  const formErrors: any = demographicsInfoFormValidator(values);

  if (Object.keys(formErrors).length > 0) {
    Object.keys(formErrors).forEach((error: string) => {
      setError(error, {
        message: formErrors[error].message,
        type: formErrors[error].type,
      });
    });
  } else {
    setNewPhoneAndEmail({
      countryCode: values?.primaryIsdCode,
      phone: values?.primaryPhoneNumber,
      email: values?.email,
    });
    setValue("firstName", nameFieldValidator(values?.firstName || "") || "");
    setValue("lastName", nameFieldValidator(values?.lastName || "") || "");
    onSubmit(values);
  }
};

const PatientInformation: FunctionComponent<PatientInformationProps> = ({
  defaultValues,
  disableLanguageSelection,
  disabledAddPhoneBtn,
  onSubmit,
  showVerificationModal,
  setShowVerificationModal,
  isVerificationNeeded,
  setIsVerificationNeeded,
  patientId,
  setPatient,
  getPatientInformation,
  updatePatient,
  maskedDob
}) => {
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const [showSecondaryNumber, setShowSecondaryNumber] = useState(false);
  const [isOtpVerified, setIsOtpVerified] = useState<boolean>(false);
  const [newPhoneAndEmail, setNewPhoneAndEmail] = useState<NewPhoneEmailType>({
    countryCode: "",
    phone: "",
    email: "",
  });
  const [genderOptions, setGenderOptions] = useState([]);
  const [languageOptions, setLanguageOptions] = useState([]);
  const [countryCodeOptions, setCountryCodeOptions] = useState([]);
  const [storeId, setStoreId] = useState<string | null>(null);
  const [formattedPrimaryPhoneValue, setFormattedPrimaryPhoneValue] = useState("")
  const [formattedSecondaryPhoneValue, setFormattedSecondaryPhoneValue] = useState("")

  const { showSnackBar } = useSnackBar();

  const {
    handleSubmit,
    formState: { errors },
    getValues,
    register,
    control,
    reset,
    setValue,
    setError,
    watch
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      primaryIsdCode: "",
      primaryPhoneNumber: "",
      gender: "",
      age: 0,
      language: "",
      dob: "",
      email: "",
      secondaryIsdCode: "",
      secondaryPhoneNumber: "",
    },
  });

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

  useEffect(() => {
    getLanguageOptions("LanguageType");
    getGenderOptions("Gender");
    getCountryCodeOptions("country/countrycode");
  }, []);



  watch(["dob", "primaryPhoneNumber", "secondaryPhoneNumber"]);

  const values = getValues();

  useEffect(() => {
    reset(defaultValues);
    setFormattedPrimaryPhoneValue(formatPhoneNumber(defaultValues?.primaryPhoneNumber as string, false))
    setFormattedSecondaryPhoneValue(formatPhoneNumber(defaultValues?.secondaryPhoneNumber as string, false))
  }, [patientId]);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreId(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      );
    }
  }, [typeof window !== "undefined" && localStorage]);

  useEffect(() => {
    const age =
      dayjs.isDayjs(dayjs(values?.dob)) && !!values?.dob
        ? getAgeFromBirthDate(values?.dob)
        : 0;
    setValue("age", age || 0);
  }, [values?.dob]);

  useEffect(() => {
    setShowSecondaryNumber(!!values?.secondaryPhoneNumber);
  }, [values?.secondaryPhoneNumber]);

  const onValidateOtp = (
    emailOtpFormValues: OtpDTO,
    phoneOtpformValues: OtpDTO
  ) => {
    const updateStoreId = parseInt(
      storeId ||
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
    );
    const emailFormFields = Object.keys(emailOtpFormValues);
    const emailOtp = emailFormFields.reduce((otp: string, current: string) => {
      otp = `${otp}${emailOtpFormValues?.[current]?.value}`;
      return otp;
    }, "");

    const mobileFormFields = Object.keys(phoneOtpformValues);
    const phoneOtp = mobileFormFields.reduce((otp: string, current: string) => {
      otp = `${otp}${phoneOtpformValues?.[current]?.value}`;
      return otp;
    }, "");

    let payload: any = {};

    if (isVerificationNeeded?.mobile && isVerificationNeeded?.email) {
      payload = {
        patientId: patientId,
        email: newPhoneAndEmail?.email,
        emailOtp: emailOtp,
        phoneOtp: phoneOtp,
        phone: {
          isdCode: newPhoneAndEmail?.countryCode,
          phoneNumber: newPhoneAndEmail?.phone,
        },
        storeId: updateStoreId,
      };
    } else if (isVerificationNeeded?.mobile) {
      payload = {
        patientId: patientId,
        phoneOtp: phoneOtp,
        phone: {
          isdCode: newPhoneAndEmail?.countryCode,
          phoneNumber: newPhoneAndEmail?.phone,
        },
        storeId: updateStoreId,
      };
    } else if (isVerificationNeeded?.email) {
      payload = {
        patientId: patientId,
        email: newPhoneAndEmail?.email,
        emailOtp: emailOtp,
        storeId: updateStoreId,
      };
    }

    validateOtpByEmailOrMobile(payload)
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
          setIsVerificationNeeded({
            email: false,
            mobile: false,
          });
        } else if (response?.data?.Result?.EmailVerified) {
          showSnackBar(
            response?.data?.Result?.EmailSuccessMsg,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          setIsVerificationNeeded({
            email: false,
            mobile: isVerificationNeeded?.mobile,
          });
        } else if (response?.data?.Result?.PhoneVerified) {
          showSnackBar(
            response?.data?.Result?.PhoneSuccessMsg,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          setIsVerificationNeeded({
            email: isVerificationNeeded?.email,
            mobile: false,
          });
        }

        setShowVerificationModal(false);
        getPatientInformation(
          patientId?.toString() || "",
          setPatient,
          showSnackBar
        );
      })
      .catch((error) => {
        if (error?.response?.data?.Result) {
          if (isVerificationNeeded?.email && isVerificationNeeded?.mobile) {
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
              setIsVerificationNeeded({
                email: false,
                mobile: false,
              });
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
              setIsVerificationNeeded({
                mobile: true,
                email: false,
              });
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
              setIsVerificationNeeded({
                mobile: false,
                email: true,
              });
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
                setIsVerificationNeeded({
                  mobile: true,
                  email: true,
                });
              }, 1000);
            }
          } else if (isVerificationNeeded?.email) {
            if (error?.response?.data?.Result?.EmailVerified) {
              showSnackBar(
                error?.response?.data?.Result?.EmailSuccessMsg,
                SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
              );
              setIsVerificationNeeded({
                mobile: isVerificationNeeded?.mobile,
                email: false,
              });
            } else {
              showSnackBar(
                error.response
                  ? error?.response?.data?.Result?.EmailFailureMsg
                  : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
                SNACKBAR_COLOR_TYPE.ERROR as AlertColor
              );
            }
          } else if (isVerificationNeeded?.mobile) {
            if (error?.response?.data?.Result?.PhoneVerified) {
              showSnackBar(
                error?.response?.data?.Result?.PhoneSuccessMsg,
                SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
              );
              setIsVerificationNeeded({
                mobile: false,
                email: isVerificationNeeded?.email,
              });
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
  };

  const resendOtp = () => {
    let payload: any = {};
    const updateStoreId = parseInt(
      storeId ||
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
    );

    if (isVerificationNeeded?.mobile && isVerificationNeeded?.email) {
      payload = {
        patientId: patientId,
        phone: {
          isdCode: newPhoneAndEmail?.countryCode,
          phoneNumber: newPhoneAndEmail?.phone,
        },
        email: newPhoneAndEmail?.email,
        storeId: updateStoreId,
      };
    } else if (isVerificationNeeded?.mobile) {
      payload = {
        patientId: patientId,
        phone: {
          isdCode: newPhoneAndEmail?.countryCode,
          phoneNumber: newPhoneAndEmail?.phone,
        },
        storeId: updateStoreId,
      };
    } else if (isVerificationNeeded?.email) {
      payload = {
        patientId: patientId,
        email: newPhoneAndEmail?.email,
        storeId: updateStoreId,
      };
    }

    resendOtpOnEmailOrMobile(payload)
      .then((response) => {
        showSnackBar(
          response?.data?.SuccessMessage,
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
  };

  const onChangeMobile = (event: React.ChangeEvent<HTMLInputElement>) => {
    event.preventDefault();
    const { name, value } = event.target as HTMLInputElement;
    if (name == "primaryPhoneNumber") {
      setFormattedPrimaryPhoneValue(formatPhoneNumber(value, true));
    }
    if (name == "secondaryPhoneNumber") {
      setFormattedSecondaryPhoneValue(formatPhoneNumber(value, true));
    }
    const cleanedInput = value.replace(/\D/g, '');
    setValue(name as "primaryPhoneNumber" | "secondaryPhoneNumber", cleanedInput);
  };

  register("primaryPhoneNumber", {
    required: DEMOGRAPHICS_ERROR_MESSAGE.MOBILE_NUMBER_REQUIRED,
  });
  register("secondaryPhoneNumber");

  return (
    <form className={`cardSection ${styles.formContainer}`}>
      <h2 className={styles.formHeader}>Patient Information</h2>
      <div className={styles.formBody}>
        <h2>Basic Information</h2>
        <div className={styles.formInputInformation}>
          <Box className={styles.fieldWrapper}>
            <Typography className={styles.label}>{"First Name *"}</Typography>
            <TextField
              fullWidth
              error={!!errors?.firstName}
              InputProps={{
                classes: {
                  root: styles.formInputGridItem,
                },
              }}
              placeholder="Enter First Name"
              {...register("firstName", {
                required: DEMOGRAPHICS_ERROR_MESSAGE.FIRST_NAME_REQUIRED,
              })}
              inputProps={{ maxLength: 100 }}
            />
            {errors?.firstName && (
              <FormHelperText
                error={!!errors?.firstName}
                data-testid={"patient-info-error-firstname"}
              >
                {errors?.firstName?.message?.toString()}
              </FormHelperText>
            )}
          </Box>
          <Box className={styles.fieldWrapper}>
            <Typography className={styles.label}>{"Last Name *"}</Typography>
            <TextField
              fullWidth
              error={!!errors.lastName}
              InputProps={{
                classes: {
                  root: styles.formInputGridItem,
                },
              }}
              placeholder="Enter Last Name"
              {...register("lastName", {
                required: DEMOGRAPHICS_ERROR_MESSAGE.LAST_NAME_REQUIRED,
              })}
              inputProps={{ maxLength: 100 }}
            />
            {errors?.lastName && (
              <FormHelperText error={!!errors?.lastName}>
                {errors?.lastName?.message?.toString()}
              </FormHelperText>
            )}
          </Box>
          <Box className={styles.fieldWrapper}>
            <Typography className={styles.label}>
              {"Date of Birth *"}
            </Typography>
            {maskedDob ? <>
              <TextField
                fullWidth
                disabled
                InputProps={{
                  classes: {
                    root: `${styles.formInputGridItem} ${styles.disabled}`,
                  },
                }}
                value={"**/**/****"}
              />

            </> : <>
              <Controller
                control={control}
                name="dob"
                rules={{
                  required: true,
                  validate: (date) => date !== "Invalid Date",
                }}
                render={({ field: { onChange, value } }) => (
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DesktopDatePicker
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          error: !!errors.dob,
                          InputProps: {
                            classes: {
                              root: styles.formInputGridItem,
                            },
                          },
                          placeholder: "Enter Date of Birth",
                        },
                      }}
                      disableFuture={true}
                      value={value}
                      onChange={(date: string | null) => {
                        onChange(
                          dayjs(date).format(DATE_TIME_FORMAT_WITHOUT_TIMEZONE) ||
                          ""
                        );
                      }}
                    />
                  </LocalizationProvider>
                )}
              />
              {errors?.dob && (
                <FormHelperText error={!!errors?.dob}>
                  {errors?.dob?.message?.toString() ||
                    DEMOGRAPHICS_ERROR_MESSAGE.DOB_REQUIRED}
                </FormHelperText>
              )}
            </>}

          </Box>
          <Box className={styles.fieldWrapper}>
            <Typography className={styles.label}>{"Age (Years)"}</Typography>
            <TextField
              fullWidth
              error={!!errors.age}
              disabled
              InputProps={{
                classes: {
                  root: `${styles.formInputGridItem} ${styles.disabled}`,
                },
              }}
              placeholder="Enter Age"
              {...register("age", {
                required: DEMOGRAPHICS_ERROR_MESSAGE.AGE_REQUIRED,
              })}
            />
            {errors?.age && (
              <FormHelperText error={!!errors?.age}>
                {errors?.age?.message?.toString()}
              </FormHelperText>
            )}
          </Box>
          <Box className={styles.fieldWrapper}>
            <Typography className={styles.label}>{"Gender"}</Typography>
            <Controller
              control={control}
              name="gender"
              render={({ field: { value } }) => (
                <Select
                  fullWidth
                  value={value}
                  error={errors?.gender?.type === "required"}
                  className={styles.formInputGridItem}
                  displayEmpty={true}
                  renderValue={(value) => {
                    const option: any = genderOptions.find(
                      ({ Code }) => Code === value
                    );
                    return value ? option?.Description : "Select Gender";
                  }}
                  {...register("gender")}
                >
                  {genderOptions.map(({ Code, Description }, index) => {
                    return (
                      <MenuItem key={index} value={Code}>
                        {Description}
                      </MenuItem>
                    );
                  })}
                </Select>
              )}
            />
            {errors?.gender && (
              <FormHelperText error={!!errors?.gender}>
                {errors?.gender?.message?.toString()}
              </FormHelperText>
            )}
          </Box>
          <Box className={styles.fieldWrapper}>
            <Typography className={styles.label}>{"Email *"}</Typography>
            <TextField
              fullWidth
              error={!!errors.email}
              InputProps={{
                classes: {
                  root: styles.formInputGridItem,
                },
              }}
              placeholder="Enter Email"
              {...register("email", {
                required: DEMOGRAPHICS_ERROR_MESSAGE.EMAIL_REQUIRED,
              })}
            />
            {errors?.email && (
              <FormHelperText
                className={styles.emailError}
                error={!!errors?.email}
              >
                {errors?.email?.type === "invalid" && (
                  <Image
                    src={ErrorIcon}
                    alt="email-invalid-icon"
                    height={24}
                    width={24}
                    className={styles.emailErrorIcon}
                  />
                )}
                {errors?.email?.message?.toString()}
              </FormHelperText>
            )}
            {defaultValues?.email &&
              (defaultValues?.isEmailValid ? (
                <FormHelperText className={styles.emailAlert} error={false}>
                  <Image
                    src={CircleFilledWithTick}
                    alt="email-valid-icon"
                    height={24}
                    width={24}
                  />
                  <span className={styles.emailValid}>Email Valid</span>
                </FormHelperText>
              ) : (
                <FormHelperText
                  className={styles.emailAlert}
                  error={!!errors?.email}
                >
                  <Image
                    src={ErrorIcon}
                    alt="email-invalid-icon"
                    height={24}
                    width={24}
                  />
                  <span className={styles.emailInvalid}>Email Invalid</span>
                </FormHelperText>
              ))}
          </Box>
          <Box
            className={`${styles.fieldWrapper} ${styles.phoneNumberWrapper}`}
          >
            <div className={`${styles.inputPhone}`}>
              <p>Phone Number *</p>
              <div className={styles.numberContainer}>
                <div className={styles.inputPhoneType}>
                  <span>Primary Number</span>
                  <div className={styles.phoneNumberField}>
                    <div
                      className={`${styles.phoneNumberContainer} ${styles.countryCode}`}
                    >
                      <Typography className={styles.label}>
                        {"Country Code"}
                      </Typography>
                      <Controller
                        control={control}
                        name="primaryIsdCode"
                        rules={{ required: true }}
                        render={({ field: { value } }) => (
                          <Select
                            fullWidth
                            value={value}
                            error={errors?.primaryIsdCode?.type === "required"}
                            className={styles.formInputGridItem}
                            {...register("primaryIsdCode")}
                          >
                            {countryCodeOptions.map(
                              ({ Code, IsdCode }, index) => {
                                return (
                                  <MenuItem key={index} value={IsdCode}>
                                    {`${IsdCode} (${Code})`}
                                  </MenuItem>
                                );
                              }
                            )}
                          </Select>
                        )}
                      />
                      {errors?.primaryIsdCode && (
                        <FormHelperText error={!!errors?.primaryIsdCode}>
                          {DEMOGRAPHICS_ERROR_MESSAGE.COUNTRY_CODE_REQUIRED}
                        </FormHelperText>
                      )}
                    </div>
                    <div
                      className={`${styles.phoneNumberContainer} ${styles.phoneNumber}`}
                    >
                      <Typography className={styles.label}>
                        {"Mobile Number"}
                      </Typography>
                      <TextField
                        fullWidth
                        name="primaryPhoneNumber"
                        error={!!errors.primaryPhoneNumber}
                        InputProps={{
                          classes: {
                            root: styles.formInputGridItem,
                          },
                        }}
                        inputProps={{
                          maxLength: 14,
                          pattern: "[0-9]*",
                        }}
                        placeholder="Enter Mobile Number"
                        onChange={onChangeMobile}
                        value={formattedPrimaryPhoneValue}
                      />
                      {errors?.primaryPhoneNumber && (
                        <FormHelperText error={!!errors?.primaryPhoneNumber}>
                          {errors?.primaryPhoneNumber?.message?.toString()}
                        </FormHelperText>
                      )}
                    </div>
                  </div>
                </div>
                <div className={styles.inputPhoneType}>
                  {showSecondaryNumber && (
                    <>
                      <span>Secondary Number</span>
                      <div className={styles.phoneNumberField}>
                        <div
                          className={`${styles.phoneNumberContainer} ${styles.countryCode}`}
                        >
                          <Typography className={styles.label}>
                            {"Country Code"}
                          </Typography>
                          <Controller
                            control={control}
                            name="secondaryIsdCode"
                            rules={{ required: true }}
                            render={({ field: { value } }) => (
                              <Select
                                fullWidth
                                value={value}
                                error={
                                  errors?.secondaryIsdCode?.type === "required"
                                }
                                className={styles.formInputGridItem}
                                {...register("secondaryIsdCode")}
                              >
                                {countryCodeOptions.map(
                                  ({ Code, IsdCode }, index) => {
                                    return (
                                      <MenuItem key={index} value={IsdCode}>
                                        {`${IsdCode} (${Code})`}
                                      </MenuItem>
                                    );
                                  }
                                )}
                              </Select>
                            )}
                          />
                        </div>
                        <div
                          className={`${styles.phoneNumberContainer} ${styles.phoneNumber}`}
                        >
                          <Typography className={styles.label}>
                            {"Mobile Number"}
                          </Typography>
                          <TextField
                            fullWidth
                            name="secondaryPhoneNumber"
                            error={!!errors?.secondaryPhoneNumber}
                            InputProps={{
                              classes: {
                                root: styles.formInputGridItem,
                              },
                            }}
                            inputProps={{
                              maxLength: 14,
                              pattern: "[0-9]*",
                            }}
                            placeholder="Enter Mobile Number"
                            onChange={onChangeMobile}
                            value={formattedSecondaryPhoneValue}
                          />
                          {errors?.secondaryPhoneNumber && (
                            <FormHelperText
                              error={!!errors?.secondaryPhoneNumber}
                            >
                              {errors?.secondaryPhoneNumber?.message?.toString()}
                            </FormHelperText>
                          )}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </Box>
          <Box className={styles.addPhoneButtonWrapper}>
            {!showSecondaryNumber && !disabledAddPhoneBtn && (
              <div className={styles.addPhoneBtn}>
                <span onClick={() => setShowSecondaryNumber(true)}>
                  + Add Phone Number
                </span>
              </div>
            )}
          </Box>
          <Box className={styles.fieldWrapper}>
            <div className={`${styles.languageInput}`}>
              <Typography className={`${styles.label} ${styles.languageLabel}`}>
                {"Language Preference"}
              </Typography>
              <Controller
                control={control}
                name="language"
                render={({ field: { value } }) => (
                  <Select
                    fullWidth
                    value={value}
                    disabled={disableLanguageSelection}
                    error={errors?.language?.type === "required"}
                    className={styles.formInputGridItem}
                    {...register("language")}
                  >
                    {languageOptions.map(({ Code, Description }, index) => {
                      return (
                        <MenuItem key={index} value={Code}>
                          {Description}
                        </MenuItem>
                      );
                    })}
                  </Select>
                )}
              />
              {errors?.language && (
                <FormHelperText error={!!errors?.language}>
                  {errors?.language?.message?.toString()}
                </FormHelperText>
              )}
            </div>
          </Box>
        </div>
      </div>
      <div className={styles.formFooter}>
        {updatePatient && !isCDC && (
          <Button
            className={styles.updateButton}
            onClick={handleSubmit((values) =>
              onSubmitPatientInformation(
                values,
                setError,
                onSubmit,
                setNewPhoneAndEmail,
                setValue
              )
            )}
            data-testid={"patient-info-update-button"}
          >
            Update
          </Button>
        )}
      </div>
      {showVerificationModal && (
        <OtpVerificationModal
          props={{
            otpVerificationModal: showVerificationModal,
            setOtpVerificationModal: setShowVerificationModal,
            isOtpVerified: isOtpVerified,
            setIsOtpVerified: setIsOtpVerified,
            isPhoneNumberUpdate: isVerificationNeeded?.mobile,
            isEmailUpdate: isVerificationNeeded?.email,
            phoneNumber: newPhoneAndEmail?.phone || "",
            email: newPhoneAndEmail?.email || "",
            validateOtpByEmailOrMobile: onValidateOtp,
            resendOtpOnEmailOrMobile: resendOtp,
          }}
        />
      )}
    </form>
  );
};

export default PatientInformation;
