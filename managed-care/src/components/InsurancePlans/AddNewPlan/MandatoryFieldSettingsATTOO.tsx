import { Typography, FormControlLabel, Checkbox } from "@mui/material";
import style from "./AddNewPlan.module.scss";
import { AddNewPlansFormDTO } from "../../../types/insurancePlans.types";

const MandatoryFieldSettingsATTOO = (props: {
  formValues: AddNewPlansFormDTO;
  setFormValues: React.Dispatch<React.SetStateAction<AddNewPlansFormDTO>>;
  handleCheckboxChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}) => {
  const { formValues, setFormValues, handleCheckboxChange } = props;
  return (
    <>
      <div className={style.formFieldColBoxContainer}>
        <Typography
          className={style.boxContainerHeading}
          variant="h6"
          component="h3"
        >
          Additional Mandatory Settings
        </Typography>
        <div className={style.formFieldContainer}>
          <FormControlLabel
            className={style.checkBoxLabel}
            control={
              <Checkbox
                name="isReferringPhysicianNameMandatory"
                checked={formValues.isReferringPhysicianNameMandatory.value}
                value={formValues.isReferringPhysicianNameMandatory.value}
                onChange={handleCheckboxChange}
                className={style.checkBox}
                data-testid="reffering-physician-name-checkbox"
              />
            }
            label={
              <span className={style.checkBoxLabelText}>
                Referring Physician Name
              </span>
            }
          />
        </div>

        <div className={style.formFieldContainer}>
          <FormControlLabel
            className={style.checkBoxLabel}
            control={
              <Checkbox
                name="isReferringPhysicianNpiMandatory"
                checked={formValues.isReferringPhysicianNpiMandatory.value}
                value={formValues.isReferringPhysicianNpiMandatory.value}
                onChange={handleCheckboxChange}
                className={style.checkBox}
                data-testid="refering-physician-npi-checkbox"
              />
            }
            label={
              <span className={style.checkBoxLabelText}>
                Referring Physician NPI
              </span>
            }
          />
        </div>
        <div className={style.formFieldContainer}>
          <FormControlLabel
            className={style.checkBoxLabel}
            control={
              <Checkbox
                name="isAdvancedBeneficiaryNoticeMandatory"
                checked={formValues.isAdvancedBeneficiaryNoticeMandatory.value}
                value={formValues.isAdvancedBeneficiaryNoticeMandatory.value}
                onChange={handleCheckboxChange}
                className={style.checkBox}
                data-testid="advance-benificiary-notice-checkbox"
              />
            }
            label={
              <span className={style.checkBoxLabelText}>
                Advanced Beneficiary Notice
              </span>
            }
          />
        </div>
        <div className={style.formFieldContainer}>
          <FormControlLabel
            className={style.checkBoxLabel}
            control={
              <Checkbox
                name="isSurgeryDateMandatory"
                checked={formValues.isSurgeryDateMandatory.value}
                value={formValues.isSurgeryDateMandatory.value}
                onChange={handleCheckboxChange}
                className={style.checkBox}
                data-testid="is-surgery-dates-checkbox"
              />
            }
            label={
              <span className={style.checkBoxLabelText}>Surgery Dates</span>
            }
          />
        </div>
      </div>
    </>
  );
};

export default MandatoryFieldSettingsATTOO;
