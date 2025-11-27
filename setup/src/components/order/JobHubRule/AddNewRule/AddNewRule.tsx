import style from "./AddNewRule.module.scss";
import React, { useEffect, useState } from "react";
import {
  AlertColor,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { Controller, useForm } from "react-hook-form";
import { AddJobHubRuleProps } from "@/types/Permission.types";
import {
  FormDataJobHubRuleDTO,
  JobHubRuleConditionsTableDataResultDTO,
} from "@/types/order.types";
import {
  DefaultJobHubRuleFormData,
  JobHubRuleConditionsHeader,
  JobHubRuleErrorConstants,
} from "@/constants/order.constants";
import {
  AddNewJobHubRule,
  EditJobHubRule,
  GetLabDropdownByFilterText,
  GetLabTypesDropdown,
  GetLabsDropdown,
  deleteJobHubRuleConditionById,
  getAllJobHubRuleConditionWithGridById,
  getJobHubRuleById,
  getRxSelectConfigData,
} from "@/service/orderSetup.service";
import { SelectOption } from "@/types/Store.types";
import MultiSelect from "@/components/common/multiselect/MultiSelect";
import { getAllMasterLookupByType } from "@root/host/src/service/common.service";
import editIcon from "../../../../../../assets/Images/icons/editIcon.svg";
import deleteIcon from "../../../../../../assets/Images/icons/deleteIcon.svg";
import Image from "next/image";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import AddNewCondition from "../AddNewCondition/AddNewCondition";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;
const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;
const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const CustomTablePagination = dynamic(
  () => import("Host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const AddNewRule = (props: AddJobHubRuleProps) => {
  const [getModalOpen, setModalOpen] = useState(false);
  const [labTypeSelectOptions, setLabTypeSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [conditionTypeSelectOptions, setConditionTypeSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [rxConfigData, setRxConfigData] = useState<Record<string, any>>([]);

  const [labTypeSelectData, setLabTypeSelectData] = useState<SelectOption[]>(
    []
  );
  const [isAllLabTypeSelected, setIsAllLabTypeSelected] = useState(false);
  const [isAllLabSelected, setIsAllLabSelected] = useState(false);
  const [selectedConditionType, setSelectedConditionType] = useState("");
  const [isRxLimitationEnabled, setIsRxLimitationEnabled] =
    useState<boolean>(false);
  const [conditionsList, setConditionsList] = useState<
    JobHubRuleConditionsTableDataResultDTO[]
  >([]);
  const [selectedConditionId, setSelectedConditionId] = useState<number>(0);
  const [conditionDeleteModal, setConditionDeleteModal] =
    useState<boolean>(false);
  const [conditionIsEditMode, setConditionIsEditMode] =
    useState<boolean>(false);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = React.useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("Id");
  const [rowCount, setRowCount] = useState<number>(0);
  const [selectedConditionIndex, setSelectedConditionIndex] =
    useState<number>(0);
  const [labvalueText, setLabValueText] = useState("");
  const [labs, setLabs] = useState<SelectOption[]>([]);
  const [selectLab, setSelectLab] = useState<SelectOption[]>([]);

  const updateLabsDropdown = () => {
    GetLabDropdownByFilterText(labvalueText)
      .then((resp) => {
        setLabs(resp.data.Result.Data);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (labvalueText && labvalueText.length >= 3) {
        updateLabsDropdown();
      }
    }, 1000);
    return () => {
      clearTimeout(timer);
    };
  }, [labvalueText]);

  const handleClose = () => {
    props.setModalOpen(false);
    props.setIsEditMode(false);
  };

  const getDropdownFieldData = async () => {
    if (props.isEditMode) return;
    const result = await Promise.all([
      GetLabTypesDropdown(),
      getAllMasterLookupByType("ConditionType"),
      getRxSelectConfigData(),
    ]);
    setLabTypeSelectOptions(result[0].data.Result);
    setConditionTypeSelectOptions(result[1].data.Result);
    setRxConfigData(result[2].data.Result);
    setRxConfigData(
      result[2].data.Result.reduce((obj: any, item: any) => {
        obj[item.ConfigCode] = Number(item.ConfigValue);
        return obj;
      }, {})
    );
  };
  useEffect(() => {
    getDropdownFieldData();
  }, []);

  const getErrorMessageWithRange = (minRange: number, maxRange: number) => {
    return `Value should be between ${minRange} and ${maxRange}`;
  };

  const { showSnackBar } = useSnackBar();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    clearErrors,
  } = useForm<FormDataJobHubRuleDTO>({
    defaultValues: props.isEditMode
      ? async () => {
          const result = await Promise.all([
            GetLabTypesDropdown(),
            GetLabsDropdown(),
            getAllMasterLookupByType("ConditionType"),
            getRxSelectConfigData(),
            getJobHubRuleById(props.selectedJobHubRuleId),
          ]);
          setSelectedConditionType(result[4].data.Result.ConditionTypeId);
          setIsRxLimitationEnabled(result[4].data.Result.IsRxLimitDefined);
          setLabTypeSelectOptions(result[0].data.Result);
          const SelectedLabTypeOptions = result[0].data.Result.filter(
            (obj: any) =>
              result[4].data.Result.JobHubRuleLabTypeMappings.includes(obj.Id)
          );
          setLabTypeSelectData(SelectedLabTypeOptions);
          setSelectLab(result[4].data.Result.JobHubRuleLabMappings);
          setConditionTypeSelectOptions(result[2].data.Result);
          setRxConfigData(
            result[3].data.Result.reduce((obj: any, item: any) => {
              obj[item.ConfigCode] = Number(item.ConfigValue);
              return obj;
            }, {})
          );
          return result[4].data.Result;
        }
      : DefaultJobHubRuleFormData,
    mode: "onChange",
  });

  const handleConditionDeleteModalOpen = (id: any, index: number) => {
    if (id) {
      setSelectedConditionId(id);
    } else {
      setSelectedConditionIndex(index);
    }
    setConditionDeleteModal(true);
  };

  const getJobHubRuleConditionTableData = () => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    const jobHubRuleId = props.selectedJobHubRuleId;
    getAllJobHubRuleConditionWithGridById(params, jobHubRuleId)
      .then((res) => {
        const data = res?.data?.Result;
        setConditionsList(data?.Results);
        setRowCount(data?.RowCount);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    if (props.isEditMode) {
      getJobHubRuleConditionTableData();
    }
  }, [page, rowsPerPage, order, orderBy]);

  const onSubmit = (data: FormDataJobHubRuleDTO) => {
    const postData = {
      ...data,
      JobHubRuleLabMappings: isAllLabSelected
        ? labs.map((lab) => lab.Id)
        : selectLab.map((lab) => lab.Id),
      JobHubRuleLabTypeMappings: isAllLabTypeSelected
        ? labTypeSelectOptions.map((labType) => labType.Id)
        : labTypeSelectData.map((labType) => labType.Id),
      JobHubRuleConditions: conditionsList,
    };
    if (!props.isEditMode) {
      AddNewJobHubRule(postData)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getJobHubRuleTableData();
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
      EditJobHubRule(postData)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getJobHubRuleTableData();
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

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const deleteJobHubRuleCondition = () => {
    if (selectedConditionId) {
      deleteJobHubRuleConditionById(selectedConditionId)
        .then((res) => {
          const data = res?.data;
          showSnackBar(
            data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          getJobHubRuleConditionTableData();
          setConditionDeleteModal(false);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else if (selectedConditionIndex !== null) {
      conditionsList.splice(selectedConditionIndex, 1);
      setConditionsList([...conditionsList]);
      setConditionDeleteModal(false);
    }
  };

  const blockInvalidChar = (e: any) =>
    ["e", "E", "+"].includes(e.key) && e.preventDefault();

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {props.isEditMode ? "Edit" : "Add"} Job Hub Rule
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
          <Grid container spacing={2}>
            <Grid item xs={12} md={6} xl={6}>
              <Box>
                <InputLabel className={style.inputLabel} htmlFor="Name">
                  Rule Name*
                </InputLabel>
                <TextField
                  variant="outlined"
                  {...register("Name", { required: true })}
                  placeholder="Enter the rule name"
                  className={style.textInput}
                  error={!!errors.Name}
                  fullWidth
                />
                {errors.Name && (
                  <FormHelperText className={style.error}>
                    {JobHubRuleErrorConstants.ERROR.RULE_NAME}
                  </FormHelperText>
                )}
              </Box>
            </Grid>
            <Grid item xs={12} md={6} xl={6}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="ConditionTypeId"
                >
                  Condition Type*
                </InputLabel>
                <Select
                  labelId="bIConditionTypeId"
                  id="bIConditionTypeId"
                  {...register("ConditionTypeId", { required: true })}
                  className={style.selectInput}
                  data-testid="payment-category-id"
                  displayEmpty
                  size="small"
                  fullWidth
                  onChange={(e) => {
                    setSelectedConditionType(e.target.value);
                    clearErrors("ConditionTypeId");
                  }}
                  value={selectedConditionType}
                  error={!!errors.ConditionTypeId}
                >
                  <MenuItem value="" disabled>
                    {" "}
                    <p className={style.disabledMenuItem}>
                      Select the condition type
                    </p>{" "}
                  </MenuItem>
                  {conditionTypeSelectOptions.map((option: SelectOption) => {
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
                {errors.ConditionTypeId &&
                  errors.ConditionTypeId.type === "required" && (
                    <FormHelperText className={style.error}>
                      {JobHubRuleErrorConstants.ERROR.CONDITION_TYPE}
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
            <Grid
              item
              xs={12}
              md={6}
              xl={6}
              className={style.multiselectContainer}
            >
              <Box>
                <MultiSelect
                  label={
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="JobHubRuleLabTypeMappings"
                    >
                      Lab Type
                      <FormControlLabel
                        className={style.checkBoxLabel}
                        control={
                          <Checkbox
                            name="all-lab-type"
                            className={style.checkBox}
                            data-testid="all-lab-type-checkbox"
                            size="small"
                            onChange={(e) => {
                              setLabTypeSelectData([]);
                              setIsAllLabTypeSelected(e.target.checked);
                            }}
                          />
                        }
                        label={
                          <span className={style.checkBoxLabelText}>All</span>
                        }
                      />
                    </InputLabel>
                  }
                  changeHandler={(newValue: any) => {
                    setLabTypeSelectData(newValue);
                  }}
                  list={labTypeSelectOptions}
                  keyName="JobHubRuleLabTypeMappings"
                  value={labTypeSelectData}
                  disabled={isAllLabTypeSelected}
                  placeHolderText="Select the lab types"
                />
              </Box>
            </Grid>
            <Grid
              item
              xs={12}
              md={6}
              xl={6}
              className={style.multiselectContainer}
            >
              <Box>
                <Controller
                  {...register("JobHubRuleLabMappings")}
                  control={control}
                  render={({ field, fieldState }) => (
                    <MultiSelect
                      label={
                        <InputLabel
                          className={style.inputLabel}
                          htmlFor="JobHubRuleLabMappings"
                        >
                          Lab
                          <FormControlLabel
                            className={style.checkBoxLabel}
                            control={
                              <Checkbox
                                name="all-lab-type"
                                className={style.checkBox}
                                data-testid="all-lab-type-checkbox"
                                size="small"
                                disabled={labs.length === 0}
                                onChange={(e) => {
                                  setSelectLab([]);
                                  setIsAllLabSelected(e.target.checked);
                                }}
                              />
                            }
                            label={
                              <span className={style.checkBoxLabelText}>
                                All
                              </span>
                            }
                          />
                        </InputLabel>
                      }
                      placeHolderText={"Select the labs"}
                      changeHandler={(newValue: any) => {
                        setSelectLab(newValue);
                        clearErrors("JobHubRuleLabMappings");
                        setValue("JobHubRuleLabMappings", newValue);
                      }}
                      list={labs}
                      keyName="orderLab"
                      disabled={isAllLabSelected}
                      value={selectLab}
                      onChange={setLabValueText}
                    />
                  )}
                />
              </Box>
            </Grid>
          </Grid>
          <Grid container>
            <Grid item xs={12} md={12}>
              <Box>
                <FormControlLabel
                  className={style.checkBoxLabel}
                  control={
                    <Checkbox
                      className={style.checkBox}
                      data-testid="isRxLimitDefined-checkbox"
                      size="small"
                      {...register("IsRxLimitDefined")}
                      onChange={() =>
                        setIsRxLimitationEnabled((prevState) => !prevState)
                      }
                      checked={isRxLimitationEnabled}
                    />
                  }
                  label={
                    <span className={style.checkBoxLabelText}>
                      Rx Limitation
                    </span>
                  }
                />
              </Box>
            </Grid>
            {isRxLimitationEnabled && (
              <>
                <Grid container spacing={1}>
                  <Grid item xs={3} md={3}>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="SphereMin"
                    >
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
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="SphereMax"
                    >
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
                            (parseFloat(value) >=
                              rxConfigData?.SegmentHeightMin &&
                              parseFloat(value) <=
                                rxConfigData?.SegmentHeightMax),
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
                            (parseFloat(value) >=
                              rxConfigData?.SegmentHeightMin &&
                              parseFloat(value) <=
                                rxConfigData?.SegmentHeightMax),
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
            )}
            <Button
              className={`${style.addConditionBtn} rightAlignedActionBtn`}
              data-testid="add-new-rule-modal-open-button"
              onClick={() => {
                setConditionIsEditMode(false);
                setModalOpen(true);
              }}
            >
              ADD CONDITION
            </Button>
          </Grid>
          <div className="iris_table">
            <TableContainer sx={{ overflow: "auto" }}>
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow>
                    {JobHubRuleConditionsHeader.map((header, index) => (
                      <TableCell key={index} className="tableHeadContent">
                        <div className="textIconWrapper">
                          <div
                            data-testid={`sort-button-${header.id}`}
                            className="tableHeadIcons"
                          >
                            {header.isSort ? (
                              <TableSortLabel
                                active={orderBy === header.id}
                                direction={
                                  orderBy === header.id ? order : "asc"
                                }
                              >
                                <span className="tableHeadText">
                                  {header.name}
                                </span>
                              </TableSortLabel>
                            ) : (
                              <span className="tableHeadText">
                                {header.name}
                              </span>
                            )}
                          </div>
                        </div>
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {conditionsList.length === 0 && (
                    <LoadingScreen screenType={NO_RECORD_FOUND} />
                  )}
                  {conditionsList.length !== 0 &&
                    conditionsList.map((row, index) => {
                      return (
                        <TableRow
                          data-testid="user-setup-user-table-rows"
                          key={index}
                        >
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-first-name`}
                          >
                            {`${row?.EntityName} ${row?.FieldName}`}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-last-name`}
                          >
                            {row?.OperatorType || row?.OperatorTypeId}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`table-cell-last-name`}
                          >
                            {row?.Value}
                          </TableCell>

                          <TableCell
                            className="tableRowContent"
                            id={style.actionBtnContainer}
                          >
                            <>
                              <Tooltip title="Edit" placement="top">
                                <Image
                                  src={editIcon}
                                  height={20}
                                  width={20}
                                  alt="edit icon"
                                  data-testid={"edit-button"}
                                  onClick={() => {
                                    setModalOpen(true);
                                    setConditionIsEditMode(true);
                                    setSelectedConditionId(row?.Id);
                                    setSelectedConditionIndex(index);
                                  }}
                                />
                              </Tooltip>
                              <Tooltip title="Delete" placement="top">
                                <Image
                                  src={deleteIcon}
                                  height={20}
                                  width={20}
                                  alt="delete icon"
                                  data-testid={"delete-button"}
                                  onClick={() => {
                                    handleConditionDeleteModalOpen(
                                      row?.Id,
                                      index
                                    );
                                  }}
                                />
                              </Tooltip>
                            </>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                </TableBody>
              </Table>
            </TableContainer>
            <CustomTablePagination
              dataCount={rowCount}
              page={page}
              setPage={setPage}
              setRowsPerPage={rowsPerPageChange}
              rowsPerPage={rowsPerPage}
            />
          </div>
        </Box>
        {conditionDeleteModal && (
          <ConfirmationModal
            content="Are you sure you want to delete this condition?"
            open={conditionDeleteModal}
            handleClose={() => {
              setConditionDeleteModal(false);
              setSelectedConditionId(0);
            }}
            performAction={deleteJobHubRuleCondition}
            Id={selectedConditionId && (selectedConditionId as number)}
            btnOneText="CANCEL"
            btnTwoText="DELETE"
          />
        )}
        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`${style.updateBtn} rightAlignedActionBtn`}
        >
          {props.isEditMode ? "UPDATE" : "ADD"}
        </Button>
      </Box>
      <PrimaryModal
        modalOpen={getModalOpen}
        setModalOpen={setModalOpen}
        modalInner={
          <AddNewCondition
            setModalOpen={setModalOpen}
            setConditionIsEditMode={setConditionIsEditMode}
            conditionIsEditMode={conditionIsEditMode}
            selectedConditionId={selectedConditionId}
            selectedConditionIndex={selectedConditionIndex}
            conditionsList={conditionsList}
            setConditionsList={setConditionsList}
            isEditJobHubRuleMode={props.isEditMode}
            jobHubRuleId={props.selectedJobHubRuleId}
            getJobHubRuleConditionTableData={getJobHubRuleConditionTableData}
          />
        }
        cstmStyle={"addConditionJobHubRuleModal"}
      />
    </Box>
  );
};

export default AddNewRule;
