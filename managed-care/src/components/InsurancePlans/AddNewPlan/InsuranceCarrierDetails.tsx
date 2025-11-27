import {
  Typography,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Select,
  MenuItem,
  Checkbox,
} from "@mui/material";
import style from "./AddNewPlan.module.scss";
import { AddNewPlansFormDTO } from "../../../types/insurancePlans.types";
import { InsuranceCarrierDataDTO } from "@/types/insuranceCarriers.types";
import { useEffect, useState } from "react";

const InsuranceCarrierDetails = (props: {
  formValues: AddNewPlansFormDTO;
  setFormValues: React.Dispatch<React.SetStateAction<AddNewPlansFormDTO>>;
  handleCheckboxChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  insuranceCarrier: InsuranceCarrierDataDTO;
  isInEditMode?: boolean;
}) => {
  const {
    formValues,
    setFormValues,
    handleCheckboxChange,
    insuranceCarrier,
    isInEditMode,
  } = props;
  const [isMFSettingsSameAsCarrier, setIsMFSettingsSameAsCarrier] =
    useState<boolean>(false);

  const handleIsMFSettingsSameAsCarrierChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setIsMFSettingsSameAsCarrier(event.target.checked);
  };

  useEffect(() => {
    if (!isInEditMode) {
      setIsMFSettingsSameAsCarrier(true);
    }
  }, [isInEditMode]);
  useEffect(() => {
    if (isMFSettingsSameAsCarrier) {
      setFormValues({
        ...formValues,
        isGroupIdMandatory: {
          value: insuranceCarrier?.IsGroupIdMandatory,
          error: false,
          errorMessage: "",
        },
        isMemberIdMandatory: {
          value: insuranceCarrier?.IsMemberIdMandatory,
          error: false,
          errorMessage: "",
        },
        IsBillingAddressRequired: {
          value: insuranceCarrier?.IsBillingAddressRequired,
          error: false,
          errorMessage: "",
        },
        isExamAuthorizationRequired: {
          value: insuranceCarrier?.IsExamAuthorizationRequired,
          error: false,
          errorMessage: "",
        },
        isMaterialAuthorizationRequired: {
          value: insuranceCarrier?.IsMaterialAuthorizationRequired,
          error: false,
          errorMessage: "",
        },
        isEmployerNameMandatory: {
          value: insuranceCarrier?.IsEmployerNameMandatory,
          error: false,
          errorMessage: "",
        },
      });
    }
  }, [isMFSettingsSameAsCarrier]);

  return (
    <>
      <div className={style.formFieldColBoxContainer}>
        <Typography
          className={style.boxContainerHeading}
          variant="h6"
          component="h3"
        >
          Insurance Carrier Details
        </Typography>
        <div className={style.formFieldContainer}>
          <FormControl>
            <RadioGroup
              row
              name="insuranceCarrierType"
              data-testid="add-new-plan-insurance-carrier-type-radio-group"
            >
              <FormControlLabel
                value="Vision"
                control={<Radio />}
                label="Vision"
                disabled
                checked={insuranceCarrier?.CarrierType === "Vision"}
                className={style.radioButtonLabel}
                data-testid="add-new-plan-insurance-carrier-type-vision-radio"
              />
              <FormControlLabel
                value="Health"
                disabled
                control={<Radio />}
                label="Health Insurance"
                checked={insuranceCarrier?.CarrierType === "Health"}
                className={style.radioButtonLabel}
                data-testid="add-new-plan-insurance-carrier-type-health-insurance-radio"
              />
            </RadioGroup>
          </FormControl>
        </div>
        <div className={style.formFieldContainer}>
          <Select
            id="addNewPlanInsuranceCarrierSelect"
            name="insuranceCarrier"
            disabled
            value={""}
            className={style.selectInput}
            data-testid="add-new-plan-insurance-carrier-select"
            displayEmpty
            label="Insurance Carrier"
            aria-label="Insurance Carrier"
          >
            <MenuItem value={""} disabled>
              {insuranceCarrier?.Description}
            </MenuItem>
          </Select>
        </div>
        <div className={style.formFieldContainer}>
          <FormControlLabel
            className={style.checkBoxLabel}
            control={
              <Checkbox
                name="mandatoryFilesSettingsSameAsCarrier"
                checked={isMFSettingsSameAsCarrier}
                onChange={handleIsMFSettingsSameAsCarrierChange}
                className={style.checkBox}
                data-testid="mandatory-fssac-checkbox"
              />
            }
            label={
              <span className={style.checkBoxLabelText}>
                Mandatory Files Settings Same As Carrier
              </span>
            }
          />
        </div>
        <div className={style.formFieldContainer}>
          <FormControlLabel
            className={style.checkBoxLabel}
            control={
              <Checkbox
                name="isGroupIdMandatory"
                checked={formValues.isGroupIdMandatory.value}
                value={formValues.isGroupIdMandatory.value}
                onChange={handleCheckboxChange}
                className={style.checkBox}
                data-testid="is-group-id-mandatory-checkbox"
              />
            }
            label={
              <span className={style.checkBoxLabelText}>
                Is Group ID Mandatory
              </span>
            }
          />
        </div>
        <div className={style.formFieldContainer}>
          <FormControlLabel
            className={style.checkBoxLabel}
            control={
              <Checkbox
                name="isExamAuthorizationRequired"
                checked={formValues.isExamAuthorizationRequired.value}
                value={formValues.isExamAuthorizationRequired.value}
                onChange={handleCheckboxChange}
                className={style.checkBox}
                data-testid="is-exam-authorization-required-checkbox"
              />
            }
            label={
              <span className={style.checkBoxLabelText}>
                Is Exam Authorization Required
              </span>
            }
          />
        </div>
        <div className={style.formFieldContainer}>
          <FormControlLabel
            className={style.checkBoxLabel}
            control={
              <Checkbox
                name="isMaterialAuthorizationRequired"
                checked={formValues.isMaterialAuthorizationRequired.value}
                value={formValues.isMaterialAuthorizationRequired.value}
                onChange={handleCheckboxChange}
                className={style.checkBox}
                data-testid="is-material-authorization-required-checkbox"
              />
            }
            label={
              <span className={style.checkBoxLabelText}>
                Is Material Authorization Required
              </span>
            }
          />
        </div>
        <div className={style.formFieldContainer}>
          <FormControlLabel
            className={style.checkBoxLabel}
            control={
              <Checkbox
                name="isEmployerNameMandatory"
                checked={formValues.isEmployerNameMandatory.value}
                value={formValues.isEmployerNameMandatory.value}
                onChange={handleCheckboxChange}
                className={style.checkBox}
                data-testid="is-employer-name-mandatory-checkbox"
              />
            }
            label={
              <span className={style.checkBoxLabelText}>
                Is Employer Name Mandatory
              </span>
            }
          />
        </div>
        <div className={style.formFieldContainer}>
          <FormControlLabel
            className={style.checkBoxLabel}
            control={
              <Checkbox
                name="isMemberIdMandatory"
                checked={formValues.isMemberIdMandatory.value}
                value={formValues.isMemberIdMandatory.value}
                onChange={handleCheckboxChange}
                className={style.checkBox}
                data-testid="is-member-id-mandatory-checkbox"
              />
            }
            label={
              <span className={style.checkBoxLabelText}>
                Is Member ID Mandatory
              </span>
            }
          />
        </div>
        <div className={style.formFieldContainer}>
          <FormControlLabel
            className={style.checkBoxLabel}
            control={
              <Checkbox
                name="IsBillingAddressRequired"
                checked={formValues.IsBillingAddressRequired.value}
                value={formValues.IsBillingAddressRequired.value}
                onChange={handleCheckboxChange}
                className={style.checkBox}
                data-testid="is-address-mandatory-checkbox"
              />
            }
            label={
              <span className={style.checkBoxLabelText}>
                Is Address Mandatory
              </span>
            }
          />
        </div>
      </div>
    </>
  );
};

export default InsuranceCarrierDetails;
