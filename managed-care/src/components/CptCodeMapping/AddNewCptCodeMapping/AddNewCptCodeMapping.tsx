import {
  Autocomplete,
  Button,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
  Typography,
} from "@mui/material";
import { Box } from "@mui/system";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import style from "./AddNewCptCodeMapping.module.scss";
import { useState } from "react";
import {
  AddNewCptCodeMappingFormDTO,
  AddNewCptCodeMappingFormSelectOptionDTO,
} from "../../../types/cptCodeMapping.types";
import { AddNewCptCodeMappingConstants } from "../../../constants/cptCodeMapping.constants";
import { AddNewCptCodeMappingFormSelectOptions } from "../../../mocks/cptCodeMapping.mocks";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddNewCptCodeMapping = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const handleClose = () => props.setModalOpen(false);

  const [formValues, setFormValues] = useState<AddNewCptCodeMappingFormDTO>({
    carrier: {
      value: "",
      error: false,
      errorMessage: AddNewCptCodeMappingConstants.ERROR.CARRIER,
    },
    plan: {
      value: "",
      error: false,
      errorMessage: AddNewCptCodeMappingConstants.ERROR.PLAN,
    },
    productType: {
      value: "",
      error: false,
      errorMessage: AddNewCptCodeMappingConstants.ERROR.PRODUCT_TYPE,
    },
    cptCode: {
      value: "",
      error: false,
      errorMessage: AddNewCptCodeMappingConstants.ERROR.CPT_CODE,
    },
    billingModifier: {
      value: [],
      error: false,
      errorMessage: AddNewCptCodeMappingConstants.ERROR.BILLING_MODIFIER,
    },
    allowanceType: {
      value: "",
      error: false,
      errorMessage: AddNewCptCodeMappingConstants.ERROR.ALLOWANCE_TYPE,
    },
    allowance: {
      value: 0,
      error: false,
      errorMessage: AddNewCptCodeMappingConstants.ERROR.ALLOWANCE,
    },
    additionalAllowance: {
      value: 0,
      error: false,
      errorMessage: AddNewCptCodeMappingConstants.ERROR.ADDITIONAL_ALLOWANCE,
    },
    patientOutOfPocket: {
      value: 0,
      error: false,
      errorMessage: AddNewCptCodeMappingConstants.ERROR.PATIENT_OUT_OF_POCKET,
    },
    patientOutOfPocketPercentage: {
      value: 0,
      error: false,
      errorMessage:
        AddNewCptCodeMappingConstants.ERROR.PATIENT_OUT_OF_POCKET_PERCENTAGE,
    },
    insurancePayment: {
      value: 0,
      error: false,
      errorMessage: AddNewCptCodeMappingConstants.ERROR.INSURANCE_PAYMENT,
    },
    insurancePaymentPercentage: {
      value: 0,
      error: false,
      errorMessage:
        AddNewCptCodeMappingConstants.ERROR.INSURANCE_PAYMENT_PERCENTAGE,
    },
    contractualWriteoff: {
      value: 0,
      error: false,
      errorMessage: AddNewCptCodeMappingConstants.ERROR.CONTRACTUAL_WRITEOFF,
    },
    percentageOff: {
      value: 0,
      error: false,
      errorMessage: AddNewCptCodeMappingConstants.ERROR.PERCENTAGE_OFF,
    },
    promptToEnterAllowance: {
      value: false,
      error: false,
      errorMessage: "",
    },
    doNotBillElectronically: {
      value: false,
      error: false,
      errorMessage: "",
    },
    remainingContractualWriteOff: {
      value: false,
      error: false,
      errorMessage: "",
    },
    applicableForAndAboveAge: {
      value: 0,
      error: false,
      errorMessage:
        AddNewCptCodeMappingConstants.ERROR.APPLICABLE_FOR_AND_ABOVE_AGE,
    },
    contactLensGroup: {
      value: "",
      error: false,
      errorMessage: AddNewCptCodeMappingConstants.ERROR.CONTACT_LENS_GROUP,
    },
    noOfClBoxes: {
      value: 0,
      error: false,
      errorMessage:
        AddNewCptCodeMappingConstants.ERROR.NO_OF_CONTACT_LENS_BOXES,
    },
    forStandAloneExam: {
      value: false,
      error: false,
      errorMessage: "",
    },
  });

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

  const handelCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value: checked,
        error: false,
      },
    });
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

  const handleMultipleSelectChange = (
    fieldName: keyof typeof formValues,
    value: AddNewCptCodeMappingFormSelectOptionDTO[]
  ) => {
    setFormValues({
      ...formValues,
      [fieldName]: {
        ...formValues[fieldName as keyof typeof formValues],
        value: [
          ...value.map(
            (item: AddNewCptCodeMappingFormSelectOptionDTO) => item.value
          ),
        ],
        error: false,
      },
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formFields = Object.keys(formValues);
    let newFormValues = { ...formValues };
    for (let index = 0; index < formFields.length; index++) {
      const currentField = formFields[index];
      const currentValue =
        formValues[currentField as keyof typeof formValues]?.value;
      if (
        !currentValue ||
        (Array.isArray(currentValue) && currentValue.length === 0)
      ) {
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
  };

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h2">
          CPT Code Mapping
        </Typography>
        <Button
          className={style.crossBtn}
          data-testid="add-new-cpt-code-mapping-modal-close-button"
          onClick={handleClose}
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
        data-testid="add-new-cpt-code-mapping-form"
      >
        <Box className={style.formGroup}>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCptCodeMappingCarrier"
              >
                Carrier
              </InputLabel>
              <Select
                labelId="addNewCptCodeMappingCarrier"
                id="addNewCptCodeMappingCarrier"
                name="carrier"
                value={formValues.carrier.value}
                placeholder={AddNewCptCodeMappingConstants.PLACEHOLDER.CARRIER}
                onChange={handleSelectChange}
                className={style.selectInput}
                data-testid="add-new-cpt-code-mapping-carrier-select"
                displayEmpty
                error={formValues.carrier.error}
              >
                <MenuItem value={""}>
                  {AddNewCptCodeMappingConstants.PLACEHOLDER.CARRIER}
                </MenuItem>
                {AddNewCptCodeMappingFormSelectOptions.carrier.map(
                  (option: AddNewCptCodeMappingFormSelectOptionDTO) => {
                    return (
                      <MenuItem value={option.value} key={option.value}>
                        {option.label}
                      </MenuItem>
                    );
                  }
                )}
              </Select>
              {formValues.carrier.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.carrier.errorMessage}
                </FormHelperText>
              )}
            </div>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCptCodeMappingPlan"
              >
                Plan
              </InputLabel>
              <Select
                labelId="addNewCptCodeMappingPlan"
                id="addNewCptCodeMappingPlan"
                name="plan"
                value={formValues.plan.value}
                placeholder={AddNewCptCodeMappingConstants.PLACEHOLDER.PLAN}
                onChange={handleSelectChange}
                className={style.selectInput}
                data-testid="add-new-cpt-code-mapping-plan-select"
                displayEmpty
                error={formValues.plan.error}
              >
                <MenuItem value={""}>
                  {AddNewCptCodeMappingConstants.PLACEHOLDER.PLAN}
                </MenuItem>
                {AddNewCptCodeMappingFormSelectOptions.plan.map(
                  (option: AddNewCptCodeMappingFormSelectOptionDTO) => {
                    return (
                      <MenuItem value={option.value} key={option.value}>
                        {option.label}
                      </MenuItem>
                    );
                  }
                )}
              </Select>
              {formValues.plan.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.plan.errorMessage}
                </FormHelperText>
              )}
            </div>
          </div>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCptCodeMappingProductType"
              >
                Product Type
              </InputLabel>
              <Select
                labelId="addNewCptCodeMappingProductType"
                id="addNewCptCodeMappingProductType"
                name="productType"
                value={formValues.productType.value}
                placeholder={
                  AddNewCptCodeMappingConstants.PLACEHOLDER.PRODUCT_TYPE
                }
                onChange={handleSelectChange}
                className={style.selectInput}
                data-testid="add-new-cpt-code-mapping-product-type-select"
                displayEmpty
                error={formValues.productType.error}
              >
                <MenuItem value={""}>
                  {AddNewCptCodeMappingConstants.PLACEHOLDER.PRODUCT_TYPE}
                </MenuItem>
                {AddNewCptCodeMappingFormSelectOptions.productType.map(
                  (option: AddNewCptCodeMappingFormSelectOptionDTO) => {
                    return (
                      <MenuItem value={option.value} key={option.value}>
                        {option.label}
                      </MenuItem>
                    );
                  }
                )}
              </Select>
              {formValues.productType.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.productType.errorMessage}
                </FormHelperText>
              )}
            </div>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCptCodeMappingCptCode"
              >
                CPT Code *
              </InputLabel>
              <Select
                labelId="addNewCptCodeMappingCptCode"
                id="addNewCptCodeMappingCptCode"
                name="cptCode"
                value={formValues.cptCode.value}
                placeholder={AddNewCptCodeMappingConstants.PLACEHOLDER.CPT_CODE}
                onChange={handleSelectChange}
                className={style.selectInput}
                data-testid="add-new-cpt-code-mapping-cpt-code-select"
                displayEmpty
                error={formValues.cptCode.error}
              >
                <MenuItem value={""} disabled>
                  {AddNewCptCodeMappingConstants.PLACEHOLDER.CPT_CODE}
                </MenuItem>
                {AddNewCptCodeMappingFormSelectOptions.cptCode.map(
                  (option: AddNewCptCodeMappingFormSelectOptionDTO) => {
                    return (
                      <MenuItem value={option.value} key={option.value}>
                        {option.label}
                      </MenuItem>
                    );
                  }
                )}
              </Select>
              {formValues.cptCode.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.cptCode.errorMessage}
                </FormHelperText>
              )}
            </div>
          </div>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCptCodeMappingBillingModifier"
              >
                Billing Modifier
              </InputLabel>
              <Autocomplete
                className={style.multipleSelectInput}
                multiple
                id="addNewCptCodeMappingBillingModifier"
                options={AddNewCptCodeMappingFormSelectOptions.billingModifier}
                disableCloseOnSelect
                getOptionLabel={(option) => option.label}
                data-testid="add-new-cpt-code-mapping-billing-modifier-select"
                value={AddNewCptCodeMappingFormSelectOptions.billingModifier.filter(
                  (item: AddNewCptCodeMappingFormSelectOptionDTO) => {
                    return formValues.billingModifier.value.includes(
                      item.value
                    );
                  }
                )}
                renderOption={(props, option, { selected }) => (
                  <li {...props}>
                    <Checkbox style={{ marginRight: 8 }} checked={selected} />
                    {option.label}
                  </li>
                )}
                onChange={(event, value) => {
                  handleMultipleSelectChange(
                    "billingModifier",
                    value as AddNewCptCodeMappingFormSelectOptionDTO[]
                  );
                }}
                getOptionDisabled={() =>
                  formValues.billingModifier.value.length >= 3 ? true : false
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder={
                      AddNewCptCodeMappingConstants.PLACEHOLDER.BILLING_MODIFIER
                    }
                  />
                )}
              />
              {formValues.billingModifier.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.billingModifier.errorMessage}
                </FormHelperText>
              )}
            </div>

            <div className={style.formFieldContainer}></div>
          </div>
          <Box className={style.modalHeader}>
            <Typography
              className={style.modalHeading}
              variant="h6"
              component="h2"
            >
              Contract
            </Typography>
          </Box>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCptCodeMappingAllowanceType"
              >
                Allowance Type
              </InputLabel>
              <Select
                labelId="addNewCptCodeMappingAllowanceType"
                id="addNewCptCodeMappingAllowanceType"
                name="allowanceType"
                value={formValues.allowanceType.value}
                placeholder={
                  AddNewCptCodeMappingConstants.PLACEHOLDER.ALLOWANCE_TYPE
                }
                onChange={handleSelectChange}
                className={style.selectInput}
                data-testid="add-new-cpt-code-mapping-allowance-type-select"
                displayEmpty
                error={formValues.allowanceType.error}
              >
                <MenuItem value={""}>
                  {AddNewCptCodeMappingConstants.PLACEHOLDER.ALLOWANCE_TYPE}
                </MenuItem>
                {AddNewCptCodeMappingFormSelectOptions.allowanceType.map(
                  (option: AddNewCptCodeMappingFormSelectOptionDTO) => {
                    return (
                      <MenuItem value={option.value} key={option.value}>
                        {option.label}
                      </MenuItem>
                    );
                  }
                )}
              </Select>
              {formValues.allowanceType.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.allowanceType.errorMessage}
                </FormHelperText>
              )}
            </div>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCptCodeMappingAllowance"
              >
                Allowance
              </InputLabel>
              <TextField
                className={style.textField}
                id="addNewCptCodeMappingAllowance"
                name="allowance"
                type="number"
                value={formValues.allowance.value}
                onChange={handleTextFieldChange}
                data-testid="add-new-cpt-code-mapping-allowance-input"
                error={formValues.allowance.error}
              />
              {formValues.allowance.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.allowance.errorMessage}
                </FormHelperText>
              )}
            </div>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCptCodeMappingAdditionalAllowance"
              >
                Additional Allowance
              </InputLabel>
              <TextField
                className={style.textField}
                id="addNewCptCodeMappingAdditionalAllowance"
                name="additionalAllowance"
                type="number"
                value={formValues.additionalAllowance.value}
                onChange={handleTextFieldChange}
                data-testid="add-new-cpt-code-mapping-additional-allowance-input"
                error={formValues.additionalAllowance.error}
              />
              {formValues.additionalAllowance.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.additionalAllowance.errorMessage}
                </FormHelperText>
              )}
            </div>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCptCodeMappingPatientOutOfPocket"
              >
                Patient Out of Pocket ($)
              </InputLabel>
              <TextField
                id="addNewCptCodeMappingPatientOutOfPocket"
                name="patientOutOfPocket"
                type="number"
                value={formValues.patientOutOfPocket.value}
                onChange={handleTextFieldChange}
                data-testid="add-new-cpt-code-mapping-patient-out-of-pocket-input"
                error={formValues.patientOutOfPocket.error}
              />
              {formValues.patientOutOfPocket.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.patientOutOfPocket.errorMessage}
                </FormHelperText>
              )}
            </div>
          </div>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCptCodeMappingPatientOutOfPocketPercentage"
              >
                Patient out of Pocket (%)
              </InputLabel>
              <TextField
                id="addNewCptCodeMappingPatientOutOfPocketPercentage"
                name="patientOutOfPocketPercentage"
                type="number"
                value={formValues.patientOutOfPocketPercentage.value}
                onChange={handleTextFieldChange}
                data-testid="add-new-cpt-code-mapping-patient-out-of-pocket-percentage-input"
                error={formValues.patientOutOfPocketPercentage.error}
              />
              {formValues.patientOutOfPocketPercentage.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.patientOutOfPocketPercentage.errorMessage}
                </FormHelperText>
              )}
            </div>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCptCodeMappingInsurancePayment"
              >
                Insurance Payment ($)
              </InputLabel>
              <TextField
                id="addNewCptCodeMappingInsurancePayment"
                name="insurancePayment"
                type="number"
                value={formValues.insurancePayment.value}
                onChange={handleTextFieldChange}
                data-testid="add-new-cpt-code-mapping-insurance-payment-input"
                error={formValues.insurancePayment.error}
              />
              {formValues.insurancePayment.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.insurancePayment.errorMessage}
                </FormHelperText>
              )}
            </div>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCptCodeMappingInsurancePaymentPercentage"
              >
                Insurance Payment (%)
              </InputLabel>
              <TextField
                id="addNewCptCodeMappingInsurancePaymentPercentage"
                name="insurancePaymentPercentage"
                type="number"
                value={formValues.insurancePaymentPercentage.value}
                onChange={handleTextFieldChange}
                data-testid="add-new-cpt-code-mapping-insurance-payment-percentage-input"
                error={formValues.insurancePaymentPercentage.error}
              />
              {formValues.insurancePaymentPercentage.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.insurancePaymentPercentage.errorMessage}
                </FormHelperText>
              )}
            </div>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCptCodeMappingContractualWriteoff"
              >
                Contractual Writeoff
              </InputLabel>
              <TextField
                id="addNewCptCodeMappingContractualWriteoff"
                name="contractualWriteoff"
                type="number"
                value={formValues.contractualWriteoff.value}
                onChange={handleTextFieldChange}
                data-testid="add-new-cpt-code-mapping-contractual-writeoff-input"
                error={formValues.contractualWriteoff.error}
              />
              {formValues.contractualWriteoff.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.contractualWriteoff.errorMessage}
                </FormHelperText>
              )}
            </div>
          </div>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCptCodeMappingPercentageOff"
              >
                Percentage Off
              </InputLabel>
              <TextField
                id="addNewCptCodeMappingPercentageOff"
                name="percentageOff"
                type="number"
                value={formValues.percentageOff.value}
                onChange={handleTextFieldChange}
                data-testid="add-new-cpt-code-mapping-percentage-off-input"
                error={formValues.percentageOff.error}
              />
              {formValues.percentageOff.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.percentageOff.errorMessage}
                </FormHelperText>
              )}
            </div>
            <div className={style.formFieldContainer}>
              <FormControlLabel
                className={style.checkBoxLabel}
                control={
                  <Checkbox
                    name="promptToEnterAllowance"
                    checked={formValues.promptToEnterAllowance.value}
                    value={formValues.promptToEnterAllowance.value}
                    onChange={handelCheckboxChange}
                    className={style.checkBox}
                    data-testid="add-new-cpt-code-mapping-prompt-to-enter-allowance-checkbox"
                  />
                }
                label={
                  <span className={style.checkBoxLabelText}>
                    Prompt to enter allowance
                  </span>
                }
              />
            </div>
            <div className={style.formFieldContainer}>
              <FormControlLabel
                className={style.checkBoxLabel}
                control={
                  <Checkbox
                    name="doNotBillElectronically"
                    checked={formValues.doNotBillElectronically.value}
                    value={formValues.doNotBillElectronically.value}
                    onChange={handelCheckboxChange}
                    className={style.checkBox}
                    data-testid="add-new-cpt-code-mapping-do-not-bill-electronically-checkbox"
                  />
                }
                label={
                  <span className={style.checkBoxLabelText}>
                    Do not bill electronically
                  </span>
                }
              />
            </div>
            <div className={style.formFieldContainer}>
              <FormControlLabel
                className={style.checkBoxLabel}
                control={
                  <Checkbox
                    name="remainingContractualWriteOff"
                    checked={formValues.remainingContractualWriteOff.value}
                    value={formValues.remainingContractualWriteOff.value}
                    onChange={handelCheckboxChange}
                    className={style.checkBox}
                    data-testid="add-new-cpt-code-mapping-remaining-contractual-writeoff-checkbox"
                  />
                }
                label={
                  <span className={style.checkBoxLabelText}>
                    Remaining contractual WriteOff
                  </span>
                }
              />
            </div>
          </div>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCptCodeMappingApplicableForAndAboveAge"
              >
                Applicable for & above age
              </InputLabel>
              <TextField
                id="addNewCptCodeMappingApplicableForAndAboveAge"
                name="applicableForAndAboveAge"
                type="number"
                value={formValues.applicableForAndAboveAge.value}
                onChange={handleTextFieldChange}
                data-testid="add-new-cpt-code-mapping-applicable-for-and-above-age-input"
                error={formValues.applicableForAndAboveAge.error}
              />
              {formValues.applicableForAndAboveAge.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.applicableForAndAboveAge.errorMessage}
                </FormHelperText>
              )}
            </div>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCptCodeMappingContactLensGroup"
              >
                Contact Lens Group
              </InputLabel>
              <Select
                labelId="addNewCptCodeMappingContactLensGroup"
                id="addNewCptCodeMappingContactLensGroup"
                name="contactLensGroup"
                value={formValues.contactLensGroup.value}
                placeholder={
                  AddNewCptCodeMappingConstants.PLACEHOLDER.CONTACT_LENS_GROUP
                }
                onChange={handleSelectChange}
                className={style.selectInput}
                data-testid="add-new-cpt-code-mapping-contact-lens-group-select"
                displayEmpty
                error={formValues.contactLensGroup.error}
              >
                <MenuItem value={""}>
                  {AddNewCptCodeMappingConstants.PLACEHOLDER.CONTACT_LENS_GROUP}
                </MenuItem>
                {AddNewCptCodeMappingFormSelectOptions.contactLensGroup.map(
                  (option: AddNewCptCodeMappingFormSelectOptionDTO) => {
                    return (
                      <MenuItem value={option.value} key={option.value}>
                        {option.label}
                      </MenuItem>
                    );
                  }
                )}
              </Select>
              {formValues.contactLensGroup.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.contactLensGroup.errorMessage}
                </FormHelperText>
              )}
            </div>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCptCodeMappingNoOfClBoxes"
              >
                # of CL Boxes
              </InputLabel>
              <TextField
                id="addNewCptCodeMappingNoOfClBoxes"
                name="noOfClBoxes"
                type="number"
                value={formValues.noOfClBoxes.value}
                onChange={handleTextFieldChange}
                data-testid="add-new-cpt-code-mapping-no-of-cl-boxes-input"
                error={formValues.noOfClBoxes.error}
              />
              {formValues.noOfClBoxes.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.noOfClBoxes.errorMessage}
                </FormHelperText>
              )}
            </div>
            <div className={style.formFieldContainer}>
              <FormControlLabel
                className={style.checkBoxLabel}
                control={
                  <Checkbox
                    name="forStandAloneExam"
                    checked={formValues.forStandAloneExam.value}
                    value={formValues.forStandAloneExam.value}
                    onChange={handelCheckboxChange}
                    className={style.checkBox}
                    data-testid="add-new-cpt-code-mapping-for-standalone-exam-checkbox"
                  />
                }
                label={
                  <span className={style.checkBoxLabelText}>
                    For Standalone Exam
                  </span>
                }
              />
            </div>
          </div>
        </Box>
        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={style.addBtn}
          data-testid="add-new-cpt-code-mapping-submit-button"
        >
          ADD
        </Button>
      </Box>
    </Box>
  );
};

export default AddNewCptCodeMapping;
