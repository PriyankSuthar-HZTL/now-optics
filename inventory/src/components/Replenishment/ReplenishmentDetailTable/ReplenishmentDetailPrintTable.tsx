import { Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import React, { FC } from "react";
import { ReplenishmentDetailsTableHeader } from "@/constants/replenishment.constants";
import { ReplenishmentDetailsTableDTO } from "@/types/replenishment.types";
import dayjs from "dayjs";
import { DATE_FORMAT, NO_RECORD_FOUND } from "@root/host/src/constants/common.constants";
import styles from "../ReplenishmentDetailModal/ReplenishmentDetailModal.module.scss";

interface ReplenishmentDetailsGridProps {
  tableComponentRef: React.RefObject<HTMLDivElement>;
  replenishmentDetailsData: ReplenishmentDetailsTableDTO[];
}

const ReplenishmentDetailPrintTable: FC<ReplenishmentDetailsGridProps> = ({ tableComponentRef, replenishmentDetailsData }) => {
  return (
    <>
      <Box ref={tableComponentRef} className={`iris_table ${styles.printTable}`}>
        <TableContainer sx={{ overflowX: "hidden", display: "flex", justifyContent: "center" }}>
          <Table sx={{ minWidth: 500, transform: "scale(0.95)" }}>
            <TableHead>
              <TableRow>
                {ReplenishmentDetailsTableHeader.map((header, index) => (
                  <TableCell key={index} className="tableHeadContent">
                    <div className="textIconWrapper">
                      <span className="tableHeadText">{header.name}</span>
                    </div>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {replenishmentDetailsData.map((row, index) => (
                <TableRow key={index}>
                  <TableCell className="tableRowContent">{row.LensOrderType}</TableCell>
                  <TableCell className="tableRowContent">{row.Item}</TableCell>
                  <TableCell sx={{ wordBreak: "break-all" }} className="tableRowContent">
                    {row.Description}
                  </TableCell>
                  <TableCell className="tableRowContent">{row.ConfirmationNumber}</TableCell>
                  <TableCell className="tableRowContent">{row.RequestedQuantity}</TableCell>
                  <TableCell className="tableRowContent">{row.BackOrderQuantity}</TableCell>
                  <TableCell className="tableRowContent">{row.ShippedQuantity}</TableCell>
                  <TableCell className="tableRowContent">
                    {row.Tracking?.split(",").map((trackingNo, idx) => {
                      return (
                        <>
                          {idx !== 0 && ", "}
                          <a
                            key={trackingNo}
                            href={`https://www.ups.com/track?loc=&tracknum=${trackingNo}&requester=WT/trackdetails`}
                            rel="noreferrer"
                            target="_blank"
                            style={{ textDecoration: "underline" }}
                          >
                            {trackingNo}
                          </a>
                        </>
                      );
                    })}
                  </TableCell>
                  <TableCell className="tableRowContent">{row.ReceivedQuantity}</TableCell>
                  <TableCell className="tableRowContent">
                    {row.ReceivedDate && dayjs(new Date(row.ReceivedDate)).format(DATE_FORMAT)}
                  </TableCell>
                </TableRow>
              ))}
              {replenishmentDetailsData.length === 0 && (
                <TableRow>
                  <Typography style={{ padding: "7.5px" }} className={styles.noDataFoundText} variant="body1" component="p">
                    {NO_RECORD_FOUND}
                  </Typography>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </>
  );
};

export default ReplenishmentDetailPrintTable;
