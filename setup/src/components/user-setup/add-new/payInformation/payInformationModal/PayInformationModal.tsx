import React, { SyntheticEvent } from "react";
import dynamic from "next/dynamic";
import style from "../../DoctorInformationTable/DoctorInformationTable.module.scss";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import {
  PayInformationConstants,
  SetupUserConstants,
} from "@/constants/user.constants";
import Grid from "@mui/material/Grid";
import InputLabel from "@mui/material/InputLabel";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import { CommonDropdownDTO } from "@/types/userSetup.types";
import TextField from "@mui/material/TextField";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import {
  GetMasterLoopupByType,
  GetPayInfoApi,
  GetStoreDropdown,
  PutPayInfoApi,
  AddPayInformationApi,
} from "@/service/payInformation.service";
import {
  AddPayInformationArrayDTO,
  PayInformationFormDTO,
  PayInformationModalProps,
} from "@/types/PayInformation.types";
import FormHelperText from "@mui/material/FormHelperText";
import {
  getIdByDescription,
  getPayInformationArray,
  getPayInformationArrayForEditSync,
  updateStatus,
} from "@/utils/helper";
import {
  AlertColor,
  AutocompleteInputChangeReason,
  Typography,
} from "@mui/material";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import useDisplaySnackbar from "@/hooks/useDisplaySnackbar";
import { useDebounce } from "@/hooks/useDebounce";
import AutocompleteComponent from "@/components/common/Autocomplete/Autocomplete";

import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

function PayInformationModal(props: PayInformationModalProps) {
  const [storeInputValue, setStoreInputValue] = React.useState<string>("");
  const debouncedStorInputValue = useDebounce<string>(storeInputValue, 1000);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [store, setStore] = React.useState<CommonDropdownDTO | null>(null);
  const [departmentDropdown, setDepartmentDropdown] = React.useState<
    CommonDropdownDTO[]
  >([]);
  const [storeDropdown, setStoreDropdown] = React.useState<CommonDropdownDTO[]>(
    []
  );
  const [dayOfWeekDropdown, setDayOfWeekDropdown] = React.useState<
    CommonDropdownDTO[]
  >([]);
  const [prtDropdown, setPrtDropdown] = React.useState<CommonDropdownDTO[]>([]);

  const [formFieldsPayInformation, setFormFieldsPayInformation] =
    React.useState<PayInformationFormDTO>(
      props.prefilledFormData
        ? props.prefilledFormData
        : {
            payRate: {
              value: "",
              error: "",
            },
            bonusRatePerExam: {
              value: "",
              error: "",
            },
            bonusExamLimit: {
              value: "",
              error: "",
            },
            mrsexamPayRate: {
              value: "",
              error: "",
            },
            mrsexamAuditRate: {
              value: "",
              error: "",
            },
            mrsexamrateWhenAudited: {
              value: "",
              error: "",
            },
            clexamPayrate: {
              value: "",
              error: "",
            },
            department: {
              value: "",
              error: "",
            },
            prt: {
              value: "",
              error: "",
            },
            day: {
              value: "All Days",
              error: "",
            },
            startDate: {
              value: null,
              error: "",
            },
            store: {
              value: "",
              error: "",
            },
          }
    );

  const { displaySnackbar } = useDisplaySnackbar();
  const { showSnackBar } = useSnackBar();
  const handleChangeTextInput = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = event.target;

    setFormFieldsPayInformation({
      ...formFieldsPayInformation,
      [name]: {
        value,
        error: "",
      },
    });
  };

  const handleChangeOrderDropdown = (
    event: SelectChangeEvent<string>,
    keyName: string
  ) => {
    const {
      target: { value },
    } = event;
    setFormFieldsPayInformation({
      ...formFieldsPayInformation,
      [keyName]: {
        value,
        error: "",
      },
    });
  };

  const handleSave = () => {
    let hasError = false;
    if (formFieldsPayInformation.department.value === "") {
      setFormFieldsPayInformation((prevState: any) => {
        return {
          ...prevState,
          department: {
            value: "",
            error: PayInformationConstants.ERROR.DEPARTMENT,
          },
        };
      });
      hasError = true;
    }
    if (formFieldsPayInformation.startDate.value === null) {
      setFormFieldsPayInformation((prevState: any) => {
        return {
          ...prevState,
          startDate: {
            value: null,
            error: PayInformationConstants.ERROR.START_DATE,
          },
        };
      });
      hasError = true;
    }
    if (hasError) return;
    if (props.action === SetupUserConstants.ADD_UPDATE_STATUS.ADD) {
      if (props.prefilledFormData) {
        const updatedData = getPayInformationArrayForEditSync(
          props.payinformationArray,
          formFieldsPayInformation,
          departmentDropdown,
          prtDropdown,
          dayOfWeekDropdown,
          props.Id,
          store?.Id,
          store?.Code || ""
        );
        let flag = true;
        if (props.payinformationArray.length > 0) {
          const _payinformationArray = props?.payinformationArray?.filter(
            (item: AddPayInformationArrayDTO) => item.Id !== props.Id
          );
          const _updatedData = updatedData?.filter(
            (item: AddPayInformationArrayDTO) => item.Id === props.Id
          );

          for (let i = 0; i < _payinformationArray?.length; i++) {
            if (
              _payinformationArray[i]?.StoreCode ===
                _updatedData[0]?.StoreCode &&
              _payinformationArray[i]?.StartDate?.format("YYYY-MM-DD") ===
                _updatedData[0]?.StartDate?.format("YYYY-MM-DD") &&
              _payinformationArray[i]?.dayOfWeek === _updatedData[0]?.dayOfWeek
            ) {
              flag = false;
              break;
            }
          }
        }
        if (flag) {
          props.setPayinformationArray(updatedData);
          props.handleClose();
          displaySnackbar(
            SetupUserConstants.SUCCESS_PAYINFO_UPDATE,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        } else {
          displaySnackbar(
            SetupUserConstants.UNIQUE_ERROR,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        }
      } else {
        const payInformationArray = getPayInformationArray(
          props.payinformationArray,
          formFieldsPayInformation,
          departmentDropdown,
          prtDropdown,
          dayOfWeekDropdown,
          store?.Id,
          store?.Code
        );

        let flag = true;
        if (props.payinformationArray.length > 0) {
          const _index = payInformationArray?.length - 1;
          for (let i = 0; i < props?.payinformationArray?.length; i++) {
            if (
              props?.payinformationArray[i]?.StoreCode ===
                payInformationArray[_index]?.StoreCode &&
              props?.payinformationArray[i]?.StartDate?.format("YYYY-MM-DD") ===
                payInformationArray[_index]?.StartDate?.format("YYYY-MM-DD") &&
              props?.payinformationArray[i]?.dayOfWeek ===
                payInformationArray[_index]?.dayOfWeek
            ) {
              flag = false;
              break;
            }
          }
        }
        if (flag) {
          props.setPayinformationArray(payInformationArray);
          props.handleClose();
          displaySnackbar(
            props.action === "update" || props.prefilledFormData
              ? SetupUserConstants.SUCCESS_PAYINFO_UPDATE
              : SetupUserConstants.SUCCESS_PAYINFO_ADD,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        } else {
          displaySnackbar(
            SetupUserConstants.UNIQUE_ERROR,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        }
      }
    } else if (
      props.action === SetupUserConstants.ADD_UPDATE_STATUS.UPDATE &&
      props.Id !== 0
    ) {
      const _doctorDeptId = Number(
        getIdByDescription(
          departmentDropdown,
          formFieldsPayInformation?.department.value.toString()
        )
      );
      const _payRateTypeId = Number(
        getIdByDescription(
          prtDropdown,
          formFieldsPayInformation.prt.value.toString()
        )
      );
      const _dayOfWeek = Number(
        getIdByDescription(
          dayOfWeekDropdown,
          formFieldsPayInformation.day.value.toString()
        )
      );

      const _storeId =
        store === null
          ? -1
          : Number(
              getIdByDescription(
                storeDropdown,
                formFieldsPayInformation.store.value.toString()
              )
            );

      const _data = {
        doctorId: props.doctorId,
        id: props.Id,
        storeId: _storeId === -1 ? 0 : _storeId,
        doctorDeptId: _doctorDeptId === -1 ? 0 : _doctorDeptId,
        payRateTypeId: _payRateTypeId === -1 ? 0 : _payRateTypeId,
        payRate: Number(formFieldsPayInformation.payRate.value),
        bonusRatePerExam: Number(
          formFieldsPayInformation.bonusRatePerExam.value
        ),
        bonusExamLimit: Number(formFieldsPayInformation.bonusExamLimit.value),
        mrsexamPayRate: Number(formFieldsPayInformation.mrsexamPayRate.value),
        mrsexamAuditRate: Number(
          formFieldsPayInformation.mrsexamAuditRate.value
        ),
        mrsexamrateWhenAudited: Number(
          formFieldsPayInformation.mrsexamrateWhenAudited.value
        ),
        startDate: formFieldsPayInformation.startDate.value,
        dayOfWeek: _dayOfWeek === -1 ? 0 : _dayOfWeek,
        clexamPayrate: Number(formFieldsPayInformation.clexamPayrate.value),
      };
      PutPayInfoApi(_data)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.handleClose();
        })
        .catch((err) => {
          showSnackBar(
            err?.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else if (
      props.action === SetupUserConstants.ADD_UPDATE_STATUS.UPDATE &&
      props.Id === 0
    ) {
      const _data = {
        doctorId: props.doctorId,
        id: props.Id,
        storeId:
          Number(
            getIdByDescription(
              storeDropdown,
              formFieldsPayInformation.store.value.toString()
            )
          ) == -1
            ? 0
            : Number(
                getIdByDescription(
                  storeDropdown,
                  formFieldsPayInformation.store.value.toString()
                )
              ),
        doctorDeptId:
          Number(
            getIdByDescription(
              departmentDropdown,
              formFieldsPayInformation?.department.value.toString()
            )
          ) === -1
            ? 0
            : Number(
                getIdByDescription(
                  departmentDropdown,
                  formFieldsPayInformation?.department.value.toString()
                )
              ),
        payRateTypeId:
          Number(
            getIdByDescription(
              prtDropdown,
              formFieldsPayInformation.prt.value.toString()
            )
          ) === -1
            ? 0
            : Number(
                getIdByDescription(
                  prtDropdown,
                  formFieldsPayInformation.prt.value.toString()
                )
              ),
        payRate: Number(formFieldsPayInformation.payRate.value),
        bonusRatePerExam: Number(
          formFieldsPayInformation.bonusRatePerExam.value
        ),
        bonusExamLimit: Number(formFieldsPayInformation.bonusExamLimit.value),
        mrsexamPayRate: Number(formFieldsPayInformation.mrsexamPayRate.value),
        mrsexamAuditRate: Number(
          formFieldsPayInformation.mrsexamAuditRate.value
        ),
        mrsexamrateWhenAudited: Number(
          formFieldsPayInformation.mrsexamrateWhenAudited.value
        ),
        startDate: formFieldsPayInformation.startDate.value,
        dayOfWeek:
          Number(
            getIdByDescription(
              dayOfWeekDropdown,
              formFieldsPayInformation.day.value.toString()
            )
          ) === -1
            ? 0
            : Number(
                getIdByDescription(
                  dayOfWeekDropdown,
                  formFieldsPayInformation.day.value.toString()
                )
              ),
        clexamPayrate: Number(formFieldsPayInformation.clexamPayrate.value),
      };
      AddPayInformationApi(_data)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.handleClose();
        })
        .catch((err) => {
          showSnackBar(
            err?.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const fetchData = async () => {
    const result = await Promise.all([
      GetMasterLoopupByType("Department"),
      GetMasterLoopupByType("DayOfWeek"),
      GetMasterLoopupByType("PayRateType"),
    ]);
    const storeInput = sessionStorage.getItem("storeInput");
    if (
      props.prefilledFormData &&
      typeof storeInput === "string" &&
      storeInput?.length >= 3 &&
      store !== null
    ) {
      const result = await GetStoreDropdown(storeInput);
      setStoreDropdown(result.data.Result);
      const storeFromPrefilledData = props.prefilledFormData.store;
      const findStore = result.data.Result.find(
        (obj: CommonDropdownDTO) => obj.Code === storeFromPrefilledData.value
      );

      setStore(findStore);
      sessionStorage.removeItem("storeInput");
    }
    let updateDataResult = null;
    let updateDataResultStore = null;
    if (
      props.Id > 0 &&
      props.action === SetupUserConstants.ADD_UPDATE_STATUS.UPDATE
    ) {
      updateDataResult = await GetPayInfoApi(props.Id);
      if (
        updateDataResult.data.Result?.StoreNumber !== null &&
        updateDataResult.data.Result?.StoreNumber !== undefined
      ) {
        updateDataResultStore = await GetStoreDropdown(
          updateDataResult.data.Result?.StoreNumber || ""
        );
      }
    }
    const weekDropdown = [
      { Id: 0, Description: "All Days", Code: "Code" },
      ...result[1].data.Result,
    ];
    setDepartmentDropdown(result[0].data.Result);
    setDayOfWeekDropdown(weekDropdown);
    setPrtDropdown(result[2].data.Result);
    updateDataResultStore &&
      setStoreDropdown(updateDataResultStore.data.Result);
    if (props.Id > 0 && updateDataResult !== null) {
      updateStatus(
        updateDataResult.data.Result,
        setFormFieldsPayInformation,
        result[0].data.Result,
        result[1].data.Result,
        result[2].data.Result,
        updateDataResultStore?.data?.Result || [],
        setStore
      );
    } else if (
      props.Id !== 0 &&
      SetupUserConstants.ADD_UPDATE_STATUS.ADD === props.action &&
      props.doctorId === 0
    ) {
      let _data = props?.payinformationArray?.filter(
        (item: AddPayInformationArrayDTO) => {
          if (item.Id === props.Id) return item;
        }
      )[0];

      GetStoreDropdown(_data?.StoreNumber?.toString() || "")
        .then((res: any) => {
          const store = res.data.Result.find(
            (item: CommonDropdownDTO) =>
              item.Description === _data?.StoreNumber?.toString() ||
              item.Code === _data?.StoreNumber?.toString()
          );
          setStore(store ? store : null);
          setFormFieldsPayInformation({
            ...formFieldsPayInformation,
            store: { value: store.Description, error: "" },
          });
          setStoreInputValue(_data?.StoreNumber?.toString() || "");
        })
        .catch((err) => {});
    }
  };

  const handleStoreInputChange = (
    _event: SyntheticEvent<Element, Event>,
    value: string,
    _reason: AutocompleteInputChangeReason
  ) => {
    setStoreInputValue(value);
    if (props.Id > 0 && props.action === "update" && value !== store?.Code) {
      setStore(null);
    }
  };

  const fetchStore = async () => {
    if (debouncedStorInputValue.length >= 3) {
      setLoading(true);

      const result = await GetStoreDropdown(debouncedStorInputValue);
      setLoading(false);
      setStoreDropdown(result.data.Result);
      sessionStorage.setItem("storeInput", debouncedStorInputValue);
    }
  };

  const handleChangeMultiselectDropDown = (
    newValue: CommonDropdownDTO,
    keyName: string
  ) => {
    setStore(newValue);
    setFormFieldsPayInformation({
      ...formFieldsPayInformation,
      [keyName]: {
        value: newValue.Description,
        error: "",
      },
    });
    setStoreInputValue("");
  };

  React.useEffect(() => {
    fetchData();
  }, []);

  React.useEffect(() => {
    fetchStore();
  }, [debouncedStorInputValue]);

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h2">
          {(props.action === SetupUserConstants.ADD_UPDATE_STATUS.UPDATE ||
            props.prefilledFormData) &&
          props.Id !== 0
            ? "Update Pay Information"
            : "Add Pay Information"}
        </Typography>
        <Button
          className={style.crossBtn}
          data-testid="add-new-rule-modal-close-button"
          onClick={props.handleClose}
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
        noValidate
        className={`${style.formFields} ${style.modalInner}`}
        data-testid="form"
      >
        <Box className={style.formGroup}>
          <Grid container spacing={"20px"}>
            <Grid item xs={12} md={6}>
              <AutocompleteComponent
                loading={loading}
                storeInputValue={storeInputValue}
                store={store}
                handleChangeMultiselectDropDown={
                  handleChangeMultiselectDropDown
                }
                handleStoreInputChange={handleStoreInputChange}
                options={storeDropdown}
                gridSize={12}
                hasError={Boolean(formFieldsPayInformation.store.error)}
                setStore={setStore}
              />
            </Grid>
            <Grid item xs={12} md={6} sx={{ marginTop: "18px" }}>
              <InputLabel className={style.inputLabel} htmlFor="department">
                Department*
              </InputLabel>
              <Select
                labelId="department"
                id="department"
                name="department"
                value={formFieldsPayInformation.department.value}
                onChange={(e) => handleChangeOrderDropdown(e, "department")}
                className={style.selectInput}
                data-testid="department-select"
                displayEmpty
                error={Boolean(formFieldsPayInformation.department.error)}
                size="small"
              >
                <MenuItem value={""} disabled>
                  {PayInformationConstants.PLACEHOLDER.DEPARTMENT}
                </MenuItem>
                {departmentDropdown.map((item: CommonDropdownDTO) => (
                  <MenuItem key={item.Id} value={item.Description}>
                    {item.Description}
                  </MenuItem>
                ))}
              </Select>
              {formFieldsPayInformation.department.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formFieldsPayInformation.department.error}
                </FormHelperText>
              )}
            </Grid>
            <Grid item xs={12} md={6}>
              <InputLabel className={style.inputLabel} htmlFor="payRate">
                Pay Rates $
              </InputLabel>
              <TextField
                margin="normal"
                required
                fullWidth
                id="payRate"
                placeholder={PayInformationConstants.PLACEHOLDER.PAY_RATE}
                name="payRate"
                type="number"
                className={style.textInput}
                value={formFieldsPayInformation.payRate.value}
                onChange={handleChangeTextInput}
                disabled={false}
                error={Boolean(formFieldsPayInformation.payRate.error)}
                size="small"
                data-testid="input-payRate"
                inputProps={{
                  min: 0,
                }}
                helperText={formFieldsPayInformation.payRate.error}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <InputLabel className={style.inputLabel} htmlFor="prt">
                PRT
              </InputLabel>
              <Select
                labelId="prt"
                id="prt"
                name="prt"
                value={formFieldsPayInformation.prt.value}
                onChange={(e) => handleChangeOrderDropdown(e, "prt")}
                className={style.selectInput}
                data-testid="prt-select"
                displayEmpty
                error={Boolean(formFieldsPayInformation.prt.error)}
                size="small"
              >
                <MenuItem value={""} disabled>
                  {PayInformationConstants.PLACEHOLDER.PRT}
                </MenuItem>
                {prtDropdown.map((item: CommonDropdownDTO) => (
                  <MenuItem key={item.Id} value={item.Description}>
                    {item.Description}
                  </MenuItem>
                ))}
              </Select>
              {formFieldsPayInformation.prt.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formFieldsPayInformation.prt.error}
                </FormHelperText>
              )}
            </Grid>
            <Grid item xs={12} md={6}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="bonusRatePerExam"
              >
                BRP Exam
              </InputLabel>
              <TextField
                margin="normal"
                required
                fullWidth
                id="bonusRatePerExam"
                placeholder={PayInformationConstants.PLACEHOLDER.BRP_EXAM}
                name="bonusRatePerExam"
                type="number"
                className={style.textInput}
                value={formFieldsPayInformation.bonusRatePerExam.value}
                onChange={handleChangeTextInput}
                disabled={false}
                error={Boolean(formFieldsPayInformation.bonusRatePerExam.error)}
                size="small"
                data-testid="input-bonusRatePerExam"
                inputProps={{
                  min: 0,
                }}
                helperText={formFieldsPayInformation.bonusRatePerExam.error}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <InputLabel className={style.inputLabel} htmlFor="bonusExamLimit">
                BEL
              </InputLabel>
              <TextField
                margin="normal"
                required
                fullWidth
                id="bonusExamLimit"
                placeholder={PayInformationConstants.PLACEHOLDER.BEL}
                name="bonusExamLimit"
                type="number"
                className={style.textInput}
                value={formFieldsPayInformation.bonusExamLimit.value}
                onChange={handleChangeTextInput}
                disabled={false}
                error={Boolean(formFieldsPayInformation.bonusExamLimit.error)}
                size="small"
                data-testid="input-bonusExamLimit"
                inputProps={{
                  min: 0,
                }}
                helperText={formFieldsPayInformation.bonusExamLimit.error}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <InputLabel className={style.inputLabel} htmlFor="mrsexamPayRate">
                MPS EPR
              </InputLabel>
              <TextField
                margin="normal"
                required
                fullWidth
                id="mrsexamPayRate"
                placeholder={PayInformationConstants.PLACEHOLDER.MPS_EPR}
                name="mrsexamPayRate"
                type="number"
                className={style.textInput}
                value={formFieldsPayInformation.mrsexamPayRate.value}
                onChange={handleChangeTextInput}
                disabled={false}
                error={Boolean(formFieldsPayInformation.mrsexamPayRate.error)}
                size="small"
                data-testid="input-mrsexamPayRate"
                inputProps={{
                  min: 0,
                }}
                helperText={formFieldsPayInformation.mrsexamPayRate.error}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="mrsexamAuditRate"
              >
                MEAR$
              </InputLabel>
              <TextField
                margin="normal"
                required
                fullWidth
                id="mrsexamAuditRate"
                placeholder={PayInformationConstants.PLACEHOLDER.MEAR}
                name="mrsexamAuditRate"
                type="number"
                className={style.textInput}
                value={formFieldsPayInformation.mrsexamAuditRate.value}
                onChange={handleChangeTextInput}
                disabled={false}
                error={Boolean(formFieldsPayInformation.mrsexamAuditRate.error)}
                size="small"
                inputProps={{
                  "data-testid": "input-mrsexamAuditRate",
                  min: 0,
                }}
                helperText={formFieldsPayInformation.mrsexamAuditRate.error}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="mrsexamrateWhenAudited"
              >
                MERWA$
              </InputLabel>
              <TextField
                margin="normal"
                required
                fullWidth
                id="mrsexamrateWhenAudited"
                placeholder={PayInformationConstants.PLACEHOLDER.MERWA}
                name="mrsexamrateWhenAudited"
                type="number"
                className={style.textInput}
                value={formFieldsPayInformation.mrsexamrateWhenAudited.value}
                onChange={handleChangeTextInput}
                disabled={false}
                error={Boolean(
                  formFieldsPayInformation.mrsexamrateWhenAudited.error
                )}
                size="small"
                inputProps={{
                  "data-testid": "input-mrsexamrateWhenAudited",
                  min: 0,
                }}
                helperText={
                  formFieldsPayInformation.mrsexamrateWhenAudited.error
                }
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <InputLabel className={style.inputLabel} htmlFor="clexamPayrate">
                CLPER$
              </InputLabel>
              <TextField
                margin="normal"
                required
                fullWidth
                id="clexamPayrate"
                placeholder={PayInformationConstants.PLACEHOLDER.MERWA}
                name="clexamPayrate"
                type="text"
                className={style.textInput}
                value={formFieldsPayInformation.clexamPayrate.value}
                onChange={handleChangeTextInput}
                disabled={false}
                error={Boolean(formFieldsPayInformation.clexamPayrate.error)}
                size="small"
                inputProps={{
                  "data-testid": "input-clexamPayrate",
                  min: 0,
                }}
                helperText={formFieldsPayInformation.clexamPayrate.error}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <InputLabel className={style.inputLabel} htmlFor="startDate">
                Start Date *
              </InputLabel>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DesktopDatePicker
                  className={`${style.textInput} ${style.datePicker}`}
                  value={formFieldsPayInformation?.startDate?.value}
                  onChange={(newValue) =>
                    setFormFieldsPayInformation((prevState: any) => {
                      return {
                        ...prevState,
                        startDate: {
                          value: newValue,
                          error: "",
                        },
                      };
                    })
                  }
                  slotProps={{
                    textField: {
                      size: "small",
                      inputProps: {
                        "data-testid": "startDate",
                      },
                      error: Boolean(formFieldsPayInformation.startDate.error),
                      helperText: formFieldsPayInformation.startDate.error,
                    },
                  }}
                />
              </LocalizationProvider>
            </Grid>
            <Grid item xs={12} md={6}>
              <InputLabel className={style.inputLabel} htmlFor="day">
                Day
              </InputLabel>
              <Select
                labelId="day"
                id="day"
                name="day"
                value={formFieldsPayInformation.day.value}
                onChange={(e) => handleChangeOrderDropdown(e, "day")}
                className={style.selectInput}
                data-testid="day-select"
                displayEmpty
                error={false}
                size="small"
              >
                <MenuItem value={""} disabled>
                  {PayInformationConstants.PLACEHOLDER.DAY}
                </MenuItem>
                {dayOfWeekDropdown.map((item: CommonDropdownDTO) => (
                  <MenuItem key={item.Id} value={item.Description}>
                    {item.Description}
                  </MenuItem>
                ))}
              </Select>
            </Grid>
          </Grid>
        </Box>
      </Box>
      <Box>
        <Button
          onClick={handleSave}
          className={`rightAlignedActionBtn ${style.addBtn}`}
          data-testid="save-btn"
        >
          SAVE
        </Button>
      </Box>
    </Box>
  );
}

export default PayInformationModal;
