import React, { useState, useEffect } from "react";
import style from "./JobTransfer.module.scss";
import dynamic from "next/dynamic";
import {
  Box,
  Button,
  Checkbox,
  Grid,
  InputLabel,
  Typography,
  Table,
  TableContainer,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Select,
  MenuItem,
  AlertColor,
  TableSortLabel,
} from "@mui/material";
import dayjs from "dayjs";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import {
  JobHistoryConstant,
  JobTransferTableHeader,
  JobTrasferConstants,
} from "@/constants/jobTracking.constants";
import {
  JobTransferTableDTO,
  JobTrasferFormDTO,
} from "@/types/jobTracking.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  DEBOUNCE_TIME_FOR_FUNCTION,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  GetDCListApi,
  GetJobTransferListApi,
} from "@/service/jobTracking.service";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import OrderStatusTableModal from "./OrderStatusTableModal";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { useRouter } from "next/router";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import useDebounceFunction from "@root/host/src/hooks/useDebounceFunction";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;
const JobTransfer = () => {
  const { showSnackBar } = useSnackBar();
  const [getDistributionCenter, setDistributionCenter] = useState<any[]>([]);
  const [getTableData, setTableData] = useState<JobTransferTableDTO[]>([]);
  const [getModalOpen, setModalOpen] = useState(false);
  const [orderNumber, setOrderNumber] = useState<string>("");
  const [orderId, setOrderId] = useState<number[]>([]);
  const router = useRouter();
  useEffect(() => {
    GetDCListApi().then((res) => {
      setDistributionCenter(res.data.Result);
    });
  }, []);

  const [formValues, setFormValues] = React.useState<JobTrasferFormDTO>({
    orderStartDate: {
      value: null,
      error: false,
      errorMessage: JobTrasferConstants.ERROR_MESSAGE.orderStartDate,
    },
    orderEndDate: {
      value: null,
      error: false,
      errorMessage: JobTrasferConstants.ERROR_MESSAGE.orderEndDate,
    },
    assignedDC: {
      value: "",
      error: false,
      errorMessage: JobTrasferConstants.ERROR_MESSAGE.assignedDC,
    },
  });

  const [dataRowCount, setDataDataRowCount] = useState<number>(0);

  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = React.useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("OrderNumber");

  const [filters, setFilter] = useState("");
  const [isReload, setIsReload] = useState(false);
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(JobTransferTableHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });
  const handleSort = (fieldKey: keyof JobTransferTableDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };
  const resetStateData = () => {
    setOrderId([]);
    setPage(0);
    handleGetJobTrackingParentTableApi();
  };
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    handleGetJobTrackingParentTableApi();
  };
  const handleGetJobTrackingParentTableApi = () => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    let _fromDate = "";
    let _endDate = "";
    if (formValues.orderStartDate.value !== null) {
      _fromDate = dayjs(formValues.orderStartDate.value)?.format("MM/DD/YYYY");
    }
    if (formValues.orderEndDate.value !== null) {
      _endDate = dayjs(formValues.orderEndDate.value)?.format("MM/DD/YYYY");
    }

    const searchValue: any = {
      fromDate: _fromDate || "",
      endDate: _endDate || "",
      assignedDc: formValues.assignedDC.value?.toString() || "",
    };

    let _isvalid = false;
    let _isEmpty = true;
    if (
      formValues.orderStartDate.error ||
      formValues.orderEndDate.error ||
      formValues.assignedDC.error
    ) {
      _isvalid = true;
    }

    if (searchValue?.fromDate !== "" || searchValue?.endDate !== "") {
      _isEmpty = false;
    }
    if (_isvalid === false && _isEmpty === false) {
      GetJobTransferListApi(searchValue, params, filters || "")
        .then((res) => {
          const data = res?.data?.Result;
          setTableData(data?.Results);
          setDataDataRowCount(data?.RowCount);
        })
        .catch((err) => {
          showSnackBar(
            err?.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
    if (_isEmpty) {
      showSnackBar(
        JobHistoryConstant.ERROR_MESSAGE.FILL_ATLEAST_ONE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const getJobTrackingParentTableApiDebounced = useDebounceFunction(() => {
    const searchValue: any = {
      orderStartDate: formValues.orderStartDate.value?.toString() || "",
      orderEndDate: formValues.orderEndDate.value?.toString() || "",
    };
    if (
      searchValue?.orderStartDate !== "" ||
      searchValue?.orderEndDate !== ""
    ) {
      handleGetJobTrackingParentTableApi();
    }
  }, DEBOUNCE_TIME_FOR_FUNCTION);

  useEffect(() => {
    getJobTrackingParentTableApiDebounced();
  }, [page, rowsPerPage, order, orderBy, filters, isReload]);

  const setFormvaluesDataHandler = (
    value: string | null,
    keyName: string = ""
  ) => {
    if (keyName !== "") {
      let _formValues: JobTrasferFormDTO = { ...formValues };
      _formValues[keyName as keyof typeof formValues].value = value;
      setFormValues(_formValues);

      if (value === "") {
        let _formValues: JobTrasferFormDTO = { ...formValues };
        _formValues[keyName as keyof typeof formValues].value = value;
        _formValues[keyName as keyof typeof formValues].error = false;
        setFormValues(_formValues);
      }
    }
  };

  const orderIdHandler = (
    event: React.ChangeEvent<HTMLInputElement>,
    id: number
  ) => {
    let _orderId = [...orderId];
    if (event.target.checked) {
      _orderId.push(id);
      setOrderId(_orderId);
    } else if (!event.target.checked) {
      //remove matched id
      const index = _orderId.indexOf(id);
      if (index > -1) {
        _orderId.splice(index, 1);
      }

      setOrderId(_orderId);
    }
  };

  const handleReload = () => {
    if (
      page !== 0 ||
      order !== "desc" ||
      orderBy !== "OrderNumber" ||
      rowsPerPage !== 5 ||
      filters !== ""
    ) {
      methods.reset();
      setOrder("desc");
      setOrderBy("OrderNumber");
      setRowsPerPage(5);
      setPage(0);
    } else {
      getJobTrackingParentTableApiDebounced();
    }
  };

  return (
    <Box className={style.addUpdateStatusModalWrapper}>
      <Box className="cardSection">
        <div className={style.headingLeft}>
          <Typography className="iris_table_heading">
            Job Transfer{" "}
            <Button
              className={`${style.reloadButton} reloadButton`}
              onClick={handleReload}
              data-testid="reload-button"
              aria-labelledby="refresh_button"
            >
              <IconSVG
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="#7B7E7B"
                name="refresh_button"
              />
            </Button>
          </Typography>
          <div>
            <Button
              type="button"
              variant="text"
              data-testid="add-user-role-submit-button"
              onClick={() => {
                router.push("/job-tracking/job-transfer-history");
              }}
            >
              History
            </Button>
            `
          </div>
        </div>

        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          data-testid="add-user-role-form"
        >
          <Box className={style.formGroup}>
            <Grid container spacing={0}>
              <Grid item xs={4} md={3} className={style.datePicker}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="orderStartDate"
                >
                  Order Start Date
                </InputLabel>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DesktopDatePicker
                    maxDate={
                      formValues.orderEndDate.value === null
                        ? dayjs()
                        : dayjs(formValues.orderEndDate.value)
                    }
                    className={`${style.textInput} `}
                    value={formValues.orderStartDate.value}
                    onChange={(newValue) => {
                      const _isvalid = dayjs(newValue).isValid();
                      let _errMsg =
                        JobHistoryConstant.ERROR_MESSAGE.FROM_ORDER_DATE;
                      if (!_isvalid) {
                        _errMsg =
                          JobHistoryConstant.ERROR_MESSAGE
                            .INVALID_FROM_ORDER_DATE;
                      }
                      setFormValues({
                        ...formValues,
                        orderStartDate: {
                          value: newValue,
                          error: !_isvalid,
                          errorMessage: _errMsg,
                        },
                      });
                    }}
                    slotProps={{
                      textField: {
                        size: "small",
                        inputProps: {
                          "data-testid": "fromOrderDateTestid",
                        },
                        error: formValues.orderStartDate.error,
                        helperText:
                          formValues.orderStartDate.error &&
                          formValues.orderStartDate.errorMessage,
                      },
                    }}
                  />
                </LocalizationProvider>
              </Grid>
              <Grid item xs={4} md={3}>
                <InputLabel className={style.inputLabel} htmlFor="orderEndDate">
                  Order End Date
                </InputLabel>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DesktopDatePicker
                    minDate={dayjs(formValues.orderStartDate.value)}
                    maxDate={dayjs(formValues.orderStartDate.value).subtract(
                      dayjs(formValues.orderStartDate.value).diff(
                        dayjs(),
                        "day"
                      ),
                      "day"
                    )}
                    className={`${style.textInput} `}
                    value={formValues.orderEndDate.value}
                    onChange={(newValue) => {
                      const _isvalid = dayjs(newValue).isValid();
                      let _errMsg =
                        JobHistoryConstant.ERROR_MESSAGE.TO_ORDER_DATE;
                      if (!_isvalid) {
                        _errMsg =
                          JobHistoryConstant.ERROR_MESSAGE
                            .INVALID_TO_ORDER_DATE;
                      }
                      setFormValues({
                        ...formValues,
                        orderEndDate: {
                          value: newValue,
                          error: !_isvalid,
                          errorMessage: formValues.orderEndDate.errorMessage,
                        },
                      });
                    }}
                    slotProps={{
                      textField: {
                        size: "small",
                        inputProps: {
                          "data-testid": "toOrderDateTestid",
                        },
                        error: formValues.orderEndDate.error,
                        helperText:
                          formValues.orderEndDate.error &&
                          formValues.orderEndDate.errorMessage,
                      },
                    }}
                  />
                </LocalizationProvider>
              </Grid>
              <Grid item xs={4} lg={3}>
                <div className={style.formFieldContainer}>
                  <InputLabel className={style.inputLabel} htmlFor="AssignedDC">
                    Assigned DC
                  </InputLabel>
                  <Select
                    labelId="AssignedDC"
                    id="AssignedDCID"
                    name="AssignedDCName"
                    className={style.selectInput}
                    data-testid="AssignedDCid"
                    displayEmpty
                    size="small"
                    onChange={(e) =>
                      setFormvaluesDataHandler(e.target.value, "assignedDC")
                    }
                    value={formValues.assignedDC.value}
                    placeholder={JobTrasferConstants.PLACEHOLDER.assignedDC}
                  >
                    <MenuItem
                      value=""
                      key="0"
                      classes={{
                        root: style.selectListItem,
                      }}
                      disabled
                    >
                      {" "}
                      {JobTrasferConstants.PLACEHOLDER.assignedDC}{" "}
                    </MenuItem>
                    {getDistributionCenter?.map((option: any) => {
                      return (
                        <MenuItem
                          value={option.DistributionNumber}
                          key={option.Id}
                          classes={{
                            root: style.selectListItem,
                          }}
                        >
                          {option.DistributionNumber}
                        </MenuItem>
                      );
                    })}
                  </Select>
                </div>
              </Grid>
              <Grid item xs={2} lg={1}>
                <div
                  className={`${style.formFieldContainer} ${style.paddingTop}`}
                >
                  <ModalActionButton
                    dataTestid="add-user-role-submit-button"
                    actionName="Search"
                  />
                </div>
              </Grid>
            </Grid>
          </Box>
          <Box className={style.formGroup}>
            <Grid container spacing={0}>
              <Grid item xs={12} md={12} className={style.btnRight}>
                {orderId.length > 0 ? (
                  <Button
                    type="button"
                    variant="contained"
                    className={style.addBtn}
                    data-testid="add-user-role-submit-button"
                    onClick={() => setModalOpen(true)}
                  >
                    Transfer
                  </Button>
                ) : null}
              </Grid>
            </Grid>
          </Box>
          <div className="iris_table">
            <TableContainer sx={{ overflow: "auto", marginTop: "3rem" }}>
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow>
                    {JobTransferTableHeader.map((header, index) => (
                      <TableCell key={index} className="tableHeadContent">
                        <div className="textIconWrapper">
                          {header.isSort ? (
                            <div
                              data-testid={`sort-button-${header.id}`}
                              className="tableHeadIcons"
                              onClick={() =>
                                handleSort(
                                  header.id as keyof JobTransferTableDTO
                                )
                              }
                            >
                              <TableSortLabel
                                active={orderBy === header.id}
                                direction={
                                  orderBy === header.id ? order : "asc"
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
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {getTableData.length !== 0 ? (
                    getTableData?.map(
                      (row: JobTransferTableDTO, index: number) => {
                        return (
                          <TableRow
                            key={index}
                            data-testid="user-setup-user-table-rows"
                            className={`${style.pointer} ${style.hoverCls}`}
                          >
                            <TableCell
                              className="tableRowContent"
                              data-testid={`table-cell-order-number`}
                            >
                              <Checkbox
                                className={style.checkboxCls}
                                name="orderid"
                                data-testid="orderid-checkbox"
                                size="small"
                                onChange={(e) => orderIdHandler(e, row?.Id)}
                                checked={orderId.includes(row?.Id)}
                              />

                              {row?.OrderNumber}
                            </TableCell>
                            <TableCell
                              className="tableRowContent"
                              data-testid={`table-cell-store-number`}
                            >
                              {row?.StoreNumber}
                            </TableCell>
                            <TableCell
                              className="tableRowContent"
                              data-testid={`table-cell-dc`}
                            >
                              {row?.AssignedDc}
                            </TableCell>

                            <TableCell
                              className="tableRowContent"
                              data-testid={`table-cell-order-datetime`}
                            >
                              {dayjs(row?.OrderDate as string).format(
                                "MM/DD/YYYY hh:mm:ss A"
                              )}
                            </TableCell>
                            <TableCell
                              className="tableRowContent"
                              data-testid={`table-cell-bin`}
                            >
                              {row?.Status}
                            </TableCell>
                          </TableRow>
                        );
                      }
                    )
                  ) : (
                    <TableRow
                      sx={{
                        "&:last-child td, &:last-child th": { border: 0 },
                      }}
                    >
                      <TableCell colSpan={6}>
                        <LoadingScreen screenType={NO_RECORD_FOUND} />
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
            <CustomTablePagination
              dataCount={dataRowCount}
              page={page}
              setPage={setPage}
              setRowsPerPage={rowsPerPageChange}
              rowsPerPage={rowsPerPage}
            />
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

          {getModalOpen && (
            <PrimaryModal
              modalOpen={getModalOpen}
              setModalOpen={setModalOpen}
              modalInner={
                <OrderStatusTableModal
                  setModalOpen={setModalOpen}
                  orderIds={orderId}
                  getDistributionCenter={getDistributionCenter}
                  resetStateData={resetStateData}
                />
              }
              cstmStyle={"addUserRoleModal"}
            />
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default JobTransfer;

export const ModalActionButton = (props: {
  dataTestid: string;
  actionName: string;
  disabled?: boolean;
  className?: string;
}) => {
  return (
    <>
      <Button
        type="submit"
        fullWidth
        variant="contained"
        className={props.className ? props.className : style.addBtn}
        data-testid={props.dataTestid}
        disabled={props.disabled}
      >
        {props.actionName}
      </Button>
    </>
  );
};
