import Input from "@/components/common/input";
import SelectInput from "@/components/common/selectinput";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@root/assets/Images/icons/crossIcon.svg";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import dynamic from "next/dynamic";
import Image from "next/image";
import { FunctionComponent, useEffect, useState } from "react";
import styles from "../PaymentsModal.module.scss";
import {
  BaseAxiosErrorType,
  GetPaymentByOrderGroupResult,
} from "@/types/orderTab.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  getPaymentType,
  updatePaymentType,
} from "@/service/patientOrder.service";
import { SelectOptions } from "@/types/BaseInput.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

function EditModal({
  open,
  id,
  closeModal,
  payload,
  fetchPaymentsTable,
  setLoading,
  handleShowMsg,
}: {
  open: boolean;
  id: number;
  closeModal: () => void;
  payload: GetPaymentByOrderGroupResult["Results"][number];
  fetchPaymentsTable: () => Promise<void>;
  setLoading?: (value: boolean) => void;
  handleShowMsg?: (msg: string, err: boolean) => void;
}) {
  const [selectedPaymentType, setSelectedPaymentType] = useState(-1);
  const [paymentTypes, setPaymentTypes] = useState<SelectOptions[] | null>(
    null
  );
  const [amount, setAmount] = useState("");
  const [amountError, setAmountError] = useState("");
  const { showSnackBar } = useSnackBar();

  const [storeNum, setStoreNum] = useState(-1);

  const handleSaveEdit = async () => {
    // TODO : moved to later release and 4567 changes undo
    // if (payload?.IsEditAmountAllowed && !amount) {
    //   setAmountError("Amount is required");
    //   return;
    // }
    try {
      setLoading && setLoading(true);
      const result = await updatePaymentType(
        payload.OrderGroupPaymentId,
        selectedPaymentType,
        payload?.IsEditAmountAllowed ? amount : null
      );
      if (handleShowMsg) {
        handleShowMsg(result.data?.SuccessMessage, false);
      } else {
        showSnackBar(result.data?.SuccessMessage, "success");
      }
      fetchPaymentsTable();
      closeModal();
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

  const getPaymentTypeOptions = async () => {
    try {
      setLoading && setLoading(true);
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
    } finally {
      setLoading && setLoading(false);
    }
  };

  useEffect(() => {
    if (storeNum === -1) return;
    getPaymentTypeOptions();
  }, [storeNum]);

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
    setSelectedPaymentType(payload?.PaymentTypeId ?? -1);
    setAmount(payload?.PaidAmount.toString() ?? "");
    setAmountError("");
  }, [payload]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setAmountError("");
    const value = e.target.value;
    if (/^\d*\.?\d{0,2}$/.test(e.target.value)) {
      setAmount(value);
    }
  };

  return (
    <PrimaryModal
      modalOpen={open}
      modalInner={
        <div className={styles.editModalContainer}>
          <div className={styles.modalHeader}>
            <h2>Edit</h2>
            <IconButton onClick={closeModal}>
              <Image src={CloseIcon} alt="close icon" height={16} width={16} />
            </IconButton>
          </div>
          <Divider />
          <div className={styles.editModalContent}>
            <SelectInput
              options={paymentTypes || []}
              value={selectedPaymentType}
              onChange={(e) => setSelectedPaymentType(e.target.value as number)}
              label="Tender Type"
              disabled={payload?.IsEditTenderTypeAllowed ? false : true}
              renderValue={(value) => {
                const selected = paymentTypes?.find(
                  (item) => item.value === value
                )?.label;
                return selected ? selected : "Select";
              }}
            />
            <Input
              label="Amount"
              placeholder="Amount"
              disabled
              value={amount}
              // TODO : moved to later release and 4567 changes undo
              // onChange={(e) => handleChange(e)}
              // disabled={payload?.IsEditAmountAllowed ? false : true}
            />
            {amountError && <span className={styles.error}>{amountError}</span>}
            <Input
              label="Remark"
              placeholder="Remark"
              disabled
              value={payload?.Remark ?? ""}
            />
          </div>
          <div className={styles.editModalFooter}>
            <button onClick={closeModal}>Cancel</button>
            <button onClick={handleSaveEdit}>Save</button>
          </div>
        </div>
      }
    />
  );
}

export default EditModal;
