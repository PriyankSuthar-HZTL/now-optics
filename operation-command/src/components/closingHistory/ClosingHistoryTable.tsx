import {
  TableContainer,
  TableHead,
  Table,
  TableRow,
  TableCell,
  Button,
  AlertColor,
  TableBody,
  Tooltip,
  TextField,
  debounce,
  TableSortLabel,
} from "@mui/material";
import style from "./ClosingHistoryTable.module.scss";
import dayjs from "dayjs";
import { CLOSING_HISTORY_TABLE_HEADER_CONSTANT } from "@/constants/ClosingHistory.constants";
import { FunctionComponent, useEffect, useState } from "react";
import { Order } from "@/types/baseInput.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import {
  getClosingHistoryData,
  getStoreList,
} from "@/service/closingHistory.service";
import { ClosingHistoryDetailsDTO } from "@/types/closingHistory.types";
import { useSnackBar } from "@/context/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  AppEvents,
  DATE_TIME_FORMAT,
  DEBOUNCE_TIME,
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import PrintIcon from "../../../../assets/Images/icons/printIcon.svg";
import Image from "next/image";
import { ClosingTable } from "../closing/ClosingTable";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import useAxiosLoader from "@/hooks/useAxiosLoader";

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;
const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const ClosingHistoryTable = () => {
  const isLoading = useAxiosLoader();
  const [order, setOrder] = useState<Order | null>("desc");
  const [viewClosing, setViewClosing] = useState<boolean>(false);
  const [selectedRowData, setSelectedRowData] =
    useState<ClosingHistoryDetailsDTO | null>(null);
  const [storeList, setStoreList] = useState<any>([]);
  const [closingHistoryData, setClosingHistoryData] = useState<
    ClosingHistoryDetailsDTO[]
  >([]);
  const [viewTable, setViewTable] = useState<boolean>(false);
  const [closingHistoryDataCount, setClosingHistoryDataCount] = useState<
    number | null
  >(null);
  const [orderBy, setOrderBy] = useState<string>("Id");
  const [page, setPage] = useState<number>(0);
  const [storeWebDescription, setStoreWebDescription] = useState<string>("");
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [filters, setFilter] = useState("");
  const [selectedStoreNumber, setSelectedStoreNumber] = useState<string>(
    typeof window !== "undefined" && localStorage.getItem("selectedStore")
      ? JSON.parse(localStorage.getItem("selectedStore") as string)?.StoreNumber
      : ""
  );
  const [formValues, setFormValues] = useState<any>({
    date: {
      value: "",
      error: false,
      helperText: "Please select a date",
    },
    storeId: {
      value:
        typeof window !== "undefined" && localStorage.getItem("selectedStore")
          ? JSON.parse(localStorage.getItem("selectedStore") as string)?.Id
          : "",
      error: false,
      helperText: "Please select a store",
    },
  });
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(CLOSING_HISTORY_TABLE_HEADER_CONSTANT, (filters) => {
      setPage(0);
      setFilter(filters);
    });
  const { showSnackBar } = useSnackBar();

  const handleTableSort = (orderBy: string) => {
    const isAsc = orderBy === orderBy && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(orderBy);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const getStore = debounce(async (value: string) => {
    await getStoreList(value)
      .then(({ data }) => {
        if (data && data.Result) {
          setStoreList(data.Result);
        }
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  }, DEBOUNCE_TIME);

  const getHistory = () => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getClosingHistoryData(
      formValues.storeId.value,
      formValues.date.value,
      params,
      filters
    )
      .then((res) => {
        const result = res?.data?.Result;
        setViewTable(true);
        if (result?.Results.length === 0) {
          setClosingHistoryDataCount(0);
        }
        setClosingHistoryData(result?.Results);
        setClosingHistoryDataCount(result?.RowCount);
      })
      .catch((err) => {
        setClosingHistoryDataCount(0);
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };
  function handleFetchHistory(): void {
    if (formValues.date.value === "" && formValues.storeId.value === "") {
      setFormValues({
        ...formValues,
        date: {
          value: formValues.date.value,
          error: true,
          helperText: "Please select a date",
        },
        storeId: {
          value: formValues.storeId.value,
          error: true,
          helperText: "Please select a store",
        },
      });
    } else if (formValues.date.value === "") {
      setFormValues({
        ...formValues,
        date: {
          value: formValues.date.value,
          error: true,
          helperText: "Please select a date",
        },
      });
    } else if (formValues.storeId.value === "") {
      setFormValues({
        ...formValues,
        storeId: {
          value: formValues.storeId.value,
          error: true,
          helperText: "Please select a store",
        },
      });
    } else {
      getHistory();
    }
  }

  function handleViewClick(rowData: ClosingHistoryDetailsDTO) {
    setSelectedRowData(rowData);
    setViewClosing(true);
  }

  const updateStoreId = () => {
    setFormValues({
      ...formValues,
      storeId: {
        value:
          typeof window !== "undefined" && localStorage.getItem("selectedStore")
            ? JSON.parse(localStorage.getItem("selectedStore") as string)?.Id
            : "",
        error: false,
        helperText: "",
      },
    });
    setSelectedStoreNumber(
      typeof window !== "undefined" && localStorage.getItem("selectedStore")
        ? JSON.parse(localStorage.getItem("selectedStore") as string)
            ?.StoreNumber
        : ""
    );
  };
  useEffect(() => {
    window.addEventListener(AppEvents.STORE_CHANGE, () => {
      updateStoreId();
    });

    return () => {
      window.removeEventListener(AppEvents.STORE_CHANGE, () => {});
    };
  }, []);

  useEffect(() => {
    if (formValues.storeId.value !== "" && formValues.date.value !== "") {
      getHistory();
    }
  }, [page, rowsPerPage, order, orderBy, filters]);

  return (
    <div className={`cardSection ${style.tableWrapper}`}>
      <div className={style.fetchHistoryForm}>
        <div>
          <p>Select Store</p>
          <TextField
            value={selectedStoreNumber}
            fullWidth
            disabled={true}
            InputProps={{
              classes: {
                root: `${
                  style.closingHistoryStoreInput
                } ${`${style.disabled}`}`,
              },
            }}
          />
        </div>
        <div>
          <p>Select Date</p>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DesktopDatePicker
              readOnly={false}
              className={` ${style.dobPicker}`}
              value={formValues.date.value}
              maxDate={dayjs()}
              onChange={(newValue) =>
                setFormValues({
                  ...formValues,
                  date: {
                    value: newValue,
                    error: false,
                    helperText: "",
                  },
                })
              }
              slotProps={{
                textField: {
                  InputProps: {
                    classes: {
                      root: `${style.textInput}`,
                      error: formValues?.date.error ? style.inputError : "",
                    },
                  },
                  error: formValues.date.error,
                },
              }}
            />
          </LocalizationProvider>
        </div>
        <div>
          <Button className={style.button} onClick={() => handleFetchHistory()}>
            Search
          </Button>
        </div>
      </div>
      {viewTable && <h2 className="iris_table_heading">Closing History</h2>}
      {viewTable && (
        <div className="iris_table">
          <TableContainer sx={{ overflow: "auto" }}>
            <Table>
              <TableHead>
                <TableRow>
                  {CLOSING_HISTORY_TABLE_HEADER_CONSTANT.map(
                    (header, index) => (
                      <TableCell
                        key={header.id}
                        className={`tableHeadContent ${
                          header.id === "Action" && style.hideOnPrint
                        }`}
                      >
                        <div className="textIconWrapper">
                          {header.isSort ? (
                            <div
                              className={`tableHeadIcons`}
                              data-testid={`sort-click`}
                              onClick={(e) => handleTableSort(header.id)}
                            >
                              <TableSortLabel
                                active={orderBy === header.id}
                                direction={
                                  orderBy === header.id ? order! : "asc"
                                }
                              >
                                <span className="tableHeadText">
                                  {header.name}
                                </span>
                              </TableSortLabel>
                            </div>
                          ) : (
                            <span className="tableHeadText">{header.name}</span>
                          )}
                          {header.isFilter ? (
                            <div
                              className="tableHeadIcons"
                              data-testid="filter-click"
                              onClick={(e) =>
                                methods.handleFilterClick(e, header, index)
                              }
                            >
                              <IconSVG
                                width="20"
                                height="16"
                                viewBox="0 0 20 16"
                                fill="#7B7E7B"
                                name="filter_solid_icon"
                              />
                            </div>
                          ) : null}
                        </div>
                      </TableCell>
                    )
                  )}
                </TableRow>
              </TableHead>
              <TableBody>
                {closingHistoryData?.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell className={`tableRowContent ${style.tableRow}`}>
                      {dayjs(row.ClosedOn).format(DATE_TIME_FORMAT)}
                    </TableCell>
                    <TableCell className={`tableRowContent ${style.tableRow}`}>
                      {row.ClosedBy}
                    </TableCell>
                    <TableCell className={`tableRowContent ${style.tableRow}`}>
                      <Tooltip title="View Details" arrow>
                        <Image
                          src={PrintIcon}
                          alt="print"
                          height={24}
                          style={{ cursor: "pointer" }}
                          width={25}
                          className={style.viewIcon}
                          onClick={() => {
                            handleViewClick(row);
                          }}
                        />
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
                {closingHistoryData.length === 0 && isLoading && (
                  <LoadingScreen screenType={LOADING} />
                )}
                {!isLoading && closingHistoryData.length === 0 ? (
                  <LoadingScreen screenType={NO_RECORD_FOUND} />
                ) : null}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
      )}
      {closingHistoryData.length > 0 && (
        <CustomTablePagination
          dataCount={closingHistoryDataCount ? closingHistoryDataCount : 0}
          page={page}
          setPage={setPage}
          setRowsPerPage={rowsPerPageChange}
          rowsPerPage={rowsPerPage}
        />
      )}
      {anchorEl ? (
        <TableFilter
          open={filterOpen}
          anchorEl={anchorEl}
          handleClose={methods.handleFilterClose}
          options={filterOptions}
          filterStateValues={activeFilter}
          setFilterStateValues={methods.setFilterStateValue}
          handleFilterClear={methods.handleFilterClear}
          data-testid="table-filter"
        />
      ) : null}
      {viewClosing && (
        <PrimaryModal
          modalOpen={viewClosing}
          setModalOpen={setViewClosing}
          modalInner={
            <ClosingTable
              viewMode={true}
              closedBy={selectedRowData?.ClosedBy}
              closingId={selectedRowData?.Id.toString()}
              storeWebDescription={storeWebDescription}
              closingDate={formValues.date.value}
              setModal={setViewClosing}
            />
          }
          cstmStyle="viewClosingModal"
        />
      )}
    </div>
  );
};

export default ClosingHistoryTable;
