import { REFUND_TYPES } from "@/constants/patientOrder.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  getPaymentRefundStatus,
  getRefundDetails,
  getRefundReasons,
} from "@/service/patientOrder.service";
import {
  BaseAxiosErrorType,
  RefundDetailsResult,
} from "@/types/orderTab.types";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import IconButton from "@mui/material/IconButton";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import CloseIcon from "@root/assets/Images/icons/crossIcon.svg";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { AppEvents } from "@root/host/src/constants/common.constants";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { StoreDetailsDTO } from "@root/host/src/types/SideBar.types";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  FunctionComponent,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import styles from "./RefundModal.module.scss";
import FullRefund from "./fullRefund";
import PartialRefund from "./partialRefund";
import RefundHistory from "./refundHistory";
import { SelectOptions } from "@/types/BaseInput.types";
const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as React.FunctionComponent<{ openLoader: boolean }>;

interface RefundModalProps {
  open: boolean;
  closeModal: () => void;
  id: number;
  setLoading?: (value: boolean) => void;
  handleShowMsg?: (msg: string, err: boolean) => void;
}

const RefundModal: FunctionComponent<RefundModalProps> = ({
  open,
  closeModal,
  id,
  setLoading,
  handleShowMsg,
}) => {
  const [detailsLoader, setDetailsLoader] = useState<boolean>(false);
  const { showSnackBar } = useSnackBar();
  const [forceRender, setForceRender] = useState<number>(Date.now());
  const [refundType, setRefundType] = useState<number>(-1);
  const [storeDetails, setStoreDetails] = useState<StoreDetailsDTO | null>(
    null
  );
  const [refundDetails, setRefundDetails] =
    useState<RefundDetailsResult | null>(null);
  const [refundReasonOptions, setRefundReasonOptions] = useState<
    SelectOptions[]
  >([]);
  const [enableRetryRefund, setEnableRetryRefund] = useState(true);
  const [seconds, setSeconds] = useState(5);

  const handleRefundTypeChange = (value: number) => {
    setRefundType(value);
  };

  const getRefundDetailsForOrder = useCallback(async () => {
    try {
      setDetailsLoader(true);
      setLoading && setLoading(true);
      const { data } = await getRefundDetails(id);
      setRefundDetails(data.Result);
      const {
        Result: {
          MaxAllowedExamPlusFullRefund,
          MaxAllowedFullRefund,
          MaxAllowedPartialRefund,
        },
      } = data;

      if (MaxAllowedFullRefund > 0) {
        setRefundType(REFUND_TYPES.FULL_REFUND);
        return;
      }
      if (MaxAllowedPartialRefund > 0) {
        setRefundType(REFUND_TYPES.PARTIAL_REFUND);
        return;
      }
      if (MaxAllowedExamPlusFullRefund > 0) {
        setRefundType(REFUND_TYPES.FULL_EXAM_REFUND);
        return;
      }
      setRefundType(REFUND_TYPES.FULL_REFUND);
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
      setDetailsLoader(false);
      setLoading && setLoading(false);
    }
  }, [id]);

  const getRefundReasonsDropdown = async () => {
    try {
      const result = await getRefundReasons();
      setRefundReasonOptions(
        result.data?.Result?.map((item) => ({
          label: item.Description,
          value: item.Id,
        }))
      );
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

  useEffect(() => {
    let interval: any = null;
    if (seconds > 0 && !enableRetryRefund) {
      interval = setInterval(() => {
        setSeconds(seconds - 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [seconds, enableRetryRefund]);

  const getRefundStatus = async () => {
    try {
      setLoading && setLoading(true);
      const result = await getPaymentRefundStatus(id, false);
      if (result.data.Result.EnableRetry === false) {
        setEnableRetryRefund(false);
        setSeconds(5);
      } else if (result.data.Result.EnableRetry === true) {
        setEnableRetryRefund(true);
        if (seconds === 0) {
          getRefundDetailsForOrder();
        }
      }
    } catch (error) {
      const err = error as BaseAxiosErrorType;
      showSnackBar(
        err?.response?.data?.Error?.Message ??
          ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        "error"
      );
    } finally {
      setLoading && setLoading(false);
    }
  };

  useEffect(() => {
    if (seconds === 0 && !enableRetryRefund) {
      getRefundStatus();
    }
  }, [seconds]);

  useEffect(() => {
    if (id !== -1) {
      getRefundDetailsForOrder();
      getRefundStatus();
    }
  }, [id]);

  useEffect(() => {
    getRefundReasonsDropdown();
    updateStoreDetails();
    window.addEventListener(AppEvents.STORE_CHANGE, () => {
      updateStoreDetails();
    });

    return () => {
      window.removeEventListener(AppEvents.STORE_CHANGE, () => {});
    };
  }, []);

  const updateStoreDetails = () => {
    const storeDetails = localStorage.getItem("selectedStore");
    if (storeDetails) {
      setStoreDetails(JSON.parse(storeDetails));
    }
  };

  const renderRadioButtons = useMemo(() => {
    if (!refundDetails) return <></>;
    const {
      IsOrderGroupCancelled,
      MaxAllowedPartialRefund,
      HasExamOrder,
      OrderCategoryCode,
    } = refundDetails;

    // If the order is remake/exchange order,
    // then we should not show the full refund or full + exam refund radio button

    const isNotRemakeExchangeOrder =
      OrderCategoryCode !== "R" && OrderCategoryCode !== "E";

    return (
      <>
        {!IsOrderGroupCancelled && (
          <>
            {!refundDetails.IsExamOnlyOrderGroup &&
              isNotRemakeExchangeOrder && (
                <FormControlLabel
                  value={REFUND_TYPES.FULL_REFUND}
                  control={<Radio />}
                  label="Full Refund"
                  className={styles.radioStyle}
                />
              )}
            {MaxAllowedPartialRefund > 0 && (
              <FormControlLabel
                value={REFUND_TYPES.PARTIAL_REFUND}
                control={<Radio />}
                label="Partial Refund"
                className={styles.radioStyle}
              />
            )}
            {HasExamOrder && isNotRemakeExchangeOrder && (
              <FormControlLabel
                value={REFUND_TYPES.FULL_EXAM_REFUND}
                control={<Radio />}
                label="Full + Exam Refund"
                className={styles.radioStyle}
              />
            )}
          </>
        )}
      </>
    );
  }, [refundDetails]);

  const renderRefundComponent = useMemo(() => {
    if (!refundDetails || refundDetails.IsOrderGroupCancelled) return <></>;
    const {
      MaxAllowedFullRefund,
      MaxAllowedPartialRefund,
      MaxAllowedExamPlusFullRefund,
      OrderCategoryCode,
    } = refundDetails;

    const isNotRemakeExchangeOrder =
      OrderCategoryCode !== "R" && OrderCategoryCode !== "E";

    // If the order is remake/exchange order,
    // then we should not show the full refund or full + exam refund component
    if (
      (refundType === REFUND_TYPES.FULL_REFUND ||
        refundType === REFUND_TYPES.FULL_EXAM_REFUND) &&
      !isNotRemakeExchangeOrder
    ) {
      return <></>;
    }

    switch (refundType) {
      case REFUND_TYPES.FULL_REFUND:
        return (
          <FullRefund
            forceRender={forceRender}
            setForceRender={setForceRender}
            id={id}
            refundDetails={refundDetails}
            fetchRefundDetails={getRefundDetailsForOrder}
            refundType={refundType}
            setRefundType={setRefundType}
            refundAmount={MaxAllowedFullRefund}
            StoreId={storeDetails?.Id || -1}
            key={MaxAllowedFullRefund}
            handleShowMsg={handleShowMsg}
            refundReasonOptions={refundReasonOptions}
            seconds={seconds}
            enableRetryRefund={enableRetryRefund}
            getRefundStatus={getRefundStatus}
            setLoading={setLoading}
          />
        );
      case REFUND_TYPES.PARTIAL_REFUND:
        return (
          <PartialRefund
            forceRender={forceRender}
            setForceRender={setForceRender}
            id={id}
            refundDetails={refundDetails}
            fetchRefundDetails={getRefundDetailsForOrder}
            refundType={refundType}
            refundAmount={MaxAllowedPartialRefund}
            StoreId={storeDetails?.Id || -1}
            setRefundType={setRefundType}
            handleShowMsg={handleShowMsg}
            refundReasonOptions={refundReasonOptions}
            seconds={seconds}
            enableRetryRefund={enableRetryRefund}
            getRefundStatus={getRefundStatus}
            setLoading={setLoading}
          />
        );

      case REFUND_TYPES.FULL_EXAM_REFUND:
        return (
          <FullRefund
            forceRender={forceRender}
            setForceRender={setForceRender}
            id={id}
            refundDetails={refundDetails}
            fetchRefundDetails={getRefundDetailsForOrder}
            refundType={refundType}
            refundAmount={MaxAllowedExamPlusFullRefund}
            StoreId={storeDetails?.Id || -1}
            key={MaxAllowedExamPlusFullRefund}
            setRefundType={setRefundType}
            refundReasonOptions={refundReasonOptions}
            seconds={seconds}
            enableRetryRefund={enableRetryRefund}
            getRefundStatus={getRefundStatus}
            setLoading={setLoading}
          />
        );
    }
  }, [refundDetails, refundType, storeDetails, id, seconds]);

  const renderAvailableRefund = useMemo(() => {
    if (refundDetails == null) return 0;
    const {
      MaxAllowedFullRefund,
      MaxAllowedPartialRefund,
      MaxAllowedExamPlusFullRefund,
    } = refundDetails;
    if (
      MaxAllowedExamPlusFullRefund === 0 &&
      MaxAllowedFullRefund === 0 &&
      MaxAllowedPartialRefund === 0
    )
      return 0;
    switch (refundType) {
      case REFUND_TYPES.FULL_REFUND:
        return MaxAllowedFullRefund;
      case REFUND_TYPES.PARTIAL_REFUND:
        return MaxAllowedPartialRefund;
      case REFUND_TYPES.FULL_EXAM_REFUND:
        return MaxAllowedExamPlusFullRefund;
      default:
        return 0;
    }
  }, [refundDetails, refundType]);

  return (
    <PrimaryModal
      modalOpen={open}
      cstmStyle="refundModal"
      modalInner={
        <div className={styles.refundModalContainer}>
          <div className={styles.modalHeader}>
            <h4>Refund</h4>
            <IconButton onClick={closeModal}>
              <Image src={CloseIcon} alt="close icon" height={16} width={16} />
            </IconButton>
          </div>
          <div className={styles.modalContent}>
            <h3>
              Available Refund Amount: ${renderAvailableRefund.toFixed(2)}
            </h3>

            <FormControl className={styles.tabs}>
              <RadioGroup
                aria-labelledby="demo-controlled-radio-buttons-group"
                name="controlled-radio-buttons-group"
                value={refundType}
                onChange={(e) => handleRefundTypeChange(Number(e.target.value))}
                className={styles.radioButtons}
                row
              >
                {renderRadioButtons}
              </RadioGroup>
            </FormControl>
            {renderRefundComponent}
            <RefundHistory
              id={id}
              key={forceRender}
              handleShowMsg={handleShowMsg}
              enableRetryRefund={enableRetryRefund}
              seconds={seconds}
            />
            <BackdropLoader openLoader={detailsLoader} />
          </div>
        </div>
      }
    />
  );
};

export default RefundModal;
