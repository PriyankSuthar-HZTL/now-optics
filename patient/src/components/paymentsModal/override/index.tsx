import Input from "@/components/common/input";
import SelectInput from "@/components/common/selectinput";
import styles from "../PaymentsModal.module.scss";
import { useState, useEffect, ChangeEvent } from "react";
import {
  getPaymentType,
  overrideTerminal,
} from "@/service/patientOrder.service";
import { BaseAxiosErrorType } from "@/types/orderTab.types";
import { SelectOptions } from "@/types/BaseInput.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { validateWriteOffInputs } from "@/utils/validation";

function Override({
  id,
  handleActionChange,
  fetchPaymentDetails,
  fetchPaymentDetailTable,
  balance,
  setLoading,
  handleShowMsg,
}: {
  id: number;
  handleActionChange: (value: "" | "Adjust" | "Override") => void;
  fetchPaymentDetails: () => Promise<void>;
  fetchPaymentDetailTable: () => Promise<void>;
  balance: number | undefined;
  setLoading?: (value: boolean) => void;
  handleShowMsg?: (msg: string, err: boolean) => void;
}) {
  const [storeNum, setStoreNum] = useState(-1);
  const [selectedPaymentType, setSelectedPaymentType] = useState({
    error: false,
    value: -1,
    helperText: "",
  });
  const [paymentTypes, setPaymentTypes] = useState<SelectOptions[] | null>(
    null
  );
  const [{ amount, remark }, setForm] = useState({
    amount: {
      value: "",
      error: false,
      helperText: "",
    },
    remark: {
      value: "",
      error: false,
      helperText: "",
    },
  });

  const { showSnackBar } = useSnackBar();

  const getPaymentTypeOptions = async () => {
    try {
      const result = await getPaymentType(storeNum);
      const options: SelectOptions[] = result.data?.Result?.map((item) => ({
        label: item.Description,
        value: item.Id,
      }));
      setPaymentTypes(options);
    } catch (error) {
      const err = error as BaseAxiosErrorType;
      if (handleShowMsg) {
        handleShowMsg(
          err?.response?.data?.Error?.Message ??
            ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          true
        );
      } else {
        showSnackBar(
          err?.response?.data?.Error?.Message ??
            ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          "error"
        );
      }
    }
  };

  const handleFormChange = (
    e: ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    if (name === "amount") {
      if (
        isNaN(+value) ||
        value.toString().at(-1) === " " ||
        value.toString().at(0) === " "
      ) {
        return;
      }
    }
    setForm((prevState) => ({
      ...prevState,
      [name]: {
        ...prevState[name as keyof typeof prevState],
        value,
      },
    }));
  };

  const handleSubmit = async () => {
    try {
      setLoading && setLoading(true);
      const errorState = validateWriteOffInputs(amount.value, balance);
      setForm((prevState) => {
        return {
          amount: {
            ...prevState.amount,
            ...errorState.amount,
          },
          remark: {
            ...prevState.remark,
          },
        };
      });

      if (
        selectedPaymentType.value === undefined ||
        selectedPaymentType.value === -1
      ) {
        setSelectedPaymentType({
          ...selectedPaymentType,
          error: true,
          helperText: "Please select a payment",
        });
      } else {
        setSelectedPaymentType({
          ...selectedPaymentType,
          error: false,
          helperText: "",
        });
      }

      if (errorState.amount.error || selectedPaymentType.error) return;

      const response = await overrideTerminal({
        OverridePayment: {
          Amount: Number(amount.value),
          Remark: remark.value,
          PaymentTypeId: selectedPaymentType.value,
        },
        OrderGroupId: id,
      });
      if (handleShowMsg) {
        handleShowMsg(response.data?.SuccessMessage, false);
      } else {
        showSnackBar(response.data?.SuccessMessage, "success");
      }
      handleActionChange("Override");
      fetchPaymentDetails();
      fetchPaymentDetailTable();
    } catch (error) {
      const err = error as BaseAxiosErrorType;
      if (handleShowMsg) {
        handleShowMsg(
          err?.response?.data?.Error?.Message ??
            ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          true
        );
      } else {
        showSnackBar(
          err?.response?.data?.Error?.Message ??
            ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          "error"
        );
      }
    } finally {
      setLoading && setLoading(false);
    }
  };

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

  useEffect(() => {
    if (storeNum === -1) return;
    getPaymentTypeOptions();
  }, [storeNum]);

  return (
    <div className={styles.overrideContainer}>
      <div className={styles.paymentTypeInput}>
        <SelectInput
          options={paymentTypes || []}
          value={selectedPaymentType.value}
          onChange={(e) =>
            setSelectedPaymentType({
              ...selectedPaymentType,
              value: e.target.value as number,
            })
          }
          label="Select Payment"
          renderValue={(value) => {
            const selected = paymentTypes?.find(
              (item) => item.value === value
            )?.label;
            return selected ? selected : "Select";
          }}
          error={selectedPaymentType.error}
        />
        <span className="errorMessage">
          {selectedPaymentType.error && selectedPaymentType.helperText}
        </span>
      </div>
      <div>
        <Input
          label="Amount"
          placeholder="Amount"
          onChange={handleFormChange}
          name="amount"
          value={amount.value}
          error={amount.error}
        />
        <span className="errorMessage">
          {amount.error && amount.helperText}
        </span>
      </div>
      <div>
        <Input
          label="Remark"
          placeholder="Remark"
          name="remark"
          onChange={handleFormChange}
          value={remark.value}
        />
      </div>
      <div>
        <p className={styles.hiddenElement}>Label</p>
        <button onClick={handleSubmit}>Add</button>
      </div>
    </div>
  );
}

export default Override;
