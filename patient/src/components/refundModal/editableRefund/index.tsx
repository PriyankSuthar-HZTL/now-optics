import Input from "@/components/common/input";
import SelectInput from "@/components/common/selectinput";
import { REFUND_TYPES } from "@/constants/patientOrder.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { processRefund } from "@/service/patientOrder.service";
import { SelectOptions } from "@/types/BaseInput.types";
import {
  BaseAxiosErrorType,
  ProcessRefundRequest,
  RefundDetailsResult,
} from "@/types/orderTab.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  Dispatch,
  FunctionComponent,
  SetStateAction,
  useMemo,
  useState,
} from "react";
import styles from "../RefundModal.module.scss";
import InventoryDecisions from "../inventoryDecisions";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/patient-permission.constant";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

type EditableRefundProps = {
  processRefundPayload: ProcessRefundRequest | undefined;
  setProcessRefundPayload: Dispatch<
    SetStateAction<ProcessRefundRequest | undefined>
  >;
  refundDetails: RefundDetailsResult | null;
  refundAmount: number;
  id: number;
  fetchRefundDetails: () => Promise<void>;
  refundType: number;
  setRefundType: React.Dispatch<React.SetStateAction<number>>;
  setForceRender: React.Dispatch<React.SetStateAction<number>>;
  handleShowMsg?: (msg: string, err: boolean) => void;
  refundReasonOptions: SelectOptions[];
  seconds: number;
  enableRetryRefund: boolean;
  getRefundStatus: () => Promise<void>;
  setLoading?: (value: boolean) => void;
};

const EditableRefund: FunctionComponent<EditableRefundProps> = ({
  processRefundPayload,
  setProcessRefundPayload,
  refundDetails,
  refundAmount,
  id,
  fetchRefundDetails,
  setForceRender,
  refundType,
  setRefundType,
  handleShowMsg,
  refundReasonOptions,
  seconds,
  enableRetryRefund,
  getRefundStatus,
  setLoading,
}) => {
  const [inventoryErrors, setInventoryErrors] = useState<
    ProcessRefundRequest["InventoryDecisions"]
  >([]);
  const isExamOrFullRefund =
    refundType === REFUND_TYPES.FULL_REFUND ||
    refundType === REFUND_TYPES.FULL_EXAM_REFUND;
  const [refundReasonError, setRefundReasonError] = useState<boolean>(false);
  const { showSnackBar } = useSnackBar();
  const [AvailableRefundAmount, setAvailableRefundAmount] =
    useState<number>(refundAmount);
  const [refunds, setRefunds] = useState<
    ProcessRefundRequest["RefundTypeAndAmounts"][0][]
  >([]);
  const [paymentTypeForm, setPaymentTypeForm] = useState({
    type: {
      value: -1,
      error: false,
    },
    amount: {
      value: "",
      error: false,
    },
    limit: 0,
  });
  const [canOverrideTerminal] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.REFUND_MODAL,
    })
  ) as boolean[];

  const formatTime = (time: any) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  const isFormError = useMemo(() => {
    if (!processRefundPayload || processRefundPayload.RefundReasonId === -1)
      return true;

    if (
      refundType === 1 &&
      refundDetails &&
      refundDetails?.MaxAllowedFullRefund >= 0
    ) {
      return false;
    }

    if (
      refundDetails &&
      refundDetails?.AllowedRefundTypes.length > 0 &&
      refunds.length === 0
    )
      return true;

    return false;
  }, [processRefundPayload, refundDetails, refunds]);

  const paymentTypeOptions = useMemo(() => {
    return refundDetails?.AllowedRefundTypes.map((item) => {
      return {
        label: item.RefundDescription,
        value: item.MappingId,
      };
    }).filter((item) => {
      return !refunds.find((refund) => refund.MappingId === item.value);
    }) as SelectOptions[];
  }, [refundDetails?.AllowedRefundTypes, refunds]);

  const handleRefundInputs = (
    type: "type" | "amount",
    value: number | string
  ) => {
    // if type is amount restrict to only numbers and decimal
    if (type === "amount" && !/^\d*\.?\d*$/.test(value as string)) return;
    let limit = 0;
    if (type === "type") {
      const applicableRefundAmount = refundDetails?.AllowedRefundTypes.find(
        (item) => item.MappingId === value
      )?.ApplicableRefundAmount;
      limit = Math.min(AvailableRefundAmount, applicableRefundAmount!);
    }
    setPaymentTypeForm({
      ...paymentTypeForm,
      [type]: {
        value,
        error: false,
      },
      limit: type === "type" ? limit : paymentTypeForm.limit,
    });
  };

  const handleRefundButton = (type: "add" | "remove", index?: number) => {
    if (type === "add") {
      const isTypeError = paymentTypeForm.type.value === -1;
      const isAmountError =
        paymentTypeForm.amount.value === "" ||
        Number(paymentTypeForm.amount.value) > paymentTypeForm.limit;

      setPaymentTypeForm({
        ...paymentTypeForm,
        type: {
          ...paymentTypeForm.type,
          error: isTypeError,
        },
        amount: {
          ...paymentTypeForm.amount,
          error: isAmountError,
        },
      });

      if (isTypeError || isAmountError) return;

      setRefunds(
        refunds.concat({
          MappingId: paymentTypeForm.type.value,
          RefundAmount: Number(paymentTypeForm.amount.value),
        })
      );
      setAvailableRefundAmount(
        +(AvailableRefundAmount - Number(paymentTypeForm.amount.value)).toFixed(
          2
        )
      );

      setPaymentTypeForm({
        type: {
          value: -1,
          error: false,
        },
        amount: {
          value: "",
          error: false,
        },
        limit: 0,
      });

      return;
    }

    const newRefunds = refunds.filter((_refund, i) => i !== index);
    setRefunds(newRefunds);
    setAvailableRefundAmount(
      +(
        AvailableRefundAmount +
        Number(refunds.find((_refund, i) => i === index)?.RefundAmount ?? 0)
      ).toFixed(2)
    );
  };

  const handleProcessRefund = async (IsOverrideTerminal: boolean) => {
    if (!refundDetails) return;
    setRefundReasonError(processRefundPayload?.RefundReasonId === -1);
    if (isExamOrFullRefund && refundDetails?.InventoryDecisions.length > 0) {
      const inventoryErrors: ProcessRefundRequest["InventoryDecisions"] = [];
      processRefundPayload?.InventoryDecisions.forEach((item, index) => {
        if (item.InventoryDecisionPerQtys[0].InventoryDecisionId === -1) {
          inventoryErrors.push(item);
        }
      });
      setInventoryErrors(inventoryErrors);
      if (
        processRefundPayload?.RefundReasonId === -1 ||
        inventoryErrors.length > 0
      )
        return;
    }
    try {
      setLoading && setLoading(true);
      const { data } = await processRefund(
        {
          ...processRefundPayload!,
          RefundTypeAndAmounts: refunds,
          InventoryDecisions:
            refundType === REFUND_TYPES.PARTIAL_REFUND
              ? []
              : processRefundPayload?.InventoryDecisions!,
          IsOverrideTerminal,
        },
        id
      );
      if (handleShowMsg) {
        handleShowMsg(data?.SuccessMessage, false);
      } else {
        showSnackBar(data?.SuccessMessage, "success");
      }
      setRefundType(-1);
      fetchRefundDetails();
      setForceRender(Date.now());
      getRefundStatus();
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
    <>
      <div className={styles.partialRefundContainer}>
        <div className={styles.selectInputs}>
          <SelectInput
            required
            label="Reason for refund"
            options={refundReasonOptions}
            value={processRefundPayload?.RefundReasonId}
            onChange={(e) =>
              setProcessRefundPayload({
                ...processRefundPayload!,
                RefundReasonId: Number(e.target.value),
              })
            }
            renderValue={(value) => {
              return (
                refundReasonOptions.find((s) => s.value === value)?.label ||
                "Select"
              );
            }}
            placeholder="Reason for refund"
          />
          <span className="errorMessage">
            {refundReasonError && "Please enter reason for refund"}
          </span>
        </div>
        <div className={styles.reasonRemark}>
          <Input
            label="Reason remark"
            value={processRefundPayload?.Remarks}
            onChange={(e) =>
              setProcessRefundPayload({
                ...processRefundPayload!,
                Remarks: e.target.value,
              })
            }
            placeholder="Reason remark"
          />
        </div>
        {refundDetails && refundDetails.AllowedRefundTypes.length > 0 && (
          <div className={styles.selectRefundInputs}>
            <div>
              <SelectInput
                options={paymentTypeOptions}
                required
                label="Refund payment type"
                value={paymentTypeForm.type.value}
                onChange={(e) => handleRefundInputs("type", e.target.value)}
                renderValue={(value) => {
                  return (
                    paymentTypeOptions.find((s) => s.value === value)?.label ||
                    "Select"
                  );
                }}
                disabled={
                  paymentTypeOptions.length === 0 || AvailableRefundAmount === 0
                }
              />
              <span className="errorMessage">
                {paymentTypeForm.type.error && "Please select a payment type"}
              </span>
            </div>
            {paymentTypeForm.type.value !== -1 && (
              <span className={styles.limitAmount}>
                Limit - ${paymentTypeForm.limit.toFixed(2)}
              </span>
            )}
            <div>
              <Input
                required
                label="Refund amount"
                onChange={(e) => handleRefundInputs("amount", e.target.value)}
                disabled={
                  paymentTypeForm.type.value === -1 ||
                  paymentTypeOptions.length === 0
                }
                value={paymentTypeForm.amount.value}
              />
              <span className="errorMessage">
                {paymentTypeForm.amount.error && "Please enter a valid amount"}
              </span>
            </div>
            {paymentTypeOptions.length > 0 && AvailableRefundAmount > 0 && (
              <button
                className={`${styles.refundButton} ${styles.addRefundButton}`}
                onClick={() => handleRefundButton("add")}
              >
                Add
              </button>
            )}
          </div>
        )}
        <div>
          {refunds.map((refund, index) => {
            const refundDescription = refundDetails?.AllowedRefundTypes.find(
              (item) => item.MappingId === refund.MappingId
            )?.RefundDescription;
            return (
              <div key={index} className={styles.refundTypeItems}>
                <span className={styles.description}>
                  {index + 1}. {refundDescription}
                </span>
                <span className={styles.amount}>
                  ${refund?.RefundAmount?.toFixed(2) ?? "0.00"}
                </span>
                <span
                  role="button"
                  className={styles.remove}
                  onClick={() => handleRefundButton("remove", index)}
                >
                  Remove
                </span>
              </div>
            );
          })}
        </div>
      </div>
      {isExamOrFullRefund && (
        <InventoryDecisions
          refundDetails={refundDetails}
          processRefundPayload={processRefundPayload}
          setProcessRefundPayload={setProcessRefundPayload}
          inventoryErrors={inventoryErrors}
          setInventoryErrors={setInventoryErrors}
        />
      )}
      <div className={styles.modalFooter}>
        <button
          disabled={isFormError || !enableRetryRefund}
          className={`${
            (isFormError || !enableRetryRefund) && styles.disabled
          }`}
          onClick={() => handleProcessRefund(false)}
        >
          Process Refund
        </button>
        {canOverrideTerminal && (
          <button
            disabled={isFormError || !enableRetryRefund}
            className={`${
              (isFormError || !enableRetryRefund) && styles.disabled
            }`}
            onClick={() => handleProcessRefund(true)}
          >
            Override Terminal
          </button>
        )}
      </div>
      {!enableRetryRefund && (
        <div className={styles.refreshContainer}>
          <div className={styles.refreshBtn} onClick={() => getRefundStatus()}>
            <IconSVG
              width="16"
              height="13"
              viewBox="0 0 16 13"
              fill="#7B7E7B"
              name="reload_icon"
            />
          </div>
          {seconds
            ? `Auto Refresh will be in ${formatTime(seconds)}`
            : "Wait Time is over"}
        </div>
      )}
    </>
  );
};

export default EditableRefund;
