import {
  ProcessRefundRequest,
  RefundDetailsResult,
} from "@/types/orderTab.types";
import { useState } from "react";
import EditableRefund from "../editableRefund";
import { SelectOptions } from "@/types/BaseInput.types";

type PartialRefundProps = {
  id: number;
  refundDetails: RefundDetailsResult | null;
  fetchRefundDetails: () => Promise<void>;
  refundType: number;
  forceRender: number;
  refundAmount: number;
  StoreId: number;
  setRefundType: React.Dispatch<React.SetStateAction<number>>;
  setForceRender: React.Dispatch<React.SetStateAction<number>>;
  handleShowMsg?: (msg: string, err: boolean) => void;
  refundReasonOptions: SelectOptions[];
  seconds: number;
  enableRetryRefund: boolean;
  getRefundStatus: () => Promise<void>;
  setLoading?: (value: boolean) => void;
};

function PartialRefund({
  refundDetails,
  id,
  fetchRefundDetails,
  refundAmount,
  StoreId,
  refundType,
  setRefundType,
  setForceRender,
  handleShowMsg,
  refundReasonOptions,
  seconds,
  enableRetryRefund,
  getRefundStatus,
  setLoading,
}: PartialRefundProps) {
  const [processRefundPayload, setProcessRefundPayload] = useState<
    ProcessRefundRequest | undefined
  >({
    IsFullRefund: false,
    IsExamOrderIncluded: false,
    OrderGroupId: id,
    RefundReasonId: -1,
    Remarks: "",
    RefundTypeAndAmounts: [],
    InventoryDecisions: [],
    IsOverrideTerminal: false,
    StoreId,
  });

  return (
    <EditableRefund
      processRefundPayload={processRefundPayload}
      refundAmount={refundAmount}
      refundDetails={refundDetails}
      id={id}
      setProcessRefundPayload={setProcessRefundPayload}
      fetchRefundDetails={fetchRefundDetails}
      setForceRender={setForceRender}
      refundType={refundType}
      setRefundType={setRefundType}
      handleShowMsg={handleShowMsg}
      refundReasonOptions={refundReasonOptions}
      seconds={seconds}
      enableRetryRefund={enableRetryRefund}
      getRefundStatus={getRefundStatus}
      setLoading={setLoading}
    />
  );
}

export default PartialRefund;
