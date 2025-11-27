import { MASTER_SETUP_ERROR_MESSAGE } from "@/constants/master-setup.constant";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  AddNewPaperCaptureSubcategoryDTO,
  AddNewPaperCaptureSubcategoryDTOModalDTO,
  PaperCaptureSubcategoryDTO,
  SelectOption,
  UpdatePaperCaptureSubcategoryDTO,
} from "@/types/masterSetup.types";
import {
  AlertColor,
  Box,
  Button,
  Checkbox,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  styled,
} from "@mui/material";

import {
  AddNewPaperCaptureSubcategory,
  GetPaperCaptureSubcategoryById,
  PaperCaptureCategoriesDropdown,
  UpdatePaperCaptureSubcategory,
} from "@/service/masterSetup.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import style from "./AddPaperCatureSubcategoryModal.module.scss";

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important", // Adjust the value as needed
  },
}));

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddPaperCatureSubcategoryModal = ({
  handleCloseModal,
  formData,
  editMode,
}: AddNewPaperCaptureSubcategoryDTOModalDTO) => {
  const handleClose = () => handleCloseModal(false);

  const [categoryList, setCategoryList] = useState<SelectOption[]>();
  const [paperCaptureSubcategory, setPaperCaptureSubcategory] =
    useState<PaperCaptureSubcategoryDTO>();

  const { showSnackBar } = useSnackBar();

  const {
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      name: "",
      isPhotoId: false,
      isInsuranceVerification: false,
      isAdvancedBeneficiaryNotice: false,
      paperCaptureCategoryId: "",
    },
  });

  const paperCaptureCategoriesDropdown = async () => {
    try {
      const response = await PaperCaptureCategoriesDropdown();
      const categoryList: SelectOption[] = response.data.Result;
      setCategoryList(categoryList);
    } catch (error: any) {
      showSnackBar(
        error?.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const onSubmit = (data: AddNewPaperCaptureSubcategoryDTO) => {
    if (editMode && paperCaptureSubcategory) {
      const payload = {
        PaperCategoryName: paperCaptureSubcategory?.PaperCategoryName,
        Name: data.name.trim(),
        IsPhotoId: data.isPhotoId,
        IsInsuranceVerification: data.isInsuranceVerification,
        IsAdvancedBeneficiaryNotice: data.isAdvancedBeneficiaryNotice,
        PaperCaptureCategoryId: +data.paperCaptureCategoryId,
      };
      update(payload);
    } else {
      createNew(data);
    }
  };

  const update = async (data: UpdatePaperCaptureSubcategoryDTO) => {
    try {
      const response = await UpdatePaperCaptureSubcategory(data, formData?.Id);
      showSnackBar(
        response?.data?.SuccessMessage,
        SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
      );
      handleCloseModal(true);
    } catch (error: any) {
      showSnackBar(
        error?.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const paperCaptureSubcategoryById = async () => {
    try {
      const response = await GetPaperCaptureSubcategoryById(formData?.Id);
      const paperCaptureSubcategoryDetails = response?.data?.Result;
      setPaperCaptureSubcategory(paperCaptureSubcategoryDetails);
    } catch (error: any) {
      showSnackBar(
        error?.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  useEffect(() => {
    reset({
      name: paperCaptureSubcategory?.Name || "",
      isPhotoId: paperCaptureSubcategory?.IsPhotoId || false,
      isInsuranceVerification:
        paperCaptureSubcategory?.IsInsuranceVerification || false,
      isAdvancedBeneficiaryNotice:
        paperCaptureSubcategory?.IsAdvancedBeneficiaryNotice || false,
      paperCaptureCategoryId:
        paperCaptureSubcategory?.PaperCaptureCategoryId.toString() || "",
    });
  }, [paperCaptureSubcategory, reset]);

  useEffect(() => {
    paperCaptureCategoriesDropdown();
    if (editMode) {
      paperCaptureSubcategoryById();
    }
  }, []);

  const createNew = async (data: AddNewPaperCaptureSubcategoryDTO) => {
    try {
      const response = await AddNewPaperCaptureSubcategory(data);
      showSnackBar(
        response?.data?.SuccessMessage,
        SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
      );
      handleCloseModal(true);
    } catch (error: any) {
      showSnackBar(
        error?.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const validateName = (name: string) => {
    if (!name.trim()) {
      return MASTER_SETUP_ERROR_MESSAGE.INVALID_NAME;
    }
    if (name.trim().length > 35) {
      return MASTER_SETUP_ERROR_MESSAGE.PAPER_CAPTURE_SUBCATEGORY_NAME_LENGTH;
    }
    return true;
  };

  return (
    <Box className={style.paperCaptureSubcategoryModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {editMode
            ? "Edit Paper Capture Sub-Category"
            : "Add Paper Capture Sub-Category"}
        </Typography>
        <Button onClick={handleClose}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box component="form" onSubmit={handleSubmit(onSubmit)}>
        <Box className={style.formGroup}>
          <div>
            <Controller
              name="name"
              control={control}
              rules={{
                required:
                  MASTER_SETUP_ERROR_MESSAGE.PAPER_CAPTURE_SUBCATEGORY_NAME,
                validate: validateName,
              }}
              render={({ field, fieldState }) => (
                <div>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="addAndEditPaperCaptureSubcategory"
                  >
                    Name *
                  </InputLabel>
                  <CustomTextField
                    margin="normal"
                    variant="outlined"
                    fullWidth
                    id="addAndEditPaperCaptureSubcategory"
                    placeholder="Enter Name"
                    error={!!fieldState?.error}
                    className={style.textInput}
                    {...field}
                  />
                  {errors.name && (
                    <FormHelperText error>
                      {errors?.name?.message as string}
                    </FormHelperText>
                  )}
                </div>
              )}
            />
            <Controller
              name="isPhotoId"
              control={control}
              render={({ field }) => (
                <div className={style.innerWrapper}>
                  <Checkbox {...field} checked={field.value} color="default" />
                  <InputLabel className={style.inputLabel} htmlFor="photoId">
                    Is Photo Id
                  </InputLabel>
                </div>
              )}
            />
            <Controller
              name="isInsuranceVerification"
              control={control}
              render={({ field }) => (
                <div className={style.innerWrapper}>
                  <Checkbox {...field} checked={field.value} color="default" />
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="insuranceFormType"
                  >
                    Is Insurance Form Type
                  </InputLabel>
                </div>
              )}
            />
            <Controller
              name="isAdvancedBeneficiaryNotice"
              control={control}
              render={({ field }) => (
                <div className={style.innerWrapper}>
                  <Checkbox {...field} checked={field.value} color="default" />
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="advancedBeneficiaryNotice"
                  >
                    Is Advanced Beneficiary Notice
                  </InputLabel>
                </div>
              )}
            />
            <Controller
              name="paperCaptureCategoryId"
              control={control}
              rules={{
                required:
                  MASTER_SETUP_ERROR_MESSAGE.PAPER_CAPTURE_SUBCATEGORY_DROPDOWN,
              }}
              render={({ field, fieldState }) => (
                <div>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="paperCaptureCategoryId"
                  >
                    Category *
                  </InputLabel>
                  <Select
                    variant="outlined"
                    fullWidth
                    value={field.value}
                    displayEmpty
                    className={style.selectBox}
                    onChange={(e) => {
                      field.onChange(e);
                    }}
                    onBlur={(e) => {
                      field.onBlur();
                    }}
                    error={!!fieldState?.error}
                    renderValue={(value) => {
                      const option = categoryList?.find(
                        ({ Id }) => Id === Number(value)
                      );
                      return value ? (
                        <span className={style.selectStyle}>
                          {option?.Description}
                        </span>
                      ) : (
                        <span className={style.selectStyle}>Select</span>
                      );
                    }}
                  >
                    {categoryList?.map((item, index) => (
                      <MenuItem
                        key={index}
                        value={item.Id}
                        className={style.option}
                      >
                        {item.Description}
                      </MenuItem>
                    ))}
                  </Select>
                  {errors.paperCaptureCategoryId && (
                    <FormHelperText error>
                      {errors.paperCaptureCategoryId.message as string}
                    </FormHelperText>
                  )}
                </div>
              )}
            />
          </div>
        </Box>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`rightAlignedActionBtn ${style.addBtn}`}
        >
          {editMode ? "Update" : "Add"}
        </Button>
      </Box>
    </Box>
  );
};

export default AddPaperCatureSubcategoryModal;
