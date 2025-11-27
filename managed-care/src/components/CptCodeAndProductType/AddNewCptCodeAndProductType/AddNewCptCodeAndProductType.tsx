import {
  Button,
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
import style from "./AddNewCptCodeAndProductType.module.scss";
import { useEffect, useState } from "react";
import {
  AddNewCptCodeAndProductTypeFormDTO,
  CPTCodeData,
} from "../../../types/cptCodeAndProductType.types";
import {
  AddNewCptCodeAndProductTypeConstants,
  CPT_CODE_MAX_LENGTH,
} from "../../../constants/cptCodeAndProductType.constants";
import { SelectOption } from "../../../types/common.types";
import { useSnackBar } from "../../../contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import { GetProductTypeSelectOptions } from "../../../service/inventory.service";
import {
  GetCptCodeById,
  SaveCPTCode,
  UpdateCPTCode,
} from "../../../service/cptCode.service";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddNewCptCodeAndProductType = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isInEditMode?: boolean;
  editCptCodeId?: number;
  getCptCodeData: () => void;
}) => {
  const { showSnackBar } = useSnackBar();
  const { setModalOpen, getCptCodeData } = props;
  const handleClose = () => setModalOpen(false);
  const [addButtonDisabled, setAddButtonDisabled] = useState<boolean>(false);

  const [formValues, setFormValues] =
    useState<AddNewCptCodeAndProductTypeFormDTO>({
      cptCode: {
        value: "",
        error: false,
        errorMessage: AddNewCptCodeAndProductTypeConstants.ERROR.CPT_CODE,
      },
      productType: {
        value: "",
        error: false,
        errorMessage: AddNewCptCodeAndProductTypeConstants.ERROR.PRODUCT_TYPE,
      },
    });

  const [productTypeSelectOptions, setProductTypeSelectOptions] = useState<
    SelectOption[]
  >([]);

  const getCptCodeById = async (id: number) => {
    GetCptCodeById(id)
      .then((res) => {
        const data = res?.data?.Result;
        setFormValues({
          ...formValues,
          cptCode: {
            ...formValues.cptCode,
            value: data?.CptCode,
          },
          productType: {
            ...formValues.productType,
            value: data?.ProductType?.Id,
          },
        });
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

  const saveCPTCode = async (payload: CPTCodeData) => {
    setAddButtonDisabled(true);
    SaveCPTCode(payload)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getCptCodeData();
        setAddButtonDisabled(false);
        handleClose();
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

  const updateCPTCode = async (payload: CPTCodeData) => {
    setAddButtonDisabled(true);
    UpdateCPTCode(payload)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getCptCodeData();
        setAddButtonDisabled(false);
        handleClose();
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

  const validateForm = () => {
    let isValid = true;
    const updatedFormValues = { ...formValues };

    if (!formValues.cptCode.value || formValues.cptCode.value === "") {
      updatedFormValues.cptCode.error = true;
      updatedFormValues.cptCode.errorMessage =
        AddNewCptCodeAndProductTypeConstants.ERROR.CPT_CODE;
      isValid = false;
    } else if (formValues.cptCode.value.length > CPT_CODE_MAX_LENGTH) {
      updatedFormValues.cptCode.error = true;
      updatedFormValues.cptCode.errorMessage =
        AddNewCptCodeAndProductTypeConstants.ERROR.CPT_CODE_INVALID;
      isValid = false;
    }

    if (!formValues.productType.value || formValues.productType.value === "") {
      updatedFormValues.productType.error = true;
      updatedFormValues.productType.errorMessage =
        AddNewCptCodeAndProductTypeConstants.ERROR.PRODUCT_TYPE;
      isValid = false;
    }

    setFormValues(updatedFormValues);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validateForm()) {
      const payload: CPTCodeData = {
        id: 0,
        code: formValues.cptCode.value,
        productTypeId: parseInt(formValues.productType.value),
      };
      if (props.isInEditMode && props.editCptCodeId) {
        payload.id = props.editCptCodeId;
        updateCPTCode(payload);
      } else {
        saveCPTCode(payload);
      }
    }
  };

  const getProductTypeSelectOptions = async () => {
    GetProductTypeSelectOptions()
      .then((res) => {
        const data = res?.data?.Result;
        setProductTypeSelectOptions(data);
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

  useEffect(() => {
    getProductTypeSelectOptions();

    if (props.isInEditMode && props.editCptCodeId) {
      getCptCodeById(props.editCptCodeId);
    }
  }, []);

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h2">
          {props.isInEditMode
            ? "Edit CPT Code and Product Type"
            : "Add CPT Code and Product Type"}
        </Typography>
        <Button
          className={style.crossBtn}
          data-testid="add-new-cpt-code-and-product-type-modal-close-button"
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
        data-testid="add-new-cpt-code-and-product-type-form"
      >
        <Box className={style.formGroup}>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCptCodeAndProductTypeCptCode"
              >
                CPT Code *
              </InputLabel>
              <TextField
                className={style.textField}
                id="addNewCptCodeAndProductTypeCptCode"
                name="cptCode"
                type="text"
                value={formValues.cptCode.value}
                onChange={handleTextFieldChange}
                inputProps={{
                  maxLength: CPT_CODE_MAX_LENGTH,
                }}
                data-testid="add-new-cpt-code-and-product-type-cpt-code-input"
                placeholder={
                  AddNewCptCodeAndProductTypeConstants.PLACEHOLDER.CPT_CODE
                }
                error={formValues.cptCode.error}
              />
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
                htmlFor="addNewCptCodeAndProductTypeProductType"
              >
                Product Type *
              </InputLabel>
              <Select
                labelId="addNewCptCodeAndProductTypeProductType"
                id="addNewCptCodeAndProductTypeProductType"
                name="productType"
                value={formValues.productType.value}
                placeholder={
                  AddNewCptCodeAndProductTypeConstants.PLACEHOLDER.PRODUCT_TYPE
                }
                onChange={handleSelectChange}
                className={style.selectInput}
                data-testid="product-type-select"
                displayEmpty
                error={formValues.productType.error}
              >
                <MenuItem value={""} disabled>
                  {
                    AddNewCptCodeAndProductTypeConstants.PLACEHOLDER
                      .PRODUCT_TYPE
                  }
                </MenuItem>
                {productTypeSelectOptions.map((option: SelectOption) => {
                  return (
                    <MenuItem
                      value={option.Id}
                      key={option.Id}
                      data-testid="product-type-option"
                      className={style.menuItem}
                    >
                      {option.Description}
                    </MenuItem>
                  );
                })}
              </Select>
              {formValues.productType.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.productType.errorMessage}
                </FormHelperText>
              )}
            </div>
          </div>
        </Box>
        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`rightAlignedActionBtn ${style.addBtn}`}
          data-testid="add-new-cpt-code-and-product-type-add-button"
          disabled={addButtonDisabled}
        >
          {props.isInEditMode ? "Update" : "Add"}
        </Button>
      </Box>
    </Box>
  );
};

export default AddNewCptCodeAndProductType;
