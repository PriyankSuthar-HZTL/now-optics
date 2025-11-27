import Input from "@/components/common/input";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { processWriteOff } from "@/service/patientOrder.service";
import { BaseAxiosErrorType } from "@/types/orderTab.types";
import { validateWriteOffInputs } from "@/utils/validation";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { ChangeEvent, useState } from "react";
import styles from "../PaymentsModal.module.scss";

function Adjust({
  id,
  handleActionChange,
  fetchPaymentDetails,
  balance,
  fetchPaymentDetailTable,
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
  const { showSnackBar } = useSnackBar();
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

      if (errorState.amount.error) return;

      const result = await processWriteOff({
        Amount: Number(amount.value),
        Remark: remark.value,
        OrderGroupId: id,
      });
      if (handleShowMsg) {
        handleShowMsg(result.data?.SuccessMessage, false);
      } else {
        showSnackBar(result.data?.SuccessMessage, "success");
      }
      handleActionChange("Adjust");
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

  return (
    <div className={styles.adjustContainer}>
      <div>
        <Input
          label="Write Off Amount"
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
        <p className={styles.hiddenElement}>Hidden</p>
        <button onClick={handleSubmit}>Write Off</button>
      </div>
    </div>
  );
}

export default Adjust;
