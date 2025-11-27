import { Permission } from "@/constants/OperationComandCenter-permission.constants";
import { CdcContext } from "@/context/CdcContext";
import { StoreContext } from "@/context/StoreContext";
import {
  useFetchPackingSlipGridForCDC,
  useFetchPackingSlipGridForStore,
} from "@/service/packingslip.service";
import {
  ColumnProps,
  FetchPackingSlipGridForDCResult,
  FetchPackingSlipGridForDCSortFields,
  FetchPackingSlipGridForStoreResult,
  FormErrorType,
  PackingSlipForStoreSortFields,
  PackingSlipHistoryErrors,
} from "@/types/packingSlip.types";
import ScanIcon from "@root/assets/Images/icons/scan.svg";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import {
  DATE_FORMAT,
  orderNumberRegex,
} from "@root/host/src/constants/common.constants";
import { useAppSelector } from "@root/host/src/store/useStore";
import dayjs from "dayjs";
import Image from "next/image";
import { ChangeEvent, useContext, useRef, useState } from "react";
import CommonTable from "../common/commontable";
import Input from "../common/input";
import PackingSlipDetail from "../packingslipdetail";
import styles from "./ActivePackingSlip.module.scss";
import PofOrders from "../poforders";
import useFormErrors from "@/hooks/useFormErrors";

const ActivePackingSlip = () => {
  const cdcValue = useContext(CdcContext);
  const storeDetails = useContext(StoreContext);
  const [filters, setFilters] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<
    PackingSlipForStoreSortFields | FetchPackingSlipGridForDCSortFields
  >("Id");
  const [detailModal, setDetailModal] = useState(false);
  const [currentSlipId, setCurrentSlipId] = useState<number>(-1);
  const [pofModal, setPofModal] = useState(false);
  const [search, setSearch] = useState<string>("");
  const [scanNumber, setScanNumber] = useState("");
  const scanInputRef = useRef<HTMLInputElement>(null);
  const { state: formErrors, dispatch } = useFormErrors<
    FormErrorType<PackingSlipHistoryErrors>
  >({
    scanNumber: {
      error: false,
      message: "",
    },
    search: {
      error: false,
      message: "",
    },
  });
  const [filtersTab, setFiltersTab] = useState("");

  const handleOpenDetailsModal = (id: number) => {
    setDetailModal(true);
    setCurrentSlipId(id);
  };

  const handleCloseDetailsModal = () => {
    setDetailModal(false);
    setCurrentSlipId(-1);
  };


  const columns: Array<
    ColumnProps<FetchPackingSlipGridForStoreResult["Results"][0]>
  > = [
    {
      id: "Id",
      name: "Slip #",
      isFilter: true,
      isSort: true,
      type: "number",
    },
    {
      id: "NumberOfOrders",
      name: "# of Orders",
      isFilter: false,
      isSort: true,
      type: "string",
    },
    {
      id: "CreatedOn",
      name: "Created On",
      isFilter: false,
      isSort: true,
      type: "string",
      render(_column, item) {
        return <div>{dayjs(item.CreatedOn).format(DATE_FORMAT)}</div>;
      },
    },
    {
      id: "action",
      name: "Actions",
      isFilter: false,
      isSort: false,
      render(_column, _item) {
        return isDetails ? (
          <div
            className={styles.detailButton}
            onClick={() => handleOpenDetailsModal(_item.Id)}
          >
            Details
          </div>
        ) : (
          <></>
        );
      },
    },
  ];

  const columnsForCDC: Array<
    ColumnProps<FetchPackingSlipGridForDCResult["Results"][0]>
  > = [
    {
      id: "Id",
      name: "Slip #",
      isFilter: true,
      isSort: true,
      type: "number",
    },
    {
      id: "StoreNumber",
      name: "Store #",
      isFilter: true,
      isSort: true,
      type: "number",
    },
    {
      id: "NumberOfOrders",
      name: "# of Orders",
      isFilter: false,
      isSort: true,
      type: "number",
    },
    {
      id: "CreatedOn",
      name: "Created On",
      isFilter: false,
      isSort: true,
      type: "string",
      render(_column, item) {
        return <div>{dayjs(item.CreatedOn).format(DATE_FORMAT)}</div>;
      },
    },
    {
      id: "ShippedByName",
      name: "Shipped By",
      isFilter: false,
      isSort: true,
      type: "string",
    },
    {
      id: "ShippedDate",
      name: "Shipped On",
      isFilter: false,
      isSort: true,
      type: "string",
      render(_column, item) {
        return <div>{dayjs(item.ShippedDate).format(DATE_FORMAT)}</div>;
      },
    },
    {
      id: "CourierServiceProviderName",
      name: "Courier Service Provider",
      isFilter: true,
      isSort: true,
      type: "string",
    },
    {
      id: "TrackingNumber",
      name: "Tracking Number",
      isFilter: true,
      isSort: true,
      type: "number",
    },
    {
      id: "CdcRemark",
      name: "CDC Remark",
      isFilter: false,
      isSort: true,
      type: "string",
    },
    {
      id: "action",
      name: "Actions",
      isFilter: false,
      isSort: false,
      render(_column, _item) {
        return (
          <div
            className={styles.detailButton}
            onClick={() => handleOpenDetailsModal(Number(_item.Id))}
          >
            Details
          </div>
        );
      },
    },
  ];

  const { data, refetch: fetchGridStore , loading } = useFetchPackingSlipGridForStore(
    {
      pageSize: rowsPerPage,
      sortDescending: order === "desc",
      sortField: orderBy as PackingSlipForStoreSortFields,
      pageNumber: page + 1,
      filters: filters + "," + filtersTab,
      storeId: Number(storeDetails?.Id),
    },
    true,
    cdcValue.isCDCUser || storeDetails?.Id === undefined
  );

  const { data: cdcData, refetch: fetchGridCDC, loading:cdcLoading } =
    useFetchPackingSlipGridForCDC(
      {
        pageSize: rowsPerPage,
        sortDescending: order === "desc",
        sortField: orderBy as FetchPackingSlipGridForDCSortFields,
        pageNumber: page + 1,
        filters: filters + "," + filtersTab,
        status: "Shipped",
      },
      !cdcValue.isCDCUser
    );

  const getFilters = (search: string) => {
    const filtersArr = [];
    if (search.length > 0) {
      filtersArr.push("OrderNumber:eq:" + search);
    }

    return filtersArr.join(",");
  };

  const handleRequestSort = (property: PackingSlipForStoreSortFields) => {
    setOrder(order === "asc" ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleScan = () => {
    if (scanNumber.length === 0) {
      scanInputRef.current?.focus();
      return;
    }

    handleOpenDetailsModal(+scanNumber);
  };

  const handleScanInput = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const value = e.target.value;
    if (
      isNaN(+value) ||
      value.at(-1) === "." ||
      value.at(-1) === " " ||
      value.at(0) === " "
    ) {
      return;
    }
    setScanNumber(value);
  };

  const handleSearch = () => {
    if (search.length === 0) {
      return;
    }
    if (!orderNumberRegex.test(search)) {
      dispatch({
        type: "UPDATE",
        key: "search",
        value: {
          error: true,
          message: "Please enter a valid number",
        },
      });
      return;
    }
    setFiltersTab(getFilters(search));
  };

  const fetchGrid = () => {
    if (cdcValue.isCDCUser) {
      fetchGridCDC();
      return;
    }
    fetchGridStore();
  };

  const handleSearchInput = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const value = e.target.value;
    if (value.length === 0) {
      setSearch(value);
      setFiltersTab(getFilters(""));
    }
    if (
      isNaN(+value) ||
      value.at(0) === "." ||
      value.at(-1) === " " ||
      value.at(0) === " " 
    ) {
      return;
    }
    setSearch(value);
  };

  const [isDetails] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.OPERATION_COMMAND_CENTER.HISTORY_BTN,
    })
  ) as boolean[];

  const [isScan, isViewHoldOrder] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.OPERATION_COMMAND_CENTER.HISTORY_BTN,
    })
  ) as boolean[];

  return (
    <div>
      <div className={styles.searchContainer}>
        <div className={styles.searchInputContainer}>
          <div>
            <label htmlFor="search" aria-label="search">
              Search
            </label>
            <Input
              placeholder="Order Number"
              id="search"
              onChange={handleSearchInput}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              value={search}
            />
            <span className="errorMessage">
              {formErrors.search.error && formErrors.search.message}
            </span>
          </div>

          <button onClick={handleSearch}>Search</button>
        </div>
        {isScan && (
          <div className={styles.searchInputContainer}>
            <div>
              <label htmlFor="scan" aria-label="scan">
                Scan
              </label>
              <Input
                placeholder="Packing Slip Number"
                id="scan"
                value={scanNumber}
                inputRef={scanInputRef}
                onChange={handleScanInput}
                onKeyDown={(e) =>
                  e.key === "Enter" && handleOpenDetailsModal(+scanNumber)
                }
              />
            </div>

            <button onClick={handleScan}>
              <Image
                src={ScanIcon}
                alt="scan-icon"
                height={16}
                width={16}
                className={styles.scanIcon}
              />
              <span>Scan</span>
            </button>
          </div>
        )}
        {!cdcValue.isCDCUser && isViewHoldOrder && (
          <p className={styles.pofModalLink} onClick={() => setPofModal(true)}>
            View POF / PSF Orders on Hold
          </p>
        )}
      </div>
      {!cdcValue.isCDCUser && (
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
          order={order}
          orderBy={orderBy}
          loading={loading}
        />
      )}

      {cdcValue.isCDCUser && (
        <CommonTable
          columns={columnsForCDC}
          data={cdcData?.Result.Results || []}
          handleRequestSort={handleRequestSort}
          dataCount={cdcData?.Result.RowCount || 0}
          isPaginated
          filters={filters}
          setFilters={setFilters}
          page={page}
          rowsPerPage={rowsPerPage}
          setPage={setPage}
          setRowsPerPage={setRowsPerPage}
          order={order}
          orderBy={orderBy}
          loading={cdcLoading}
        />
      )}

      {detailModal && (
        <PackingSlipDetail
          fromTab="Active"
          fetchGrid={fetchGrid}
          open={detailModal}
          setOpen={setDetailModal}
          packingSlipId={currentSlipId}
          handleClose={handleCloseDetailsModal}
        />
      )}

      {pofModal && <PofOrders open={pofModal} setOpen={setPofModal} fetchGrid={fetchGrid} />}
    </div>
  );
};

export default ActivePackingSlip;
