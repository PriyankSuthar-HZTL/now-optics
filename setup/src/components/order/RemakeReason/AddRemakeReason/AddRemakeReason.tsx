import style from "./AddRemakeReason.module.scss";
import React, { useEffect, useState } from "react";
import {
  AlertColor,
  Box,
  Button,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { Controller, useForm } from "react-hook-form";
import { AddRemakeReasonProps } from "@/types/Permission.types";
import { FormDataRemakeReasonSetupDTO } from "@/types/order.types";
import {
  DefaultRemakeReasonSetupFormData,
  RemakeReasonErrorConstants,
} from "@/constants/order.constants";
import {
  AddNewRemakeReason,
  EditRemakeReason,
  getAllOrderTypeDropdown,
  getRemakeReasonTypeById,
} from "@/service/orderSetup.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SelectOption } from "@/types/Store.types";
import MultiSelect from "@/components/common/multiselect/MultiSelect";
import { getAllMasterLookupByType } from "@root/host/src/service/common.service";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddRefundPaymentType = (props: AddRemakeReasonProps) => {
  const [remakeTypeSelectOptions, setRemakeTypeSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [remakeReasonSelectOptions, setRemakeReasonSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [orderTypesSelectOptions, setOrderTypesSelectOptions] = useState<
    SelectOption[]
  >([]);

  const [selectedRemakeType, setSelectedRemakeType] = useState("");
  const [selectedRemakeCategory, setSelectedRemakeCategory] = useState("");
  const [selectedOrderType, setSelectedOrderType] = useState<SelectOption[]>(
    []
  );

  const { showSnackBar } = useSnackBar();

  const handleInputChange = (event: any, type: string) => {
    switch (type) {
      case "RemakeTypeId":
        setSelectedRemakeType(event.target.value);
        break;
      case "RemakeReasonCategoryId":
        setSelectedRemakeCategory(event.target.value);
        break;
    }
  };

  const handleClose = () => {
    props.setModalOpen(false);
    props.setIsEditMode(false);
  };

  const getPrefilledFieldData = async () => {
    const result = await Promise.all([
      getAllMasterLookupByType("RemakeType"),
      getAllMasterLookupByType("RemakeReasonCategory"),
      getAllOrderTypeDropdown(),
    ]);
    setRemakeTypeSelectOptions(result[0].data.Result);
    setRemakeReasonSelectOptions(result[1].data.Result);
    setOrderTypesSelectOptions(result[2].data.Result);
  };

  useEffect(() => {
    getPrefilledFieldData();
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    control,
    clearErrors,
  } = useForm<FormDataRemakeReasonSetupDTO>({
    defaultValues: props.isEditMode
      ? async () => {
          const result = await Promise.all([
            getRemakeReasonTypeById(props.selectedRemakeReasonId),
            getAllOrderTypeDropdown(),
          ]);
          setSelectedRemakeType(result[0].data.Result.RemakeTypeId);
          setSelectedRemakeCategory(
            result[0].data.Result.RemakeReasonCategoryId
          );
          const SelectedOrderTypesData = result[1].data.Result.filter(
            (obj: any) =>
              result[0].data.Result.RemakeReasonOrderTypeMappings.includes(
                obj.Id
              )
          );
          setSelectedOrderType(SelectedOrderTypesData);
          return {
            ...result[0].data.Result,
            RemakeReasonOrderTypeMappings: SelectedOrderTypesData,
          };
        }
      : DefaultRemakeReasonSetupFormData,
    mode: "onChange",
  });

  const onSubmit = (data: FormDataRemakeReasonSetupDTO) => {
    const postData = {
      ...data,
      RemakeReasonOrderTypeMappings: selectedOrderType.map(
        (obj: any) => obj.Id
      ),
    };
    if (!props.isEditMode) {
      AddNewRemakeReason(postData)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getRemakeReasonTableData();
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else {
      EditRemakeReason(postData)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getRemakeReasonTableData();
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {props.isEditMode ? "Edit" : "Add"} Remake Reason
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
          <Grid container>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel className={style.inputLabel} htmlFor="Code">
                  Code*
                </InputLabel>
                <TextField
                  variant="outlined"
                  {...register("Code", { required: true, maxLength: 10 })}
                  placeholder="Enter the code"
                  className={style.textInput}
                  error={!!errors.Code}
                  disabled={props.isEditMode}
                  fullWidth
                />
                {errors.Code && errors.Code.type === "maxLength" && (
                  <FormHelperText className={style.error}>
                    {RemakeReasonErrorConstants.ERROR.CODE_MAX_LENGTH}
                  </FormHelperText>
                )}
                {errors.Code && errors.Code.type === "required" && (
                  <FormHelperText className={style.error}>
                    {RemakeReasonErrorConstants.ERROR.CODE}
                  </FormHelperText>
                )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel className={style.inputLabel} htmlFor="Description">
                  Description*
                </InputLabel>
                <TextField
                  variant="outlined"
                  {...register("Description", {
                    required: true,
                    maxLength: 100,
                  })}
                  placeholder="Enter the description"
                  className={style.textInput}
                  error={!!errors.Description}
                  fullWidth
                />
                {errors.Description &&
                  errors.Description.type === "maxLength" && (
                    <FormHelperText className={style.error}>
                      {RemakeReasonErrorConstants.ERROR.DESCRIPTION_MAX_LENGTH}
                    </FormHelperText>
                  )}
                {errors.Description &&
                  errors.Description.type === "required" && (
                    <FormHelperText className={style.error}>
                      {RemakeReasonErrorConstants.ERROR.DESCRIPTION}
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel className={style.inputLabel} htmlFor="RemakeTypeId">
                  Remake Type*
                </InputLabel>
                <Select
                  labelId="bIRemakeTypeId"
                  id="bIRemakeTypeId"
                  {...register("RemakeTypeId", { required: true })}
                  className={style.selectInput}
                  data-testid="payment-category-id"
                  displayEmpty
                  size="small"
                  fullWidth
                  onChange={(e) => {
                    handleInputChange(e, "RemakeTypeId");
                    clearErrors("RemakeTypeId");
                  }}
                  value={selectedRemakeType}
                  error={!!errors.RemakeTypeId}
                >
                  <MenuItem value="" disabled>
                    {" "}
                    <p className={style.disabledMenuItem}>
                      Select remake type
                    </p>{" "}
                  </MenuItem>
                  {remakeTypeSelectOptions.map((option: SelectOption) => {
                    return (
                      <MenuItem
                        value={option.Id}
                        key={option.Id}
                        className={style.menuItem}
                      >
                        {option.Description}
                      </MenuItem>
                    );
                  })}
                </Select>
                {errors.RemakeTypeId &&
                  errors.RemakeTypeId.type === "required" && (
                    <FormHelperText className={style.error}>
                      {RemakeReasonErrorConstants.ERROR.REMAKE_TYPE}
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="RemakeReasonCategoryId"
                >
                  Remake Reason Category*
                </InputLabel>
                <Select
                  labelId="bIremakeReasonCategoryId"
                  id="bIremakeReasonCategoryId"
                  {...register("RemakeReasonCategoryId", { required: true })}
                  className={style.selectInput}
                  data-testid="payment-category-id"
                  displayEmpty
                  size="small"
                  fullWidth
                  onChange={(e) => {
                    handleInputChange(e, "RemakeReasonCategoryId");
                    clearErrors("RemakeReasonCategoryId");
                  }}
                  value={selectedRemakeCategory}
                  error={!!errors.RemakeReasonCategoryId}
                >
                  <MenuItem value="" disabled>
                    {" "}
                    <p className={style.disabledMenuItem}>
                      Select remake reason category
                    </p>{" "}
                  </MenuItem>
                  {remakeReasonSelectOptions.map((option: SelectOption) => {
                    return (
                      <MenuItem
                        value={option.Id}
                        key={option.Id}
                        className={style.menuItem}
                      >
                        {option.Description}
                      </MenuItem>
                    );
                  })}
                </Select>
                {errors.RemakeReasonCategoryId &&
                  errors.RemakeReasonCategoryId.type === "required" && (
                    <FormHelperText className={style.error}>
                      {RemakeReasonErrorConstants.ERROR.REMAKE_REASON_CATEGORY}
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12} className={style.multiselectContainer}>
              <Box>
                <Controller
                  {...register("RemakeReasonOrderTypeMappings")}
                  control={control}
                  rules={{
                    required: true,
                  }}
                  render={({ field, fieldState }) => (
                    <MultiSelect
                      label={
                        <InputLabel
                          className={style.inputLabel}
                          htmlFor="RemakeReasonOrderTypeMappings"
                        >
                          Order Type*
                        </InputLabel>
                      }
                      placeHolderText={"Select Order Type"}
                      changeHandler={(newValue: any) => {
                        setSelectedOrderType(newValue);
                        clearErrors("RemakeReasonOrderTypeMappings");
                        setValue("RemakeReasonOrderTypeMappings", newValue);
                      }}
                      list={orderTypesSelectOptions}
                      keyName="RemakeReasonOrderTypeMappings"
                      value={selectedOrderType}
                      err={{
                        error: fieldState.error ? true : false,
                        errorMessage:
                          RemakeReasonErrorConstants.ERROR.ORDER_TYPE,
                      }}
                    />
                  )}
                />
              </Box>
            </Grid>
          </Grid>
        </Box>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`${style.updateBtn} rightAlignedActionBtn`}
        >
          {props.isEditMode ? "UPDATE" : "ADD"}
        </Button>
      </Box>
    </Box>
  );
};

export default AddRefundPaymentType;
