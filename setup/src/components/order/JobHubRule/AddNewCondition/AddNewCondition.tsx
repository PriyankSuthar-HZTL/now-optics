import Box from "@mui/material/Box";
import React, { useEffect, useState } from "react";
import style from "./AddNewCondition.module.scss";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

import { IconDTO } from "../../../../../../host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { AddConditionJobHubRuleProps } from "@/types/Permission.types";
import Grid from "@mui/material/Grid";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import { SelectOption } from "@/types/userSetup.types";
import { getAllMasterLookupByType } from "@root/host/src/service/common.service";
import { FormDataJobHubRuleConditionsDTO } from "@/types/order.types";
import { useForm } from "react-hook-form";
import {
  DefaultJobHubRuleConditionFormData,
  JobHubRuleConditionErrorConstants,
} from "@/constants/order.constants";
import { AlertColor, FormHelperText, TextField } from "@mui/material";
import {
  AddNewJobHubRuleCondition,
  EditJobHubRuleCondition,
  getJobHubRuleConditionById,
  getSourceTableDropdownData,
  getValueDropdownByTableIdAndColumnName,
} from "@/service/orderSetup.service";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

export default function AddNewCondition(props: AddConditionJobHubRuleProps) {
  const [operatorSelectOptions, setOperatorSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [sourceTableSelectOptions, setSourceTableSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [fieldNameData, setFieldNameData] = useState([]);
  const [fieldNameSelectOptions, setFieldNameSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [valueSelectOptions, setValueSelectOptions] = useState<SelectOption[]>(
    []
  );
  const [sourceTableData, setSourceTableData] = useState([]);
  const handleClose = () => props.setModalOpen(false);

  const [selectedEntityName, setSelectedEntityName] = useState("");
  const [selectedFieldName, setSelectedFieldName] = useState("");
  const [selectedOperator, setSelectedOperator] = useState("");
  const [selectedValue, setSelectedValue] = useState("");
  const [isValueFieldDropdown, setIsValueFieldDropdown] =
    useState<boolean>(false);

  const getDropdownFieldData = async () => {
    const result = await Promise.all([
      getAllMasterLookupByType("Operator"),
      getSourceTableDropdownData(),
    ]);
    setOperatorSelectOptions(result[0].data.Result);
    setSourceTableSelectOptions(
      createSourceTableSelectOptions(result[1].data.Result)
    );
    setSourceTableData(result[1].data.Result);
  };

  const createSourceTableSelectOptions = (optionData: []) => {
    const modifiedOptions: SelectOption[] = [];
    optionData.forEach((option: any) => {
      modifiedOptions.push({
        Id: option.TableId,
        Code: option.TableName,
        Description: option.TableName,
      });
    });
    return modifiedOptions;
  };

  useEffect(() => {
    getDropdownFieldData();
  }, []);

  const getOperatorName = (OperatorTypeId: number) => {
    const operator = operatorSelectOptions.find(
      (op) => op.Id === OperatorTypeId
    );
    return operator?.Description || "";
  };

  const { showSnackBar } = useSnackBar();

  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    formState: { errors },
  } = useForm<FormDataJobHubRuleConditionsDTO>({
    defaultValues:
      props.conditionIsEditMode && props.isEditJobHubRuleMode
        ? async () => {
            const result = await Promise.all([
              getJobHubRuleConditionById(props.selectedConditionId),
              getSourceTableDropdownData(),
            ]);

            const fieldNameSelectOptions: any = result[1].data.Result.find(
              (option: any) =>
                option.TableName === result[0].data.Result.EntityName
            );
            if (fieldNameSelectOptions) {
              setFieldNameData(fieldNameSelectOptions.FieldName);
              setFieldNameSelectOptions(
                createFieldNameSelectOptions(fieldNameSelectOptions.FieldName)
              );
            }

            const fieldData: any = fieldNameSelectOptions.FieldName.find(
              (option: any) => option.Name === result[0].data.Result.FieldName
            );
            if (fieldData && fieldData.IsLookup) {
              setIsValueFieldDropdown(fieldData.IsLookup);
              const tableData: any = result[1].data.Result.find(
                (option: any) =>
                  option.TableName === result[0].data.Result.EntityName
              );
              const valueResult = await Promise.all([
                getValueDropdownByTableIdAndColumnName(
                  tableData.TableId,
                  result[0].data.Result.FieldName
                ),
              ]);
              setValueSelectOptions(valueResult[0].data.Result);
            } else {
              setIsValueFieldDropdown(false);
            }

            setSelectedEntityName(result[0].data.Result.EntityName);
            setSelectedFieldName(result[0].data.Result.FieldName);
            setSelectedOperator(result[0].data.Result.OperatorTypeId);
            setSelectedValue(result[0].data.Result.Value);
            return result[0].data.Result;
          }
        : props.conditionIsEditMode &&
          props.selectedConditionIndex !== null &&
          props.isEditJobHubRuleMode === false
        ? async () => {
            const defaultCondition =
              props.conditionsList[props.selectedConditionIndex];
            const result = await Promise.all([getSourceTableDropdownData()]);

            const fieldNameSelectOptions: any = result[0].data.Result.find(
              (option: any) => option.TableName === defaultCondition.EntityName
            );
            if (fieldNameSelectOptions) {
              setFieldNameData(fieldNameSelectOptions.FieldName);
              setFieldNameSelectOptions(
                createFieldNameSelectOptions(fieldNameSelectOptions.FieldName)
              );
            }

            const fieldData: any = fieldNameSelectOptions.FieldName.find(
              (option: any) => option.Name === defaultCondition.FieldName
            );
            if (fieldData && fieldData.IsLookup) {
              setIsValueFieldDropdown(fieldData.IsLookup);
              const tableData: any = result[0].data.Result.find(
                (option: any) =>
                  option.TableName === defaultCondition.EntityName
              );
              const valueResult = await Promise.all([
                getValueDropdownByTableIdAndColumnName(
                  tableData.TableId,
                  defaultCondition.FieldName
                ),
              ]);
              setValueSelectOptions(valueResult[0].data.Result);
            } else {
              setIsValueFieldDropdown(false);
            }

            setSelectedEntityName(defaultCondition.EntityName);
            setSelectedFieldName(defaultCondition.FieldName);
            setSelectedOperator(defaultCondition.OperatorTypeId);
            setSelectedValue(defaultCondition.Value);
            return defaultCondition;
          }
        : DefaultJobHubRuleConditionFormData,
    mode: "onChange",
  });

  const onSubmit = (data: FormDataJobHubRuleConditionsDTO) => {
    const postdata = {
      ...data,
      JobHubRuleId: props.jobHubRuleId,
    };
    if (!props.conditionIsEditMode) {
      if (props.isEditJobHubRuleMode) {
        AddNewJobHubRuleCondition(postdata)
          .then((res: any) => {
            showSnackBar(
              res?.data?.SuccessMessage,
              SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
            );
            props.setModalOpen(false);
            props.getJobHubRuleConditionTableData();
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
        const modifiedData = {
          ...data,
          JobHubRuleId: props.jobHubRuleId,
          OperatorType: getOperatorName(data.OperatorTypeId as number),
        };
        props.setConditionsList([...props.conditionsList, modifiedData]);
      }
    } else {
      if (props.isEditJobHubRuleMode) {
        EditJobHubRuleCondition(postdata)
          .then((res: any) => {
            showSnackBar(
              res?.data?.SuccessMessage,
              SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
            );
            props.setModalOpen(false);
            props.getJobHubRuleConditionTableData();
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
        const modifiedData = {
          ...data,
          OperatorType: getOperatorName(data.OperatorTypeId as number),
        };
        props.setConditionsList(
          props.conditionsList.map((condition: any, index: number) => {
            if (index === props.selectedConditionIndex) {
              return modifiedData;
            }
            return condition;
          })
        );
      }
    }

    handleClose();
  };

  const createFieldNameSelectOptions = (arr: any) => {
    return arr.map((option: any, index: number) => {
      return {
        Id: index,
        Code: option.Name,
        Description: option.Name,
      };
    });
  };

  const getValueDropdownData = async (columnName: string) => {
    const tableData: any = sourceTableData.find(
      (option: any) => option.TableName === selectedEntityName
    );
    const result = await Promise.all([
      getValueDropdownByTableIdAndColumnName(tableData.TableId, columnName),
    ]);
    setValueSelectOptions(result[0].data.Result);
  };

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {props.conditionIsEditMode ? "Edit" : "Add"} Condition
        </Typography>
        <Button
          className={style.crossBtn}
          data-testid="add-user-role-modal-close-button"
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
        className={style.formContainer}
        component="form"
        onSubmit={handleSubmit(onSubmit)}
      >
        <Box className={style.formGroup}>
          <Grid container>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel className={style.inputLabel} htmlFor="EntityName">
                  Source Table*
                </InputLabel>
                <Select
                  labelId="bIentityName"
                  id="bIentityName"
                  {...register("EntityName", { required: true })}
                  className={style.selectInput}
                  data-testid="EntityName-id"
                  displayEmpty
                  size="small"
                  fullWidth
                  onChange={(e) => {
                    setSelectedEntityName(e.target.value);
                    setValue("FieldName", "");
                    const fieldNameSelectOptions: any = sourceTableData.find(
                      (option: any) => option.TableName === e.target.value
                    );
                    if (fieldNameSelectOptions) {
                      setFieldNameData(fieldNameSelectOptions.FieldName);
                      setFieldNameSelectOptions(
                        createFieldNameSelectOptions(
                          fieldNameSelectOptions.FieldName
                        )
                      );
                    }
                  }}
                  value={selectedEntityName}
                  error={!!errors.EntityName}
                >
                  <MenuItem value="" disabled>
                    {" "}
                    <p className={style.disabledMenuItem}>
                      Select the source table
                    </p>{" "}
                  </MenuItem>
                  {sourceTableSelectOptions.map((option: SelectOption) => {
                    return (
                      <MenuItem
                        value={option.Description}
                        key={option.Id}
                        className={style.menuItem}
                      >
                        {option.Description}
                      </MenuItem>
                    );
                  })}
                </Select>
                {errors.EntityName && errors.EntityName.type === "required" && (
                  <FormHelperText className={style.error}>
                    {JobHubRuleConditionErrorConstants.ERROR.ENTITY_NAME}
                  </FormHelperText>
                )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel className={style.inputLabel} htmlFor="FieldName">
                  Field Name*
                </InputLabel>
                <Select
                  labelId="bIfieldName"
                  id="bIfieldName"
                  {...register("FieldName", { required: true })}
                  className={style.selectInput}
                  data-testid="FieldName-id"
                  displayEmpty
                  size="small"
                  fullWidth
                  onChange={(e) => {
                    setSelectedFieldName(e.target.value);
                    setValue("Value", "");
                    setSelectedValue("");
                    const fieldData: any = fieldNameData.find(
                      (option: any) => option.Name === e.target.value
                    );
                    if (fieldData && fieldData.IsLookup) {
                      setIsValueFieldDropdown(fieldData.IsLookup);
                      getValueDropdownData(e.target.value);
                    } else {
                      setIsValueFieldDropdown(false);
                    }
                  }}
                  value={selectedFieldName}
                  error={!!errors.FieldName}
                >
                  <MenuItem value="" disabled>
                    {" "}
                    <p className={style.disabledMenuItem}>
                      Select the field name
                    </p>{" "}
                  </MenuItem>
                  {fieldNameSelectOptions.map((option: SelectOption) => {
                    return (
                      <MenuItem
                        value={option.Description}
                        key={option.Id}
                        className={style.menuItem}
                      >
                        {option.Description}
                      </MenuItem>
                    );
                  })}
                </Select>
                {errors.FieldName && errors.FieldName.type === "required" && (
                  <FormHelperText className={style.error}>
                    {JobHubRuleConditionErrorConstants.ERROR.FIELD_NAME}
                  </FormHelperText>
                )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="OperatorTypeId"
                >
                  Operator*
                </InputLabel>
                <Select
                  labelId="bIoperatorTypeId"
                  id="bIoperatorTypeId"
                  {...register("OperatorTypeId", { required: true })}
                  className={style.selectInput}
                  data-testid="operatorType-id"
                  displayEmpty
                  size="small"
                  fullWidth
                  onChange={(e) => setSelectedOperator(e.target.value)}
                  value={selectedOperator}
                  error={!!errors.OperatorTypeId}
                >
                  <MenuItem value="" disabled>
                    {" "}
                    <p className={style.disabledMenuItem}>
                      Select the operator
                    </p>{" "}
                  </MenuItem>
                  {operatorSelectOptions.map((option: SelectOption) => {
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
                {errors.OperatorTypeId &&
                  errors.OperatorTypeId.type === "required" && (
                    <FormHelperText className={style.error}>
                      {JobHubRuleConditionErrorConstants.ERROR.OPERATOR}
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
            {isValueFieldDropdown && (
              <Grid item xs={12} md={12}>
                <Box>
                  <InputLabel className={style.inputLabel} htmlFor="value">
                    Value*
                  </InputLabel>
                  <Select
                    labelId="bIvalue"
                    id="bIvalue"
                    {...register("Value", { required: true })}
                    className={style.selectInput}
                    data-testid="value-id"
                    displayEmpty
                    size="small"
                    fullWidth
                    onChange={(e) => setSelectedValue(e.target.value)}
                    value={selectedValue}
                    error={!!errors.Value}
                  >
                    <MenuItem value="" disabled>
                      {" "}
                      <p className={style.disabledMenuItem}>
                        Select the value
                      </p>{" "}
                    </MenuItem>
                    {valueSelectOptions.map((option: SelectOption) => {
                      return (
                        <MenuItem
                          value={option.Description}
                          key={option.Id}
                          className={style.menuItem}
                        >
                          {option.Description}
                        </MenuItem>
                      );
                    })}
                  </Select>
                  {errors.Value && errors.Value.type === "required" && (
                    <FormHelperText className={style.error}>
                      {JobHubRuleConditionErrorConstants.ERROR.VALUE_DROPDOWN}
                    </FormHelperText>
                  )}
                </Box>
              </Grid>
            )}
            {!isValueFieldDropdown && (
              <Grid item xs={12} md={12}>
                <Box>
                  <InputLabel className={style.inputLabel} htmlFor="Value">
                    Value*
                  </InputLabel>
                  <TextField
                    id="bIvalue"
                    {...register("Value", { required: true })}
                    className={style.textInput}
                    data-testid="value"
                    placeholder="Enter the value"
                    error={!!errors.Value}
                    fullWidth
                  />
                  {errors.Value && errors.Value.type === "required" && (
                    <FormHelperText className={style.error}>
                      {JobHubRuleConditionErrorConstants.ERROR.VALUE_INPUT}
                    </FormHelperText>
                  )}
                </Box>
              </Grid>
            )}

            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel className={style.inputLabel} htmlFor="Remark">
                  Remark
                </InputLabel>
                <TextField
                  id="bIremark"
                  {...register("Remark")}
                  className={style.textInput}
                  data-testid="segment-height-max"
                  placeholder="Enter the Remark"
                  error={!!errors.Remark}
                  fullWidth
                />
              </Box>
            </Grid>
          </Grid>
          <Button
            type="submit"
            className={`${style.updateBtn} rightAlignedActionBtn`}
            data-testid="save-rule-modal-open-button"
          >
            {props.conditionIsEditMode ? "UPDATE" : "ADD"}
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
