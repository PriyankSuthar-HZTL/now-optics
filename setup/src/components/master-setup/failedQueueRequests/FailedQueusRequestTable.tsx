import dynamic from "next/dynamic";
import React, { FunctionComponent, useState, useEffect, FC } from "react";

import {
  RadioGroup,
  Radio,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
  Button,
  FormControlLabel,
  Typography,
  AlertColor,
  TableSortLabel,
  Checkbox,
} from "@mui/material";
import {
  DATE_TIME_FORMAT,
} from "../../../../../host/src/constants/common.constants";
import dayjs from "dayjs";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";

import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import useNonInitialEffect from "@root/host/src/hooks/useNonInitialEffect";

import { Order } from "@/types/BaseInput.types";

import { IconDTO } from "@root/host/src/types/IconSVG.types";

import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

import style from "../MasterSetup.module.scss";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import {
  GetAllFailedQueueRequest,
  ReQueueFailedQueueRequest,
} from "@/service/masterSetup.service";
import { FailedQueueResultDTO } from "@/types/masterSetup.types";
import {
  optionsForFailedQueue,
  MASTER_SETUP_ERROR_MESSAGE,
} from "@/constants/master-setup.constant";
const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const TableFilter = dynamic(() => import("Host/TableFilter"), {
  ssr: false,
}) as FunctionComponent<TableFilterDTO>;

const CustomTablePagination = dynamic(
  () => import("Host/CustomTablePagination"),
  {
    ssr: false,
  }
) as FunctionComponent<CustomTablePaginationDTO>;

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const BackdropLoader = dynamic(() => import("Host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const FailedQueueRequestTable: FC<{ tab: string; tabHeader: any }> = ({
  tab,
  tabHeader,
}) => {
  const [canReQueue] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.MASTER_SETUP.FAILED_QUEUE_REQUEST,
    })
  ) as boolean[];

  const loading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const [filters, setFilters] = useState("");
  const [order, setOrder] = useState<Order>("desc");
  const [page, setPage] = useState<number>(0);
  const [orderBy, setOrderBy] = useState<string>("ProcessedOn");
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [selectedFailedQueueId, setSelectedFailedQueueId] = useState<Number[]>(
    []
  );
  const [failedQueue, setFailedQueue] = useState<FailedQueueResultDTO[]>([]);
  const [showFailedFlag, setShowFailedFlag] = useState<boolean>(true);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);

  const [totalFailedQueueCount, setTotalFailedQueueCount] = useState<number>(0);

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(tabHeader, (filterText) => {
      setPage(0);
      setFilters(filterText);
    });

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string
  ) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleShowFailedQueueFlag = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = event.target.value === "true";
    setShowFailedFlag(value);
  };

  const handleCheckboxChange = (id: any) => {
    if (selectedFailedQueueId.includes(id)) {
      setSelectedFailedQueueId(
        selectedFailedQueueId.filter((selectedId) => selectedId !== id)
      );
    } else {
      setSelectedFailedQueueId([...selectedFailedQueueId, id]);
    }
  };

  const getFailedQueueReqTableData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetAllFailedQueueRequest(showFailedFlag, filters || "", params)
      .then((res) => {
        const data = res?.data?.Result;
        setFailedQueue(data?.Results);
        setTotalFailedQueueCount(Number(data?.RowCount));
        setReloadButtonDisabled(false);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const reQueueFailedRequests = () => {
    ReQueueFailedQueueRequest(selectedFailedQueueId)
      .then((res) => {
        setSelectedFailedQueueId([]);
        getFailedQueueReqTableData();
        showSnackBar(
          res?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((err) => {
        if (selectedFailedQueueId.length == 0) {
          showSnackBar(
            MASTER_SETUP_ERROR_MESSAGE.FAILED_QUEUE_EMPTY_SELECTION,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        } else {
          showSnackBar(
            err?.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        }
      });
  };

  useEffect(() => {
    getFailedQueueReqTableData();
  }, [showFailedFlag, page, rowsPerPage, order, orderBy, filters]);

  useNonInitialEffect(() => {
    if (filters) {
      methods.reset();
    } else {
      if (page === 0) {
        getFailedQueueReqTableData();
      } else {
        setPage(0);
      }
    }
  }, [showFailedFlag]);

  const handleReload = () => {
    getFailedQueueReqTableData();
  };

  return (
    <>
      <BackdropLoader openLoader={loading} />
      <div>
        <Box className={style.tableHeader}>
          <Box className={style.headerLeft}>
            <Typography className="iris_table_heading">{tab}</Typography>

            <Button
              className={`${style.reloadButton} reloadButton`}
              onClick={() => {
                if (filters) {
                  methods.reset();
                } else {
                  handleReload();
                }
              }}
              disabled={reloadButtonDisabled}
              data-testid="reload-button"
            >
              <IconSVG
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="#7B7E7B"
                name="refresh_button"
              />
            </Button>
          </Box>
          <Box className={style.headerRight}>
            {showFailedFlag && canReQueue && (
              <Button
                className={style.addButton}
                data-testid="re-queue-button"
                onClick={reQueueFailedRequests}
                disabled={selectedFailedQueueId.length > 0 ? false : true}
              >
                Re-Queue
              </Button>
            )}
          </Box>
        </Box>

        <RadioGroup
          row
          aria-labelledby="failed-queue-row-radio-buttons-group-label"
          name="failed-queue-requests-radio-buttons-group"
          onChange={handleShowFailedQueueFlag}
          value={showFailedFlag}
          data-testid="failed-queue-requests-type-radio-group"
        >
          {optionsForFailedQueue.map((option) => (
            <FormControlLabel
              className={style.radioBtnWrapper}
              key={option.label}
              value={option.value}
              control={<Radio />}
              label={option.label}
            />
          ))}
        </RadioGroup>

        <Box sx={{ maxWidth: 1620, overflow: "hidden" }}>
          <div className="iris_table">
            <TableContainer sx={{ overflow: "auto" }}>
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow>
                    {tabHeader.map((header: any, index: number) => {
                      const shouldRenderTableCell = !(
                        (header.id === "action" && !showFailedFlag) ||
                        (header.id === "action" &&
                          showFailedFlag &&
                          !canReQueue)
                      );
                      return (
                        shouldRenderTableCell && (
                          <TableCell
                            sx={{ width: header.width }}
                            key={header.id}
                            className="tableHeadContent"
                          >
                            <div className="textIconWrapper">
                              {header.isSort ? (
                                <div
                                  className="tableHeadIcons"
                                  data-testid="sort-click"
                                  onClick={(e) =>
                                    handleRequestSort(e, header.id)
                                  }
                                >
                                  <TableSortLabel
                                    active={orderBy === header.id}
                                    direction={
                                      orderBy === header?.id ? order! : "asc"
                                    }
                                    classes={{
                                      active: "true",
                                    }}
                                  >
                                    <span className="tableHeadText">
                                      {header.name}
                                    </span>
                                  </TableSortLabel>
                                </div>
                              ) : (
                                <span className="tableHeadText">
                                  {header.name}
                                </span>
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
                      );
                    })}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {failedQueue.map((row, index) => {
                    return (
                      <>
                        <TableRow key={index}>
                          {canReQueue && showFailedFlag && (
                            <TableCell className="tableRowContent">
                              <Checkbox
                                className={style.viewDeactivatedStoreCheckBox}
                                data-testid="view-deactivated-store-checkbox"
                                checked={selectedFailedQueueId.includes(row.Id)}
                                onChange={() => handleCheckboxChange(row.Id)}
                              />
                            </TableCell>
                          )}
                          <TableCell className="tableRowContent">
                            {row?.QueueName}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {JSON.stringify(
                              JSON.parse(row?.RequestData),
                              null,
                              2
                            )}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.FailureReason}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.CreatedOn &&
                              dayjs(new Date(row?.CreatedOn)).format(
                                DATE_TIME_FORMAT
                              )}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.IsProcessed.toString()}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.ProcessedOn &&
                              dayjs(new Date(row?.ProcessedOn)).format(
                                DATE_TIME_FORMAT
                              )}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.ProcessedByName}
                          </TableCell>
                        </TableRow>
                      </>
                    );
                  })}
                  {failedQueue.length === 0 && loading && (
                    <LoadingScreen screenType={LOADING} />
                  )}
                  {!loading && failedQueue.length === 0 ? (
                    <LoadingScreen screenType={NO_RECORD_FOUND} />
                  ) : null}
                </TableBody>
              </Table>
            </TableContainer>
            <CustomTablePagination
              dataCount={totalFailedQueueCount}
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
        </Box>
      </div>
    </>
  );
};

export default FailedQueueRequestTable;
