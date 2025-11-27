import React, { useEffect } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";

import {
  LabTypeTableMockDTO,
  SelectOption,
} from "@/types/Store.types";

import {
  Box,
  Checkbox,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  SelectChangeEvent,
  AlertColor,
  Autocomplete,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  FormHelperText,
  Button,
} from "@mui/material";
import style from "./AddNewLabForm.module.scss";

import { useDebounce } from "../../../../../hooks/useDebounce";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";

import plusIcon from "../../../../../../../assets/Images/icons/plus.svg";
import searchIcon from "../../../../../../../assets/Images/icons/searchIcon.svg";
import crossIcon from "../../../../../../../assets/Images/icons/crossIcon.svg";
import deleteIcon from "../../../../../../../assets/Images/icons/deleteIcon.svg";

import { useSnackBar } from "../../../../../contexts/Snackbar/SnackbarContext";
import {
  AddNewStoreConstants,
  AddNewStoreLabConstants,
  LabTypeHeader,
  MESSAGES,
} from "@/constants/store.constants";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  AddServicingLab,
  GetAllServicingLabs,
  GetAllStoreLabType,
  GetLabDetailsByText,
  RemoveServicingLab,
  UpdateStoreLabDetails,
} from "@/service/store.service";

import { storeAction } from "@root/host/src/store/reducer/storeSetupReducer";
import { useAppDispatch, useAppSelector } from "@root/host/src/store/useStore";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import { Controller, useFormContext } from "react-hook-form";
import { getAllDropdownOptionsByMasterLookUpCodes } from "@/service/attributes.service";
const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const AddNewLabForm = (props: {
  isStoreEditMode?: boolean;
  editStoreId?: number;
  labId?: number;
  canRemoveServicingLab: boolean;
  canGetServicingLab: boolean;
  labTypeNone: boolean;
  setLabTypeNone: (data: boolean) => void;
}) => {
  const { showSnackBar } = useSnackBar();
  const dispatch = useAppDispatch();
  const {
    trigger,
    getValues,
    setValue,
    formState,
    control,
    clearErrors,
    watch,
  } = useFormContext();
  let labTypeData = useAppSelector((state) => state.storeSetup.servicingLabs);
  const { isStoreEditMode, editStoreId, labId } = props;
  const [labType, setLabType] = React.useState<LabTypeTableMockDTO[]>([]);
  const [isServiceLabOpen, setIsServiceLabOpen] =
    React.useState<boolean>(false);
  const [searchLabInputValue, setSearchLabInputValue] = React.useState("");
  const labInputValueDebounced = useDebounce(searchLabInputValue, 500);
  const [labSelectOptions, setLabSelectOptions] = React.useState<
    SelectOption[]
  >([]);
  const [isLabSelectLoading, setIsLabSelectLoading] = React.useState(false);
  const [serviceLabId, setServiceLabId] = React.useState<number | null>(null);
  const [openLabTypeDeleteModal, setOpenLabTypeDeleteModal] =
    React.useState<boolean>(false);
  const [deleteLabTypeId, setDeleteLabTypeId] = React.useState<number | null>(
    null
  );
  const [showLabTypeTable, setShowLabTypeTable] =
    React.useState<boolean>(false);
  const [searchedData, setSearchedData] = React.useState<LabTypeTableMockDTO[]>(
    []
  );
  const [labTypeOptions, setLabTypeOptions] = React.useState<SelectOption[]>(
    []
  );
  const labTypeNoneWatch = watch("lab.labTypeId");

  useEffect(() => {
    if (labInputValueDebounced.length > 2) {
      getLabDetailsByText(labInputValueDebounced);
    }
  }, [labInputValueDebounced]);

  useEffect(() => {
    if (labTypeNoneWatch) {
      labType.find((option) => {
        if (option.Id === labTypeNoneWatch) {
          props.setLabTypeNone(option.Code === "N");
        }
      });
    }
    
  }, [labTypeNoneWatch]);

  useEffect(() => {
    getLabType();
    getDropdownValuesforLabType();
  }, []);

  const getDropdownValuesforLabType = () => {
    getAllDropdownOptionsByMasterLookUpCodes("LabType")
      .then((res) => {
        const labTypeOptions = res.data?.Result?.filter(
          (option: any) => option.Type === "LabType"
        )[0].MasterLookupList;
        setLabTypeOptions(labTypeOptions);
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

  const getLabDetailsByText = async (inputText: string) => {
    GetLabDetailsByText(inputText)
      .then((res) => {
        const data = res?.data?.Result?.Data;
        setSearchedData(data);
        const collectorUserIds = getValues("collectorUserId");
        setLabSelectOptions([
          ...data,
          ...labSelectOptions.filter((item: SelectOption) => {
            return collectorUserIds?.value.includes(item.Id);
          }),
        ]);
        setIsLabSelectLoading(false);
      })
      .catch((err) => {
        setIsLabSelectLoading(false);
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleSelectChange = (e: SelectChangeEvent) => {
    const { name, value } = e.target;
    const newLabData = { ...getValues("lab") };
    const labDetails = labType.find((lab) => lab.Id! === +value);
    if (labDetails) {
      dispatch(storeAction.addNewLabType(labDetails));
    }

    if (name === "labTypeId") {
      const selectedLabType = labType.find(
        (lab) => lab.Id?.toString() === value.toString()
      );
      clearErrors("lab.innovationUrl");
      clearErrors("lab.rxifolder");
      props.setLabTypeNone(selectedLabType?.Code === "N");
      newLabData[name] = value;
    }
    setValue("lab", newLabData);
  };

  const getLabType = async () => {
    GetAllStoreLabType()
      .then((res) => {
        const data = res?.data?.Result;
        setLabType(data);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleServiceLapMapping = () => {
    if (labTypeData.length) {
      const newLabData = { ...getValues("lab") };
      newLabData["serviceLabMappingLabs"] = [
        ...labTypeData.map((lab: any) => lab.Id!),
      ];
      setValue("lab", newLabData);
    }
  };

  const handleLabSelectChange = (value: number) => {
    setServiceLabId(value);
    let data = searchedData.find((eachLab) => eachLab.Id! === value);
    if (data) {
      data = {
        Id: data.Id,
        LabType: searchedData[0]?.LabType,
        Description: data.Description,
        IsStoreMappingEnabled: data?.IsStoreMappingEnabled,
      };

      const labTypeIds = labTypeData.map((lab: any) => lab.Id!);
      if (labTypeIds.includes(data.Id!)) {
        showSnackBar(
          "Lab Type already added",
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        return;
      } else if (labId && editStoreId) {
        const body = {
          ServicingLabId: data.Id!,
          LabId: labId,
        };
        AddServicingLab(body)
          .then((res) => {
            const data = res?.data?.SuccessMessage;
            getAllServicingLabs();
            setShowLabTypeTable(true);
            showSnackBar(data, SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor);
          })
          .catch((error) => {
            showSnackBar(
              error.response
                ? error.response.data?.Error?.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
          });
      } else if (!labId && !editStoreId) {
        dispatch(storeAction.addNewServicingLab(data));
        setShowLabTypeTable(true);
      } else {
        dispatch(storeAction.addNewServicingLab(data));
        setShowLabTypeTable(true);
      }
    }
  };

  useEffect(() => {
    handleServiceLapMapping();
  }, [labTypeData]);

  const handleLabInputChange = (inputValue: string) => {
    setSearchLabInputValue(inputValue);
  };

  const handleDeleteLabType = (labTypeId: number) => {
    setDeleteLabTypeId(labTypeId);
    setOpenLabTypeDeleteModal(true);
  };

  const deleteLabType = (labTypeId: number) => {
    if (isStoreEditMode && editStoreId) {
      RemoveServicingLab(labTypeId)
        .then((res) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          getAllServicingLabs();
        })
        .catch((error) => {
          showSnackBar(
            error.response
              ? error.response.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else {
      dispatch(storeAction.deleteServicingLab(labTypeId));
    }
    setOpenLabTypeDeleteModal(false);
  };

  const handleUpdateLab = async () => {
    const isFormValid = await trigger([
      "lab.labTypeId",
      "lab.innovationUrl",
      "lab.rxifolder",
    ]);
    if (!isFormValid) {
      showSnackBar(
        AddNewStoreConstants.ERROR.FORM_VALIDATION_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      return;
    }
    const lab = getValues("lab");
    const newStoreData: any = {
      id: labId,
      labTypeId: lab.labTypeId,
      innovationUrl: lab.innovationUrl?.trim(),
      rxifolder: lab.rxifolder?.trim(),
      isServicingLab: lab.isServiceLab,
      isOperational: lab.isOperational,
      storeLabTypeId: lab.storeLabTypeId,
    };

    if (props.labTypeNone) {
      newStoreData["ServiceLabMappingLabs"] = [];
    }

    UpdateStoreLabDetails(newStoreData)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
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

  const getAllServicingLabs = () => {
    GetAllServicingLabs(editStoreId!)
      .then((res) => {
        const data = res?.data?.Result?.Results;
        if (data?.length) {
          dispatch(storeAction.updateServicingLab(data));
        }
        setShowLabTypeTable(true);
        setIsServiceLabOpen(true);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  React.useEffect(() => {
    if (isStoreEditMode && editStoreId && props.canGetServicingLab) {
      getAllServicingLabs();
    }
    dispatch(storeAction.emptyServiceLabs());
  }, [isStoreEditMode, editStoreId]);

  useEffect(() => {
    if (props.labTypeNone) {
      setIsServiceLabOpen(false);
      const labData = { ...getValues("lab") };
      const newLabData = {
        ...labData,
        innovationUrl: "",
        rxifolder: "",
        isServicingLab: false,
        isOperational: false,
      };
      setValue("lab", newLabData);
    }
  }, [props.labTypeNone]);

  return (
    <Box
      component="form"
      className={style.newStoreFormWrapper}
      noValidate
      data-testid="add-new-store-form"
    >
      <Box className={style.formGroup}>
        <div className={style.formRowContainer}>
          <div className={style.formFieldContainer}>
            <InputLabel
              className={style.inputLabel}
              htmlFor="addNewStoreLabType"
            >
              Lab Status*
            </InputLabel>
            <Controller
              name="lab.labTypeId"
              control={control}
              render={({ field, fieldState }) => (
                <>
                  <Select
                    labelId="addNewStoreLabType"
                    id="addNewStoreLabType"
                    name="labTypeId"
                    required
                    className={style.selectInput}
                    value={field.value || ""}
                    onChange={(e) => {
                      handleSelectChange(e);
                      field.onChange(e.target.value);
                    }}
                    data-testid="add-new-store-lab-type"
                    displayEmpty
                    error={fieldState.error ? true : false}
                  >
                    <MenuItem value="" disabled>
                      {AddNewStoreLabConstants.PLACEHOLDER.LAB_TYPE}
                    </MenuItem>
                    {labType?.map((option: LabTypeTableMockDTO) => {
                      return (
                        <MenuItem value={option.Id!} key={option.Id!}>
                          {option.Description}
                        </MenuItem>
                      );
                    })}
                  </Select>
                  {fieldState.error && (
                    <FormHelperText className={style.errorHelperText}>
                      {fieldState.error?.message as string}
                    </FormHelperText>
                  )}
                </>
              )}
            />
          </div>
          <div className={style.formFieldContainer}>
            <InputLabel
              className={style.inputLabel}
              htmlFor="addNewStoreLabInnovationUrl"
            >
              Innovation URL
            </InputLabel>
            <Controller
              name="lab.innovationUrl"
              control={control}
              render={({ field, fieldState }) => (
                <>
                  <TextField
                    margin="normal"
                    fullWidth
                    id="addNewStoreLabInnovationUrl"
                    placeholder={
                      AddNewStoreLabConstants.PLACEHOLDER.INNOVATION_URL
                    }
                    name="innovationUrl"
                    type="text"
                    className={style.textInput}
                    value={field.value}
                    onChange={(e) => {
                      field.onChange(e.target.value);
                      clearErrors("lab.rxifolder");
                    }}
                    data-testid="add-new-store-lab-innovation-url"
                    disabled={props.labTypeNone}
                    error={fieldState.error ? true : false}
                    helperText={
                      fieldState.error && (fieldState.error.message as string)
                    }
                  />
                </>
              )}
            />
          </div>
        </div>
        <div className={style.formRowContainer}>
          <div className={style.formFieldContainer}>
            <InputLabel
              className={style.inputLabel}
              htmlFor="addNewStoreLabRxiFolder"
            >
              RXI Folder
            </InputLabel>
            <Controller
              name="lab.rxifolder"
              control={control}
              render={({ field, fieldState }) => (
                <>
                  <TextField
                    margin="normal"
                    fullWidth
                    id="addNewStoreLabRxiFolder"
                    placeholder={AddNewStoreLabConstants.PLACEHOLDER.RXI_FOLDER}
                    name="rxifolder"
                    type="text"
                    className={style.textInput}
                    value={field.value}
                    disabled={props.labTypeNone}
                    onChange={(e) => {
                      clearErrors("lab.innovationUrl");
                      field.onChange(e.target.value);
                    }}
                    data-testid="add-new-store-rxi-folder"
                    error={!!fieldState.error}
                    helperText={
                      fieldState.error && (fieldState.error.message as string)
                    }
                  />
                </>
              )}
            />
          </div>
          <div className={`${style.formFieldContainer} ${style.checkBoxes}`}>
            <Controller
              name="lab.isServiceLab"
              control={control}
              render={({ field, fieldState }) => (
                <>
                  <FormControlLabel
                    className={style.checkBoxLabel}
                    label={
                      <span className={style.checkBoxLabelText}>
                        Is Servicing Lab?
                      </span>
                    }
                    labelPlacement="start"
                    disabled={props.labTypeNone}
                    control={
                      <Checkbox
                        name="isServicingLab"
                        id="addNewStoreLabIsServiceLab"
                        checked={field.value}
                        value={field.value}
                        onChange={(e) => {
                          field.onChange(e.target.checked);
                        }}
                        className={style.checkBox}
                        data-testid="add-new-store-lab-is-service-lab"
                        disabled={props.labTypeNone}
                      />
                    }
                  />
                </>
              )}
            />
            <Controller
              name="lab.isOperational"
              control={control}
              render={({ field }) => (
                <>
                  <FormControlLabel
                    className={style.checkBoxLabel}
                    label={
                      <span className={style.checkBoxLabelText}>
                        Is Operational?
                      </span>
                    }
                    labelPlacement="start"
                    disabled={props.labTypeNone}
                    control={
                      <Checkbox
                        name="isOperational"
                        id="addNewStoreLabIsOperational"
                        checked={field.value}
                        disabled={props.labTypeNone}
                        value={field.value}
                        onChange={(e) => {
                          field.onChange(e.target.checked);
                        }}
                        className={style.checkBox}
                        data-testid="add-new-store-lab-is-operational"
                      />
                    }
                  />
                </>
              )}
            />
          </div>
        </div>
        <div className={style.formRowContainer}>
          <div className={style.formFieldContainer}>
            <InputLabel
              className={style.inputLabel}
              htmlFor="addNewStoreLabType"
            >
              Lab Type
            </InputLabel>
            <Controller
              name="lab.storeLabTypeId"
              control={control}
              render={({ field, fieldState }) => (
                <>
                  <Select
                    labelId="addNewStoreLabType"
                    id="addNewStoreLabType"
                    name="storeLabTypeId"
                    className={style.selectInput}
                    value={field.value || ""}
                    onChange={(e) => {
                      handleSelectChange(e);
                      field.onChange(e.target.value);
                    }}
                    data-testid="add-new-store-lab-type"
                    displayEmpty
                    error={fieldState.error ? true : false}
                  >
                    <MenuItem value="" disabled>
                      Select Lab Type
                    </MenuItem>
                    {labTypeOptions?.map((option: any) => {
                      return (
                        <MenuItem value={option.Id!} key={option.Id!}>
                          {option.Description}
                        </MenuItem>
                      );
                    })}
                  </Select>
                  {fieldState.error && (
                    <FormHelperText className={style.errorHelperText}>
                      {fieldState.error?.message as string}
                    </FormHelperText>
                  )}
                </>
              )}
            />
          </div>
          <div className={style.formFieldContainer}></div>
        </div>
        <div className={style.formRowContainer}>
          <div className={`${style.formFieldContainer} ${style.serviceLabs}`}>
            <Typography className={style.inputLabel}>Service Labs</Typography>
            <Image
              src={plusIcon}
              alt="plus-icon"
              className={style.plusIcon}
              height={20}
              width={20}
              onClick={() => {
                if (!props.labTypeNone) {
                  setIsServiceLabOpen(!isServiceLabOpen);
                }
              }}
            />
          </div>
        </div>
        {isServiceLabOpen ? (
          <div className={`${style.formRowContainer} ${style.labSearch}`}>
            <div className={style.formFieldContainer}>
              <div className={style.title}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="addNewLabTypes"
                >
                  Search Lab
                </InputLabel>
                <Image
                  src={crossIcon}
                  alt="cross-icon"
                  height={10}
                  width={10}
                  className={style.crossIcon}
                  onClick={() => (
                    setShowLabTypeTable(false),
                    setIsServiceLabOpen(!isServiceLabOpen)
                  )}
                />
              </div>
              <Autocomplete
                filterSelectedOptions
                className={style.multipleSelectInput}
                id="addNewLabTypes"
                options={labSelectOptions.map((option: SelectOption) => {
                  return option.Id;
                })}
                popupIcon={
                  <Image
                    src={searchIcon}
                    alt="Search icon"
                    width={20}
                    height={20}
                  />
                }
                sx={{
                  "& .MuiAutocomplete-popupIndicator": { transform: "none" },
                }}
                disableCloseOnSelect
                getOptionLabel={(option) => {
                  return `${
                    labSelectOptions.find((lab) => {
                      return lab.Id === option;
                    })?.Description
                  }`;
                }}
                data-testid="search-lab"
                value={serviceLabId}
                renderOption={(props, option, { selected }) => (
                  <li {...props}>
                    <Checkbox style={{ marginRight: 8 }} checked={selected} />
                    {`
                  ${
                    labSelectOptions.find((lab) => {
                      return lab.Id === option;
                    })?.Description
                  }`}
                  </li>
                )}
                onChange={(event, value) => {
                  handleLabSelectChange(value!);
                }}
                loading={isLabSelectLoading}
                inputValue={searchLabInputValue}
                onInputChange={(event, value) => {
                  handleLabInputChange(value);
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder={AddNewStoreConstants.PLACEHOLDER.LAB_TYPE}
                  />
                )}
              />
            </div>
          </div>
        ) : null}

        {showLabTypeTable && isServiceLabOpen ? (
          <div className="iris_table">
            <TableContainer sx={{ overflow: "scroll" }}>
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow>
                    {LabTypeHeader.map((header, index) => (
                      <TableCell key={index} className="tableHeadContent">
                        <div className="textIconWrapper">
                          <span className="tableHeadText">{header.name}</span>
                        </div>
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {labTypeData.length > 0 ? (
                    labTypeData.map(
                      (row: LabTypeTableMockDTO, index: number) => {
                        return (
                          <TableRow
                            key={index}
                            data-testid="tender-type-table-rows"
                          >
                            <TableCell className="tableRowContent">
                              {row?.LabType}
                            </TableCell>
                            <TableCell className="tableRowContent">
                              {`${row?.Description} - ${row?.LabType}`}
                            </TableCell>
                            <TableCell
                              className="tableRowContent"
                              id={style.actionBtnContainer}
                            >
                              {props.canRemoveServicingLab && (
                                <Image
                                  src={deleteIcon}
                                  width={16}
                                  height={20}
                                  alt="delete icon"
                                  className={style.deleteIcon}
                                  onClick={() => handleDeleteLabType(row?.Id!)}
                                />
                              )}
                            </TableCell>
                          </TableRow>
                        );
                      }
                    )
                  ) : (
                    <LoadingScreen screenType={NO_RECORD_FOUND} />
                  )}
                </TableBody>
              </Table>
            </TableContainer>
            {openLabTypeDeleteModal && (
              <ConfirmationModal
                content={MESSAGES.DELETE_SERVICE_LAB}
                open={openLabTypeDeleteModal}
                handleClose={() => {
                  setOpenLabTypeDeleteModal(false);
                  setDeleteLabTypeId(null);
                }}
                performAction={() => {
                  deleteLabType(deleteLabTypeId!);
                }}
                Id={deleteLabTypeId!}
                btnOneText="CANCEL"
                btnTwoText="YES"
              />
            )}
          </div>
        ) : null}
      </Box>
      {isStoreEditMode ? (
        <Button
          className={`rightAlignedActionBtn ${style.updateButton}`}
          data-testid="add-new-store-modal-open-button"
          onClick={handleUpdateLab}
        >
          UPDATE
        </Button>
      ) : null}
    </Box>
  );
};

export default AddNewLabForm;
