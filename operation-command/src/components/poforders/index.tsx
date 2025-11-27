import { useSnackBar } from "@/context/SnackbarContext";
import { StoreContext } from "@/context/StoreContext";
import {
  useFetchPOFOrdersOnHold,
  useUpdatePoFHoldStatus,
} from "@/service/packingslip.service";
import {
  BaseErrorType,
  ColumnProps,
  FetchPOFOrdersOnHoldResult,
  FetchPOFOrdersOnHoldSortFields,
} from "@/types/packingSlip.types";
import { IconButton } from "@mui/material";
import CloseIcon from "@root/assets/Images/icons/crossIcon.svg";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { DATE_FORMAT } from "@root/host/src/constants/common.constants";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import type { AxiosError } from "axios";
import dayjs from "dayjs";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Dispatch, FC, SetStateAction, useContext, useState } from "react";
import CommonTable from "../common/commontable";
import styles from "./PofOrders.module.scss";
import DateInput from "../common/dateinput";

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FC<PrimaryModalDTO>;
const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as FC<ConfirmationModalProps>;

const PofOrders: FC<{
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  fetchGrid: () => void;
}> = ({ open, setOpen, fetchGrid }) => {
  const { showSnackBar } = useSnackBar();
  const storeDetails = useContext(StoreContext);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<FetchPOFOrdersOnHoldSortFields>("Id");
  const [filterInputs, setFilterInputs] = useState<{
    from: {
      error: boolean;
      message: string;
      value: dayjs.Dayjs | null;
    };
    to: {
      error: boolean;
      message: string;
      value: dayjs.Dayjs | null;
    };
  }>({
    from: {
      error: false,
      message: "",
      value: dayjs().subtract(3, "month"),
    },
    to: {
      error: false,
      message: "",
      value: dayjs(),
    },
  });
  const [filters, setFilters] = useState(
    `OrderDate:gt:${dayjs()
      .subtract(3, "month")
      .format(DATE_FORMAT)},OrderDate:lt:${dayjs().format(DATE_FORMAT)}`
  );
  const [unholdModal, setUnholdModal] = useState<{
    open: boolean;
    item: FetchPOFOrdersOnHoldResult["Results"][0] | null;
  }>({
    open: false,
    item: null,
  });
  const {
    data,
    refetch: fetchPofOrders,
    loading,
  } = useFetchPOFOrdersOnHold(
    {
      pageSize: rowsPerPage,
      sortDescending: order === "desc",
      sortField: orderBy,
      pageNumber: page + 1,
      filters,
      storeId: Number(storeDetails?.Id!),
    },
    !open
  );

  const { refetch: updateHoldStatus } = useUpdatePoFHoldStatus(
    Number(unholdModal.item?.Id),
    () => fetchPofOrders()
  );

  const handleRequestSort = (property: FetchPOFOrdersOnHoldSortFields) => {
    setOrder(order === "asc" ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleUpdateHoldStatus = async () => {
    try {
      const response = await updateHoldStatus({
        isFromcartScreen: false,
        isHoldPOF: false,
        orderId: Number(unholdModal.item?.OrderNumber),
        pofId: Number(unholdModal.item?.Id),
      });

      if (response) {
        showSnackBar(response?.SuccessMessage, "success");
        fetchGrid();
        setUnholdModal({
          open: false,
          item: null,
        });
      }
    } catch (error) {
      showSnackBar(
        (error as AxiosError<BaseErrorType>).response?.data?.Error?.Message ??
          ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        "error"
      );
    }
  };

  const handleDateFilterInput = (
    type: keyof typeof filterInputs,
    value: dayjs.Dayjs | null | string
  ) => {
    setFilterInputs({
      ...filterInputs,
      [type]: {
        ...filterInputs[type],
        value,
      },
    });
  };

  const handleDateFilterApply = () => {
    const { to, from } = filterInputs;
    const fromError = from.value?.isAfter(to.value) || false;
    const toError = to.value?.isBefore(from.value) || false;
    setFilterInputs({
      ...filterInputs,
      from: {
        ...filterInputs.from,
        error: fromError,
        message: fromError ? "Please enter valid date" : "",
      },
      to: {
        ...filterInputs.to,
        error: toError,
        message: toError ? "Please enter valid date" : "",
      },
    });
    if (fromError || toError) return;
    const updatedFilters = filters
      .split(",")
      .filter((str) => !str.includes("OrderDate"))
      .concat(
        `OrderDate:gt:${dayjs(filterInputs.from.value).format(DATE_FORMAT)}`,
        `OrderDate:lt:${dayjs(filterInputs.to.value).format(DATE_FORMAT)}`
      )
      .join(",");
    setFilters(updatedFilters);
  };

  const columns = [
    {
      id: "OrderNumber",
      name: "Order Number",
      isFilter: true,
      isSort: true,
      type: "number",
      render(_column, item) {
        return <div>{item.OrderNumber}</div>;
      },
    },
    {
      id: "OrderDate",
      name: "Order Date",
      isFilter: false,
      isSort: true,
      type: "string",
      render(column, item) {
        return <div>{dayjs(item.OrderDate).format(DATE_FORMAT)}</div>;
      },
    },
    {
      id: "PatientId",
      name: "Patient Id",
      isFilter: true,
      isSort: true,
      type: "number",
    },
    {
      id: "PatientName",
      name: "Patient Name",
      isFilter: true,
      isSort: true,
      type: "string",
    },
    {
      id: "Type",
      name: "Type",
      isFilter: true,
      isSort: true,
      type: "string",
    },
    {
      id: "FrameInfo",
      name: "Frame Info",
      isFilter: true,
      isSort: true,
      type: "string",
    },
    {
      id: "Hold Date",
      name: "HoldDate",
      isFilter: false,
      isSort: false,
      type: "string",
      render(_column, item) {
        return <div>{dayjs(item.HoldDate).format(DATE_FORMAT)}</div>;
      },
    },
    {
      id: "Unhold POF / PSF",
      name: "Unhold POF / PSF",
      isFilter: false,
      isSort: false,
      render(_column, _item) {
        return (
          <span
            className={styles.unholdLink}
            onClick={() =>
              setUnholdModal({
                open: true,
                item: _item,
              })
            }
          >
            Unhold
          </span>
        );
      },
    },
  ] as Array<ColumnProps<FetchPOFOrdersOnHoldResult["Results"][0]>>;

  return (
    <PrimaryModal
      modalOpen={open}
      setModalOpen={setOpen}
      cstmStyle="pofModal"
      modalInner={
        <div className={styles.modalContainer}>
          <div className={styles.modalHeader}>
            <h4>POF / PSF Orders On Hold</h4>
            <IconButton onClick={() => setOpen(false)}>
              <Image src={CloseIcon} height={14} width={14} alt="close-icon" />
            </IconButton>
          </div>
          <div className={styles.dateFilterInputs}>
            <div>
              <label>From</label>
              <DateInput
                placeholder="From"
                onChange={(e) => handleDateFilterInput("from", e)}
                disableFuture
                value={filterInputs.from.value}
                error={filterInputs.from.error}
                hideErrorIcon
              />
              <span className={`errorMessage`}>
                {filterInputs.from.message}
              </span>
            </div>
            <div>
              <label>To</label>
              <DateInput
                placeholder="To"
                onChange={(e) => handleDateFilterInput("to", e)}
                disableFuture
                value={filterInputs.to.value}
                error={filterInputs.to.error}
                hideErrorIcon
              />
              <span className={`errorMessage`}>{filterInputs.to.message}</span>
            </div>
            <button onClick={handleDateFilterApply}>Apply</button>
          </div>
          <CommonTable
            columns={columns}
            data={data?.Result.Results || []}
            handleRequestSort={handleRequestSort}
            dataCount={data?.Result.RowCount || 0}
            isPaginated
            filters={filters}
            setFilters={setFilters}
            page={page}
            rowsPerPage={rowsPerPage}
            setPage={setPage}
            setRowsPerPage={setRowsPerPage}
            loading={loading}
          />
          <ConfirmationModal
            content={`Are you sure you want to unhold this ${unholdModal?.item?.Type} for order #${unholdModal.item?.OrderNumber}?`}
            open={unholdModal.open}
            handleClose={() =>
              setUnholdModal({
                open: false,
                item: null,
              })
            }
            performAction={() => handleUpdateHoldStatus()}
            Id={1}
            btnOneText="CANCEL"
            btnTwoText="YES"
          />
        </div>
      }
    />
  );
};

export default PofOrders;
