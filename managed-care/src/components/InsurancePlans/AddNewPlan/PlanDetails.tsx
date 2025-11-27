import {
  AddNewPlanConstants,
  FormValidationCharLimit,
} from "../../../constants/insurancePlans.constants";
import {
  Typography,
  InputLabel,
  TextField,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import style from "./AddNewPlan.module.scss";
import { AddNewPlansFormDTO } from "../../../types/insurancePlans.types";

const PlanDetails = (props: {
  formValues: AddNewPlansFormDTO;
  setFormValues: React.Dispatch<React.SetStateAction<AddNewPlansFormDTO>>;
  handleTextFieldChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleCheckboxChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}) => {
  const {
    formValues,
    setFormValues,
    handleTextFieldChange,
    handleCheckboxChange,
  } = props;

  return (
    <>
      <div className={style.formFieldColBoxContainer}>
        <Typography
          className={style.boxContainerHeading}
          variant="h6"
          component="h3"
        >
          Details
        </Typography>
        <div className={style.formFieldContainer}>
          <InputLabel
            className={style.inputLabel}
            htmlFor="addNewPlanDescription"
          >
            Description *
          </InputLabel>
          <TextField
            margin="normal"
            required
            fullWidth
            id="addNewPlanDescription"
            placeholder={AddNewPlanConstants.PLACEHOLDER.DESCRIPTION}
            name="description"
            type="text"
            className={style.textInput}
            value={formValues.description.value}
            onChange={handleTextFieldChange}
            data-testid="add-new-plan-description"
            error={formValues.description.error}
            helperText={
              formValues.description.error &&
              formValues.description.errorMessage
            }
            inputProps={{
              maxLength: FormValidationCharLimit.DESCRIPTION,
            }}
          />
        </div>
        <div className={style.formFieldContainer}>
          <InputLabel className={style.inputLabel} htmlFor="addNewPlanCode">
            Code *
          </InputLabel>
          <TextField
            margin="normal"
            required
            fullWidth
            id="addNewPlanCode"
            placeholder={AddNewPlanConstants.PLACEHOLDER.CODE}
            name="code"
            type="text"
            className={style.textInput}
            value={formValues.code.value}
            onChange={handleTextFieldChange}
            data-testid="add-new-plan-code-text-field"
            error={formValues.code.error}
            helperText={formValues.code.error && formValues.code.errorMessage}
            inputProps={{
              maxLength: FormValidationCharLimit.CODE,
            }}
          />
        </div>
        <div className={style.formFieldContainer}>
          <InputLabel className={style.inputLabel} htmlFor="addNewWebName">
            Web Name*
          </InputLabel>
          <TextField
            margin="normal"
            required
            fullWidth
            id="addNewWebName"
            placeholder={AddNewPlanConstants.PLACEHOLDER.WEB_NAME}
            name="webName"
            type="text"
            className={style.textInput}
            value={formValues.webName.value}
            onChange={handleTextFieldChange}
            data-testid="add-new-plan-web-name-text-field"
            error={formValues.webName.error}
            helperText={
              formValues.webName.error && formValues.webName.errorMessage
            }
            inputProps={{
              maxLength: FormValidationCharLimit.WEB_NAME,
            }}
          />
        </div>
        <div className={style.formFieldContainer}>
          <FormControlLabel
            className={style.checkBoxLabel}
            control={
              <Checkbox
                name="isStantonAccess"
                checked={formValues.isStantonAccess.value}
                value={formValues.isStantonAccess.value}
                onChange={handleCheckboxChange}
                className={style.checkBox}
                data-testid="is-stanton-access-checkbox"
              />
            }
            label={
              <span className={style.checkBoxLabelText}>Is Stanton Access</span>
            }
          />
        </div>
        {formValues.isStantonAccess.value && (
          <div className={style.formFieldContainer}>
            <InputLabel className={style.inputLabel} htmlFor="addImageUrl">
              Image URL*
            </InputLabel>
            <TextField
              margin="normal"
              required
              fullWidth
              id="addImageUrl"
              placeholder={AddNewPlanConstants.PLACEHOLDER.IMAGE_URL}
              name="imageUrl"
              type="text"
              className={style.textInput}
              value={formValues.imageUrl.value}
              onChange={handleTextFieldChange}
              data-testid="add-image-url-text-field"
              error={formValues.imageUrl.error}
              helperText={
                formValues.imageUrl.error && formValues.imageUrl.errorMessage
              }
            />
          </div>
        )}
        <div className={style.formFieldContainer}>
          <FormControlLabel
            className={style.checkBoxLabel}
            control={
              <Checkbox
                name="isWebExport"
                checked={formValues.isWebExport.value}
                value={formValues.isWebExport.value}
                onChange={handleCheckboxChange}
                className={style.checkBox}
                data-testid="is-web-export-checkbox"
              />
            }
            label={
              <span className={style.checkBoxLabelText}>Is Web Export</span>
            }
          />
        </div>
        <div className={style.formFieldContainer}>
          <FormControlLabel
            className={style.checkBoxLabel}
            control={
              <Checkbox
                name="allowMoreThanOnePair"
                checked={formValues.allowMoreThanOnePair.value}
                value={formValues.allowMoreThanOnePair.value}
                onChange={handleCheckboxChange}
                className={style.checkBox}
                data-testid="allow-mtop-checkbox"
              />
            }
            label={
              <span className={style.checkBoxLabelText}>
                Allow More Than One Pair
              </span>
            }
          />
        </div>
        <div className={style.formFieldContainer}>
          <FormControlLabel
            className={style.checkBoxLabel}
            control={
              <Checkbox
                name="isDiscounted"
                checked={formValues.isDiscounted.value}
                value={formValues.isDiscounted.value}
                onChange={handleCheckboxChange}
                className={style.checkBox}
                data-testid="is-discounted-check-box"
              />
            }
            label={
              <span className={style.checkBoxLabelText}>Is Discounted</span>
            }
          />
        </div>
      </div>
    </>
  );
};

export default PlanDetails;
