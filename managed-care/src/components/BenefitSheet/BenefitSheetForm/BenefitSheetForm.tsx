import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import style from "./BenefitSheetForm.module.scss";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import {
  BenefitSheetDetailsData,
  BenefitSheetFormData,
  BenefitSheetPayload,
} from "../../../types/benefitSheet.types";
import {
  InputFieldCharLimits,
  benefitSheetFormConstants,
} from "../../../constants/benefitSheet.constants";
import { SelectOption } from "../../../types/common.types";
import { GetInsuranceCarriersDropdownData } from "../../../service/insuranceCarrier.service";
import { SNACKBAR_COLOR_TYPE } from "../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import { useSnackBar } from "../../../contexts/Snackbar/SnackbarContext";
import Image from "next/image";
import plusCircleOutlineIcon from "../../../../../assets/Images/icons/plusCircleOutlineIcon.svg";
import minusCircleOutlineIcon from "../../../../../assets/Images/icons/minusCircleOutlineIcon.svg";
import { GetInsurancePlansByStoreIdAndByCarrierId } from "../../../service/insurancePlans.service";
import {
  AddBenefitSheet,
  GetBenefitSheetById,
  UpdateBenefitSheet,
} from "../../../service/benefitSheet.service";
import { ConfirmationModalProps } from "../../../../../host/src/types/confirmationModal.types";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const BenefitSheetForm = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  getBenefitSheetData: () => void;
  isCopyMode?: boolean;
  isEditMode?: boolean;
  copyBenefitSheetId?: number;
  editBenefitSheetId?: number;
}) => {
  const { showSnackBar } = useSnackBar();
  const {
    setModalOpen,
    getBenefitSheetData,
    isEditMode,
    isCopyMode,
    copyBenefitSheetId,
    editBenefitSheetId,
  } = props;
  const [submitButtonDisabled, setSubmitButtonDisabled] =
    useState<boolean>(false);
  const [insuranceCarrierSelectOptions, setInsuranceCarrierSelectOptions] =
    useState<SelectOption[]>([]);
  const [insurancePlanSelectOptions, setInsurancePlanSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [benefitSheetDetailsTempId, setBenefitSheetDetailsTempId] =
    useState<number>(0);
  const [storeId, setStoreId] = useState<number | null>(null);
  const [formValues, setFormValues] = useState<BenefitSheetFormData>({
    insuranceCarrierId: {
      value: null,
      error: false,
      errorMessage: "",
    },
    insurancePlanIds: {
      value: [],
      error: false,
      errorMessage: "",
    },
    specialInstructions: {
      value: "",
      error: false,
      errorMessage: "",
    },
    benefitSheetDetails: [
      {
        id: 0,
        isNew: true,
        description: {
          value: "",
          error: false,
          errorMessage: "",
        },
        patientOutofPocket: {
          value: "",
          error: false,
          errorMessage: "",
        },
      },
    ],
  });
  const [
    carrierExistingPlanBenefitSheets,
    setCarrierExistingPlanBenefitSheets,
  ] = useState<string[]>([]);

  const getInsuranceCarrierSelectOptions = async () => {
    GetInsuranceCarriersDropdownData()
      .then((res) => {
        const data = res?.data?.Result;
        setInsuranceCarrierSelectOptions(data);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getInsurancePlanSelectOptions = async () => {
    GetInsurancePlansByStoreIdAndByCarrierId(
      storeId!,
      formValues.insuranceCarrierId.value!
    )
      .then((res) => {
        const data = res?.data?.Result;
        setInsurancePlanSelectOptions(
          data.map((item: SelectOption) => {
            return {
              Id: item?.Id,
              Code: item?.Code,
              Description: item?.Description,
            };
          })
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getBenefitSheetDetailsData = async (id: number) => {
    GetBenefitSheetById(id)
      .then((res) => {
        const data: BenefitSheetDetailsData = res?.data?.Result;
        setFormValues({
          insuranceCarrierId: {
            value: isEditMode ? data?.InsuranceCarrier.Id : null,
            error: false,
            errorMessage: "",
          },
          insurancePlanIds: {
            value: isEditMode ? [data?.InsurancePlan.Id] : [],
            error: false,
            errorMessage: "",
          },
          specialInstructions: {
            value: data?.SpecialInstructions as string,
            error: false,
            errorMessage: "",
          },
          benefitSheetDetails: data?.BillingBenefitSheetDetails.map(
            (row: any) => {
              return {
                id: row.Id,
                isNew: false,
                description: {
                  value: row.Description,
                  error: false,
                  errorMessage: "",
                },
                patientOutofPocket: {
                  value: row.CopayText,
                  error: false,
                  errorMessage: "",
                },
              };
            }
          ),
        });
        if (isEditMode) {
          setInsurancePlanSelectOptions([
            {
              Id: data?.InsurancePlan.Id,
              Code: data?.InsurancePlan.Code,
              Description: data?.InsurancePlan.Description,
            },
            ...insurancePlanSelectOptions,
          ]);
        }
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const addNewBenefitSheet = (data: BenefitSheetPayload) => {
    setSubmitButtonDisabled(true);
    AddBenefitSheet(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getBenefitSheetData();
        setSubmitButtonDisabled(false);
        handleClose();
        setCarrierExistingPlanBenefitSheets([]);
      })
      .catch((err) => {
        if (
          err.response &&
          err.response.data?.Result?.carrierExistingPlanBenefitSheets?.length >
            0
        ) {
          setCarrierExistingPlanBenefitSheets(
            err.response.data?.Result?.carrierExistingPlanBenefitSheets
          );
        } else {
          showSnackBar(
            err.response
              ? err.response.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        }
        setSubmitButtonDisabled(false);
      });
  };

  const updateBenefitSheet = (data: BenefitSheetPayload) => {
    setSubmitButtonDisabled(true);
    UpdateBenefitSheet(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getBenefitSheetData();
        setSubmitButtonDisabled(false);
        handleClose();
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setSubmitButtonDisabled(false);
      });
  };

  const handleClose = () => {
    setModalOpen(false);
  };

  const handleSelectChange = (e: SelectChangeEvent) => {
    const { name, value } = e.target;
    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value,
        error: false,
      },
    });
  };

  const handleTextFieldChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value,
        error: false,
      },
    });
  };

  const handleMultipleSelectChange = (
    fieldName: keyof typeof formValues,
    value: SelectOption[]
  ) => {
    setFormValues({
      ...formValues,
      [fieldName]: {
        ...formValues[fieldName as keyof typeof formValues],
        value: [...value.map((item: SelectOption) => item.Id)],
        error: false,
      },
    });
  };

  const handleBenefitSheetDescriptionChange = (id: number, value: string) => {
    setFormValues({
      ...formValues,
      benefitSheetDetails: formValues.benefitSheetDetails.map((row) => {
        if (row.id === id) {
          return {
            ...row,
            description: {
              ...row.description,
              value,
              error: false,
            },
          };
        }
        return row;
      }),
    });
  };

  const handleBenefitSheetPatientOutofPocketChange = (
    id: number,
    value: string
  ) => {
    setFormValues({
      ...formValues,
      benefitSheetDetails: formValues.benefitSheetDetails.map((row) => {
        if (row.id === id) {
          return {
            ...row,
            patientOutofPocket: {
              ...row.patientOutofPocket,
              value,
              error: false,
            },
          };
        }
        return row;
      }),
    });
  };

  const handleAddBenefitSheetDetails = () => {
    const newBenefitSheetDetails = {
      id: benefitSheetDetailsTempId + 1,
      isNew: true,
      description: {
        value: "",
        error: false,
        errorMessage: "",
      },
      patientOutofPocket: {
        value: "",
        error: false,
        errorMessage: "",
      },
    };
    setFormValues({
      ...formValues,
      benefitSheetDetails: [
        ...formValues.benefitSheetDetails,
        newBenefitSheetDetails,
      ],
    });
    setBenefitSheetDetailsTempId(benefitSheetDetailsTempId + 1);
  };

  const handleDeleteBenefitSheetDetails = (id: number) => {
    const newBenefitSheetDetails = formValues.benefitSheetDetails.filter(
      (row) => row.id !== id
    );
    setFormValues({
      ...formValues,
      benefitSheetDetails: newBenefitSheetDetails,
    });
  };

  const validateBenefitSheetForm = () => {
    let isFormValid = true;
    const newFormValues = { ...formValues };
    if (!newFormValues.insuranceCarrierId.value) {
      newFormValues.insuranceCarrierId.error = true;
      newFormValues.insuranceCarrierId.errorMessage =
        benefitSheetFormConstants.ERROR.INSURANCE_CARRIER;
      isFormValid = false;
    }

    newFormValues.benefitSheetDetails.forEach((row) => {
      if (!row.description.value || row.description.value.trim().length === 0) {
        row.description.error = true;
        row.description.errorMessage =
          benefitSheetFormConstants.ERROR.DESCRIPTION;
        isFormValid = false;
      }
      if (
        !row.patientOutofPocket.value ||
        row.patientOutofPocket.value.trim().length === 0
      ) {
        row.patientOutofPocket.error = true;
        row.patientOutofPocket.errorMessage =
          benefitSheetFormConstants.ERROR.PATIENT_OUT_OF_POCKET;
        isFormValid = false;
      }
    });
    setFormValues(newFormValues);
    return isFormValid;
  };

  const handleSubmit = (
    event?: React.FormEvent<HTMLFormElement>,
    overwrite?: boolean
  ) => {
    event?.preventDefault();
    const isFormValid = validateBenefitSheetForm();
    if (isFormValid) {
      const payload: BenefitSheetPayload = {
        overwrite: overwrite,
        insuranceCarrierId: formValues.insuranceCarrierId.value!,
        insurancePlanIds: formValues.insurancePlanIds.value!,
        specialInstruction: formValues.specialInstructions.value,
        billingBenefitSheetDetails: formValues.benefitSheetDetails.map(
          (row) => {
            return {
              id: row.isNew ? 0 : row.id,
              description: row.description.value,
              copayText: row.patientOutofPocket.value,
            };
          }
        ),
      };

      if (isEditMode) {
        updateBenefitSheet({
          ...payload,
          id: editBenefitSheetId!,
          overwrite: true,
        });
      } else {
        addNewBenefitSheet(payload);
      }
    }
  };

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
    getInsuranceCarrierSelectOptions();

    if (isCopyMode && copyBenefitSheetId && copyBenefitSheetId !== 0) {
      getBenefitSheetDetailsData(copyBenefitSheetId);
    }

    if (isEditMode && editBenefitSheetId && editBenefitSheetId !== 0) {
      getBenefitSheetDetailsData(editBenefitSheetId);
    }
  }, []);

  useEffect(() => {
    if (
      formValues.insuranceCarrierId.value &&
      formValues.insuranceCarrierId.value !== 0 &&
      !isEditMode
    ) {
      if (!storeId) {
        showSnackBar(
          benefitSheetFormConstants.ERROR.STORE_ID,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      } else {
        getInsurancePlanSelectOptions();
      }
    }
  }, [formValues.insuranceCarrierId.value, storeId]);

  return (
    <>
      {carrierExistingPlanBenefitSheets?.length > 0 && (
        <ConfirmationModal
          content={`Are you sure you want to overwrite the benefit summary for [${carrierExistingPlanBenefitSheets.join(
            ", "
          )}]?`}
          open={carrierExistingPlanBenefitSheets?.length > 0}
          handleClose={() => {
            setCarrierExistingPlanBenefitSheets([]);
          }}
          performAction={() => {
            handleSubmit(undefined, true);
          }}
          Id={0}
          btnOneText="CANCEL"
          btnTwoText="YES"
        />
      )}
      <Box className={style.modalWrapper}>
        <Box className={style.modalHeader}>
          <Typography
            className={style.modalHeading}
            variant="h6"
            component="h2"
          >
            {isEditMode
              ? "Edit Benefit Summary"
              : isCopyMode
              ? "Copy Benefit Summary"
              : "Add New Benefit Summary"}
          </Typography>
          <Button
            className={style.crossBtn}
            data-testid="benefit-sheet-form-close-button"
            onClick={handleClose}
            aria-label="close"
          >
            <IconSVG
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="var(--black)"
              name="modal_cross"
            />
          </Button>
        </Box>
        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          data-testid="benefit-sheet-form"
        >
          <Box className={style.formGroup}>
            <Grid container rowSpacing={2} columnSpacing={5}>
              <Grid item xs={12} sm={6}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="insuranceCarrierSelect"
                >
                  Carrier *
                </InputLabel>
                <Select
                  disabled={isEditMode}
                  name="insuranceCarrierId"
                  value={formValues.insuranceCarrierId.value?.toString() || ""}
                  onChange={handleSelectChange}
                  className={style.selectInput}
                  data-testid="insurance-carrier-select"
                  displayEmpty
                  error={formValues.insuranceCarrierId.error}
                  inputProps={{
                    id: "insuranceCarrierSelect",
                  }}
                >
                  <MenuItem value={""} disabled>
                    {benefitSheetFormConstants.PLACEHOLDER.INSURANCE_CARRIER}
                  </MenuItem>
                  {insuranceCarrierSelectOptions?.map(
                    (option: SelectOption) => {
                      return (
                        <MenuItem
                          value={option.Id}
                          key={option.Id}
                          className={style.menuItem}
                          data-testid={`insurance-carrier-select-option-${option.Id}`}
                        >
                          {option.Description}
                        </MenuItem>
                      );
                    }
                  )}
                </Select>
              </Grid>
              <Grid item xs={12} sm={6}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="insurancePlanSelect"
                >
                  Insurance Plan
                </InputLabel>
                <Autocomplete
                  disabled={isEditMode}
                  className={style.multipleSelectInput}
                  multiple
                  id="insurancePlanSelect"
                  options={insurancePlanSelectOptions}
                  disableCloseOnSelect
                  getOptionLabel={(option) => option.Description}
                  data-testid="tax-entity-select"
                  value={insurancePlanSelectOptions.filter(
                    (item: SelectOption) => {
                      return formValues.insurancePlanIds.value.includes(
                        item.Id
                      );
                    }
                  )}
                  renderOption={(props, option, { selected }) => (
                    <li
                      {...props}
                      data-testid={`insurance-plan-option-${option.Description}`}
                      className={style.menuItem}
                    >
                      <Checkbox style={{ marginRight: 8 }} checked={selected} />
                      {option.Description}
                    </li>
                  )}
                  onChange={(event, value) => {
                    handleMultipleSelectChange(
                      "insurancePlanIds",
                      value as SelectOption[]
                    );
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      placeholder={
                        formValues.insurancePlanIds.value.length == 0
                          ? benefitSheetFormConstants.PLACEHOLDER.INSURANCE_PLAN
                          : ""
                      }
                    />
                  )}
                />
                {formValues.insurancePlanIds.error && (
                  <FormHelperText className={style.errorHelperText}>
                    {formValues.insurancePlanIds.errorMessage}
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={12} sm={12}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="specialInstructionsInput"
                >
                  Special Instructions
                </InputLabel>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  multiline
                  maxRows={4}
                  id="specialInstructionsInput"
                  placeholder={
                    benefitSheetFormConstants.PLACEHOLDER.SPECIAL_INSTRUCTIONS
                  }
                  name="specialInstructions"
                  type="text"
                  className={style.textInput}
                  value={formValues.specialInstructions.value}
                  onChange={handleTextFieldChange}
                  data-testid="special-instructions-input"
                  error={formValues.specialInstructions.error}
                  helperText={
                    formValues.specialInstructions.error &&
                    formValues.specialInstructions.errorMessage
                  }
                  inputProps={{
                    maxLength: InputFieldCharLimits.SPECIAL_INSTRUCTIONS,
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={12}>
                <Box className={style.benefitSheetFormTableHeading}>
                  <Typography
                    className={style.benefitSheetFormTableHeadingText}
                    variant="h6"
                    component="h3"
                  >
                    Description
                  </Typography>
                </Box>
                <Box className={style.benefitSheetFormTableContainer}>
                  <div className="iris_table">
                    <TableContainer sx={{ overflow: "auto" }}>
                      <Table sx={{ minWidth: 500 }}>
                        <TableHead>
                          <TableRow>
                            <TableCell className="tableHeadContent">
                              <div className="textIconWrapper">
                                <span className="tableHeadText">
                                  Description
                                </span>
                              </div>
                            </TableCell>
                            <TableCell className="tableHeadContent">
                              <div className="textIconWrapper">
                                <span className="tableHeadText"> Copay</span>
                              </div>
                            </TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          <TableRow>
                            <TableCell
                              className={`${style.benefitSheetFormTableCell} tableBodyContent`}
                            >
                              <Typography variant="body1" component="h3">
                                Description *
                              </Typography>
                            </TableCell>
                            <TableCell
                              className={`${style.benefitSheetFormTableCell} tableBodyContent`}
                            >
                              <Box
                                display={"flex"}
                                alignItems={"center"}
                                flexDirection={"row"}
                                justifyContent={"space-between"}
                              >
                                <Typography variant="body1" component="h3">
                                  Patient Out of Pocket *
                                </Typography>
                                <Button
                                  className={style.tableActionButton}
                                  aria-label="Add button"
                                  onClick={handleAddBenefitSheetDetails}
                                  data-testid="add-benefit-sheet-details-button"
                                >
                                  <Image
                                    src={plusCircleOutlineIcon}
                                    width={20}
                                    height={20}
                                    alt={"Add"}
                                  />
                                </Button>
                              </Box>
                            </TableCell>
                          </TableRow>
                          {formValues.benefitSheetDetails.map((row, index) => (
                            <TableRow key={row.id}>
                              <TableCell
                                className={`${style.benefitSheetFormTableCell} tableBodyContent`}
                              >
                                <TextField
                                  margin="normal"
                                  required
                                  fullWidth
                                  aria-label="description"
                                  placeholder={
                                    benefitSheetFormConstants.PLACEHOLDER
                                      .DESCRIPTION
                                  }
                                  name="description"
                                  type="text"
                                  className={style.textInput}
                                  value={row.description.value}
                                  onChange={(e) =>
                                    handleBenefitSheetDescriptionChange(
                                      row.id,
                                      e.target.value
                                    )
                                  }
                                  data-testid="description-input"
                                  error={row.description.error}
                                  helperText={
                                    row.description.error &&
                                    row.description.errorMessage
                                  }
                                  inputProps={{
                                    maxLength: InputFieldCharLimits.DESCRIPTION,
                                  }}
                                />
                              </TableCell>
                              <TableCell
                                className={`${style.benefitSheetFormTableCell} tableBodyContent`}
                              >
                                <Box
                                  display={"flex"}
                                  alignItems={"center"}
                                  flexDirection={"row"}
                                  justifyContent={"space-between"}
                                >
                                  <TextField
                                    margin="normal"
                                    required
                                    fullWidth
                                    aria-label="patient out of pocket"
                                    placeholder={
                                      benefitSheetFormConstants.PLACEHOLDER
                                        .PATIENT_OUT_OF_POCKET
                                    }
                                    name="patientOutofPocket"
                                    type="text"
                                    className={style.textInput}
                                    value={row.patientOutofPocket.value}
                                    onChange={(e) =>
                                      handleBenefitSheetPatientOutofPocketChange(
                                        row.id,
                                        e.target.value
                                      )
                                    }
                                    data-testid="patient-out-of-pocket-input"
                                    error={row.patientOutofPocket.error}
                                    helperText={
                                      row.patientOutofPocket.error &&
                                      row.patientOutofPocket.errorMessage
                                    }
                                    inputProps={{
                                      maxLength:
                                        InputFieldCharLimits.PATIENT_OUT_OF_POCKET,
                                    }}
                                  />
                                  <Button
                                    className={style.tableActionButton}
                                    data-testid={`delete-benefit-sheet-details-button`}
                                    aria-label="Deactivate"
                                    disabled={
                                      formValues.benefitSheetDetails.length <= 1
                                    }
                                    onClick={() =>
                                      handleDeleteBenefitSheetDetails(row.id)
                                    }
                                  >
                                    <Image
                                      src={minusCircleOutlineIcon}
                                      width={20}
                                      height={20}
                                      alt={"Deactivate"}
                                    />
                                  </Button>
                                </Box>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </div>
                </Box>
              </Grid>
            </Grid>
          </Box>
          <Button
            type="submit"
            fullWidth
            variant="contained"
            className={`rightAlignedActionBtn ${style.submitButton}`}
            disabled={submitButtonDisabled}
            data-testid="benefit-sheet-form-submit-button"
          >
            {isEditMode ? "Update" : isCopyMode ? "Copy" : "Add"}
          </Button>
        </Box>
      </Box>
    </>
  );
};

export default BenefitSheetForm;
