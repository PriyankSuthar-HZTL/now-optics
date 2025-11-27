import { StatusHeader } from "@/constants/Operation_Process.constants";
import { GetStatusHistory } from "@/service/getDataForOperationCommandCenter";
import {
  SelectedStoreDTO,
  StatusHistoryDTO,
} from "@/types/operationProcess.types";
import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { FunctionComponent, useEffect, useState } from "react";

import { StatusHistoryModalDTO } from "@/types/modal.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { DATE_TIME_FORMAT } from "@root/host/src/constants/common.constants";
import dayjs from "dayjs";
import style from "../OperationCommand.module.scss";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const StatusHistory = ({
  handleOpen,
  handleLoading,
  selectedOrder,
  handleShowMsg,
}: StatusHistoryModalDTO) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [statusData, setStatusData] = useState<StatusHistoryDTO[]>([]);

  const getTableData = () => {
    handleLoading(true);
    setLoading(true);
    const store: SelectedStoreDTO = JSON.parse(
      localStorage.getItem("selectedStore") as string
    );
    const storeId = Number(store?.Id);
    if (selectedOrder) {
      GetStatusHistory(selectedOrder.Id.toString(), storeId.toString())
        .then((res) => {
          const data = res?.data?.Result;
          setStatusData(data);
        })
        .catch((err) => {
          if (err.response.status === 404) {
            setStatusData([]);
          }
          handleShowMsg(
            err.response.data.Error.Message ||
              ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            true
          );
        })
        .finally(() => {
          handleLoading(false);
          setLoading(false);
        });
    }
  };

  useEffect(() => {
    getTableData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <Box className={style.skuModalHeaderWrapper}>
        <Box className={style.skuModalHeader}>Status History</Box>
        <Button className={style.crossBtn} onClick={handleOpen}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box sx={{ maxWidth: 1200, overflow: "hidden" }}>
        <div
          className="iris_table"
          style={{ maxHeight: "500px", overflowY: "auto" }}
        >
          <TableContainer sx={{ overflow: "auto" }}>
            <Table sx={{ minWidth: 500 }}>
              <TableHead>
                <TableRow>
                  {StatusHeader.map((header, index) => {
                    return (
                      <TableCell
                        sx={{ width: header.width }}
                        key={index}
                        className="tableHeadContent"
                        style={{ padding: "4px" }}
                      >
                        <div
                          className="textIconWrapper"
                          style={{ alignItems: "center" }}
                        >
                          <div className="tableHeadText">{header.name}</div>
                        </div>
                      </TableCell>
                    );
                  })}
                </TableRow>
              </TableHead>

              {statusData && statusData.length ? (
                <TableBody>
                  {statusData.map((row, index) => {
                    return (
                      <TableRow key={index}>
                        <TableCell className="tableRowContent">
                          {row.OrderStatusDescription}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {dayjs(row.CreatedOn).format(DATE_TIME_FORMAT)}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.CreatedBy}
                        </TableCell>

                        <TableCell className="tableRowContent">
                          {row.Remarks}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              ) : (
                <TableBody>
                  {" "}
                  <TableRow
                    sx={{
                      "&:last-child td, &:last-child th": { border: 0 },
                    }}
                  >
                    <TableCell colSpan={6}>
                      <Box component="text" className="noRecordFoundTxt">
                        {loading ? "Loading..." : "No record found"}
                      </Box>
                    </TableCell>
                  </TableRow>
                </TableBody>
              )}
            </Table>
          </TableContainer>
        </div>
      </Box>
    </>
  );
};

export default StatusHistory;
