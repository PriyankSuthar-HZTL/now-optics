import {
  AlertColor,
  Box,
  Button,
  Divider,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  SelectChangeEvent,
  TextField,
} from "@mui/material";
import style from "./AddRelationForm.module.scss";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import {
  addRelationship,
  getPatientRelationshipsById,
  updatePatientRelationship,
} from "@/service/relationships.service";
import React, { FunctionComponent, useEffect } from "react";
import {
  AddRelationFormDTO,
  AddRelationFormProps,
  AddRelationshipPayloadType,
  EditRelationDataDTO,
  PatientDataTabPanelDTO,
  UpdateRelationshipPayloadType,
} from "@/types/Patient.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { getAllMasterLookupByType } from "@root/host/src/service/common.service";
import MobileOtp from "@/components/common/otpModal/MobileOtpModal";
import { MobileOtpPropsType } from "@/types/common.types";
import dynamic from "next/dynamic";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import AddRelationSuccessModal from "../../addRelationSuccessModal/AddRelationSuccessModal";
import { isOver18 } from "@/utils/isOver18";
import { formatPhoneNumber } from "@root/host/src/utils/common.utils";

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const INITIAL_VALUE = {
  firstName: {
    value: "",
    error: false,
    errorMessage: ERROR_MESSAGE.FIRST_NAME,
  },
  lastName: {
    value: "",
    error: false,
    errorMessage: ERROR_MESSAGE.LAST_NAME,
  },
  mobileNumber: {
    value: "",
    error: false,
    errorMessage: ERROR_MESSAGE.MOBILE_NUMBER,
  },
  countryCode: {
    value: "",
    error: false,
    errorMessage: ERROR_MESSAGE.COUNTRY_CODE,
  },
  dob: {
    value: null,
    error: false,
    errorMessage: ERROR_MESSAGE.DOB,
  },
  email: {
    value: "",
    error: false,
    errorMessage: ERROR_MESSAGE.EMAIL_ID,
  },
  zipCode: {
    value: "",
    error: false,
    errorMessage: ERROR_MESSAGE.ZIP_CODE,
  },
  gender: {
    value: "",
    error: false,
    errorMessage: ERROR_MESSAGE.GENDER,
  },
  relationshipType: {
    value: "",
    error: false,
    errorMessage: ERROR_MESSAGE.RELATIONSHIP_TYPE,
  },
};

const AddRelationForm = (props: AddRelationFormProps) => {
  const {
    relatedPatientDataBySearch,
    patientId,
    rowDataForEdit,
    patientData,
    setIsAddEditRelationship,
    setPatientId,
    setAddNewRelationModal,
    countryCodeOptions,
    relationTypesOptions,
    isAddEditRelationship,
  } = props;
  const { showSnackBar } = useSnackBar();
  const [genderOptions, setGenderOptions] = React.useState([]);
  const [formValues, setFormValues] =
    React.useState<AddRelationFormDTO>(INITIAL_VALUE);
  const [editRelationData, setEditRelationData] =
    React.useState<EditRelationDataDTO | null>(null);
  const [isConsentProvided, setIsConsentProvided] = React.useState(false);
  const [isConsentDisabled, setIsConsentDisabled] = React.useState(false);
  const [otpModalOpen, setOtpModalOpen] = React.useState(false);
  const [addRelationSuccessModal, setAddRelationSuccessModal] =
    React.useState(false);
  const [successMessage, setSuccessMessage] = React.useState("");
  const [storeId, setStoreId] = React.useState<string | null>(null);
  const [formattedInputValue, setFormattedInputValue] = React.useState("");

  const dobMinDate = new Date(
    dayjs().year() - 100,
    dayjs().month(),
    dayjs().date()
  );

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target as HTMLInputElement;
    if (name == "mobileNumber") {
      if (e.target.value.length >= 15) {
        return;
      }
      setFormattedInputValue(formatPhoneNumber(e.target.value, true));
      const cleanedInput = e.target.value.replace(/\D/g, "");
      setFormValues({
        ...formValues,
        [name]: {
          ...formValues[name as keyof typeof formValues],
          value: cleanedInput,
          error: false,
        },
      });
    }
    if (name === "consentValue") {
      setIsConsentProvided(value === "yes" ? true : false);
    }
    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value,
        error: false,
      },
    });
  };
  const handleSelectChange = (e: SelectChangeEvent<number | string>) => {
    const { name, value } = e.target;

    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value,
        error: false,
      },
    });
    if (name === "relationshipType") {
      if (!isOver18(dayjs(formValues.dob.value))) {
        if (value.toString().split("_")[2] === "Child") {
          setIsConsentDisabled(true);
          setIsConsentProvided(true);
        } else {
          setIsConsentDisabled(false);
          setIsConsentProvided(false);
        }
      }
    }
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

  const getPatientRelationshipDataById = async (
    patientId: number,
    relationshipId: number
  ) => {
    await getPatientRelationshipsById(patientId, relationshipId)
      .then((res) => {
        setEditRelationData(res?.data?.Result);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    getGenderOptions("Gender");
    rowDataForEdit &&
      getPatientRelationshipDataById(Number(patientId), rowDataForEdit?.Id);
  }, []);

  useEffect(() => {
    editRelationData &&
      setFormValues({
        firstName: {
          value: editRelationData?.FirstName,
        },
        lastName: {
          value: editRelationData?.LastName,
        },
        mobileNumber: {
          value: editRelationData?.Phone?.PhoneNumber,
        },
        countryCode: {
          value: editRelationData?.Phone?.IsdCode,
        },
        dob: {
          value: dayjs(editRelationData?.Dob),
        },
        email: {
          value: editRelationData?.Email,
        },
        gender: {
          value: editRelationData?.Gender?.toLowerCase(),
        },
        zipCode: {
          value: "",
        },
        relationshipType: {
          value: `${editRelationData?.RelationshipTypeId}_${editRelationData?.IsReverseRelationship}_${editRelationData?.RelationshipName}`,
          error: false,
          errorMessage: ERROR_MESSAGE.RELATIONSHIP_TYPE,
        },
      });
    if (editRelationData?.RelationshipName === "Child") {
      if (!isOver18(dayjs(editRelationData?.Dob))) {
        setIsConsentDisabled(true);
        setIsConsentProvided(true);
      } else {
        setIsConsentDisabled(false);
        setIsConsentProvided(editRelationData?.IsConsentProvided as boolean);
      }
    } else {
      setIsConsentProvided(
        editRelationData?.IsConsentProvided
          ? editRelationData?.IsConsentProvided
          : false
      );
    }
    editRelationData &&
      setFormattedInputValue(
        formatPhoneNumber(editRelationData?.Phone?.PhoneNumber, false)
      );
  }, [editRelationData]);

  useEffect(() => {
    relatedPatientDataBySearch &&
      setFormValues({
        firstName: {
          value: relatedPatientDataBySearch?.FirstName,
        },
        lastName: {
          value: relatedPatientDataBySearch?.LastName,
        },
        mobileNumber: {
          value: relatedPatientDataBySearch?.PrimaryPhoneNo?.PhoneNumber,
        },
        countryCode: {
          value: relatedPatientDataBySearch?.PrimaryPhoneNo?.IsdCode,
        },
        dob: {
          value: dayjs(relatedPatientDataBySearch?.Dob),
        },
        email: {
          value: relatedPatientDataBySearch?.Email,
        },
        gender: {
          value: relatedPatientDataBySearch?.GenderCode?.toLowerCase(),
        },
        zipCode: {
          value: relatedPatientDataBySearch?.ZipCode as string,
        },
        relationshipType: {
          value: "",
          error: false,
          errorMessage: ERROR_MESSAGE.RELATIONSHIP_TYPE,
        },
      });
    relatedPatientDataBySearch &&
      setFormattedInputValue(
        formatPhoneNumber(
          relatedPatientDataBySearch?.PrimaryPhoneNo?.PhoneNumber,
          false
        )
      );
  }, [relatedPatientDataBySearch]);

  const submitData = async () => {
    const payload: AddRelationshipPayloadType = {
      relatedPatientId: Number(relatedPatientDataBySearch?.Id),
      relationTypeId: Number(formValues.relationshipType.value.split("_")[0]),
      IsReverseRelationshipSelected: JSON.parse(
        formValues?.relationshipType?.value?.split("_")[1]
      ),
      patientId: Number(patientId),
      storeId: Number(storeId),
    };
    await addRelationship(payload)
      .then((res) => {
        if (
          formValues?.relationshipType?.value?.split("_")[2] === "Child" &&
          !isOver18(formValues.dob.value as dayjs.Dayjs)
        ) {
          props.setPatientId(res?.data?.Result);
          setIsAddEditRelationship &&
            setIsAddEditRelationship(!isAddEditRelationship);
          props.setAddNewRelationModal(false);
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        } else {
          setAddRelationSuccessModal(true);
          setSuccessMessage(res?.data?.SuccessMessage);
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

  const onUpdatePatientRelationship = async () => {
    const payload: UpdateRelationshipPayloadType = {
      Id: rowDataForEdit?.Id as number,
      PatientId: Number(patientId),
      RelatedToPatientId: rowDataForEdit?.RelatedPatientId as number,
      RelationshipTypeId: Number(
        formValues.relationshipType.value.split("_")[0]
      ),
      IsReverseRelationshipSelected: JSON.parse(
        formValues?.relationshipType?.value?.split("_")[1]
      ),
      IsConsentProvided: isConsentProvided,
      Phone: {
        IsdCode: editRelationData?.Phone?.IsdCode as string,
        PhoneNumber: editRelationData?.Phone?.PhoneNumber as string,
      },
      storeId: Number(storeId),
    };
    await updatePatientRelationship(payload)
      .then((res) => {
        if (res?.data?.Result?.IsOtpVisible) {
          setOtpModalOpen(true);
          setIsConsentProvided(res?.data?.Result?.IsConsentProvided);
        } else {
          setIsAddEditRelationship &&
            setIsAddEditRelationship(!isAddEditRelationship);
          props.setAddNewRelationModal(false);
          showSnackBar(
            res?.data?.SuccessMessage,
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

  const mobileOtpProps: MobileOtpPropsType = {
    mobileOtpModal: otpModalOpen,
    setMobileOtpModal: setOtpModalOpen,
    patientData: patientData,
    patientId: patientId,
    otpSendForEditRelation: true,
    rowDataForUnlink: rowDataForEdit,
    mobileNumber: editRelationData?.Phone?.PhoneNumber as string,
    isConsentProvided: isConsentProvided,
    setAddNewRelationModal: props.setAddNewRelationModal,
    relationshipTypeId: Number(formValues.relationshipType.value.split("_")[0]),
    isReverseRelationshipSelected:
      formValues?.relationshipType?.value &&
      JSON.parse(formValues?.relationshipType?.value?.split("_")[1]),
    setIsAddEditRelationship: props.setIsAddEditRelationship,
    isAddEditRelationship: props.isAddEditRelationship,
    isdCode: editRelationData?.Phone?.IsdCode as string,
  };

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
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
      } else if (currentField === "relationshipType" && currentValue === "") {
        newFormValues.relationshipType.errorMessage =
          ERROR_MESSAGE.RELATIONSHIP_TYPE;
        newFormValues.relationshipType.error = true;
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
    if (!newFormValues.relationshipType.error) {
      if (!rowDataForEdit) {
        submitData();
      } else {
        onUpdatePatientRelationship();
      }
    }
  };

  return (
    <div
      className={style.addRelationFormContainer}
      data-testid="add-relation-form-comp"
    >
      {relatedPatientDataBySearch && (
        <>
          <h2 className={style.formNameHeading}>
            {relatedPatientDataBySearch?.FirstName}{" "}
            {relatedPatientDataBySearch?.LastName}
          </h2>
          <Divider />{" "}
        </>
      )}
      <Box
        component="form"
        data-testid="form"
        noValidate
        className={style.formFields}
      >
        <label className={style.formLabel}>First Name*</label>
        <TextField
          margin="normal"
          required
          id="firstName"
          placeholder="Enter First Name"
          name="firstName"
          fullWidth
          inputProps={{
            maxLength: 100,
          }}
          className={style.textInput}
          value={formValues.firstName.value}
          disabled
          InputProps={{
            classes: {
              root: `${style.disabledInput}`,
            },
          }}
          onChange={handleChange}
          data-testid="first-name"
          error={formValues.firstName.error}
          helperText={
            formValues.firstName.error && formValues.firstName.errorMessage
          }
        />
        <label className={style.formLabel}>Last Name*</label>
        <TextField
          margin="normal"
          required
          id="lastName"
          placeholder="Enter Last Name"
          name="lastName"
          fullWidth
          inputProps={{
            maxLength: 100,
          }}
          className={style.textInput}
          value={formValues.lastName.value}
          disabled
          InputProps={{
            classes: {
              root: `${style.disabledInput}`,
            },
          }}
          onChange={handleChange}
          data-testid="last-name"
          error={formValues.lastName.error}
          helperText={
            formValues.lastName.error && formValues.lastName.errorMessage
          }
        />
        <label className={style.formLabel}>Date of Birth*</label>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DesktopDatePicker
            readOnly={false}
            className={`${style.textInput} ${style.dobPicker}`}
            value={formValues.dob.value}
            disabled
            minDate={dayjs(dobMinDate)}
            maxDate={dayjs()}
            onChange={(newValue) =>
              setFormValues({
                ...formValues,
                dob: {
                  value: newValue,
                  error: false,
                  errorMessage: formValues.dob.errorMessage,
                },
              })
            }
            slotProps={{
              textField: {
                inputProps: {
                  "data-testid": "add-new-check-check-date-input",
                  placeholder: "Select Date of Birth",
                },
                InputProps: {
                  classes: {
                    root: `${style.disabledInput}`,
                  },
                },
                fullWidth: true,
                error: formValues.dob.error,
                helperText: formValues.dob.error && formValues.dob.errorMessage,
              },
            }}
          />
        </LocalizationProvider>
        <label className={style.formLabel}>Relationship Type*</label>
        <FormControl
          fullWidth
          className={style.selectSection}
          error={formValues.relationshipType.error}
        >
          <Select
            id="relationshipType"
            name="relationshipType"
            data-testid="relationship-type"
            displayEmpty
            value={formValues.relationshipType.value}
            onChange={handleSelectChange}
            renderValue={(value) => {
              const option: any = relationTypesOptions?.find(
                ({ Description }) =>
                  Description === value.toString().split("_")[2]
              );
              return value ? option?.Description : "Select Relationship Type";
            }}
          >
            {relationTypesOptions?.map((item: any, index) => {
              return (
                <MenuItem
                  key={index}
                  value={`${item.Id}_${item.IsReverseRelationship}_${item.Description}`}
                >
                  {item.Description}
                </MenuItem>
              );
            })}
          </Select>
          <FormHelperText className={style.genderErrorText}>
            {formValues.relationshipType.error &&
              formValues.relationshipType.errorMessage}
          </FormHelperText>
        </FormControl>
        <Box className={style.genderRadioBox}>
          <label className={style.formLabel}>Gender</label>
          <RadioGroup
            row
            aria-labelledby="demo-radio-buttons-group-label"
            defaultValue="female"
            name="gender"
            data-testid="gender"
            className={style.genderInput}
            onChange={handleChange}
            value={formValues.gender.value}
          >
            {genderOptions.map((item: any, index) => {
              return (
                <FormControlLabel
                  key={index}
                  value={item.Code.toLowerCase()}
                  control={<Radio />}
                  label={item?.Description}
                  disabled
                />
              );
            })}
          </RadioGroup>
          <FormHelperText className={style.genderErrorText}>
            {formValues.gender.error && formValues.gender.errorMessage}
          </FormHelperText>
        </Box>

        <Box className={style.mobileInput} sx={{ flexGrow: 1 }}>
          <label className={style.formLabel}>Phone Number*</label>
          <Grid container spacing={2}>
            <Grid item xs={3}>
              <label className={style.formLabel}>Country Code</label>
              <Select
                name="countryCode"
                fullWidth
                value={formValues.countryCode.value}
                error={formValues.countryCode.error}
                className={`${style.textInput} ${style.countryCode} ${style.disabledInput}`}
                disabled
                onChange={handleSelectChange}
                displayEmpty
                renderValue={(value) => {
                  const option: any = countryCodeOptions?.find(
                    ({ IsdCode }) => IsdCode === value
                  );
                  return value
                    ? `${option?.IsdCode} (${option?.Code})`
                    : "Enter Country Code";
                }}
              >
                {countryCodeOptions?.map(({ Code, IsdCode }, index) => {
                  return (
                    <MenuItem key={index} value={IsdCode}>
                      {`${IsdCode} (${Code})`}
                    </MenuItem>
                  );
                })}
              </Select>
              <FormHelperText className={style.genderErrorText}>
                {formValues.countryCode.error &&
                  formValues.countryCode.errorMessage}
              </FormHelperText>
            </Grid>
            <Grid item xs={9}>
              <label className={style.formLabel}>Mobile Number</label>
              <TextField
                margin="normal"
                required
                type=""
                id="mobileNumber"
                placeholder="Enter Mobile Number"
                name="mobileNumber"
                className={`${style.textInput} ${style.mobileNumber}`}
                disabled
                InputProps={{
                  classes: {
                    root: `${style.disabledInput}`,
                  },
                }}
                value={formattedInputValue}
                onChange={handleChange}
                data-testid="mobile-number"
                error={formValues.mobileNumber.error}
                helperText={
                  formValues.mobileNumber.error &&
                  formValues.mobileNumber.errorMessage
                }
              />
            </Grid>
          </Grid>
        </Box>
        {!editRelationData && (
          <>
            <label className={style.formLabel}>Zip Code *</label>
            <TextField
              margin="normal"
              required
              fullWidth
              id="zipCode"
              placeholder="Enter Zip Code"
              name="zipCode"
              inputProps={{
                maxLength: 9,
              }}
              className={style.textInput}
              value={formValues.zipCode.value}
              disabled
              InputProps={{
                classes: {
                  root: `${style.disabledInput}`,
                },
              }}
              onChange={handleChange}
              data-testid="zipcode"
              error={formValues.zipCode.error}
              helperText={
                formValues.zipCode.error && formValues.zipCode.errorMessage
              }
            />
          </>
        )}
        <label className={style.formLabel}>Email *</label>
        <TextField
          margin="normal"
          required
          fullWidth
          id="email"
          placeholder="Enter Email"
          name="email"
          className={style.textInput}
          value={formValues.email.value}
          disabled
          InputProps={{
            classes: {
              root: `${style.disabledInput}`,
            },
          }}
          onChange={handleChange}
          data-testid="email"
          error={formValues.email.error}
          helperText={formValues.email.error && formValues.email.errorMessage}
        />
        {editRelationData && (
          <Box className={style.consentRadioBox}>
            <label className={style.formLabel}>
              Do you want to give my account access to {patientData?.FirstName}{" "}
              ?
            </label>
            <RadioGroup
              row
              aria-labelledby="demo-radio-buttons-group-label"
              name="consentValue"
              data-testid="consentValue"
              className={
                isConsentDisabled ? style.genderInput : style.consentInput
              }
              onChange={handleChange}
              value={isConsentProvided ? "yes" : "no"}
            >
              <FormControlLabel
                value="yes"
                control={<Radio />}
                label="Yes"
                disabled={isConsentDisabled ? true : false}
              />
              <FormControlLabel
                value="no"
                control={<Radio />}
                label="No"
                disabled={isConsentDisabled ? true : false}
              />
            </RadioGroup>
            <FormHelperText className={style.genderErrorText}>
              {formValues.gender.error && formValues.gender.errorMessage}
            </FormHelperText>
          </Box>
        )}
      </Box>
      <Button
        type="submit"
        fullWidth
        variant="contained"
        className={style.createAccBtn}
        data-testid="create-account"
        onClick={(e) => handleSubmit(e)}
      >
        Submit
      </Button>
      {otpModalOpen && <MobileOtp props={mobileOtpProps} />}
      {addRelationSuccessModal && (
        <PrimaryModal
          modalOpen={addRelationSuccessModal}
          setModalOpen={setAddRelationSuccessModal}
          modalInner={
            <AddRelationSuccessModal
              setAddRelationSuccessModal={setAddRelationSuccessModal}
              relatedPatientDataBySearch={relatedPatientDataBySearch}
              patientData={patientData as PatientDataTabPanelDTO}
              setPatientId={setPatientId}
              setAddNewRelationModal={setAddNewRelationModal}
              setConsentNotChange={props.setConsentNotChange}
              consentNotChange={props.consentNotChange}
              successMessage={successMessage}
              setIsAddEditRelationship={props.setIsAddEditRelationship}
              isAddEditRelationship={props.isAddEditRelationship}
            />
          }
          cstmStyle={"patientRelationshipAddRelationSuccessModal"}
        />
      )}
    </div>
  );
};

export default AddRelationForm;
