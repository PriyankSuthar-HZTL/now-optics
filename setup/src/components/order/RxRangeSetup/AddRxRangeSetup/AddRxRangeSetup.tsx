import style from "./AddRxRangeSetup.module.scss";
import React, { useEffect, useState } from "react";
import {
  AlertColor,
  Autocomplete,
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
import { useForm } from "react-hook-form";
import { AddRxRangeSetupProps } from "@/types/Permission.types";
import { FormDataRxRangeSetup } from "@/types/order.types";
import {
  DefaultRxRangeFormData,
  RxrangeSetupErrorConstants,
} from "@/constants/order.constants";
import {
  AddNewRxRangeSetup,
  EditRxRangeSetup,
  GetLabDropdownByFilterText,
  GetLabGroupDropdown,
  GetRxiDropdownByFilterText,
  getRxRangeSetupById,
  getRxSelectConfigData,
} from "@/service/orderSetup.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SelectOption } from "@/types/Store.types";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddRxRangeSetup = (props: AddRxRangeSetupProps) => {
  const [labInputValue, setLabInputValue] = useState<string>();
  const [rxiinputValue, setRxiInputValue] = useState<string>();
  const [labGroupSelectOptions, setLabGroupSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [selectedLabGroup, setSelectedLabgroup] = useState("");
  const [labSelectOptions, setLabSelectOptions] = useState<SelectOption[]>([]);
  const [selectedLab, setSelectedLab] = useState<SelectOption>();
  const [rxiSelectOptions, setRxiSelectOptions] = useState<SelectOption[]>([]);
  const [selectedRxi, setSelectedRxi] = useState<SelectOption>();
  const [rxConfigData, setRxConfigData] = useState<Record<string, any>>([]);

  const handleInputChange = (event: any, type: string) => {
    switch (type) {
      case "LabGroupId":
        setSelectedLabgroup(event.target.value);
        break;
    }
  };

  const handleClose = () => {
    props.setModalOpen(false);
    props.setIsEditMode(false);
  };

  const getPrefilledFieldData = async () => {
    const result = await Promise.all([
      GetLabGroupDropdown(),
      getRxSelectConfigData(),
    ]);
    setLabGroupSelectOptions(result[0].data.Result);
    setRxConfigData(
      result[1].data.Result.reduce((obj: any, item: any) => {
        obj[item.ConfigCode] = Number(item.ConfigValue);
        return obj;
      }, {})
    );
  };

  useEffect(() => {
    getPrefilledFieldData();
  }, []);

  const { showSnackBar } = useSnackBar();

  const {
    register,
    handleSubmit,
    formState: { errors },
    clearErrors,
    setValue,
    getValues,
    setError,
  } = useForm<FormDataRxRangeSetup>({
    defaultValues: props.isEditMode
      ? async () => {
          const result = await Promise.all([
            getRxRangeSetupById(props.selectedRxId),
          ]);
          setLabSelectOptions([result[0].data.Result.LabId]);
          setSelectedLab(
            result[0].data.Result.LabId !== null
              ? result[0].data.Result.LabId
              : ""
          );
          setRxiSelectOptions([result[0].data.Result.SpectacleLensDetailId]);
          setSelectedRxi(result[0].data.Result.SpectacleLensDetailId);
          setSelectedLabgroup(
            result[0].data.Result.LabGroupId !== null
              ? result[0].data.Result.LabGroupId
              : ""
          );
          return {
            ...result[0].data.Result,
            LabId: result[0].data.Result.LabId?.Description,
            SpectacleLensDetailId:
              result[0].data.Result.SpectacleLensDetailId?.Description,
          };
        }
      : DefaultRxRangeFormData,
    mode: "onChange",
  });

  const onSubmit = (data: FormDataRxRangeSetup) => {
    if (!data.LabGroupId && !data.LabId) {
      setError("LabGroupId", {
        type: "manual",
      });
      setError("LabId", {
        type: "manual",
      });
      return;
    }
    const postData: FormDataRxRangeSetup = {
      ...data,
      LabId: selectedLab?.Id,
      SpectacleLensDetailId: selectedRxi?.Id,
    };
    if (!props.isEditMode) {
      AddNewRxRangeSetup(postData)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getRxRangeTableData();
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
      EditRxRangeSetup(postData)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getRxRangeTableData();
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

  const handleLabInputChange = (event: any, newInputValue: string) => {
    setLabInputValue(newInputValue);
    if (newInputValue.length >= 3) {
      GetLabDropdownByFilterText(newInputValue)
        .then((response) => {
          if (Array.isArray(response.data.Result.Data)) {
            setLabSelectOptions(response.data.Result.Data);
          } else {
            setLabSelectOptions([]);
          }
        })
        .catch((error) => {});
    }
  };

  const handleRxiInputChange = (event: any, newInputValue: string) => {
    setRxiInputValue(newInputValue);
    if (newInputValue.length >= 3) {
      GetRxiDropdownByFilterText(newInputValue)
        .then((response) => {
          if (Array.isArray(response.data.Result)) {
            setRxiSelectOptions(response.data.Result);
          } else {
            setRxiSelectOptions([]);
          }
        })
        .catch((error) => {});
    }
  };

  const getErrorMessageWithRange = (minRange: number, maxRange: number) => {
    return `Value should be between ${minRange} and ${maxRange}`;
  };

  const blockInvalidChar = (e: any) =>
    ["e", "E", "+"].includes(e.key) && e.preventDefault();

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {props.isEditMode ? "Edit" : "Add"} Rx Range Setup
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
            <Grid item xs={5.5} md={5.5}>
              <Box>
                <InputLabel className={style.inputLabel} htmlFor="LabGroupId">
                  Lab Group
                </InputLabel>
                <Select
                  labelId="bILabGroupId"
                  id="bILabGroupId"
                  {...register("LabGroupId")}
                  className={style.selectInput}
                  data-testid="payment-category-id"
                  displayEmpty
                  size="small"
                  fullWidth
                  onChange={(e) => {
                    handleInputChange(e, "LabGroupId");
                    clearErrors("LabGroupId");
                    clearErrors("LabId");
                  }}
                  value={selectedLabGroup}
                  error={!!errors.LabGroupId}
                >
                  <MenuItem value="" disabled>
                    {" "}
                    <p className={style.disabledMenuItem}>
                      Select lab group
                    </p>{" "}
                  </MenuItem>
                  {labGroupSelectOptions.map((option: SelectOption) => {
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
                {errors.LabGroupId && (
                  <FormHelperText className={style.error}>
                    {RxrangeSetupErrorConstants.ERROR.LAB_GROUP_OR_LAB}
                  </FormHelperText>
                )}
              </Box>
            </Grid>
            <Grid item xs={1} md={1} className={style.orSeparator}>
              OR
            </Grid>
            <Grid item xs={5.5} md={5.5}>
              <Box>
                <InputLabel className={style.inputLabel} htmlFor="LabId">
                  Lab
                </InputLabel>
                <Autocomplete
                  id="bILabId"
                  {...register("LabId")}
                  options={
                    labSelectOptions.length === 0 ? [] : labSelectOptions
                  }
                  getOptionLabel={(option: any) => {
                    return option
                      ? Object.entries(option).length === 0
                        ? ""
                        : option.Description
                      : "";
                  }}
                  inputValue={labInputValue}
                  onInputChange={handleLabInputChange}
                  data-testid="payment-caegory-id"
                  size="small"
                  fullWidth
                  onChange={(e, newValue: any) => {
                    setSelectedLab(newValue);
                    clearErrors("LabId");
                    clearErrors("LabGroupId");
                    setValue("LabId", newValue ? newValue.Id : "");
                  }}
                  value={selectedLab}
                  defaultValue={selectedLab}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      className={style.textField}
                      placeholder="Select lab"
                      error={!!errors.LabId}
                    />
                  )}
                />
              </Box>
            </Grid>
            <Grid item xs={5.5} md={5.5}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="SpectacleLensDetailId"
                >
                  RXI/Lens*
                </InputLabel>
                <Autocomplete
                  id="bISpectacleLensDetailId"
                  {...register("SpectacleLensDetailId", { required: true })}
                  options={
                    rxiSelectOptions.length === 0 ? [] : rxiSelectOptions
                  }
                  getOptionLabel={(option: any) => {
                    return option
                      ? Object.entries(option).length === 0
                        ? ""
                        : option.Description
                      : "";
                  }}
                  inputValue={rxiinputValue}
                  onInputChange={handleRxiInputChange}
                  data-testid="spec-lens-id"
                  size="small"
                  fullWidth
                  onChange={(e, newValue: any) => {
                    setSelectedRxi(newValue);
                    clearErrors("SpectacleLensDetailId");
                    setValue(
                      "SpectacleLensDetailId",
                      newValue ? newValue.Id : ""
                    );
                  }}
                  value={selectedRxi}
                  defaultValue={selectedRxi}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      className={style.textField}
                      placeholder="Select rxi/lens"
                      error={!!errors.SpectacleLensDetailId}
                    />
                  )}
                />
                {errors.SpectacleLensDetailId &&
                  errors.SpectacleLensDetailId.type === "required" && (
                    <FormHelperText className={style.error}>
                      {RxrangeSetupErrorConstants.ERROR.RXI_LENS}
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
          </Grid>
          <>
            <Grid container spacing={1}>
              <Grid item xs={3} md={3}>
                <InputLabel className={style.inputLabel} htmlFor="SphereMin">
                  Sphere Min
                </InputLabel>
                <TextField
                  id="bISphereMin"
                  {...register("SphereMin", {
                    validate: {
                      withinRange: (value: any) =>
                        (rxConfigData.length !== 0 && !value) ||
                        (parseFloat(value) >= rxConfigData?.SphereMin &&
                          parseFloat(value) <= rxConfigData?.SphereMax),
                    },
                  })}
                  type="number"
                  onKeyDown={blockInvalidChar}
                  className={style.textInput}
                  data-testid="sphere-min"
                  error={!!errors.SphereMin}
                  placeholder="Enter the sphere min"
                  fullWidth
                  inputProps={{
                    step: "any",
                  }}
                />
                {errors.SphereMin && (
                  <FormHelperText className={style.error}>
                    {getErrorMessageWithRange(
                      rxConfigData?.SphereMin,
                      rxConfigData?.SphereMax
                    )}
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={3} md={3}>
                <InputLabel className={style.inputLabel} htmlFor="SphereMax">
                  Sphere Max
                </InputLabel>
                <TextField
                  id="bISphereMax"
                  {...register("SphereMax", {
                    validate: {
                      withinRange: (value: any) =>
                        (rxConfigData.length !== 0 && !value) ||
                        (parseFloat(value) >= rxConfigData?.SphereMin &&
                          parseFloat(value) <= rxConfigData?.SphereMax),
                    },
                  })}
                  type="number"
                  onKeyDown={blockInvalidChar}
                  className={style.textInput}
                  data-testid="sphere-max"
                  placeholder="Enter the sphere max"
                  error={!!errors.SphereMax}
                  fullWidth
                  inputProps={{
                    step: "any",
                  }}
                />
                {errors.SphereMax && (
                  <FormHelperText className={style.error}>
                    {getErrorMessageWithRange(
                      rxConfigData?.SphereMin,
                      rxConfigData?.SphereMax
                    )}
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={3} md={3}>
                <InputLabel className={style.inputLabel} htmlFor="CylMin">
                  Cyl Min
                </InputLabel>
                <TextField
                  id="bICylMin"
                  {...register("CylMin", {
                    validate: {
                      withinRange: (value: any) =>
                        (rxConfigData.length !== 0 && !value) ||
                        (parseFloat(value) >= rxConfigData?.CylMin &&
                          parseFloat(value) <= rxConfigData?.CylMax),
                    },
                  })}
                  type="number"
                  onKeyDown={blockInvalidChar}
                  className={style.textInput}
                  data-testid="cyl-min"
                  placeholder="Enter the cyl min"
                  error={!!errors.CylMin}
                  fullWidth
                  inputProps={{
                    step: "any",
                  }}
                />
                {errors.CylMin && (
                  <FormHelperText className={style.error}>
                    {getErrorMessageWithRange(
                      rxConfigData?.CylMin,
                      rxConfigData?.CylMax
                    )}
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={3} md={3}>
                <InputLabel className={style.inputLabel} htmlFor="CylMax">
                  Cyl Max
                </InputLabel>
                <TextField
                  id="bICylMax"
                  {...register("CylMax", {
                    validate: {
                      withinRange: (value: any) =>
                        (rxConfigData.length !== 0 && !value) ||
                        (parseFloat(value) >= rxConfigData?.CylMin &&
                          parseFloat(value) <= rxConfigData?.CylMax),
                    },
                  })}
                  type="number"
                  onKeyDown={blockInvalidChar}
                  className={style.textInput}
                  data-testid="cyl-max"
                  placeholder="Enter the cyl max"
                  error={!!errors.CylMax}
                  fullWidth
                  inputProps={{
                    step: "any",
                  }}
                />
                {errors.CylMax && (
                  <FormHelperText className={style.error}>
                    {getErrorMessageWithRange(
                      rxConfigData?.CylMin,
                      rxConfigData?.CylMax
                    )}
                  </FormHelperText>
                )}
              </Grid>
            </Grid>
            <Grid container spacing={1}>
              <Grid item xs={3} md={3}>
                <InputLabel className={style.inputLabel} htmlFor="AddMin">
                  Add Min
                </InputLabel>
                <TextField
                  id="bIAddMin"
                  type="number"
                  onKeyDown={blockInvalidChar}
                  {...register("AddMin", {
                    validate: {
                      withinRange: (value: any) =>
                        (rxConfigData.length !== 0 && !value) ||
                        (parseFloat(value) >= rxConfigData?.AddMin &&
                          parseFloat(value) <= rxConfigData?.AddMax),
                    },
                  })}
                  className={style.textInput}
                  data-testid="add-min"
                  placeholder="Enter the add min"
                  error={!!errors.AddMin}
                  fullWidth
                  inputProps={{
                    step: "any",
                  }}
                />
                {errors.AddMin && (
                  <FormHelperText className={style.error}>
                    {getErrorMessageWithRange(
                      rxConfigData?.AddMin,
                      rxConfigData?.AddMax
                    )}
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={3} md={3}>
                <InputLabel className={style.inputLabel} htmlFor="AddMax">
                  Add Max
                </InputLabel>
                <TextField
                  id="bIAddMax"
                  type="number"
                  onKeyDown={blockInvalidChar}
                  {...register("AddMax", {
                    validate: {
                      withinRange: (value: any) =>
                        (rxConfigData.length !== 0 && !value) ||
                        (parseFloat(value) >= rxConfigData?.AddMin &&
                          parseFloat(value) <= rxConfigData?.AddMax),
                    },
                  })}
                  className={style.textInput}
                  data-testid="add-max"
                  placeholder="Enter the add max"
                  error={!!errors.AddMax}
                  fullWidth
                  inputProps={{
                    step: "any",
                  }}
                />
                {errors.AddMax && (
                  <FormHelperText className={style.error}>
                    {getErrorMessageWithRange(
                      rxConfigData?.AddMin,
                      rxConfigData?.AddMax
                    )}
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={3} md={3}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="EffectiveDiameterMin"
                >
                  Effective Diameter Min
                </InputLabel>
                <TextField
                  id="bIEffectiveDiameterMin"
                  type="number"
                  onKeyDown={blockInvalidChar}
                  {...register("EffectiveDiameterMin", {
                    validate: {
                      withinRange: (value: any) =>
                        (rxConfigData.length !== 0 && !value) ||
                        (parseFloat(value) >=
                          rxConfigData?.EffectiveDiameterMin &&
                          parseFloat(value) <=
                            rxConfigData?.EffectiveDiameterMax),
                    },
                  })}
                  className={style.textInput}
                  data-testid="effective-diameter-min"
                  placeholder="Enter the effective diameter min"
                  error={!!errors.EffectiveDiameterMin}
                  fullWidth
                  inputProps={{
                    step: "any",
                  }}
                />
                {errors.EffectiveDiameterMin && (
                  <FormHelperText className={style.error}>
                    {getErrorMessageWithRange(
                      rxConfigData?.EffectiveDiameterMin,
                      rxConfigData?.EffectiveDiameterMax
                    )}
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={3} md={3}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="EffectiveDiameterMax"
                >
                  Effective Diameter Max
                </InputLabel>
                <TextField
                  id="bIEffectiveDiameterMax"
                  type="number"
                  onKeyDown={blockInvalidChar}
                  {...register("EffectiveDiameterMax", {
                    validate: {
                      withinRange: (value: any) =>
                        (rxConfigData.length !== 0 && !value) ||
                        (parseFloat(value) >=
                          rxConfigData?.EffectiveDiameterMin &&
                          parseFloat(value) <=
                            rxConfigData?.EffectiveDiameterMax),
                    },
                  })}
                  className={style.textInput}
                  data-testid="effective-diameter-max"
                  placeholder="Enter the effective diameter max"
                  error={!!errors.EffectiveDiameterMax}
                  fullWidth
                  inputProps={{
                    step: "any",
                  }}
                />
                {errors.EffectiveDiameterMax && (
                  <FormHelperText className={style.error}>
                    {getErrorMessageWithRange(
                      rxConfigData?.EffectiveDiameterMin,
                      rxConfigData?.EffectiveDiameterMax
                    )}
                  </FormHelperText>
                )}
              </Grid>
            </Grid>
            <Grid container spacing={1}>
              <Grid item xs={3} md={3}>
                <InputLabel className={style.inputLabel} htmlFor="PrismMin">
                  Prism Min
                </InputLabel>
                <TextField
                  id="bIPrismMin"
                  type="number"
                  onKeyDown={blockInvalidChar}
                  {...register("PrismMin", {
                    validate: {
                      withinRange: (value: any) =>
                        (rxConfigData.length !== 0 && !value) ||
                        (parseFloat(value) >= rxConfigData?.PrismMin &&
                          parseFloat(value) <= rxConfigData?.PrismMax),
                    },
                  })}
                  className={style.textInput}
                  data-testid="prism-min"
                  placeholder="Enter the prism min"
                  error={!!errors.PrismMin}
                  fullWidth
                  inputProps={{
                    step: "any",
                  }}
                />
                {errors.PrismMin && (
                  <FormHelperText className={style.error}>
                    {getErrorMessageWithRange(
                      rxConfigData?.PrismMin,
                      rxConfigData?.PrismMax
                    )}
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={3} md={3}>
                <InputLabel className={style.inputLabel} htmlFor="PrismMax">
                  Prism Max
                </InputLabel>
                <TextField
                  id="bIPrismMax"
                  type="number"
                  onKeyDown={blockInvalidChar}
                  {...register("PrismMax", {
                    validate: {
                      withinRange: (value: any) =>
                        (rxConfigData.length !== 0 && !value) ||
                        (parseFloat(value) >= rxConfigData?.PrismMin &&
                          parseFloat(value) <= rxConfigData?.PrismMax),
                    },
                  })}
                  className={style.textInput}
                  data-testid="prism-max"
                  placeholder="Enter the prism max"
                  error={!!errors.PrismMax}
                  fullWidth
                  inputProps={{
                    step: "any",
                  }}
                />
                {errors.PrismMax && (
                  <FormHelperText className={style.error}>
                    {getErrorMessageWithRange(
                      rxConfigData?.PrismMin,
                      rxConfigData?.PrismMax
                    )}
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={3} md={3}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="SegmentHeightMin"
                >
                  Segment Height Min
                </InputLabel>
                <TextField
                  id="bISegmentHeightMin"
                  type="number"
                  onKeyDown={blockInvalidChar}
                  {...register("SegmentHeightMin", {
                    validate: {
                      withinRange: (value: any) =>
                        (rxConfigData.length !== 0 && !value) ||
                        (parseFloat(value) >= rxConfigData?.SegmentHeightMin &&
                          parseFloat(value) <= rxConfigData?.SegmentHeightMax),
                    },
                  })}
                  className={style.textInput}
                  data-testid="segment-height-min"
                  placeholder="Enter the segment height min"
                  error={!!errors.SegmentHeightMin}
                  fullWidth
                  inputProps={{
                    step: "any",
                  }}
                />
                {errors.SegmentHeightMin && (
                  <FormHelperText className={style.error}>
                    {getErrorMessageWithRange(
                      rxConfigData?.SegmentHeightMin,
                      rxConfigData?.SegmentHeightMax
                    )}
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={3} md={3}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="SegmentHeightMax"
                >
                  Segment Height Max
                </InputLabel>
                <TextField
                  id="bISegmentHeightMax"
                  type="number"
                  onKeyDown={blockInvalidChar}
                  {...register("SegmentHeightMax", {
                    validate: {
                      withinRange: (value: any) =>
                        (rxConfigData.length !== 0 && !value) ||
                        (parseFloat(value) >= rxConfigData?.SegmentHeightMin &&
                          parseFloat(value) <= rxConfigData?.SegmentHeightMax),
                    },
                  })}
                  className={style.textInput}
                  data-testid="segment-height-max"
                  placeholder="Enter the segment height max"
                  error={!!errors.SegmentHeightMax}
                  fullWidth
                  inputProps={{
                    step: "any",
                  }}
                />
                {errors.SegmentHeightMax && (
                  <FormHelperText className={style.error}>
                    {getErrorMessageWithRange(
                      rxConfigData?.SegmentHeightMin,
                      rxConfigData?.SegmentHeightMax
                    )}
                  </FormHelperText>
                )}
              </Grid>
            </Grid>
          </>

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
    </Box>
  );
};

export default AddRxRangeSetup;
