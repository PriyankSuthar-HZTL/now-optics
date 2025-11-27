import { AddNewPlanConstants } from "../../../constants/insurancePlans.constants";
import { AddNewPlansFormDTO } from "../../../types/insurancePlans.types";
import { Typography, InputLabel, TextField } from "@mui/material";
import style from "./AddNewPlan.module.scss";

const InsuranceMasking = (props: {
  formValues: AddNewPlansFormDTO;
  setFormValues: React.Dispatch<React.SetStateAction<AddNewPlansFormDTO>>;
  handleTextFieldChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}) => {
  const { formValues, setFormValues, handleTextFieldChange } = props;
  return (
    <>
      <div className={style.formFieldColBoxContainer}>
        <Typography
          className={style.boxContainerHeading}
          variant="h6"
          component="h3"
        >
          Insurance Masking
        </Typography>
        <div className={style.formRowContainer}>
          <div className={style.formFieldContainer}>
            <Typography
              className={style.insurenceMaskingInputLabel}
              variant="h4"
              component="h4"
            >
              Member ID
            </Typography>
            <div className={style.formRowContainer}>
              <div className={style.formFieldInsurenceMaskingContainer}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="memberIdMinLength"
                >
                  Min Length
                </InputLabel>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="memberIdMinLength"
                  placeholder={
                    AddNewPlanConstants.PLACEHOLDER.MEMBER_ID_MIN_LENGTH
                  }
                  name="memberIdMinLength"
                  type="text"
                  inputProps={{
                    pattern: "[0-9]*",
                  }}
                  onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                    e.target.value = e.target.value.replace(/\D/g, "");
                  }}
                  className={style.textInput}
                  value={formValues.memberIdMinLength.value}
                  onChange={handleTextFieldChange}
                  data-testid="add-new-plan-member-id-min-text-field"
                  error={formValues.memberIdMinLength.error}
                  helperText={
                    formValues.memberIdMinLength.error &&
                    formValues.memberIdMinLength.errorMessage
                  }
                />
              </div>
              <div className={style.formFieldInsurenceMaskingContainer}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="memberIdMaxLength"
                >
                  Max Length
                </InputLabel>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="memberIdMaxLength"
                  placeholder={
                    AddNewPlanConstants.PLACEHOLDER.MEMBER_ID_MAX_LENGTH
                  }
                  name="memberIdMaxLength"
                  type="text"
                  inputProps={{
                    pattern: "[0-9]*",
                  }}
                  onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                    e.target.value = e.target.value.replace(/\D/g, "");
                  }}
                  className={style.textInput}
                  value={formValues.memberIdMaxLength.value}
                  onChange={handleTextFieldChange}
                  data-testid="add-new-plan-member-max-text-field"
                  error={formValues.memberIdMaxLength.error}
                  helperText={
                    formValues.memberIdMaxLength.error &&
                    formValues.memberIdMaxLength.errorMessage
                  }
                />
              </div>
              <div className={style.formFieldInsurenceMaskingContainer}>
                <InputLabel className={style.inputLabel} htmlFor="memberIdMask">
                  Mask &#40;@ Letter, #, Any Digit&#41;
                </InputLabel>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="memberIdMask"
                  placeholder={AddNewPlanConstants.PLACEHOLDER.MEMBER_ID_MASK}
                  name="memberIdMask"
                  type="text"
                  className={style.textInput}
                  value={formValues.memberIdMask.value}
                  onChange={handleTextFieldChange}
                  data-testid="add-new-plan-member-mask-text-field"
                  error={formValues.memberIdMask.error}
                  helperText={
                    formValues.memberIdMask.error &&
                    formValues.memberIdMask.errorMessage
                  }
                />
              </div>
            </div>
          </div>
        </div>
        <div className={style.formRowContainer}>
          <div className={style.formFieldContainer}>
            <Typography
              className={style.insurenceMaskingInputLabel}
              variant="h4"
              component="h4"
            >
              Group ID
            </Typography>
            <div className={style.formRowContainer}>
              <div className={style.formFieldInsurenceMaskingContainer}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="groupIdMinLength"
                >
                  Min Length
                </InputLabel>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="groupIdMinLength"
                  placeholder={
                    AddNewPlanConstants.PLACEHOLDER.GROUP_ID_MIN_LENGTH
                  }
                  name="groupIdMinLength"
                  type="text"
                  inputProps={{
                    pattern: "[0-9]*",
                  }}
                  onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                    e.target.value = e.target.value.replace(/\D/g, "");
                  }}
                  className={style.textInput}
                  value={formValues.groupIdMinLength.value}
                  onChange={handleTextFieldChange}
                  data-testid="add-new-group-id-min-text-field"
                  error={formValues.groupIdMinLength.error}
                  helperText={
                    formValues.groupIdMinLength.error &&
                    formValues.groupIdMinLength.errorMessage
                  }
                />
              </div>
              <div className={style.formFieldInsurenceMaskingContainer}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="groupIdMaxLength"
                >
                  Max Length
                </InputLabel>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="groupIdMaxLength"
                  placeholder={
                    AddNewPlanConstants.PLACEHOLDER.GROUP_ID_MAX_LENGTH
                  }
                  name="groupIdMaxLength"
                  type="text"
                  inputProps={{
                    pattern: "[0-9]*",
                  }}
                  onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                    e.target.value = e.target.value.replace(/\D/g, "");
                  }}
                  className={style.textInput}
                  value={formValues.groupIdMaxLength.value}
                  onChange={handleTextFieldChange}
                  data-testid="add-new-plan-group-id-max-text-field"
                  error={formValues.groupIdMaxLength.error}
                  helperText={
                    formValues.groupIdMaxLength.error &&
                    formValues.groupIdMaxLength.errorMessage
                  }
                />
              </div>
              <div className={style.formFieldInsurenceMaskingContainer}>
                <InputLabel className={style.inputLabel} htmlFor="groupIdMask">
                  Mask &#40;@ Letter, #, Any Digit&#41;
                </InputLabel>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="groupIdMask"
                  placeholder={AddNewPlanConstants.PLACEHOLDER.GROUP_ID_MASK}
                  name="groupIdMask"
                  type="text"
                  className={style.textInput}
                  value={formValues.groupIdMask.value}
                  onChange={handleTextFieldChange}
                  data-testid="add-new-plan-group-id-mask-text-field"
                  error={formValues.groupIdMask.error}
                  helperText={
                    formValues.groupIdMask.error &&
                    formValues.groupIdMask.errorMessage
                  }
                />
              </div>
            </div>
          </div>
        </div>
        <div className={style.formRowContainer}>
          <div className={style.formFieldContainer}>
            <Typography
              className={style.insurenceMaskingInputLabel}
              variant="h4"
              component="h4"
            >
              Authorization Number
            </Typography>
            <div className={style.formRowContainer}>
              <div className={style.formFieldInsurenceMaskingContainer}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="preAuthorizationNumberMinLength"
                >
                  Min Length
                </InputLabel>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="preAuthorizationNumberMinLength"
                  placeholder={
                    AddNewPlanConstants.PLACEHOLDER
                      .PRE_AUTHORIZATION_NUMBER_MIN_LENGTH
                  }
                  name="preAuthorizationNumberMinLength"
                  type="text"
                  inputProps={{
                    pattern: "[0-9]*",
                  }}
                  onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                    e.target.value = e.target.value.replace(/\D/g, "");
                  }}
                  className={style.textInput}
                  value={formValues.preAuthorizationNumberMinLength.value}
                  onChange={handleTextFieldChange}
                  data-testid="pre-auth-min-text-field"
                  error={formValues.preAuthorizationNumberMinLength.error}
                  helperText={
                    formValues.preAuthorizationNumberMinLength.error &&
                    formValues.preAuthorizationNumberMinLength.errorMessage
                  }
                />
              </div>
              <div className={style.formFieldInsurenceMaskingContainer}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="preAuthorizationNumberMaxLength"
                >
                  Max Length
                </InputLabel>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="preAuthorizationNumberMaxLength"
                  placeholder={
                    AddNewPlanConstants.PLACEHOLDER
                      .PRE_AUTHORIZATION_NUMBER_MAX_LENGTH
                  }
                  name="preAuthorizationNumberMaxLength"
                  type="text"
                  inputProps={{
                    pattern: "[0-9]*",
                  }}
                  onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                    e.target.value = e.target.value.replace(/\D/g, "");
                  }}
                  className={style.textInput}
                  value={formValues.preAuthorizationNumberMaxLength.value}
                  onChange={handleTextFieldChange}
                  data-testid="pre-auth-max-text-field"
                  error={formValues.preAuthorizationNumberMaxLength.error}
                  helperText={
                    formValues.preAuthorizationNumberMaxLength.error &&
                    formValues.preAuthorizationNumberMaxLength.errorMessage
                  }
                />
              </div>
              <div className={style.formFieldInsurenceMaskingContainer}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="preAuthorizationNumberMask"
                >
                  Mask &#40;@ Letter, #, Any Digit&#41;
                </InputLabel>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="preAuthorizationNumberMask"
                  placeholder={
                    AddNewPlanConstants.PLACEHOLDER
                      .PRE_AUTHORIZATION_NUMBER_MASK
                  }
                  name="preAuthorizationNumberMask"
                  type="text"
                  className={style.textInput}
                  value={formValues.preAuthorizationNumberMask.value}
                  onChange={handleTextFieldChange}
                  data-testid="pre-auth-mask-text-field"
                  error={formValues.preAuthorizationNumberMask.error}
                  helperText={
                    formValues.preAuthorizationNumberMask.error &&
                    formValues.preAuthorizationNumberMask.errorMessage
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default InsuranceMasking;
