import dayjs from "dayjs";
import dynamic from "next/dynamic";
import React, { FunctionComponent, useEffect, useState } from "react";

import { Order } from "@/types/MyAccount.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { EmptyScreen } from "@/components/common/myAccountEmptyScreen/EmptyScreen";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { GetQueryParamsType } from "@/types/common.types";
import { getAppointmentHistory } from "@/service/appointments.service";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { AppointmentsHistoryTableProps } from "@/types/Patient.types";
import { AppointmentsHistoryTableHeader } from "@/constants/patientAppointments.constants";
import {
  DATE_TIME_FORMAT,
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  AlertColor,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from "@mui/material";

import style from "./HistoryTableModal.module.scss";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const HistoryTableModal = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<{ id: null | string }>>;
  id: number;
}) => {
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

  const getHistory = async () => {
    const params: GetQueryParamsType = {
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

    getAppointmentHistory(props?.id, params)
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
  };

  useEffect(() => {
    getHistory();
  }, [page, rowsPerPage, order, orderBy]);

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

  return (
    <div className={style.appointmentsHistoryContainer}>
      <div className={style.pageHeadingSection}>
        <div className={style.headingTextWrapper}>
          <h2>History</h2>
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
        <div
          className={style.crossbtn}
          onClick={() => props.setModalOpen({ id: null })}
        >
          <IconSVG
            width="12"
            height="12"
            viewBox="0 0 16 16"
            fill="#000000"
            name="modal_cross"
          />
        </div>
      </div>
      <div className={`iris_table ${style.historyTablewrapper}`}>
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {AppointmentsHistoryTableHeader.map((header, index) => (
                  <TableCell key={index} className="tableHeadContent">
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <div
                          data-testid={`sort-click-${header.id}`}
                          onClick={(e) => handleRequestSort(e, header.id)}
                        >
                          <div
                            className={
                              appointmentHistory?.length <= 0
                                ? style.disabled
                                : ""
                            }
                          >
                            <TableSortLabel
                              active={orderBy === header.id}
                              direction={orderBy === header.id ? order! : "asc"}
                            >
                              <span className="tableHeadText">
                                {header.name}
                              </span>
                            </TableSortLabel>
                          </div>
                        </div>
                      ) : (
                        <span className="tableHeadText">{header.name}</span>
                      )}
                    </div>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {appointmentHistory?.length > 0 ? (
                appointmentHistory.map((row, index) => {
                  return (
                    <TableRow key={index}>
                      <TableCell
                        className="tableRowContent"
                        style={{ textWrap: "nowrap" }}
                      >
                        {row?.AddedOn
                          ? dayjs(row?.AddedOn).format(DATE_TIME_FORMAT)
                          : "-"}
                      </TableCell>
                      <TableCell
                        className="tableRowContent"
                        style={{ textWrap: "nowrap" }}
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
              ) : loading ? (
                <EmptyScreen actions={false} message={LOADING} />
              ) : (
                <EmptyScreen actions={false} message={NO_RECORD_FOUND} />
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
};

export default HistoryTableModal;
