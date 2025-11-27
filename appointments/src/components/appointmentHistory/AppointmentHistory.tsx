import dayjs from "dayjs";
import dynamic from "next/dynamic";
import React, {
  FunctionComponent,
  useCallback,
  useEffect,
  useState,
} from "react";

import { Order } from "../../types/appointments.types";

import { AppointmentsHistoryTableProps } from "../../types/appointmentsService.types";
import { IconDTO } from "../../../../host/src/types/IconSVG.types";
import { useSnackBar } from "../../context/SnackbarContext";
import { ERROR_MESSAGE } from "../../../../host/src/constants/auth.constants";
import { TableQueryParamsDTO } from "../../../../host/src/types/TableFilter.types";

import { getAppointmentHistory } from "../../service/appointments.service";
import { CustomTablePaginationDTO } from "../../../../host/src/types/customTablePagination.types";
import {
  AppointmentsHistoryTableHeader,
  AppointmentHistoryConstants,
} from "../../constants/appointmentHistory.constants";
import {
  DATE_TIME_FORMAT,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "../../../../host/src/constants/common.constants";
import {
  AlertColor,
  Divider,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  TableSortLabel,
} from "@mui/material";

import style from "./AppointmentHistory.module.scss";
import AppointmentModal from "../common/AppointmentsModal/AppointmentModal";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

export interface HistoryTableModalPropsDTO {
  open: boolean;
  handleClose: () => void;
  id: number;
}

const AppointmentHistory = (props: HistoryTableModalPropsDTO) => {
  const { id, handleClose, open } = props;
  const [appointmentHistory, setAppointmentHistory] = useState<
    AppointmentsHistoryTableProps[]
  >([]);
  const [historyCount, setHistoryCount] = useState<number>(0);
  const [page, setPage] = React.useState<number>(0);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [order, setOrder] = React.useState<Order>("desc");
  const [orderBy, setOrderBy] = React.useState<string>("Id");

  const { showSnackBar } = useSnackBar();

  const getHistory = useCallback(() => {
    if (!!id && open) {
      const params: TableQueryParamsDTO = {
        pageNumber: page + 1,
        pageSize: rowsPerPage,
      };

      if (orderBy) {
        const sortDescending = order === "desc";
        params.sortField = orderBy;
        params.sortDescending = sortDescending;
      } else {
        delete params.sortField;
        delete params.sortDescending;
      }

      getAppointmentHistory(id, params)
        .then((response) => {
          if (response?.status === 200) {
            setAppointmentHistory(response?.data?.Result?.Results);
            setHistoryCount(response?.data?.Result?.RowCount);
          }
        })
        .catch((error) => {
          setAppointmentHistory([]);
          setPage(0);
          setHistoryCount(0);

          showSnackBar(
            error.response
              ? error?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        })
        .finally(() => {
          setLoading(false);
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, open, page, rowsPerPage, orderBy, order]);

  useEffect(() => {
    getHistory();
  }, [getHistory]);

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

  const table = (
    <div className={style.appointmentsHistoryContainer}>
      <div className={style.pageHeadingSection}>
        <div className={style.headingTextWrapper}>
          <h2>{AppointmentHistoryConstants.HISTORY}</h2>
          <div className={style.headingIcon} onClick={getHistory}>
            <IconSVG
              width="16"
              height="13"
              viewBox="0 0 16 13"
              fill="#7B7E7B"
              name="reload_icon"
            />
          </div>
        </div>
        <div className={style.crossbtn} onClick={handleClose}>
          <IconSVG
            width="12"
            height="12"
            viewBox="0 0 16 16"
            fill="#000000"
            name="modal_cross"
          />
        </div>
      </div>
      <Divider
        component={"div"}
        orientation="horizontal"
        className={style.divider}
      />
      <div className="iris_table">
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {AppointmentsHistoryTableHeader.map((header, index) => (
                  <TableCell key={index} className="tableHeadContent">
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <IconButton
                          data-testid={`sort-click-${header.id}`}
                          onClick={(e) => handleRequestSort(e, header.id)}
                          disabled={appointmentHistory?.length <= 0}
                        >
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={orderBy === header?.id ? order! : "asc"}
                          >
                            <Typography className={"tableHeadText"}>
                              {header.name}
                            </Typography>
                          </TableSortLabel>
                        </IconButton>
                      ) : (
                        <span className="tableHeadText">{header.name}</span>
                      )}
                    </div>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {appointmentHistory?.length > 0
                ? appointmentHistory.map((row, index) => {
                    return (
                      <TableRow key={index}>
                        <TableCell
                          className={`tableRowContent ${style.noWrap}`}
                        >
                          {row?.AddedOn
                            ? dayjs(row?.AddedOn).format(DATE_TIME_FORMAT)
                            : "-"}
                        </TableCell>
                        <TableCell
                          className={`tableRowContent ${style.noWrap}`}
                        >
                          {row?.CreatedAt}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          <span>{row?.EmployeeName}</span>
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row?.BookingSource}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row?.Details}
                        </TableCell>
                      </TableRow>
                    );
                  })
                : !loading && (
                    <TableRow>
                      <TableCell
                        colSpan={5}
                        className={style.noDataFoundWrapper}
                      >
                        <Typography>{NO_RECORD_FOUND}</Typography>
                      </TableCell>
                    </TableRow>
                  )}
            </TableBody>
          </Table>
        </TableContainer>
        {appointmentHistory?.length > 0 && (
          <CustomTablePagination
            dataCount={historyCount}
            page={page}
            setPage={setPage}
            setRowsPerPage={rowsPerPageChange}
            rowsPerPage={rowsPerPage}
          />
        )}
      </div>
    </div>
  );

  return (
    <>
      <AppointmentModal
        open={open}
        handleClose={handleClose}
        modalHeading={""}
        modalConent={table}
        footerContent={null}
      />
    </>
  );
};

export default AppointmentHistory;
