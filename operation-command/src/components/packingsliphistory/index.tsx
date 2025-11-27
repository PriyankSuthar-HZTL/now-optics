import { Permission } from "@/constants/OperationComandCenter-permission.constants";
import { DateFilterOptions } from "@/constants/packingslip.constants";
import { CdcContext } from "@/context/CdcContext";
import { StoreContext } from "@/context/StoreContext";
import useFormErrors from "@/hooks/useFormErrors";
import {
  useFetchPackingSlipGridForCDC,
  useFetchPackingSlipGridForStore,
  useGetPackingSlipStatus,
} from "@/service/packingslip.service";
import { SelectOptions } from "@/types/baseInput.types";
import {
  ColumnProps,
  FetchPackingSlipGridForDCResult,
  FetchPackingSlipGridForDCSortFields,
  FetchPackingSlipGridForStoreResult,
  FormErrorType,
  PackingSlipForStoreSortFieldsHistory,
  PackingSlipHistoryErrors,
} from "@/types/packingSlip.types";
import ScanIcon from "@root/assets/Images/icons/scan.svg";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import {
  COMMON_DATE_FORMAT,
  DATE_FORMAT,
  orderNumberRegex,
} from "@root/host/src/constants/common.constants";
import { useAppSelector } from "@root/host/src/store/useStore";
import dayjs from "dayjs";
import Image from "next/image";
import {
  ChangeEvent,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import CommonTable from "../common/commontable";
import DateInput from "../common/dateinput";
import Input from "../common/input";
import Select from "../common/select";
import PackingSlipDetail from "../packingslipdetail";
import PofOrders from "../poforders";
import styles from "./PackingSlipHistory.module.scss";

const PackingSlipHistory = () => {
  const cdcValue = useContext(CdcContext);
  const storeDetails = useContext(StoreContext);
  const [filters, setFilters] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<
    PackingSlipForStoreSortFieldsHistory | FetchPackingSlipGridForDCSortFields
  >("Id");
  const [detailModal, setDetailModal] = useState(false);
  const [pofModal, setPofModal] = useState(false);
  const [currentSlipId, setCurrentSlipId] = useState<number>(-1);
  const [search, setSearch] = useState<string>("");
  const [filtersTab, setFiltersTab] = useState(
    cdcValue.isCDCUser ? "Status:eq:Received" : "Status:neq:Active"
  );
  const [filterInputs, setFilterInputs] = useState<{
    statusFilter: number | string;
    dateFilter: string | number;
    fromDate: dayjs.Dayjs | null;
    toDate: dayjs.Dayjs | null;
  }>({
    statusFilter: -1,
    dateFilter: "",
    fromDate: null,
    toDate: null,
  });
  const scanInputRef = useRef<HTMLInputElement>(null);

  const [scanNumber, setScanNumber] = useState("");

  const { data: statusData } = useGetPackingSlipStatus();

  const statusOptions = statusData?.Result?.filter(
    (item) => item.Description !== "Active"
  )?.map((item) => {
    return {
      label: item.Description,
      value: item.Description,
    } as SelectOptions;
  });

  const getFilters = (inputs: typeof filterInputs, search: string) => {
    const { statusFilter, fromDate, toDate, dateFilter } = inputs;
    const filtersArr = [];
    if (search.length > 0) {
      filtersArr.push("OrderNumber:eq:" + search);
    }

    if (statusFilter !== -1) {
      filtersArr.push(
        "Status:eq:" +
          statusOptions?.find((item) => item.value === statusFilter)?.label
      );
    }

    if (statusFilter === -1 && !cdcValue.isCDCUser) {
      filtersArr.push("Status:neq:" + "Active");
    }

    if (statusFilter === -1 && cdcValue.isCDCUser) {
      filtersArr.push("Status:eq:" + "Received");
    }

    if (fromDate && dateFilter === 1) {
      filtersArr.push("CreatedOn:gt:" + fromDate.format(COMMON_DATE_FORMAT));
    }

    if (toDate && dateFilter === 1) {
      filtersArr.push("CreatedOn:lt:" + toDate.format(COMMON_DATE_FORMAT));
    }

    if (fromDate && dateFilter === 2) {
      filtersArr.push("ShippedDate:gt:" + fromDate.format(COMMON_DATE_FORMAT));
    }

    if (toDate && dateFilter === 2) {
      filtersArr.push("ShippedDate:lt:" + toDate.format(COMMON_DATE_FORMAT));
    }

    if (fromDate && dateFilter === 3) {
      filtersArr.push("ReceivedOn:gt:" + fromDate.format(COMMON_DATE_FORMAT));
    }

    if (toDate && dateFilter === 3) {
      filtersArr.push("ReceivedOn:lt:" + toDate.format(COMMON_DATE_FORMAT));
    }

    return filtersArr.join(",");
  };

  const handleOpenDetailsModal = (packingSlipId: number) => {
    setDetailModal(true);
    setCurrentSlipId(packingSlipId);
  };

  const handleCloseDetailsModal = () => {
    setDetailModal(false);
    setCurrentSlipId(-1);
  };

  const columns = [
    {
      id: "Id",
      name: "Slip #",
      isFilter: true,
      isSort: true,
      type: "number",
      render(_column, item) {
        return <div>{item.Id}</div>;
      },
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
        return (
          <div>
            {dayjs(item.CreatedOn).isValid() &&
              dayjs(item.CreatedOn).format(DATE_FORMAT)}
          </div>
        );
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
        return (
          <div>
            {dayjs(item.ShippedDate).isValid() &&
              dayjs(item.ShippedDate).format(DATE_FORMAT)}
          </div>
        );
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
      name: "Track Number",
      isFilter: true,
      isSort: true,
      type: "string",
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
          <span
            onClick={() => handleOpenDetailsModal(_item.Id)}
            className={styles.detailButton}
          >
            Details
          </span>
        );
      },
    },
  ] as Array<ColumnProps<FetchPackingSlipGridForStoreResult["Results"][0]>>;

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
        return (
          <div>
            {dayjs(item.CreatedOn).isValid() &&
              dayjs(item.CreatedOn).format(DATE_FORMAT)}
          </div>
        );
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
        return (
          <div>
            {dayjs(item.ShippedDate).isValid() &&
              dayjs(item.ShippedDate).format(DATE_FORMAT)}
          </div>
        );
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
      type: "string",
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
      sortField: orderBy as PackingSlipForStoreSortFieldsHistory,
      pageNumber: page + 1,
      filters: filters + "," + filtersTab,
      storeId: Number(storeDetails?.Id!),
    },
    false,
    cdcValue.isCDCUser || storeDetails?.Id === undefined
  );

  const { data: cdcData, refetch: fetchGridCDC ,loading:cdcLoading } =
    useFetchPackingSlipGridForCDC(
      {
        pageSize: rowsPerPage,
        sortDescending: order === "desc",
        sortField: orderBy as FetchPackingSlipGridForDCSortFields,
        pageNumber: page + 1,
        filters: filters + "," + filtersTab,
        status: "Received",
      },
      !cdcValue.isCDCUser
    );

  const dateOptions = useMemo(() => {
    const { statusFilter } = filterInputs;
    if (statusFilter === "Shipped" || statusFilter === -1) {
      return DateFilterOptions?.filter((item) => item.value !== 3);
    }

    if (statusFilter === "Received") {
      return DateFilterOptions;
    }

    return DateFilterOptions;
  }, [filterInputs.statusFilter]);

  const fetchGrid = () => {
    if (cdcValue.isCDCUser) {
      fetchGridCDC();
      return;
    }
    fetchGridStore();
  };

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

  const [dateErrors, setDateErrors] = useState<{
    errorFrom: boolean;
    messageFrom: string;
    errorTo: boolean;
    messageTo: string;
  }>({
    errorFrom: false,
    messageFrom: "",
    errorTo: false,
    messageTo: "",
  });

  const handleRequestSort = (
    property: PackingSlipForStoreSortFieldsHistory
  ) => {
    setOrder(order === "asc" ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleRenderSelectValue = (
    selected: string | number,
    type: "status" | "date"
  ) => {
    if (type === "status") {
      return (
        statusOptions?.find((item) => item.value === selected)?.label ||
        "Select"
      );
    }
    return (
      DateFilterOptions?.find((item) => item.value === selected)?.label ||
      "Select"
    );
  };

  const handleFilterInputChange = (
    key: keyof typeof filterInputs,
    value: string | number | dayjs.Dayjs | null
  ) => {
    setFilterInputs((prev) => ({ ...prev, [key]: value }));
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
    setFiltersTab(getFilters(filterInputs, search));
  };

  const handleScan = () => {
    if (scanNumber.length === 0) {
      scanInputRef.current?.focus();
      return;
    }

    handleOpenDetailsModal(+scanNumber);
  };

  const handleSearchWithFilters = () => {
    const { dateFilter, fromDate, toDate } = filterInputs;
    if (dateFilter !== "") {
      const errorTo = !toDate ? true : toDate.isBefore(fromDate) ? true : false;
      const errorFrom = !fromDate;
      const dateErrorObj = {
        errorFrom: errorFrom,
        messageFrom: errorFrom ? "Please enter a valid date" : "",
        errorTo: errorTo,
        messageTo: errorTo ? "Please enter a valid date" : "",
      };
      setDateErrors(dateErrorObj);
      if (errorTo || errorFrom) return;
    }
    setFiltersTab(getFilters(filterInputs, search));
  };

  const handleResetFilters = () => {
    setFilterInputs({
      statusFilter: -1,
      dateFilter: "",
      fromDate: null,
      toDate: null,
    });
    setFiltersTab(
      getFilters(
        {
          statusFilter: -1,
          dateFilter: "",
          fromDate: null,
          toDate: null,
        },
        search
      )
    );
    setDateErrors({
      errorFrom: false,
      messageFrom: "",
      errorTo: false,
      messageTo: "",
    });
  };

  const handleSearchInput = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const value = e.target.value;
    if (value.length === 0) {
      setSearch(value);
      setFiltersTab(getFilters(filterInputs, ""));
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
      <div className={`cardSection ${styles.filterContainer}`}>
        <h2 className={styles.filterHeading}>Apply Filter</h2>
        <div className={styles.filterInputs}>
          <div className={styles.selectFilterInputs}>
            <div>
              <label htmlFor="status-filter" aria-label="status-filter">
                Status
              </label>
              <Select
                options={statusOptions ? statusOptions : []}
                id="status-filter"
                placeholder="Select"
                onChange={(e) =>
                  handleFilterInputChange("statusFilter", e.target.value)
                }
                displayEmpty
                value={filterInputs.statusFilter}
                renderValue={(selected) =>
                  handleRenderSelectValue(selected, "status")
                }
              />
            </div>
            <div>
              <label htmlFor="date-filter" aria-label="date-filter">
                Date Type
              </label>
              <Select
                options={dateOptions}
                id="date-filter"
                placeholder="Select"
                displayEmpty
                value={filterInputs.dateFilter}
                onChange={(e) =>
                  handleFilterInputChange("dateFilter", e.target.value)
                }
                renderValue={(selected) =>
                  handleRenderSelectValue(selected, "date")
                }
              />
            </div>
          </div>
          <div className={styles.dateFilterInputs}>
            <div>
              <label>Date</label>
              <DateInput
                placeholder="From"
                onChange={(e) => handleFilterInputChange("fromDate", e)}
                disableFuture
                value={filterInputs.fromDate}
                disabled={filterInputs.dateFilter === ""}
                error={dateErrors.errorFrom}
                hideErrorIcon
              />
              <span
                className={`${
                  !dateErrors.errorFrom
                    ? styles.hiddenElement
                    : styles.visibleElement
                } errorMessage`}
              >
                {dateErrors.messageFrom || "Hidden Element"}
              </span>
            </div>
            <div>
              <label className={styles.hiddenElement}>Date</label>
              <DateInput
                placeholder="To"
                onChange={(e) => handleFilterInputChange("toDate", e)}
                disableFuture
                value={filterInputs.toDate}
                minDate={filterInputs.fromDate || undefined}
                disabled={filterInputs.dateFilter === ""}
                error={dateErrors.errorTo}
                hideErrorIcon
              />
              <span
                className={`${
                  !dateErrors.errorTo
                    ? styles.hiddenElement
                    : styles.visibleElement
                } errorMessage`}
              >
                {dateErrors.messageTo || "Hidden Element"}
              </span>
            </div>
          </div>
          <div className={styles.filterBtns}>
            <button
              className={styles.filterActionBtn}
              onClick={handleSearchWithFilters}
            >
              Search
            </button>
            <button
              className={styles.filterActionBtn}
              onClick={handleResetFilters}
            >
              Reset
            </button>
          </div>
        </div>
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
          fromTab="History"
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

export default PackingSlipHistory;
