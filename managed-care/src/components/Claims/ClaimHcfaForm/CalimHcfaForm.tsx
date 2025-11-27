import {
  Box,
  Button,
  InputLabel,
  TextField,
  Grid,
  Typography,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Select,
  MenuItem,
} from "@mui/material";
import style from "./ClaimHcfaForm.module.scss";
import { ChangeEvent, useEffect, useState } from "react";
import { useSnackBar } from "../../../contexts/Snackbar/SnackbarContext";
import {
  DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
} from "../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import {
  GetClaimHcfaData,
  UpdateClaimHcfaData,
} from "../../../service/claims.service";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import {
  calimHcfaFormBox32FieldData,
  calimHcfaFormBox33FieldData,
  claimHcfaFormBox24TableFieldsData,
  editHcfaFormFieldsData,
} from "../../../constants/claims.constants";
import {
  ClaimHcfaFormData,
  ClaimHcfaFormFields,
} from "../../../types/claims.types";
import dayjs from "dayjs";
import { ZipCodeMask } from "@/components/ZipCodeMask/ZipCodeMask";
import { formatPhoneNumber } from "@root/host/src/utils/common.utils";
import { SelectOption } from "@/types/common.types";
import { GetAllRelationshipsTypes } from "@root/host/src/service/common.service";

const ClaimHcfaForm = ({ claimId }: { claimId: number }) => {
  const { showSnackBar } = useSnackBar();
  const [updateButtonDisabled, setUpdateButtonDisabled] = useState(false);
  const [relationTypesOptions, setRelationTypesOptions] = useState<
    SelectOption[]
  >([
    {
      Id: 0,
      Code: "Self",
      Description: "Self",
    },
  ]);
  const [formValues, setFormValues] = useState<ClaimHcfaFormData | null>(null);
  const [
    maskedBox32ServiceFacilityLocCityStateZip,
    setMaskedBox32ServiceFacilityLocCityStateZip,
  ] = useState<string>("");
  const [
    maskedBox33BillingProviderCityStateZip,
    setMaskedBox33BillingProviderCityStateZip,
  ] = useState<string>("");

  const [formattedMobileNumber, setFormattedMobileNumber] = useState("");
  const getClaimHcfaData = async (claimId: number) => {
    GetClaimHcfaData(claimId)
      .then((res) => {
        const fileDetails = res?.data?.Result;
        setFormValues(fileDetails);
        setMaskedBox32ServiceFacilityLocCityStateZip(
          fileDetails?.Box32ServiceFacilityLocCityStateZip
        );
        setMaskedBox33BillingProviderCityStateZip(
          fileDetails?.Box33BillingProviderCityStateZip
        );
        setFormattedMobileNumber(
          formatPhoneNumber(fileDetails?.Box33BillingProviderPhoneNo, false)
        );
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

  const getAllRelationshipsForPatient = async () => {
    await GetAllRelationshipsTypes()
      .then((res) => {
        setRelationTypesOptions([
          ...relationTypesOptions,
          ...res?.data?.Result.map(
            (item: { Id: number; Code: string; Description: string }) => {
              return {
                Id: item.Id,
                Code: item.Code,
                Description: item.Description,
              };
            }
          ),
        ]);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleTextFieldChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = event.target;

    if (name === "Box32ServiceFacilityLocCityStateZip") {
      const unMaskedValue = value.replace("-", "");
      setMaskedBox32ServiceFacilityLocCityStateZip(unMaskedValue);

      setFormValues({
        ...formValues,
        [name]: unMaskedValue,
      } as ClaimHcfaFormData);
    } else if (name === "Box33BillingProviderCityStateZip") {
      const unMaskedValue = value.replace("-", "");
      setMaskedBox33BillingProviderCityStateZip(unMaskedValue);

      setFormValues({
        ...formValues,
        [name]: unMaskedValue,
      } as ClaimHcfaFormData);
    } else if (name == "Box33BillingProviderPhoneNo") {
      setFormattedMobileNumber(formatPhoneNumber(value, true));
      const cleanedInput = value.replace(/\D/g, "");
      setFormValues({
        ...formValues,
        [name]: cleanedInput,
      } as ClaimHcfaFormData);
      return;
    } else {
      setFormValues({
        ...formValues,
        [name]: value,
      } as ClaimHcfaFormData);
    }

    setFormValues({
      ...formValues,
      [name]: value,
    } as ClaimHcfaFormData);
  };

  const handleSelectChange = (
    dataKey: string,
    event: React.ChangeEvent<{ value: string }>
  ) => {
    const { value } = event.target;
    setFormValues({
      ...formValues,
      [dataKey]: event.target.value as string,
    } as ClaimHcfaFormData);
  };

  const handleBox24TextFieldChange = (
    rowId: number,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = event.target;
    let updatedBillingClaimHCFAProcedures =
      formValues?.BillingClaimHCFAProcedures.map((item) => {
        if (item.Id === rowId) {
          return {
            ...item,
            [name]: value,
          };
        }
        return item;
      });

    const updatedBox28TotalCharge = updatedBillingClaimHCFAProcedures?.reduce(
      (acc, item) => {
        if (item?.Box24fCharges) {
          return Number(acc) + Number(item?.Box24fCharges);
        }
        return acc + 0;
      },
      0
    );

    setFormValues({
      ...formValues,
      Box28TotalCharge:
        name === "Box24fCharges"
          ? Number(updatedBox28TotalCharge)?.toFixed(2)
          : formValues?.Box28TotalCharge,
      BillingClaimHCFAProcedures: updatedBillingClaimHCFAProcedures,
    } as ClaimHcfaFormData);
  };

  const updateClaimHcfaData = async (data: ClaimHcfaFormData) => {
    setUpdateButtonDisabled(true);
    UpdateClaimHcfaData(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setUpdateButtonDisabled(false);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setUpdateButtonDisabled(false);
      });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    updateClaimHcfaData({
      ...formValues,
      Box3PatientDob: formValues?.Box3PatientDob
        ? dayjs(formValues.Box3PatientDob).format(DATE_FORMAT)
        : null,
      Box11aInsuredDob: formValues?.Box11aInsuredDob
        ? dayjs(formValues.Box11aInsuredDob).format(DATE_FORMAT)
        : null,
      BillingClaimHCFAProcedures: formValues?.BillingClaimHCFAProcedures.map(
        (item) => {
          return {
            ...item,
            Box24aDosFromDateString: item?.Box24aDosFromDateString
              ? dayjs(item.Box24aDosFromDateString).format(DATE_FORMAT)
              : null,
            Box24aDosToDateString: item?.Box24aDosToDateString
              ? dayjs(item.Box24aDosToDateString).format(DATE_FORMAT)
              : null,
          };
        }
      ),
    } as ClaimHcfaFormData);
  };

  useEffect(() => {
    getClaimHcfaData(claimId);
    getAllRelationshipsForPatient();
  }, []);

  return (
    <Box className={style.formWrapper}>
      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
        data-testid="claim-hcfa-form"
      >
        <Box className={style.formGroup}>
          <Box className={style.formFieldColBoxContainer}>
            <Typography
              className={style.boxContainerHeading}
              variant="h6"
              component="h3"
            >
              Edit HCFA Form
            </Typography>
            <Grid container spacing={2}>
              {editHcfaFormFieldsData.map((item: ClaimHcfaFormFields) => {
                return (
                  <Grid item xs={12} sm={6} key={item.dataKey}>
                    <Box className={style.formItem}>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor={item.dataKey}
                      >
                        {item.label}
                      </InputLabel>
                      {item.inputType === "TEXT" ? (
                        <TextField
                          className={style.textField}
                          id={item.dataKey}
                          name={item.dataKey}
                          type="text"
                          value={
                            formValues &&
                            formValues[item.dataKey as keyof typeof formValues]
                          }
                          onChange={handleTextFieldChange}
                          data-testid={item.dataKey}
                        />
                      ) : null}
                      {item.inputType === "SELECT" &&
                      item.dataKey === "Box6PatientRelationToInsured" ? (
                        <Select
                          id={item.dataKey}
                          name={item.dataKey}
                          value={
                            formValues &&
                            (formValues[
                              item.dataKey as keyof typeof formValues
                            ] as string)
                          }
                          onChange={(e) => {
                            handleSelectChange(
                              item.dataKey,
                              e as React.ChangeEvent<{ value: string }>
                            );
                          }}
                          placeholder={"Select"}
                          className={style.selectInput}
                          data-testid="add-remark-new-status-select"
                          displayEmpty
                        >
                          {relationTypesOptions.map((option: SelectOption) => {
                            return (
                              <MenuItem value={option.Code} key={option.Code}>
                                {option.Code}
                              </MenuItem>
                            );
                          })}
                        </Select>
                      ) : null}
                      {item.inputType === "DATE" ? (
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                          <DesktopDatePicker
                            className={`${style.textField} ${style.datePicker}`}
                            value={
                              formValues &&
                              formValues[
                                item.dataKey as keyof typeof formValues
                              ]
                                ? dayjs(
                                    new Date(
                                      formValues[
                                        item.dataKey as keyof typeof formValues
                                      ] as string
                                    )
                                  )
                                : null
                            }
                            onChange={(newValue) =>
                              setFormValues({
                                ...formValues,
                                [item.dataKey]: newValue,
                              } as ClaimHcfaFormData)
                            }
                            slotProps={{
                              textField: {
                                inputProps: {
                                  "data-testid": item.dataKey,
                                },
                              },
                            }}
                          />
                        </LocalizationProvider>
                      ) : null}
                    </Box>
                  </Grid>
                );
              })}
            </Grid>
          </Box>

          <Box className={style.formFieldColBoxContainer}>
            <Typography
              className={style.boxContainerHeading}
              variant="h6"
              component="h3"
            >
              Box 24
            </Typography>
            <div className="iris_table">
              <TableContainer sx={{ overflow: "auto" }}>
                <Table sx={{ minWidth: 500 }}>
                  <TableHead>
                    <TableRow>
                      {claimHcfaFormBox24TableFieldsData.map(
                        (item: ClaimHcfaFormFields) => (
                          <TableCell
                            className="tableHeadContent"
                            key={item.dataKey}
                          >
                            <div
                              className="textIconWrapper"
                              style={{
                                ...(item?.minWidth
                                  ? { minWidth: `${item?.minWidth}px` }
                                  : {}),
                              }}
                            >
                              <span className="tableHeadText">
                                {item.label}
                              </span>
                            </div>
                          </TableCell>
                        )
                      )}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {formValues?.BillingClaimHCFAProcedures.sort(
                      (row1, row2) => {
                        return row1?.SequenceNumber - row2?.SequenceNumber;
                      }
                    ).map((row, rowIndex: number) => {
                      return (
                        <TableRow key={row.Id}>
                          {claimHcfaFormBox24TableFieldsData.map(
                            (item: ClaimHcfaFormFields) => (
                              <TableCell
                                className="tableRowContent"
                                key={item.dataKey}
                              >
                                {item.inputType === "TEXT" ? (
                                  <Box className={style.formItem}>
                                    <TextField
                                      className={style.textField}
                                      id={item.dataKey}
                                      name={item.dataKey}
                                      type="text"
                                      value={
                                        row &&
                                        row[item.dataKey as keyof typeof row]
                                      }
                                      onChange={(e) =>
                                        handleBox24TextFieldChange(
                                          row.Id,
                                          e as ChangeEvent<HTMLInputElement>
                                        )
                                      }
                                      data-testid={item.dataKey}
                                    />
                                  </Box>
                                ) : null}
                                {item.inputType === "NUMBER" ? (
                                  <Box className={style.formItem}>
                                    <TextField
                                      className={style.textField}
                                      id={item.dataKey}
                                      name={item.dataKey}
                                      type="text"
                                      inputProps={{
                                        pattern: "[0-9]*[.]?[0-9]+",
                                      }}
                                      onInput={(
                                        e: React.ChangeEvent<HTMLInputElement>
                                      ) => {
                                        e.target.value = e.target.value.replace(
                                          /[^0-9.]/g,
                                          ""
                                        );
                                      }}
                                      value={
                                        row &&
                                        row[item.dataKey as keyof typeof row]
                                      }
                                      onChange={(e) =>
                                        handleBox24TextFieldChange(
                                          row.Id,
                                          e as ChangeEvent<HTMLInputElement>
                                        )
                                      }
                                      data-testid={item.dataKey}
                                    />
                                  </Box>
                                ) : null}
                                {item.inputType === "DATE" ? (
                                  <Box className={style.formItem}>
                                    <LocalizationProvider
                                      dateAdapter={AdapterDayjs}
                                    >
                                      <DesktopDatePicker
                                        className={`${style.textField} ${style.datePicker}`}
                                        value={
                                          row[item.dataKey as keyof typeof row]
                                            ? dayjs(
                                                new Date(
                                                  row &&
                                                    (row[
                                                      item.dataKey as keyof typeof row
                                                    ] as string)
                                                )
                                              )
                                            : null
                                        }
                                        onChange={(newValue) => {
                                          setFormValues({
                                            ...formValues,
                                            BillingClaimHCFAProcedures: [
                                              ...formValues?.BillingClaimHCFAProcedures.map(
                                                (procedureItem) => {
                                                  if (
                                                    procedureItem.Id ===
                                                      row.Id &&
                                                    newValue
                                                  ) {
                                                    return {
                                                      ...procedureItem,
                                                      [item.dataKey]: newValue,
                                                    };
                                                  }
                                                  return procedureItem;
                                                }
                                              ),
                                            ],
                                          } as ClaimHcfaFormData);
                                        }}
                                        slotProps={{
                                          textField: {
                                            inputProps: {
                                              "data-testid": item.dataKey,
                                            },
                                          },
                                        }}
                                      />
                                    </LocalizationProvider>
                                  </Box>
                                ) : null}
                              </TableCell>
                            )
                          )}
                        </TableRow>
                      );
                    })}

                    <TableRow>
                      <TableCell className="tableRowContent" colSpan={10}>
                        {`(Box 28 & Box 29)`}
                      </TableCell>
                      <TableCell className="tableRowContent" colSpan={2}>
                        {`$Total Charge (Box28)`}
                      </TableCell>
                      <TableCell className="tableRowContent" colSpan={2}>
                        {`$Amount Paid (Box29)`}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell
                        className="tableRowContent"
                        colSpan={10}
                      ></TableCell>
                      <TableCell className="tableRowContent" colSpan={2}>
                        <Box className={style.formItem}>
                          <TextField
                            className={style.textField}
                            id="Box28TotalCharge"
                            name="Box28TotalCharge"
                            type="text"
                            inputProps={{
                              pattern: "[0-9]*[.]?[0-9]+",
                            }}
                            onInput={(
                              e: React.ChangeEvent<HTMLInputElement>
                            ) => {
                              e.target.value = e.target.value.replace(
                                /[^0-9.]/g,
                                ""
                              );
                            }}
                            value={formValues && formValues.Box28TotalCharge}
                            onChange={handleTextFieldChange}
                            data-testid="Box28TotalCharge"
                            disabled
                          />
                        </Box>
                      </TableCell>
                      <TableCell className="tableRowContent" colSpan={2}>
                        <Box className={style.formItem}>
                          <TextField
                            className={style.textField}
                            id="Box29AmountPaid"
                            name="Box29AmountPaid"
                            type="text"
                            inputProps={{
                              pattern: "[0-9]*",
                            }}
                            onInput={(
                              e: React.ChangeEvent<HTMLInputElement>
                            ) => {
                              e.target.value = e.target.value.replace(
                                /\D/g,
                                ""
                              );
                            }}
                            value={formValues && formValues.Box29AmountPaid}
                            onChange={handleTextFieldChange}
                            data-testid="Box29AmountPaid"
                          />
                        </Box>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            </div>
          </Box>
          <Box className={style.formFieldColBoxContainer}>
            <Typography
              className={style.boxContainerHeading}
              variant="h6"
              component="h3"
            >
              Box 32-Service Facility
            </Typography>
            <Grid container spacing={2}>
              {calimHcfaFormBox32FieldData.map((item: ClaimHcfaFormFields) => {
                return (
                  <Grid item xs={12} sm={2.4} key={item.dataKey}>
                    <Box className={style.formItem}>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor={item.dataKey}
                      >
                        {item.label}
                      </InputLabel>
                      {item?.dataKey ===
                      "Box32ServiceFacilityLocCityStateZip" ? (
                        <TextField
                          className={style.textField}
                          id={item.dataKey}
                          name={item.dataKey}
                          type="text"
                          value={maskedBox32ServiceFacilityLocCityStateZip}
                          onChange={handleTextFieldChange}
                          data-testid={item.dataKey}
                          InputProps={{
                            inputComponent: ZipCodeMask as any,
                          }}
                        />
                      ) : (
                        <TextField
                          className={style.textField}
                          id={item.dataKey}
                          name={item.dataKey}
                          type="text"
                          value={
                            formValues &&
                            formValues[item.dataKey as keyof typeof formValues]
                          }
                          onChange={handleTextFieldChange}
                          data-testid={item.dataKey}
                        />
                      )}
                    </Box>
                  </Grid>
                );
              })}
            </Grid>
          </Box>
          <Box className={style.formFieldColBoxContainer}>
            <Typography
              className={style.boxContainerHeading}
              variant="h6"
              component="h3"
            >
              Box 33-Billing Provider
            </Typography>
            <Grid container spacing={2}>
              {calimHcfaFormBox33FieldData.map((item: ClaimHcfaFormFields) => {
                return (
                  <Grid item xs={12} sm={2} key={item.dataKey}>
                    <Box className={style.formItem}>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor={item.dataKey}
                      >
                        {item.label}
                      </InputLabel>
                      {item.dataKey === "Box33BillingProviderCityStateZip" ? (
                        <TextField
                          className={style.textField}
                          id={item.dataKey}
                          name={item.dataKey}
                          type="text"
                          value={maskedBox33BillingProviderCityStateZip}
                          onChange={handleTextFieldChange}
                          data-testid={item.dataKey}
                          InputProps={{
                            inputComponent: ZipCodeMask as any,
                          }}
                        />
                      ) : item.dataKey === "Box33BillingProviderPhoneNo" ? (
                        <TextField
                          fullWidth
                          id={item.dataKey}
                          name={item.dataKey}
                          inputProps={{
                            maxLength: 14,
                            pattern: "[0-9]*",
                            inputMode: "numeric",
                          }}
                          type="text"
                          className={style.textField}
                          value={formattedMobileNumber}
                          onChange={handleTextFieldChange}
                          data-testid={item.dataKey}
                        />
                      ) : (
                        <TextField
                          className={style.textField}
                          id={item.dataKey}
                          name={item.dataKey}
                          type="text"
                          value={
                            formValues &&
                            formValues[item.dataKey as keyof typeof formValues]
                          }
                          onChange={handleTextFieldChange}
                          data-testid={item.dataKey}
                        />
                      )}
                    </Box>
                  </Grid>
                );
              })}
            </Grid>
          </Box>
        </Box>
        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`rightAlignedActionBtn ${style.updateBtn}`}
          data-testid="update-button"
          disabled={updateButtonDisabled}
        >
          Update
        </Button>
      </Box>
    </Box>
  );
};

export default ClaimHcfaForm;
