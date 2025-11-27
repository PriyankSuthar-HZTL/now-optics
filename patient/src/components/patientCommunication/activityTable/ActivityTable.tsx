import dayjs from "dayjs";
import dynamic from "next/dynamic";
import { FunctionComponent, useEffect, useState } from "react";

import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { ActivityTableHeader } from "@/constants/patientCommunication.constants";
import { getMarketingActivity } from "@/service/communication.service";
import { GetQueryParamsType } from "@/types/common.types";
import { Order } from "@/types/MyAccount.types";
import { ActivityType } from "@/types/communication.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import {
  DATE_TIME_FORMAT,
  SNACKBAR_COLOR_TYPE,
  NO_RECORD_FOUND,
  LOADING,
  DEBOUNCE_TIME_FOR_FUNCTION,
} from "@root/host/src/constants/common.constants";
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

import style from "./ActivityTable.module.scss";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import useDebounceFunction from "@root/host/src/hooks/useDebounceFunction";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

export const handleRequestSort = (
  property: string,
  order: Order,
  setOrder: React.Dispatch<React.SetStateAction<Order>>,
  orderBy: string,
  setOrderBy: React.Dispatch<React.SetStateAction<string>>
) => {
  const isAsc = orderBy === property && order === "asc";
  setOrder(isAsc ? "desc" : "asc");
  setOrderBy(property);
};

const ActivityTable = (props: { patientId: string }) => {
  const loading = useAxiosLoader();
  const [activities, setActivities] = useState<ActivityType[]>([]);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [activityCount, setActivityCount] = useState<number>(0);
  const [order, setOrder] = useState<Order>("desc");
  const [orderBy, setOrderBy] = useState<string>("LastCommunicationSentDate");
  const [filters, setFilter] = useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(ActivityTableHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const { showSnackBar } = useSnackBar();

  const getMarketActivity = async () => {
    const params: GetQueryParamsType = {
      pageNumber: page + 1,
      pageSize: rowsPerPage,
    };

    if (orderBy) {
      params.sortField = orderBy;
      const sortDescending = order === "desc";
      params.sortDescending = sortDescending;
    } else {
      delete params.sortField;
      delete params.sortDescending;
    }

    if (filters) {
      params.filters = filters;
    } else {
      delete params.filters;
    }

    getMarketingActivity(parseInt(props?.patientId), params)
      .then((response) => {
        const data = response?.data?.Result;
        setActivities(data?.Results);
        setPage(data?.CurrentPage - 1);
        setActivityCount(data?.RowCount);
      })
      .catch((error) => {
        setActivities([]);
        setPage(0);
        setActivityCount(0);
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getMarketingActivityDebounced = useDebounceFunction(() => {
    if (props?.patientId) {
      getMarketActivity();
    }
  }, DEBOUNCE_TIME_FOR_FUNCTION);

  useEffect(() => {
    getMarketingActivityDebounced();
  }, [props?.patientId, page, rowsPerPage, order, orderBy, filters]);

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleReload = () => {
    if (
      page !== 0 ||
      order !== "desc" ||
      orderBy !== "LastCommunicationSentDate" ||
      rowsPerPage !== 5 ||
      filters !== ""
    ) {
      methods.reset();
      setOrder("desc");
      setOrderBy("LastCommunicationSentDate");
      setRowsPerPage(5);
      setPage(0);
    } else {
      getMarketingActivityDebounced();
    }
  };

  return (
    <div className={style.pageContainer}>
      <div className={style.headingWrapper}>
        <h2 className={"iris_table_heading"}>
          Communication Activity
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
        </h2>
      </div>
      <div className={`iris_table ${style.tableWrapper}`}>
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {ActivityTableHeader.map((header, index) => (
                  <TableCell key={index} className="tableHeadContent">
                    <div className="textIconWrapper">
                      {header?.isSort && (
                        <div
                          data-testid={`activity-table-sort-${header?.id}`}
                          onClick={() =>
                            handleRequestSort(
                              header.id,
                              order,
                              setOrder,
                              orderBy,
                              setOrderBy
                            )
                          }
                        >
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={orderBy === header?.id ? order! : "asc"}
                          >
                            <span className="tableHeadText">{header.name}</span>
                          </TableSortLabel>
                        </div>
                      )}

                      {header.isFilter ? (
                        <div
                          onClick={(e) =>
                            methods?.handleFilterClick(e, header, index)
                          }
                          className={style.headerIcon}
                          data-testid={`filter-icon-${header.id}`}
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
              {activities.map((row, index) => {
                let statusArray = row.Status.split(",");
                return (
                  <TableRow key={index}>
                    <TableCell className="tableRowContent">
                      {row?.LastCommunicationSentDate
                        ? dayjs(row?.LastCommunicationSentDate).format(
                            DATE_TIME_FORMAT
                          )
                        : "-"}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row?.Channel}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row?.NotificationMessage}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {statusArray.length > 0 &&
                        statusArray.map((record, index) => (
                          <ul key={index}>
                            <li className={style.listStatusStyle}>{record}</li>
                          </ul>
                        ))}
                    </TableCell>
                  </TableRow>
                );
              })}
              {activities?.length === 0 && loading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!loading && activities?.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
        {activities?.length > 0 && (
          <CustomTablePagination
            dataCount={activityCount}
            page={page}
            setPage={setPage}
            setRowsPerPage={rowsPerPageChange}
            rowsPerPage={rowsPerPage}
          />
        )}
      </div>
      {anchorEl ? (
        <TableFilter
          open={filterOpen}
          anchorEl={anchorEl}
          handleClose={methods?.handleFilterClose}
          options={filterOptions}
          filterStateValues={activeFilter}
          setFilterStateValues={methods.setFilterStateValue}
          handleFilterClear={methods.handleFilterClear}
        />
      ) : null}
    </div>
  );
};

export default ActivityTable;
