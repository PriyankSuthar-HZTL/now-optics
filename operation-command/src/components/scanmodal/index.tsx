import { useSnackBar } from "@/context/SnackbarContext";
import {
  useGetRemoteEdgeOptions,
  useScanNewOrder,
} from "@/service/packingslip.service";
import {
  BaseErrorType,
  ColumnProps,
  NewPackingSlipDetail,
} from "@/types/packingSlip.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import type { AxiosError } from "axios";
import dynamic from "next/dynamic";
import {
  Dispatch,
  FC,
  SetStateAction,
  useEffect,
  useMemo,
  useState,
} from "react";
import CommonTable from "../common/commontable";
import Select from "../common/select";
import styles from "./ScanModal.module.scss";

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FC<PrimaryModalDTO>;

const ScanModal: FC<{
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  orderNumber: string;
  IsRemoteEdgeOnly: boolean;
  IsScanned: boolean;
  IsNewOrder: boolean;
  fetchDetails: () => void;
  fetchGrid: () => void;
  isStore: boolean;
  packingSlipId: number;
}> = ({
  open,
  setOpen,
  orderNumber,
  IsRemoteEdgeOnly,
  IsScanned,
  fetchDetails,
  packingSlipId,
  isStore,
  fetchGrid,
}) => {
  const { showSnackBar } = useSnackBar();
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [newOrderState, setNewOrderState] = useState<NewPackingSlipDetail>({
    CdcUserRemark: "",
    IsMarkedDamagedByCdcUser: false,
    IsMarkedWrongFrameByCdcUser: false,
    orderNumber: orderNumber,
    PackingSlipRemoteEdgeOrderOptionId: -1,
    ShouldReturnToStore: false,
  });

  const { refetch: scanNewOrder } = useScanNewOrder(() => fetchDetails());

  const disableConfirm = useMemo(() => {
    if (IsRemoteEdgeOnly) {
      return newOrderState?.PackingSlipRemoteEdgeOrderOptionId === -1;
    }
    return false;
  }, [newOrderState, IsRemoteEdgeOnly]);

  const handleScanNewOrder = async () => {
    try {
      const response = await scanNewOrder({
        isStore,
        packingSlipId,
        orderNumber,
        NewPackingSlipDetail: {
          ...newOrderState,
          PackingSlipRemoteEdgeOrderOptionId: IsRemoteEdgeOnly
            ? newOrderState?.PackingSlipRemoteEdgeOrderOptionId
            : undefined,
          ShouldReturnToStore: IsRemoteEdgeOnly
            ? undefined
            : newOrderState?.ShouldReturnToStore,
        },
      });
      showSnackBar(response?.SuccessMessage, "success");
      fetchGrid();
      setOpen(false);
    } catch (error) {
      showSnackBar(
        (error as AxiosError<BaseErrorType>).response?.data?.Error?.Message ??
          ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        "error"
      );
    }
  };

  const handleChange = (
    key: keyof NewPackingSlipDetail,
    value: number | string | boolean
  ) => {
    setNewOrderState((prevState) => ({
      ...prevState,
      [key as keyof typeof newOrderState]: value,
    }));
  };

  const { data ,loading } = useGetRemoteEdgeOptions(!open);

  const options = data?.Result.map((item) => ({
    label: item.Description,
    value: item.Id,
  }));

  const columns: Array<
    ColumnProps<{
      orderNumber: string;
      IsOrderScannedAtCDC: boolean;
      CdcUserRemark: string;
      IsMarkedDamagedByCdcUser: boolean;
      IsMarkedWrongFrameByCdcUser: boolean;
      ShouldReturnToStore?: boolean;
      PackingSlipRemoteEdgeOrderOptionId?: number;
    }>
  > = [
    {
      id: "orderNumber",
      name: "Order Number",
      isFilter: false,
      isSort: false,
    },
    {
      id: "IsOrderScannedAtCDC",
      name: "Is Order Scanned At CDC",
      isFilter: false,
      isSort: false,
      render(_column, _item) {
        return <input type="checkbox" checked={true} disabled={true} />;
      },
    },
    {
      id: "IsMarkedDamagedByCdcUser",
      name: "Is Damaged",
      isFilter: false,
      isSort: false,
      render(_column, _item) {
        return (
          <input
            type="checkbox"
            checked={newOrderState?.IsMarkedDamagedByCdcUser}
            onChange={(e) =>
              handleChange("IsMarkedDamagedByCdcUser", e.target.checked)
            }
          />
        );
      },
    },
    {
      id: "IsMarkedWrongFrameByCdcUser",
      name: "Is Frame Wrong",
      isFilter: false,
      isSort: false,
      render(_column, _item) {
        return (
          <input
            type="checkbox"
            checked={newOrderState?.IsMarkedWrongFrameByCdcUser}
            onChange={(e) =>
              handleChange("IsMarkedWrongFrameByCdcUser", e.target.checked)
            }
          />
        );
      },
    },
    {
      id: "ShouldReturnToStore",
      name: IsRemoteEdgeOnly ? "Transfer/Return To Store*" : "Return To Store*",
      isFilter: false,
      isSort: false,
      render(_column, _item) {
        if (IsRemoteEdgeOnly) {
          return (
            <Select
              fullWidth
              options={options || []}
              value={newOrderState?.PackingSlipRemoteEdgeOrderOptionId}
              onChange={(e) =>
                handleChange(
                  "PackingSlipRemoteEdgeOrderOptionId",
                  e.target.value
                )
              }
              placeholder="Select"
              renderValue={(selected) => {
                const option = options?.find((item) => item.value === selected);
                return option?.label || "Select";
              }}
            />
          );
        }
        return (
          <input
            type="checkbox"
            checked={newOrderState?.ShouldReturnToStore}
            onChange={(e) =>
              handleChange("ShouldReturnToStore", e.target.checked)
            }
          />
        );
      },
    },
    {
      id: "CdcUserRemark",
      name: "CDC Remark",
      isFilter: false,
      isSort: false,
      render(_column, _item) {
        return (
          <textarea
            className={styles.remark}
            value={newOrderState?.CdcUserRemark}
            onChange={(e) => handleChange("CdcUserRemark", e.target.value)}
          />
        );
      },
    },
    {
      id: "action",
      name: "",
      isFilter: false,
      isSort: false,
      render(_column, _item) {
        return (
          <button
            className={styles.confirmAction}
            onClick={handleScanNewOrder}
            disabled={disableConfirm}
          >
            Add
          </button>
        );
      },
    },
  ];

  useEffect(() => {
    return () => {
      setIsConfirmed(false);
      setNewOrderState({
        CdcUserRemark: "",
        IsMarkedDamagedByCdcUser: false,
        IsMarkedWrongFrameByCdcUser: false,
        orderNumber: orderNumber,
        PackingSlipRemoteEdgeOrderOptionId: -1,
        ShouldReturnToStore: false,
      });
    };
  }, []);

  return (
    <PrimaryModal
      modalOpen={open}
      modalInner={
        <div className={styles.scanModalContainer}>
          <div className={styles.confirmation}>
            <p>Are you sure you want to add new order to packing slip ?</p>
            <div className={styles.actionButtons}>
              <button
                className={styles.confirm}
                onClick={() => setIsConfirmed(true)}
              >
                Yes
              </button>
              <button className={styles.deny} onClick={() => setOpen(false)}>
                No
              </button>
            </div>
          </div>

          {IsRemoteEdgeOnly && isConfirmed && (
            <p className={styles.remoteEdge}>
              This is a remote Edge Order. You must choose to either Transfer
              (Mount to CDC) or Return to Store.
            </p>
          )}
          {isConfirmed && (
            <CommonTable
              columns={columns}
              dataCount={1}
              isPaginated={false}
              filters=""
              handleRequestSort={() => null}
              setFilters={() => null}
              data={[
                {
                  CdcUserRemark: newOrderState?.CdcUserRemark,
                  IsMarkedDamagedByCdcUser:
                    newOrderState?.IsMarkedDamagedByCdcUser,
                  IsMarkedWrongFrameByCdcUser:
                    newOrderState?.IsMarkedWrongFrameByCdcUser,
                  IsOrderScannedAtCDC: IsScanned,
                  PackingSlipRemoteEdgeOrderOptionId:
                    newOrderState?.PackingSlipRemoteEdgeOrderOptionId,
                  ShouldReturnToStore: newOrderState?.ShouldReturnToStore,
                  orderNumber,
                },
              ]}
              loading={loading}
            />
          )}
        </div>
      }
      setModalOpen={setOpen}
    />
  );
};

export default ScanModal;
