import dynamic from "next/dynamic";
import dayjs from "dayjs";
import React, { FunctionComponent, useEffect } from "react";

import Switch from "@mui/material/Switch";
import { Box } from "@mui/material";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { Order } from "@/types/MyAccount.types";
import { getMarketMessages } from "@/service/communication.service";
import { MarketMessageType } from "@/types/communication.types";
import { MarketingMessageTableHeader } from "@/constants/patientCommunication.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { GetQueryParamsType } from "@/types/common.types";
import { EmptyScreen } from "@/components/common/myAccountEmptyScreen/EmptyScreen";
import {
  SNACKBAR_COLOR_TYPE,
  DATE_TIME_FORMAT,
  NO_RECORD_FOUND,
  LOADING,
} from "@root/host/src/constants/common.constants";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  AlertColor,
  TableSortLabel,
} from "@mui/material";

import style from "./MarketingMessageModalTable.module.scss";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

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

const MarketingMessageModalTable = (props: {
  patientId: string;
  setModalOpen: React.Dispatch<React.SetStateAction<{ id: null | string }>>;
  id: number;
  title: string;
  subTitle: string;
  type: string;
}) => {
  const [marketMessages, setMarketMessages] = React.useState<
    MarketMessageType[]
  >([]);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [messagesCount, setMessagesCount] = React.useState<number>(0);
  const [order, setOrder] = React.useState<Order>("desc");
  const [orderBy, setOrderBy] = React.useState<string>("DateTime");

  const { showSnackBar } = useSnackBar();

  const getMarketMessagesData = async () => {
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

    getMarketMessages(parseInt(props?.patientId), props?.id, params)
      .then((response) => {
        const data = response?.data?.Result;
        setMarketMessages(data?.Results);
        setPage(data?.CurrentPage - 1);
        setMessagesCount(data?.RowCount);
      })
      .catch((error) => {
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
    getMarketMessagesData();
  }, [page, rowsPerPage, order, orderBy]);

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const cursorNotAllowed = { cursor: "not-allowed" };

  return (
    <Box className={style.modalWrapper}>
      <div className={style.modalHeader}>
        <div>
          <h1
            className={style.headingText}
            data-testid="market-message-heading-text"
          >
            {props?.title}
          </h1>
          <span className={style.descriptionText}>{props?.subTitle}</span>
        </div>
        <div
          className={style.closeIconWrapper}
          onClick={() =>
            props?.setModalOpen({
              id: null,
            })
          }
          data-testid={"market-messages-modal-cross-button"}
        >
          <IconSVG
            width="12"
            height="12"
            viewBox="0 0 15 15"
            fill="#4d4d4d"
            name="modal_cross"
          />
        </div>
      </div>
      <div className={`iris_table ${style.tableWrapper}`}>
        <TableContainer sx={{ overflowY: "auto", maxHeight: "70vh" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {MarketingMessageTableHeader.map((header, index) => (
                  <TableCell key={index} className="tableHeadContent">
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <div
                          data-testid={`sort-click-${header.id}`}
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
                            direction={orderBy === header.id ? order! : "asc"}
                          >
                            <span className="tableHeadText">{header.name}</span>
                          </TableSortLabel>
                        </div>
                      ) : (
                        <span className="tableHeadText">{header.name}</span>
                      )}
                    </div>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody className={style.tableBody}>
              {marketMessages?.length > 0 ? (
                marketMessages.map((row, index) => {
                  return (
                    <TableRow key={index} data-testid={`market-message-row`}>
                      <TableCell
                        className={`tableRowContent ${style.tableBodyData}`}
                        data-tesid="market-messages-email"
                      >
                        <Switch
                          className="switchMuiRootStyle disabled"
                          checked={row?.Email}
                          name="email"
                          classes={{
                            track: "trackColor",
                            thumb: "thumbColor",
                          }}
                          style={cursorNotAllowed}
                        />
                        {props?.type === "Marketing Messages" &&
                        row.Email !== null ? (
                          row.Email ? (
                            <span className={style.switchText}>Yes</span>
                          ) : (
                            <span className={style.switchText}>No</span>
                          )
                        ) : row.Email ? (
                          <span className={style.switchText}>Available</span>
                        ) : (
                          <span className={style.switchText}>
                            Not Available
                          </span>
                        )}
                      </TableCell>
                      <TableCell
                        className={`tableRowContent ${style.tableBodyData}`}
                        data-tesid="market-messages-sms"
                      >
                        <Switch
                          className="switchMuiRootStyle disabled"
                          checked={row?.Sms}
                          name="sms"
                          classes={{
                            track: "trackColor",
                            thumb: "thumbColor",
                          }}
                          style={cursorNotAllowed}
                        />
                        {props?.type === "Marketing Messages" &&
                        row?.Sms !== null ? (
                          row?.Sms ? (
                            <span className={style.switchText}>Yes</span>
                          ) : (
                            <span className={style.switchText}>No</span>
                          )
                        ) : row.Sms ? (
                          <span className={style.switchText}>Available</span>
                        ) : (
                          <span className={style.switchText}>
                            Not Available
                          </span>
                        )}
                      </TableCell>
                      <TableCell
                        className={`tableRowContent ${style.tableBodyData}`}
                        data-tesid="market-messages-call"
                      >
                        <Switch
                          className="switchMuiRootStyle disabled"
                          checked={row?.Call}
                          name="call"
                          classes={{
                            track: "trackColor",
                            thumb: "thumbColor",
                          }}
                          style={cursorNotAllowed}
                        />
                        {props?.type === "Marketing Messages" &&
                        row.Call !== null ? (
                          row.Call ? (
                            <span className={style.switchText}>Yes</span>
                          ) : (
                            <span className={style.switchText}>No</span>
                          )
                        ) : row.Call ? (
                          <span className={style.switchText}>Available</span>
                        ) : (
                          <span className={style.switchText}>
                            Not Available
                          </span>
                        )}
                      </TableCell>
                      <TableCell
                        className={`tableRowContent ${style.tableBodyData}`}
                        data-tesid="market-messages-modifiedDateTime"
                      >
                        {row?.DateTime
                          ? dayjs(row?.DateTime).format(DATE_TIME_FORMAT)
                          : "-"}
                      </TableCell>
                      <TableCell
                        className={`tableRowContent ${style.tableBodyData}`}
                        data-tesid="market-messages-modifiedBy"
                        style={
                          row?.IsModifiedByPatient
                            ? { textDecorationLine: "underline" }
                            : { textDecorationLine: "none" }
                        }
                      >
                        {row?.ModifiedBy ? row.ModifiedBy : "-"}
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
        {marketMessages?.length > 0 && (
          <CustomTablePagination
            dataCount={messagesCount}
            page={page}
            setPage={setPage}
            setRowsPerPage={rowsPerPageChange}
            rowsPerPage={rowsPerPage}
          />
        )}
      </div>
    </Box>
  );
};

export default MarketingMessageModalTable;
