import React, { useEffect, useState } from "react";
import style from "./RuleTypeTable.module.scss";
import {
  Box,
  Button,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
  Typography,
} from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import {
  RuleTypeFormDTO,
  RuleTypePayload,
} from "../../../types/ruleType.types";
import { RuleTypeConstants } from "../../../constants/ruleType.constants";
import { SelectOption } from "../../../types/common.types";
import { GetAllMasterLookUpByLookupType } from "../../../service/masterSetup.service";
import { useSnackBar } from "../../../contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import {
  AddRuleType,
  GetRuleTypeById,
  UpdateRuleType,
} from "../../../service/ruleType.service";
import { NAME_MAX_LENGTH } from "../../../constants/ruleType.constants";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const RuleTypeModal = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  getRuleTypesData: () => void;
  isEditMode?: boolean;
  id?: number;
}) => {
  const { showSnackBar } = useSnackBar();
  const { getRuleTypesData, setModalOpen, isEditMode, id } = props;
  const handleClose = () => setModalOpen(false);
  const [addButtonDisabled, setAddButtonDisabled] = useState(false);
  const [formValues, setFormValues] = useState<RuleTypeFormDTO>({
    name: {
      value: "",
      error: false,
      errorMessage: RuleTypeConstants.ERROR.NAME,
    },
    examRenderingNPI: {
      value: null,
      error: false,
      errorMessage: RuleTypeConstants.ERROR.EXAM_RENDERING_NPI,
    },
    examTaxID: {
      value: null,
      error: false,
      errorMessage: RuleTypeConstants.ERROR.EXAM_TAX_ID,
    },
    examBillingNPI: {
      value: null,
      error: false,
      errorMessage: RuleTypeConstants.ERROR.EXAM_BILLING_NPI,
    },
    materialRenderingNPI: {
      value: null,
      error: false,
      errorMessage: RuleTypeConstants.ERROR.MATERIAL_RENDERING_NPI,
    },
    materialTaxID: {
      value: null,
      error: false,
      errorMessage: RuleTypeConstants.ERROR.MATERIAL_TAX_ID,
    },
    materialBillingNPI: {
      value: null,
      error: false,
      errorMessage: RuleTypeConstants.ERROR.MATERIAL_BILLING_NPI,
    },
  });
  const [entityLevelSelectOptions, setEntityLevelSelectOptions] =
    React.useState<SelectOption[]>([]);

  const getEntityLevelSelectOptions = async () => {
    GetAllMasterLookUpByLookupType("EntityLevel")
      .then((res) => {
        const data = res?.data?.Result;
        setEntityLevelSelectOptions(data);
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

  const getRuleTypeById = async (id: number) => {
    GetRuleTypeById(id)
      .then((res) => {
        const data = res?.data?.Result;
        const updatedFormValues = { ...formValues };
        updatedFormValues.name.value = data.Name;
        updatedFormValues.examRenderingNPI.value = data.EyeExamRenderingNpi.Id;
        updatedFormValues.examTaxID.value = data.EyeExamTax.Id;
        updatedFormValues.examBillingNPI.value = data.EyeExamBillingNpi.Id;
        updatedFormValues.materialRenderingNPI.value =
          data.MaterialRenderingNpi.Id;
        updatedFormValues.materialTaxID.value = data.MaterialTax.Id;
        updatedFormValues.materialBillingNPI.value = data.MaterialBillingNpi.Id;
        setFormValues(updatedFormValues);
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

  const addNewRuleType = async (data: RuleTypePayload) => {
    AddRuleType(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getRuleTypesData();
        handleClose();
        setAddButtonDisabled(false);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setAddButtonDisabled(false);
      });
  };

  const updateNewRuleType = async (data: RuleTypePayload) => {
    UpdateRuleType(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getRuleTypesData();
        handleClose();
        setAddButtonDisabled(false);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setAddButtonDisabled(false);
      });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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

  const validateForm = () => {
    let isValid = true;
    const updatedFormValues = { ...formValues };
    Object.keys(updatedFormValues).forEach((key) => {
      if (
        updatedFormValues[key as keyof typeof formValues].value === "" ||
        updatedFormValues[key as keyof typeof formValues].value === null
      ) {
        updatedFormValues[key as keyof typeof formValues].error = true;
        isValid = false;
      }
    });

    if (updatedFormValues.name.value.length > 50) {
      updatedFormValues.name.error = true;
      updatedFormValues.name.errorMessage = RuleTypeConstants.ERROR.NAME_LENGTH;
      isValid = false;
    }

    setFormValues(updatedFormValues);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validateForm()) {
      setAddButtonDisabled(true);
      const payload: RuleTypePayload = {
        id: 0,
        name: formValues.name.value,
        eyeExamBillingNpiId: formValues.examBillingNPI.value!,
        eyeExamRenderingNpiId: formValues.examRenderingNPI.value!,
        eyeExamTaxId: formValues.examTaxID.value!,
        materialRenderingNpiId: formValues.materialRenderingNPI.value!,
        materialTaxId: formValues.materialTaxID.value!,
        materialBillingNpiId: formValues.materialBillingNPI.value!,
      };

      if (isEditMode && id && id !== 0) {
        payload.id = id;
        updateNewRuleType(payload);
      } else {
        addNewRuleType(payload);
      }
    }
  };

  useEffect(() => {
    if (isEditMode && id && id !== 0) {
      getRuleTypeById(id);
    }
    getEntityLevelSelectOptions();
  }, []);

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h2">
          {isEditMode ? "Edit Rule Type" : "Add New Rule Type"}
        </Typography>
        <Button
          className={style.crossBtn}
          onClick={handleClose}
          data-testid="add-new-rule-type-modal-close-button"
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
        className={style.formFields}
        data-testid="form"
      >
        <Box className={style.formGroup}>
          <Grid container>
            <Grid item xs={12} className={style.formRow}>
              <InputLabel className={style.inputLabel} htmlFor="name">
                Name *
              </InputLabel>
              <TextField
                margin="normal"
                required
                fullWidth
                id="name"
                placeholder={RuleTypeConstants.PLACEHOLDER.NAME}
                name="name"
                type="text"
                className={style.textInput}
                value={formValues.name.value}
                onChange={handleChange}
                data-testid="name"
                error={formValues.name.error}
                inputProps={{
                  maxLength: NAME_MAX_LENGTH,
                }}
                helperText={
                  formValues.name.error && formValues.name.errorMessage
                }
              />
            </Grid>
            <Grid item xs={12} className={style.formRow}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="examRenderingNPI"
              >
                Exam Rendering NPI *
              </InputLabel>
              <Select
                labelId="examRenderingNPI"
                id="examRenderingNPI"
                name="examRenderingNPI"
                value={formValues.examRenderingNPI.value?.toString() || ""}
                onChange={handleSelectChange}
                className={style.selectInput}
                data-testid="exam-renderin-npi"
                displayEmpty
                error={formValues.examRenderingNPI.error}
              >
                <MenuItem value={""} disabled>
                  Select Level
                </MenuItem>
                {entityLevelSelectOptions.map((option) => (
                  <MenuItem
                    value={option.Id}
                    key={option.Id}
                    className={style.menuItem}
                  >
                    {option.Code}
                  </MenuItem>
                ))}
              </Select>
              {formValues.examRenderingNPI.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.examRenderingNPI.errorMessage}
                </FormHelperText>
              )}
            </Grid>
            <Grid item xs={12} className={style.formRow}>
              <InputLabel className={style.inputLabel} htmlFor="examTaxID">
                Exam Tax ID *
              </InputLabel>
              <Select
                labelId="examTaxID"
                id="examTaxID"
                name="examTaxID"
                value={formValues.examTaxID.value?.toString() || ""}
                onChange={handleSelectChange}
                className={style.selectInput}
                data-testid="exam-tax-id"
                displayEmpty
                error={formValues.examTaxID.error}
              >
                <MenuItem value={""} disabled>
                  Select Level
                </MenuItem>
                {entityLevelSelectOptions.map((option) => (
                  <MenuItem
                    value={option.Id}
                    key={option.Id}
                    className={style.menuItem}
                  >
                    {option.Code}
                  </MenuItem>
                ))}
              </Select>
              {formValues.examTaxID.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.examTaxID.errorMessage}
                </FormHelperText>
              )}
            </Grid>
            <Grid item xs={12} className={style.formRow}>
              <InputLabel className={style.inputLabel} htmlFor="examBillingNPI">
                Exam Billing NPI *
              </InputLabel>
              <Select
                labelId="examBillingNPI"
                id="examBillingNPI"
                name="examBillingNPI"
                value={formValues.examBillingNPI.value?.toString() || ""}
                onChange={handleSelectChange}
                className={style.selectInput}
                data-testid="exam-billing-npi"
                displayEmpty
                error={formValues.examBillingNPI.error}
              >
                <MenuItem value={""} disabled>
                  Select Level
                </MenuItem>
                {entityLevelSelectOptions.map((option) => (
                  <MenuItem
                    value={option.Id}
                    key={option.Id}
                    className={style.menuItem}
                  >
                    {option.Code}
                  </MenuItem>
                ))}
              </Select>
              {formValues.examBillingNPI.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.examBillingNPI.errorMessage}
                </FormHelperText>
              )}
            </Grid>
            <Grid item xs={12} className={style.formRow}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="materialRendingNPI"
              >
                Material Rendering NPI *
              </InputLabel>
              <Select
                labelId="materialRenderingNPI"
                id="materialRenderingNPI"
                name="materialRenderingNPI"
                value={formValues.materialRenderingNPI.value?.toString() || ""}
                onChange={handleSelectChange}
                className={style.selectInput}
                data-testid="material-rending-npi"
                displayEmpty
                error={formValues.materialRenderingNPI.error}
              >
                <MenuItem value={""} disabled>
                  Select Level
                </MenuItem>
                {entityLevelSelectOptions.map((option) => (
                  <MenuItem
                    value={option.Id}
                    key={option.Id}
                    className={style.menuItem}
                  >
                    {option.Code}
                  </MenuItem>
                ))}
              </Select>
              {formValues.materialRenderingNPI.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.materialRenderingNPI.errorMessage}
                </FormHelperText>
              )}
            </Grid>
            <Grid item xs={12} className={style.formRow}>
              <InputLabel className={style.inputLabel} htmlFor="materialTaxID">
                Material Tax ID *
              </InputLabel>
              <Select
                labelId="materialTaxID"
                id="materialTaxID"
                name="materialTaxID"
                value={formValues.materialTaxID.value?.toString() || ""}
                onChange={handleSelectChange}
                className={style.selectInput}
                data-testid="material-tax-id"
                displayEmpty
                error={formValues.materialTaxID.error}
              >
                <MenuItem value={""} disabled>
                  Select Level
                </MenuItem>
                {entityLevelSelectOptions.map((option) => (
                  <MenuItem
                    value={option.Id}
                    key={option.Id}
                    className={style.menuItem}
                  >
                    {option.Code}
                  </MenuItem>
                ))}
              </Select>
              {formValues.materialTaxID.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.materialTaxID.errorMessage}
                </FormHelperText>
              )}
            </Grid>
            <Grid item xs={12} className={style.formRow}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="materialBillingNPI"
              >
                Material Billing NPI *
              </InputLabel>
              <Select
                labelId="materialBillingNPI"
                id="materialBillingNPI"
                name="materialBillingNPI"
                value={formValues.materialBillingNPI.value?.toString() || ""}
                onChange={handleSelectChange}
                className={style.selectInput}
                data-testid="material-billing-npi"
                displayEmpty
                error={formValues.materialBillingNPI.error}
              >
                <MenuItem value={""} disabled>
                  Select Level
                </MenuItem>
                {entityLevelSelectOptions.map((option) => (
                  <MenuItem
                    value={option.Id}
                    key={option.Id}
                    className={style.menuItem}
                  >
                    {option.Code}
                  </MenuItem>
                ))}
              </Select>
              {formValues.materialBillingNPI.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.materialBillingNPI.errorMessage}
                </FormHelperText>
              )}
            </Grid>
          </Grid>
        </Box>
        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`rightAlignedActionBtn ${style.addBtn}`}
          disabled={addButtonDisabled}
          data-testid="submit-button"
        >
          {isEditMode ? "Update" : "Add"}
        </Button>
      </Box>
    </Box>
  );
};
export default RuleTypeModal;
