import React, {
  FunctionComponent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import styles from "./OverrideTerminal.module.scss";
import {
  OverrideTerminalProps,
  addOverrideTerminalPayloadType,
  overrideTerminalData,
  overrideTerminalDataProps,
} from "@/types/Checkout.types";
import {
  TextField,
  FormControl,
  Select,
  MenuItem,
  SelectChangeEvent,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  AlertColor,
  FormHelperText,
} from "@mui/material";
import plusIcon from "../../../../../../assets/Images/icons/plus-in-circle.svg";
import Image from "next/image";
import {
  addOverrideTerminalPaymentToCart,
  getPaymentTypeByStoreNumber,
  removeOverrideTerminalPaymentToCart,
} from "@/service/order.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { CartPayment } from "@/types/Cart.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const OverrideTerminal = (props: OverrideTerminalProps) => {
  const INITIAL_VALUES: overrideTerminalData = {
    paymentType: {
      value: "",
      error: false,
      errorMessage: "",
    },
    amount: {
      value: "",
      error: false,
      errorMessage: "",
    },
    remark: {
      value: "",
    },
  };
  const { showSnackBar } = useSnackBar();
  const [inputdata, setInputData] =
    useState<overrideTerminalData>(INITIAL_VALUES);
  const [rowDataForOverride, setRowDataForOverride] = useState<
    overrideTerminalDataProps[]
  >([]);
  const [paymentTypeOptions, setPaymentTypeOptions] = React.useState([]);
  const [storeNum, setStoreNum] = React.useState<string | null>(null);
  const hasPageBeenRendered = useRef(false);

  const balanceAmount =
    props.cartData &&
    (
      props.cartData?.TotalPatientResponsibility -
      props.cartData?.TotalPayment -
      props.cartData?.AppliedPatientCreditAmount
    ).toFixed(2);

  const availablePaymentOptions = useMemo(() => {
    if (!paymentTypeOptions || !rowDataForOverride) return [];

    return paymentTypeOptions.filter(
      (option: any) =>
        !rowDataForOverride.some(
          (payment) => Number(payment.paymentTypeId) === Number(option.Id)
        )
    );
  }, [paymentTypeOptions, rowDataForOverride]);

  useEffect(() => {
    const updatedData: overrideTerminalDataProps[] = [];
    if (props.cartData?.CartPayments) {
      props.cartData?.CartPayments?.map((item, index) => {
        updatedData?.push({
          paymentType: item.PaymentTypeDescription,
          amount: item.Amount.toString(),
          remark: item.Remark as string,
          id: item.Id,
          paymentTypeId: item.PaymentTypeId,
        });
        setRowDataForOverride(updatedData);
      });
    }
  }, [props.isOverrideClicked]);

  useEffect(() => {
    if (hasPageBeenRendered.current) {
      if (!props.overrideTerminalValue) {
        const updatedPayload: addOverrideTerminalPayloadType = {
          CartId: Number(props.cartId),
          IsOverrideTerminalEnabled: props.overrideTerminalValue,
        };
        addOverrideTerminal(updatedPayload);
      }
    }
    hasPageBeenRendered.current = true;
  }, [props.overrideTerminalValue]);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreNum(
        JSON.parse(localStorage?.getItem("selectedStore") as string)
          ?.StoreNumber
      );
    }
  }, [typeof window !== "undefined" && localStorage.getItem("selectedStore")]);

  const handleSelectChange = (e: SelectChangeEvent<number | string>) => {
    const { name, value } = e.target;
    setInputData({
      ...inputdata,
      [name]: {
        value: value,
        error: false,
        errorMessage: "",
      },
    });
  };

  const payload: addOverrideTerminalPayloadType = {
    CartId: Number(props.cartId),
    IsOverrideTerminalEnabled: props.overrideTerminalValue,
    OverridePayment: {
      PaymentTypeId: Number(
        inputdata.paymentType.value.toString().split("_")[0]
      ),
      Amount: Number(inputdata.amount.value),
      Remark: inputdata.remark.value,
    },
  };

  const addOverrideTerminal = async (
    payload: addOverrideTerminalPayloadType
  ) => {
    await addOverrideTerminalPaymentToCart(payload)
      .then((res) => {
        props.setCartData(res.data.Result);
        const updatedData: overrideTerminalDataProps[] = [];

        if (res.data.Result?.CartPayments) {
          res.data.Result?.CartPayments?.map((item: CartPayment) => {
            updatedData?.push({
              paymentType: item.PaymentTypeDescription,
              amount: item.Amount.toString(),
              remark: item.Remark as string,
              id: item.Id,
              paymentTypeId: item.PaymentTypeId,
            });
            setRowDataForOverride(updatedData);
          });
        }
        setInputData(INITIAL_VALUES);
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setInputData(INITIAL_VALUES);
      });
  };

  const handleAdd = () => {
    if (props.disablePaymentMethod || props.cartHasEasyReorderSubscription) {
      return;
    }
    const formFields = Object.keys(inputdata);
    let newFormValues = { ...inputdata };
    let isError = false;
    for (let index = 0; index < formFields.length; index++) {
      const currentField = formFields[index];
      const currentValue =
        inputdata[currentField as keyof typeof inputdata].value;
      if (currentField === "paymentType" && !currentValue) {
        newFormValues.paymentType.error = true;
        newFormValues.paymentType.errorMessage = "Please select payment type";
        isError = true;
      } else if (currentField === "amount" && !currentValue) {
        newFormValues.amount.error = true;
        newFormValues.amount.errorMessage = "Please enter amount";
        isError = true;
      } else if (
        currentField === "amount" &&
        currentValue != "" &&
        balanceAmount !== undefined
      ) {
        if (
          Number(currentValue) > Number(balanceAmount) ||
          Number(currentValue) === 0
        ) {
          newFormValues.amount.error = true;
          newFormValues.amount.errorMessage = "Please enter valid amount";
          isError = true;
        }
      } else {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof inputdata],
            error: false,
          },
        };
      }
    }
    setInputData(newFormValues);
    if (!isError) {
      addOverrideTerminal(payload);
    }
  };

  const handleDataInput = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    type: string
  ) => {
    if (e.target.name === "amount") {
      if (/^\d*\.?\d{0,2}$/.test(e.target.value)) {
        setInputData({
          ...inputdata,
          [type]: {
            value: e.target.value,
            error: false,
            errorMessage: "",
          },
        });
      }
    } else {
      setInputData({
        ...inputdata,
        [type]: {
          value: e.target.value,
          error: false,
          errorMessage: "",
        },
      });
    }
  };

  const getPaymentType = async (storeNumber: string) => {
    await getPaymentTypeByStoreNumber(storeNumber)
      .then((res) => {
        setPaymentTypeOptions(res.data.Result);
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    if (storeNum && props.isOverrideClicked) {
      getPaymentType(storeNum as string);
    }
  }, [storeNum, props.isOverrideClicked]);

  const handleDeleteOverridePayment = async (
    row: overrideTerminalDataProps
  ) => {
    await removeOverrideTerminalPaymentToCart(props.cartId, row.id)
      .then((res) => {
        props.setCartData(res.data.Result);
        const updatedData: overrideTerminalDataProps[] = [];
        if (res.data.Result?.CartPayments.length > 0) {
          res.data.Result?.CartPayments?.map((item: CartPayment) => {
            updatedData?.push({
              paymentType: item.PaymentTypeDescription,
              amount: item.Amount.toString(),
              remark: item.Remark as string,
              id: item.Id,
              paymentTypeId: item.PaymentTypeId,
            });
            setRowDataForOverride(updatedData);
          });
        } else {
          setRowDataForOverride([]);
        }
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  return (
    <div
      className={styles.overrideTerminalContainer}
      data-testid="overrideTerminalContainer"
    >
      {props.overrideTerminalValue && (
        <>
          <div className={styles.overrideDataRow} data-testid="overrideDataRow">
            <div className={styles.overrideDataColumn}>
              <span>Select Payment</span>
              <FormControl
                fullWidth
                className={styles.overrideDataSelect}
                size="small"
                error={inputdata.paymentType.error}
              >
                <Select
                  value={inputdata.paymentType.value}
                  name="paymentType"
                  onChange={handleSelectChange}
                  displayEmpty
                  renderValue={(value) => {
                    const option: any = paymentTypeOptions?.find(
                      ({ Description }) =>
                        Description === value?.toString().split("_")[1]
                    );
                    return value ? option?.Description : "Select";
                  }}
                >
                  {availablePaymentOptions?.map(
                    ({ Description, Id }, index) => {
                      return (
                        <MenuItem key={index} value={`${Id}_${Description}`}>
                          {Description}
                        </MenuItem>
                      );
                    }
                  )}
                </Select>
                <FormHelperText className={styles.errorText}>
                  {inputdata.paymentType.error &&
                    inputdata.paymentType.errorMessage}
                </FormHelperText>
              </FormControl>
            </div>
            <div className={styles.overrideDataColumn}>
              <span>Amount</span>
              <FormControl fullWidth>
                <TextField
                  id="demo-simple-select"
                  value={inputdata.amount.value}
                  name="amount"
                  onChange={(e) => handleDataInput(e, "amount")}
                  className={styles.textInput}
                  placeholder="Amount"
                  type="number"
                  inputProps={{
                    maxLength: 5,
                    step: "0.01",
                    onWheel: (e: any) => {
                      e.preventDefault();
                      e.target.blur();
                    },
                  }}
                  error={inputdata.amount.error}
                />
                <FormHelperText className={styles.errorText}>
                  {inputdata.amount.error && inputdata.amount.errorMessage}
                </FormHelperText>
              </FormControl>
            </div>
            <div className={styles.overrideDataColumn}>
              <span>Remark</span>
              <FormControl fullWidth>
                <TextField
                  id="demo-simple-select"
                  value={inputdata.remark.value}
                  name="remark"
                  onChange={(e) => handleDataInput(e, "remark")}
                  className={styles.textInput}
                  placeholder="Remark"
                  type="text"
                  inputProps={{
                    maxLength: 15,
                  }}
                />
              </FormControl>
            </div>
            <Image
              src={plusIcon}
              alt="plus-icon"
              height={20}
              width={20}
              className={
                props.disablePaymentMethod ||
                props.cartHasEasyReorderSubscription
                  ? `${styles.addIcon} ${styles.addIcondisabled}`
                  : styles.addIcon
              }
              onClick={handleAdd}
            />
          </div>
          {rowDataForOverride && rowDataForOverride?.length > 0 && (
            <TableContainer sx={{ overflow: "auto" }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell className={styles.tableHeadContent}>
                      Payment
                    </TableCell>
                    <TableCell className={styles.tableHeadContent}>
                      Amount
                    </TableCell>
                    <TableCell className={styles.tableHeadContent}>
                      Remark
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rowDataForOverride.map((row, index) => (
                    <TableRow key={index}>
                      <TableCell className={styles.tableRowContent}>
                        {row.paymentType}
                      </TableCell>
                      <TableCell className={styles.tableRowContent}>
                        ${Number(row.amount).toFixed(2)}
                      </TableCell>
                      <TableCell className={styles.tableRowContent}>
                        {row.remark ? row.remark : "-"}
                      </TableCell>
                      <TableCell className={styles.tableRowContent}>
                        <div
                          className={styles.tableIconContent}
                          onClick={() => handleDeleteOverridePayment(row)}
                        >
                          <IconSVG
                            width="24"
                            height="24"
                            viewBox="0 -960 960 960"
                            fill="#7B7E7B"
                            name="rounded_minus_icon"
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </>
      )}
    </div>
  );
};

export default OverrideTerminal;
