// TODO : delete this file after new implementation is deployed and tested. [IR-101]
import { FunctionComponent, useEffect, useState } from "react";
import style from "./CCReport.module.scss";
import {
  AlertColor,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import {
  TableFilterDTO,
} from "@root/host/src/types/TableFilter.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { Order } from "@/types/baseInput.types";
import {
  CC_REPORT_TABLE_HEADER,
  CCReportExcelConstants,
} from "@/constants/CCReport.constants";
import {
  DATE_FORMAT,
  DATE_TIME_FORMAT_WITHOUT_TIMEZONE,
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { ccReportDataDTO, CCReportParamDTO } from "@/types/ccReport.types";
import { getCCReportGridData } from "@/service/ccReport.service";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import { createAndExportExcel } from "@/utils/utils";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;
const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;
const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;
const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;
const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const CCReport = () => {
  const loading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const [order, setOrder] = useState<Order>("desc");
  const [orderBy, setOrderBy] = useState<string>("PaymentDate");
  const [page, setPage] = useState<number>(0);
  const [storeId, setStoreId] = useState<string>("");
  const [rowsPerPage, setRowsPerPage] = useState<number>(50);
  const [filters, setFilter] = useState("");
  const [ccReportdata, setCCReportData] = useState<ccReportDataDTO[]>([]);
  const [ccReportdataCount, setCCReportDataCount] = useState<number | null>(
    null
  );
  const [formValues, setFormValues] = useState<any>({
    fromDate: {
      value: "",
      error: false,
      helperText: "",
    },
    toDate: {
      value: "",
      error: false,
      helperText: "",
    },
  });

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(CC_REPORT_TABLE_HEADER, (filters) => {
      setPage(0);
      setFilter(filters);
    });
  const handleTableSort = (orderBy: string) => {
    const isAsc = orderBy === orderBy && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(orderBy);
  };
  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };
  const getCCReportData = (resetClick?: boolean) => {
    const params: CCReportParamDTO = tableQueryParams(
      page,
      rowsPerPage,
      order,
      orderBy
    );
    if (filters) {
      params.filters = filters;
    }
    if (formValues.fromDate.value && !resetClick) {
      params.fromDate = dayjs(formValues.fromDate.value).format(
        DATE_TIME_FORMAT_WITHOUT_TIMEZONE
      );
    }
    if (formValues.toDate.value && !resetClick) {
      params.toDate = dayjs(formValues.toDate.value).format(
        DATE_TIME_FORMAT_WITHOUT_TIMEZONE
      );
    }
    getCCReportGridData(storeId, params)
      .then((response) => {
        const result = response.data.Result;
        setCCReportData(result?.Results);
        setCCReportDataCount(result?.RowCount);
      })
      .catch((error) => {
        setCCReportDataCount(0);
        showSnackBar(
          error.response
            ? error.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    if (storeId) getCCReportData();
  }, [page, rowsPerPage, order, orderBy, filters, storeId]);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreId(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      );
    }
  }, [typeof window !== "undefined" && localStorage?.getItem("selectedStore")]);

  function handleSearchButton(): void {
    const newFormValues = { ...formValues };
    if (
      formValues.fromDate.value &&
      formValues.toDate.value &&
      formValues.fromDate.value > formValues.toDate.value
    ) {
      newFormValues.fromDate.error = true;
      newFormValues.fromDate.helperText = "";
      newFormValues.toDate.error = true;
      newFormValues.toDate.helperText = "";
      setFormValues(newFormValues);
      showSnackBar(
        "From date should be less than to date",
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      return;
    }
    if (!formValues.fromDate.value) {
      newFormValues.fromDate.error = true;
      newFormValues.fromDate.helperText = "Please select from date";
    }
    if (!formValues.toDate.value) {
      newFormValues.toDate.error = true;
      newFormValues.toDate.helperText = "Please select to date";
    }
    setFormValues(newFormValues);
    if (formValues.fromDate.value && formValues.toDate.value) {
      getCCReportData();
    }
  }

  function handleResetButton(): void {
    setFormValues({
      fromDate: {
        value: "",
        error: false,
        helperText: "",
      },
      toDate: {
        value: "",
        error: false,
        helperText: "",
      },
    });
    getCCReportData(true);
  }

  async function handleExport() {
    try {
      const params: CCReportParamDTO = tableQueryParams(
        0,
        CCReportExcelConstants.MAX_DATA_LIMIT,
        order,
        orderBy
      );
      if (filters) {
        params.filters = filters;
      }
      if (formValues.fromDate.value) {
        params.fromDate = dayjs(formValues.fromDate.value).format(
          DATE_TIME_FORMAT_WITHOUT_TIMEZONE
        );
      }
      if (formValues.toDate.value) {
        params.toDate = dayjs(formValues.toDate.value).format(
          DATE_TIME_FORMAT_WITHOUT_TIMEZONE
        );
      }

      const response = await getCCReportGridData(storeId, params);
      const rows = response.data.Result.Results.map((r: any) => {
        const { EmployeeId, TenderTypeId, ...rest } = r;
        rest.PaymentDate = dayjs(rest.PaymentDate).format(DATE_FORMAT);
        rest.PaidAmount = `$${rest.PaidAmount?.toFixed(2)}`;
        return rest;
      });

      if (
        response.data.Result.RowCount > CCReportExcelConstants.MAX_DATA_LIMIT
      ) {
        showSnackBar(
          CCReportExcelConstants.ERROR.DATA_LIMIT_EXCEEDED,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        return;
      }
      const isSuccess = await createAndExportExcel(
        CC_REPORT_TABLE_HEADER,
        rows,
        CCReportExcelConstants.FILE_NAME,
        CCReportExcelConstants.SHEET_NAME
      );
      if (isSuccess) {
        showSnackBar(
          CCReportExcelConstants.SUCCESS.EXPORT_SUCCESS,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      }
    } catch (error: any) {
      showSnackBar(
        error.response
          ? error.response.data.Error.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  }

  return (
    <div className={`cardSection ${style.ccReportContainerWrapper}`}>
      <BackdropLoader openLoader={loading} />
      <div className={style.ccReportHeader}>
        <h2 className={`iris_table_heading`}>CC Report</h2>
        <div className={style.ccReportFilterSectionWrapper}>
          <div className={style.ccReportFilterSection}>
            <div>
              <p>From Date</p>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DesktopDatePicker
                  readOnly={false}
                  className={` ${style.dobPicker}`}
                  value={formValues.fromDate.value}
                  maxDate={dayjs()}
                  onChange={(newValue) =>
                    setFormValues({
                      ...formValues,
                      fromDate: {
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
                          error: formValues?.fromDate.error
                            ? style.inputError
                            : "",
                        },
                      },
                      error: formValues.fromDate.error,
                      helperText:
                        formValues.fromDate.error &&
                        formValues.fromDate.helperText,
                    },
                  }}
                />
              </LocalizationProvider>
            </div>
            <div>
              <p>To Date</p>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DesktopDatePicker
                  readOnly={false}
                  maxDate={dayjs()}
                  className={`${style.dobPicker}`}
                  value={formValues.toDate.value}
                  onChange={(newValue) =>
                    setFormValues({
                      ...formValues,
                      toDate: {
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
                          error: formValues?.toDate.error
                            ? style.inputError
                            : "",
                        },
                      },
                      error: formValues.toDate.error,
                      helperText:
                        formValues.toDate.error && formValues.toDate.helperText,
                    },
                  }}
                />
              </LocalizationProvider>
            </div>
            <Button
              className={style.searchButton}
              onClick={() => handleSearchButton()}
            >
              Search
            </Button>
            <Button
              className={style.resetButton}
              onClick={() => handleResetButton()}
            >
              Reset
            </Button>
          </div>
          <div className={style.exportButtonWrapper}>
            <Button className={style.exportExcelButton} onClick={handleExport}>
              Export to Excel
            </Button>
          </div>
        </div>
      </div>
      <div className="iris_table">
        <TableContainer sx={{ overflow: "auto" }}>
          <Table>
            <TableHead>
              <TableRow>
                {CC_REPORT_TABLE_HEADER.map((header, index) => (
                  <TableCell key={header.id} className="tableHeadContent">
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <div
                          className="tableHeadIcons"
                          data-testid={`sort-click`}
                          onClick={(e) => handleTableSort(header.id)}
                        >
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={orderBy === header.id ? order : "asc"}
                          >
                            <span className="tableHeadText">{header.name}</span>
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
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {ccReportdata &&
                ccReportdata.length > 0 &&
                ccReportdata.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell
                      className={`tableRowContent ${style.borderLeft}`}
                    >
                      {row.StoreNumber}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.OrderGroupId}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.OrderCategory}
                    </TableCell>
                    <TableCell
                      className={`tableRowContent ${style.patientId}`}
                      onClick={() => {
                        const newWindow = window.open(
                          `/patient/${row.PatientId}?tabPanelSelectedIndex=0`,
                          "_blank"
                        );

                        if (newWindow) {
                          newWindow.opener = null; // To prevent the new window from having access to the opener
                        }
                      }}
                    >
                      {row.PatientId}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.PatientName}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.SoldBy}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.TenderType}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {dayjs(row.PaymentDate).format(DATE_FORMAT)}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      ${row.PaidAmount.toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
              {ccReportdata.length === 0 && loading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!loading && ccReportdata.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
        {ccReportdata.length > 0 && (
          <CustomTablePagination
            dataCount={ccReportdataCount ? ccReportdataCount : 0}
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
      </div>
    </div>
  );
};

export default CCReport;
