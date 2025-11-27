import {
  AlertColor,
  Button,
  InputLabel,
  TextField,
  Typography,
} from "@mui/material";
import { Box } from "@mui/system";
import { IconDTO } from "../../../../../../host/src/types/IconSVG.types";

import dynamic from "next/dynamic";
import style from "./AddNewBin.module.scss";
import { useState } from "react";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { AddNewBinConstants } from "@/constants/StagingBinView.constants";
import { SelectOption } from "@/types/jobTracking.types";
import {
  SNACKBAR_COLOR_TYPE,
  isEnter,
  orderNumberRegex,
} from "@root/host/src/constants/common.constants";
import MultiSelect from "../MultiSelect/Multiselect";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  AddNewStagingBin,
  DeleteStagingBin,
} from "@/service/staging-bin-view.service";
import { Message, orderResponse } from "@/types/staging-bin-view.types";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddNewBin = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isDeleteMode: boolean;
  getStagingBinViewData: () => void;
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
}) => {
  const { showSnackBar } = useSnackBar();
  const {
    setModalOpen,
    isDeleteMode,
    getStagingBinViewData,
    messages,
    setMessages,
  } = props;
  const handleClose = () => setModalOpen(false);
  const [orderNumberSelectOptions, setOrderNumberSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [orderNumberSelectData, setOrderNumberSelectData] = useState<
    SelectOption[]
  >([]);

  const [traySelectOptions, setTraySelectOptions] = useState<SelectOption[]>(
    []
  );
  const [traySelectData, setTraySelectData] = useState<SelectOption[]>([]);
  const [formValues, setFormValues] = useState<any>({
    remark: {
      value: "",
      error: false,
      errorMessage: AddNewBinConstants.ERROR.REMARK,
    },
    orderNumbers: {
      value: [],
      error: false,
      errorMessage: AddNewBinConstants.ERROR.ORDER_NUMBER,
    },
    trayNumbers: {
      value: [],
      error: false,
      errorMessage: AddNewBinConstants.ERROR.TRAY_NUMBER,
    },
    orderTrayNumber: {
      value: "",
      error: false,
      errorMessage: AddNewBinConstants.ERROR.ORDER_TRAY_NUMBER,
    },
  });
  const handleChangeMultiselectDropDown = (
    newValue: SelectOption[],
    keyName: string
  ) => {
    switch (keyName) {
      case "orderNumbers":
        setOrderNumberSelectData(newValue);
        break;
      case "trayNumbers":
        setTraySelectData(newValue);
        break;
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let { name, value } = e.target;

    if (name === "orderTrayNumber" && isEnter.test(value)) {
      let _item: SelectOption[] = [];
      let _itemTray: SelectOption[] = [];
      let inValidNumber: string[] = [];
      const _value = [
        ...value.split("\n"),
        ...orderNumberSelectData.map((item: SelectOption) => item.Code),
        ...traySelectData.map((item: SelectOption) => item.Code),
      ];
      const uniqueArray = _value.filter(function (item, pos) {
        return _value.indexOf(item) == pos;
      });
      uniqueArray.forEach((item: string) => {
        if (item.length !== 0 && item.length <= 15) {
          if (item.length <= 6) {
            _itemTray?.push({ Id: 1, Code: item, Description: item });
          } else if (item.length > 6)
            _item?.push({ Id: 1, Code: item, Description: item });
        } else {
          item !== "" && inValidNumber.push(item);
        }
      });

      if (inValidNumber.length !== 0) {
        showSnackBar(
          AddNewBinConstants.ERROR.INVALID_NUMBER + inValidNumber.join(", "),
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      }
      const _resItem: SelectOption[] = [..._item];
      const _resItemTray: SelectOption[] = [..._itemTray];
      setOrderNumberSelectData([..._resItem]);
      setTraySelectData([..._resItemTray]);
      setFormValues({
        ...formValues,
        orderTrayNumber: {
          value: "",
          error: false,
          errorMessage: "",
        },
        orderNumbers: {
          value: [..._resItem.map((item: SelectOption) => item.Code)],
          error: false,
          errorMessage: "",
        },
        trayNumbers: {
          value: [..._resItemTray.map((item: SelectOption) => item.Code)],
          error: false,
          errorMessage: "",
        },
      });
      value = "";
    } else if (name === "orderTrayNumber" && !orderNumberRegex.test(value)) {
      setFormValues({
        ...formValues,
        orderTrayNumber: {
          ...formValues.orderTrayNumber.value,
          error: true,
          errorMessage: AddNewBinConstants.ERROR.ORDER_TRAY_NUMBER,
        },
      });
    } else {
      setFormValues({
        ...formValues,
        [name]: {
          ...formValues[name as keyof typeof formValues],
          value,
          error: false,
        },
      });
    }
  };
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formFields = Object.keys(formValues);
    let newFormValues = { ...formValues };
    for (let index = 0; index < formFields.length; index++) {
      const currentField = formFields[index];
      if (
        currentField === "orderTrayNumber" ||
        currentField === "trayNumbers" ||
        currentField === "orderNumbers"
      ) {
        let _error = true;
        if (orderNumberSelectData.length !== 0 || traySelectData.length !== 0) {
          _error = false;
        }
        newFormValues = {
          ...newFormValues,
          orderTrayNumber: {
            value: "",
            error: _error,
            errorMessage: AddNewBinConstants.ERROR.ORDER_TRAY_NUMBER,
          },
          trayNumbers: {
            value: traySelectData.map((obj) => obj.Code),
            error: _error,
            errorMessage: AddNewBinConstants.ERROR.TRAY_NUMBER,
          },
          orderNumbers: {
            value: orderNumberSelectData.map((obj) => obj.Code),
            error: _error,
            errorMessage: AddNewBinConstants.ERROR.ORDER_NUMBER,
          },
        };
      }
    }
    setFormValues(newFormValues);

    const isOrderNumPass =
      newFormValues.orderNumbers.value &&
      newFormValues.orderNumbers.value.length
        ? newFormValues.orderNumbers.value.every((str: string) =>
            orderNumberRegex.test(str.toString())
          )
        : true;
    const isTrayNumPass =
      newFormValues.trayNumbers.value && newFormValues.trayNumbers.value.length
        ? newFormValues.trayNumbers.value.every((str: string) =>
            orderNumberRegex.test(str.toString())
          )
        : true;

    if (
      !(
        newFormValues.orderNumbers.error ||
        newFormValues.trayNumbers.error ||
        newFormValues?.remark?.error ||
        !isOrderNumPass ||
        !isTrayNumPass
      )
    ) {
      const payload = {
        OrderNumber: newFormValues.orderNumbers.value,
        TrayNumber: newFormValues.trayNumbers.value,
        Remarks: newFormValues?.remark?.value || "",
      };
      if (isDeleteMode) {
        DeleteStagingBin(payload)
          .then((res: any) => {
            const result = res.data;
            if (result?.Error != null) {
              showSnackBar(
                res.Error.Message,
                SNACKBAR_COLOR_TYPE.ERROR as AlertColor
              );
            }
            if (result?.SuccessMessage != null) {
              showSnackBar(
                result.SuccessMessage,
                SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
              );
            }
            result?.Result.map((item: orderResponse) => {
              if (!item.IsSuccess) {
                setMessages((prevMessages: any) => [
                  ...prevMessages,
                  {
                    id: item.OrderNumber,
                    message: item.Message,
                    open: true,
                  },
                ]);
              }
            });
            getStagingBinViewData();
            setFormValues({
              remark: {
                value: "",
                error: false,
                errorMessage: AddNewBinConstants.ERROR.REMARK,
              },
              orderNumbers: {
                value: [],
                error: false,
                errorMessage: AddNewBinConstants.ERROR.ORDER_NUMBER,
              },
              trayNumbers: {
                value: [],
                error: false,
                errorMessage: AddNewBinConstants.ERROR.TRAY_NUMBER,
              },
              orderTrayNumber: {
                value: "",
                error: false,
                errorMessage: AddNewBinConstants.ERROR.ORDER_TRAY_NUMBER,
              },
            });
            setOrderNumberSelectData([]);
            setTraySelectData([]);
            setOrderNumberSelectOptions([]);
            setTraySelectOptions([]);
            handleClose();
          })
          .catch((err) => {
            showSnackBar(
              err.response
                ? err?.response?.data?.Error?.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
            err?.response?.data?.Result.map((item: orderResponse) => {
              if (!item.IsSuccess) {
                setMessages((prevMessages: any) => [
                  ...prevMessages,
                  {
                    id: item.OrderNumber,
                    message: item.Message,
                    open: true,
                  },
                ]);
              }
            });
          });
        setOrderNumberSelectData([]);
        setTraySelectData([]);
        setOrderNumberSelectOptions([]);
        setTraySelectOptions([]);
        handleClose();
      } else {
        AddNewStagingBin(payload)
          .then((res: any) => {
            const result = res.data;
            if (result?.Error != null) {
              showSnackBar(
                res.Error.Message,
                SNACKBAR_COLOR_TYPE.ERROR as AlertColor
              );
            }
            if (result?.SuccessMessage != null) {
              showSnackBar(
                result.SuccessMessage,
                SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
              );
            }
            result?.Result.map((item: orderResponse) => {
              if (!item.IsSuccess) {
                setMessages((prevMessages: any) => [
                  ...prevMessages,
                  {
                    id: item.OrderNumber,
                    message: item.Message,
                    open: true,
                  },
                ]);
              }
            });
            getStagingBinViewData();
            setFormValues({
              remark: {
                value: "",
                error: false,
                errorMessage: AddNewBinConstants.ERROR.REMARK,
              },
              orderNumbers: {
                value: [],
                error: false,
                errorMessage: AddNewBinConstants.ERROR.ORDER_NUMBER,
              },
              trayNumbers: {
                value: [],
                error: false,
                errorMessage: AddNewBinConstants.ERROR.TRAY_NUMBER,
              },
              orderTrayNumber: {
                value: "",
                error: false,
                errorMessage: AddNewBinConstants.ERROR.ORDER_TRAY_NUMBER,
              },
            });
            setOrderNumberSelectData([]);
            setTraySelectData([]);
            setOrderNumberSelectOptions([]);
            setTraySelectOptions([]);
            handleClose();
          })
          .catch((err) => {
            showSnackBar(
              err.response
                ? err?.response?.data?.Error?.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
            err?.response?.data?.Result.map((item: orderResponse) => {
              if (!item.IsSuccess) {
                setMessages((prevMessages: any) => [
                  ...prevMessages,
                  {
                    id: item.OrderNumber,
                    message: item.Message,
                    open: true,
                  },
                ]);
              }
            });
          });
        setOrderNumberSelectData([]);
        setTraySelectData([]);
        setOrderNumberSelectOptions([]);
        setTraySelectOptions([]);
        handleClose();
      }
    } else {
      showSnackBar(
        newFormValues?.remark?.error
          ? AddNewBinConstants.ERROR.REMARK
          : AddNewBinConstants.ERROR.ORDER_TRAY_NUMBER,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  return (
    <>
      <Box className={style.modalWrapper}>
        <Box className={style.modalHeader}>
          <Typography
            className={style.modalHeading}
            variant="h6"
            component="h4"
          >
            {isDeleteMode ? "Delete Order To Bin" : "Add Order To Bin"}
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
        <Box component="form" noValidate onSubmit={handleSubmit}>
          <Box className={style.formGroup}>
            <div className={style.formRowContainer}>
              <div className={style.formFieldContainer}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="orderTrayNumber"
                >
                  Order Number or Tray Number *
                </InputLabel>
                <TextField
                  required
                  fullWidth
                  id="orderTrayNumber"
                  placeholder={AddNewBinConstants.PLACEHOLDER.ORDER_TRAY_NUMBER}
                  name="orderTrayNumber"
                  type="text"
                  className={style.textField}
                  value={formValues?.orderTrayNumber?.value}
                  onChange={handleChange}
                  error={formValues?.orderTrayNumber?.error}
                  helperText={
                    formValues.orderTrayNumber?.error &&
                    formValues.orderTrayNumber?.errorMessage
                  }
                  multiline
                  rows={2}
                />
              </div>
            </div>
            <div className={style.formRowContainer}>
              <div className={style.formFieldContainer}>
                <InputLabel className={style.inputLabel} htmlFor="remark">
                  Remark
                </InputLabel>
                <TextField
                  required
                  fullWidth
                  id="remark"
                  placeholder={AddNewBinConstants.PLACEHOLDER.REMARK}
                  name="remark"
                  type="text"
                  multiline
                  rows={2}
                  className={style.textField}
                  value={formValues.remark?.value}
                  onChange={handleChange}
                  error={formValues.remark?.error}
                  helperText={
                    formValues.remark?.error && formValues.remark?.errorMessage
                  }
                />
              </div>
            </div>
            <div className={style.formRowContainer}>
              <div className={style.formFieldContainer}>
                <MultiSelect
                  label={
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="OrderNumberLabel"
                    >
                      Order Numbers Selected
                    </InputLabel>
                  }
                  changeHandler={handleChangeMultiselectDropDown}
                  list={orderNumberSelectOptions}
                  keyName={"orderNumbers"}
                  value={orderNumberSelectData}
                  placeHolderText={AddNewBinConstants.PLACEHOLDER.ORDER_NUMBER}
                  open={false}
                  isTextValueDisabled={true}
                />
              </div>
            </div>
            <div className={style.formRowContainer}>
              <div className={style.formFieldContainer}>
                <MultiSelect
                  label={
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="TrayNumberLabel"
                    >
                      Tray Numbers Selected
                    </InputLabel>
                  }
                  changeHandler={handleChangeMultiselectDropDown}
                  list={traySelectOptions}
                  keyName={"trayNumbers"}
                  value={traySelectData}
                  placeHolderText={AddNewBinConstants.PLACEHOLDER.TRAY_NUMBER}
                  open={false}
                  isTextValueDisabled={true}
                />
              </div>
            </div>
            <div className={style.formRowContainer}>
              <div className={style.formFieldContainer}>
                <div className={style.itemScanned}>
                  Item Scanned:{" "}
                  {orderNumberSelectData?.length !== 0 ||
                  traySelectData?.length !== 0
                    ? orderNumberSelectData?.length + traySelectData?.length
                    : 0}
                </div>
              </div>
            </div>
          </Box>
          <Button
            type="submit"
            fullWidth
            variant="contained"
            className={`rightAlignedActionBtn ${style.addBtn}`}
          >
            {isDeleteMode ? "Delete" : "Add"}
          </Button>
        </Box>
      </Box>
    </>
  );
};

export default AddNewBin;
