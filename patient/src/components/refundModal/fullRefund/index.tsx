import Input from "@/components/common/input";
import SelectInput from "@/components/common/selectinput";
import { REFUND_TYPES } from "@/constants/patientOrder.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  processRefund,
} from "@/service/patientOrder.service";
import { SelectOptions } from "@/types/BaseInput.types";
import {
  BaseAxiosErrorType,
  ProcessRefundRequest,
  RefundDetailsResult,
} from "@/types/orderTab.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { FunctionComponent, useEffect, useMemo, useState } from "react";
import styles from "../RefundModal.module.scss";
import ChildOrderGroupGrid from "../childordergroupgrid";
import EditableRefund from "../editableRefund";
import InventoryDecisions from "../inventoryDecisions";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/patient-permission.constant";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

type FullRefundProps = {
  id: number;
  refundDetails: RefundDetailsResult | null;
  fetchRefundDetails: () => Promise<void>;
  refundType: number;
  refundAmount: number;
  setRefundType: React.Dispatch<React.SetStateAction<number>>;
  StoreId: number;
  forceRender: number;
  setForceRender: React.Dispatch<React.SetStateAction<number>>;
  handleShowMsg?: (msg: string, err: boolean) => void;
  refundReasonOptions: SelectOptions[];
  seconds: number;
  enableRetryRefund: boolean;
  getRefundStatus: () => Promise<void>;
  setLoading?: (value: boolean) => void;
};

function FullRefund({
  id,
  refundDetails,
  fetchRefundDetails,
  refundType,
  refundAmount,
  StoreId,
  setRefundType,
  setForceRender,
  handleShowMsg,
  refundReasonOptions,
  seconds,
  enableRetryRefund,
  getRefundStatus,
  setLoading,
}: FullRefundProps) {
  const { showSnackBar } = useSnackBar();
  const [refundReasonError, setRefundReasonError] = useState<boolean>(false);
  const [inventoryErrors, setInventoryErrors] = useState<
    ProcessRefundRequest["InventoryDecisions"]
  >([]);
  const [processRefundPayload, setProcessRefundPayload] = useState<
    ProcessRefundRequest | undefined
  >(undefined);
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

  const handleProcessRefund = async (IsOverrideTerminal: boolean) => {
    setRefundReasonError(processRefundPayload?.RefundReasonId === -1);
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
    try {
      setLoading && setLoading(true);
      const { data } = await processRefund(
        {
          ...processRefundPayload!,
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

  const isFormError = useMemo(() => {
    return !processRefundPayload || processRefundPayload?.RefundReasonId === -1;
  }, [processRefundPayload]);

  useEffect(() => {
    if (!refundDetails) return;
    setProcessRefundPayload({
      IsFullRefund: true,
      IsExamOrderIncluded:
        refundType === REFUND_TYPES.FULL_EXAM_REFUND &&
        refundDetails?.HasExamOrder,
      OrderGroupId: id,
      RefundReasonId: -1,
      Remarks: "",
      RefundTypeAndAmounts: refundDetails?.AllowedRefundTypes.map((item) => {
        return {
          MappingId: item.MappingId,
          RefundAmount: item.ApplicableRefundAmount,
        };
      }),
      InventoryDecisions: refundDetails.InventoryDecisions.map((item) => {
        return {
          LineItemId: item.LineItemId,
          InventoryDecisionPerQtys: [
            {
              Quantity: item.Quantity,
              InventoryDecisionId: -1,
            },
          ],
        };
      }),
      IsOverrideTerminal: false,
      StoreId,
    });
  }, [
    refundDetails?.HasExamOrder,
    refundDetails?.InventoryDecisions,
    refundType,
    refundDetails?.AllowedRefundTypes,
  ]);

  return (
    <>
      {refundDetails?.IsEditAllowedInFullRefund ? (
        <EditableRefund
          processRefundPayload={processRefundPayload}
          setProcessRefundPayload={setProcessRefundPayload}
          refundDetails={refundDetails}
          refundAmount={refundAmount}
          id={id}
          fetchRefundDetails={fetchRefundDetails}
          setForceRender={setForceRender}
          refundType={refundType}
          setRefundType={setRefundType}
          handleShowMsg={handleShowMsg}
          refundReasonOptions={refundReasonOptions}
          seconds={seconds}
          enableRetryRefund={enableRetryRefund}
          getRefundStatus={getRefundStatus}
        />
      ) : (
        <>
          <div className={styles.fullRefunndContainer}>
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
            {refundDetails?.AllowedRefundTypes &&
              refundDetails?.AllowedRefundTypes?.length > 0 && (
                <div className={styles.selectInputs}>
                  <label className={styles.refundPaymentTypeLabel}>
                    Refund payment type
                  </label>
                  {refundDetails?.AllowedRefundTypes?.map((item, key) => {
                    return (
                      <div className={styles.refundTypeItem} key={key}>
                        <Input value={item.RefundDescription} disabled />
                        <span className={styles.refundAmountNumber}>
                          {Intl.NumberFormat("en-US", {
                            style: "currency",
                            currency: "USD",
                          }).format(item.ApplicableRefundAmount)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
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
            <InventoryDecisions
              refundDetails={refundDetails}
              processRefundPayload={processRefundPayload}
              setProcessRefundPayload={setProcessRefundPayload}
              inventoryErrors={inventoryErrors}
              setInventoryErrors={setInventoryErrors}
              handleShowMsg={handleShowMsg}
            />
          </div>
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
              <div
                className={styles.refreshBtn}
                onClick={() => getRefundStatus()}
              >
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
      )}
      {refundDetails?.HasChildRemakeOrders && (
        <>
          <span className={styles.warning}>
            Please note that this order group contains remake/ exchange orders.
            Canceling the original order will automatically cancel and refund
            all associated remake/ exchange orders.
          </span>

          <ChildOrderGroupGrid refundDetails={refundDetails} />
        </>
      )}
    </>
  );
}

export default FullRefund;
