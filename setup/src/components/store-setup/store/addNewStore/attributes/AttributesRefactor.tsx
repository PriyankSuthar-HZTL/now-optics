import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import style from "./Attributes.module.scss";
import { AlertColor, MenuItem, Select, SelectChangeEvent } from "@mui/material";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import {
  AddNewStoreConstants,
  attributeSectionFields,
  attributesMasterLookupCodes,
  storeAttributeTriggerKeys,
} from "@/constants/store.constants";
import {
  getAllDropdownOptionsByMasterLookUpCodes,
  updateStoreAttributes,
} from "@/service/attributes.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { Controller, useFormContext } from "react-hook-form";

const AddNewStoreAttributes = ({
  editMode,
  setLeasedId,
  leasedId,
  storeId,
}: {
  editMode?: boolean;
  setLeasedId: React.Dispatch<React.SetStateAction<string>>;
  leasedId: string;
  storeId?: number;
}) => {
  const { showSnackBar } = useSnackBar();
  const { control, getValues, setValue, trigger, setError, clearErrors } =
    useFormContext();
  const [dropdownOptions, setDropdownOptions] = useState<any>({
    storeTier: [],
    region: [],
    companyId: [],
    companyName: [],
    vintage: [],
    volume: [],
    squareFt: [],
    population: [],
    realEstateProfile: [],
    originalBrand: [],
    brandTransitionType: [],
    odStatus: [],
    ownedLease: [],
    landlordType: [],
    constructionType: [],
  });
  const [showLeaseDates, setShowLeaseDates] = useState(false);

  // api call to get dropdown values for all fields using comma seperated masterlookupcodes
  const getDropdDownValuesForAllFields = () => {
    const masterLookUpCodes = Object.values(attributesMasterLookupCodes).join(
      ","
    );
    getAllDropdownOptionsByMasterLookUpCodes(masterLookUpCodes)
      .then((res) => {
        setDropdownOptions((prev: any) => ({
          ...prev,
          storeTier: res.data?.Result?.filter(
            (option: any) =>
              option.Type === attributesMasterLookupCodes.STORE_TIER
          )[0].MasterLookupList,
          region: res.data?.Result?.filter(
            (option: any) =>
              option.Type === attributesMasterLookupCodes.STORE_REGION
          )[0].MasterLookupList,
          companyId: res.data?.Result?.filter(
            (option: any) =>
              option.Type === attributesMasterLookupCodes.COMPANY_ID
          )[0].MasterLookupList,
          companyName: res.data?.Result?.filter(
            (option: any) =>
              option.Type === attributesMasterLookupCodes.COMPANY_NAME
          )[0].MasterLookupList,
          vintage: res.data?.Result?.filter(
            (option: any) => option.Type === attributesMasterLookupCodes.VINTAGE
          )[0].MasterLookupList,
          volume: res.data?.Result?.filter(
            (option: any) => option.Type === attributesMasterLookupCodes.VOLUME
          )[0].MasterLookupList,
          squareFt: res.data?.Result?.filter(
            (option: any) =>
              option.Type === attributesMasterLookupCodes.SQUARE_FT
          )[0].MasterLookupList,
          population: res.data?.Result?.filter(
            (option: any) =>
              option.Type === attributesMasterLookupCodes.POPULATION
          )[0].MasterLookupList,
          realEstateProfile: res.data?.Result?.filter(
            (option: any) =>
              option.Type === attributesMasterLookupCodes.REAL_ESTATE_PROFILE
          )[0].MasterLookupList,
          originalBrand: res.data?.Result?.filter(
            (option: any) =>
              option.Type === attributesMasterLookupCodes.ORIGINAL_BRAND
          )[0].MasterLookupList,
          brandTransitionType: res.data?.Result?.filter(
            (option: any) =>
              option.Type === attributesMasterLookupCodes.BRAND_TRANISITION_TYPE
          )[0].MasterLookupList,
          odStatus: res.data?.Result?.filter(
            (option: any) =>
              option.Type === attributesMasterLookupCodes.OD_STATUS
          )[0].MasterLookupList,
          ownedLease: res.data?.Result?.filter(
            (option: any) =>
              option.Type === attributesMasterLookupCodes.OWNED_OR_LEASED
          )[0].MasterLookupList,
          landlordType: res.data?.Result?.filter(
            (option: any) =>
              option.Type === attributesMasterLookupCodes.LANDLORD_TYPE
          )[0].MasterLookupList,
          constructionType: res.data?.Result?.filter(
            (option: any) =>
              option.Type === attributesMasterLookupCodes.CONSTRUCTION_TYPE
          )[0].MasterLookupList,
        }));
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    getDropdDownValuesForAllFields();
  }, []);

  const handleSelectChange = (
    name: string,
    e: SelectChangeEvent,
    controllerName: string
  ) => {
    if (name === "ownedLease" && e.target.value !== leasedId) {
      setValue("StoreAttribute.LeaseExecutionDate", null);
      setValue("StoreAttribute.LeaseExpirationDate", null);
      setShowLeaseDates(false);
      clearErrors("StoreAttribute.LeaseExecutionDate");
      clearErrors("StoreAttribute.LeaseExpirationDate");
    } else if (name === "ownedLease" && e.target.value == leasedId) {
      setShowLeaseDates(true);
      setError("StoreAttribute.LeaseExecutionDate", {
        type: "required",
        message: "Please select Lease Execution Date",
      });
      setError("StoreAttribute.LeaseExpirationDate", {
        type: "required",
        message: "Please select Lease Expiration Date",
      });
    }
    setValue(controllerName, e.target.value);
  };

  const handleDateChange = (
    name: string,
    value: dayjs.Dayjs | null,
    controllerName: string
  ) => {
    setValue(controllerName, value ? value.format(DATE_FORMAT) : "");
    clearErrors(controllerName);
  };

  useEffect(() => {
    if (dropdownOptions.ownedLease.length) {
      const leasedId = dropdownOptions.ownedLease.find(
        (option: any) => option.Description === "Leased"
      )?.Id;
      setLeasedId(leasedId);
      const ownedOrLeasedId = getValues("StoreAttribute.OwnedOrLeasedId");
      if (ownedOrLeasedId == leasedId) {
        setShowLeaseDates(true);
      } else {
        setShowLeaseDates(false);
      }
    }
  }, [dropdownOptions]);

  const updateClickHandler = async () => {
    const isFormValid = await trigger(storeAttributeTriggerKeys);
    if (!isFormValid) {
      showSnackBar(
        AddNewStoreConstants.ERROR.FORM_VALIDATION_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      return;
    }
    const payload = getValues("StoreAttribute");
    if (storeId)
      updateStoreAttributes({ ...payload, StoreId: storeId })
        .then((res) => {
          showSnackBar(
            res?.data?.SuccessMessage
              ? res?.data?.SuccessMessage
              : "Store Updated Successfully",
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err.response.data.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
  };

  return (
    <div className={style.addNewStoreAttributesWrapperContainer}>
      <div className={style.addNewStoreAttributesWrapper}>
        {attributeSectionFields.map((field) => {
          if (field.submenu) {
            return field.submenu.map((subField) => {
              if (subField.type === "select") {
                return (
                  <div className={style.gridItem} key={subField.id}>
                    <p className={style.gridItemLabel}>{subField.label} *</p>
                    <Controller
                      name={subField.controllerName as string}
                      control={control}
                      render={({ field, fieldState }) => (
                        <>
                          <Select
                            labelId={subField.label}
                            id={subField.label}
                            name={subField.label}
                            className={`${style.selectInput} ${
                              subField.required && fieldState.error
                                ? style.selectInputErrror
                                : ""
                            }`}
                            displayEmpty
                            value={field.value}
                            onChange={(e) => {
                              field.onChange(e);
                              handleSelectChange(
                                subField.id,
                                e as SelectChangeEvent,
                                subField.controllerName as string
                              );
                            }}
                          >
                            <MenuItem value="" disabled>
                              Select {subField.label}
                            </MenuItem>
                            {dropdownOptions[subField.id] &&
                              dropdownOptions[subField.id].map(
                                (option: any) => (
                                  <MenuItem value={option.Id} key={option.Id}>
                                    {option.Description}
                                  </MenuItem>
                                )
                              )}
                          </Select>
                          {subField.required && fieldState.error && (
                            <p className={style.errorMessage}>
                              {fieldState.error?.message}
                            </p>
                          )}
                        </>
                      )}
                    />
                  </div>
                );
              } else if (subField.type === "date" && showLeaseDates) {
                return (
                  <div className={style.gridItem} key={subField.id}>
                    <p className={style.gridItemLabel}>{subField.label} </p>
                    <Controller
                      name={subField.controllerName as string}
                      control={control}
                      render={(fieldVal) => (
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                          <DesktopDatePicker
                            readOnly={false}
                            className={style.datePicker}
                            maxDate={
                              subField.id === "leaseExecutionDate"
                                ? dayjs()
                                : dayjs().add(100, "year")
                            }
                            onChange={(value) =>
                              handleDateChange(
                                subField.id,
                                value as dayjs.Dayjs,
                                subField.controllerName as string
                              )
                            }
                            minDate={
                              subField.id === "leaseExecutionDate"
                                ? dayjs().subtract(100, "year")
                                : dayjs()
                            }
                            value={fieldVal.field.value}
                            slotProps={{
                              textField: {
                                InputProps: {
                                  classes: {
                                    root: `${style.textInput}`,
                                    error:
                                      subField.required &&
                                      fieldVal.fieldState.error
                                        ? style.inputError
                                        : "",
                                  },
                                },
                                error:
                                  subField.required &&
                                  !!fieldVal.fieldState.error,
                                helperText:
                                  subField.required &&
                                  fieldVal.fieldState.error &&
                                  fieldVal.fieldState.error?.message,
                              },
                            }}
                          />
                        </LocalizationProvider>
                      )}
                    />
                  </div>
                );
              } else if (subField.type === "emptyDiv") {
                return (
                  <div className={style.gridItem} key={subField.id}>
                    <p className={style.gridItemLabel}></p>
                  </div>
                );
              }
            });
          }
          if (field.type === "select") {
            return (
              <div className={style.gridItem} key={field.id}>
                <p className={style.gridItemLabel}>{field.label} *</p>
                <Controller
                  name={field.controllerName as string}
                  control={control}
                  render={(fieldVal) => (
                    <>
                      <Select
                        labelId={field.label}
                        id={field.label}
                        name={field.label}
                        className={`${style.selectInput} ${
                          field.required && fieldVal.fieldState.error
                            ? style.selectInputErrror
                            : ""
                        }`}
                        displayEmpty
                        value={fieldVal.field.value}
                        onChange={(e) => {
                          fieldVal.field.onChange(e);
                          handleSelectChange(
                            field.id,
                            e as SelectChangeEvent,
                            field.controllerName as string
                          );
                        }}
                      >
                        <MenuItem value="" disabled>
                          Select {field.label}
                        </MenuItem>
                        {dropdownOptions[field.id] &&
                          dropdownOptions[field.id].map((option: any) => (
                            <MenuItem value={option.Id} key={option.Id}>
                              {option.Description}
                            </MenuItem>
                          ))}
                      </Select>
                      {field.required && fieldVal.fieldState.error && (
                        <p className={style.errorMessage}>
                          {fieldVal.fieldState.error?.message}
                        </p>
                      )}
                    </>
                  )}
                />
              </div>
            );
          } else if (field.type === "date") {
            return (
              <div className={style.gridItem} key={field.id}>
                <p className={style.gridItemLabel}>{field.label} </p>
                <Controller
                  name={field.controllerName as string}
                  control={control}
                  render={(fieldVal) => (
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DesktopDatePicker
                        readOnly={false}
                        className={style.datePicker}
                        maxDate={dayjs()}
                        onChange={(value) =>
                          handleDateChange(
                            field.id,
                            value as dayjs.Dayjs,
                            field.controllerName as string
                          )
                        }
                        value={fieldVal.field.value}
                        slotProps={{
                          textField: {
                            InputProps: {
                              classes: {
                                root: `${style.textInput}`,
                                error:
                                  field.required && fieldVal.fieldState.error
                                    ? style.inputError
                                    : "",
                              },
                            },
                            error:
                              field.required && !!fieldVal.fieldState.error,
                            helperText:
                              field.required &&
                              fieldVal.fieldState.error &&
                              fieldVal.fieldState.error?.message,
                          },
                        }}
                      />
                    </LocalizationProvider>
                  )}
                />
              </div>
            );
          }
        })}
      </div>
      {editMode && (
        <div className={style.buttonContainer}>
          <button
            className={style.updateButton}
            type="button"
            onClick={() => updateClickHandler()}
          >
            Update
          </button>
        </div>
      )}
    </div>
  );
};

export default AddNewStoreAttributes;
