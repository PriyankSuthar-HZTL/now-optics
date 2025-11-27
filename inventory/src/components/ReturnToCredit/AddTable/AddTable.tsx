/* eslint-disable react-hooks/exhaustive-deps */
import {
  Box,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import styles from "./AddTable.module.scss";
import React, { FC } from "react";
import { NO_RECORD_FOUND } from "../../../../../host/src/constants/common.constants";
import Image from "next/image";
import TrashIcon from "@root/assets/Images/icons/delete.svg";
import { AddReturnToCreditDTO } from "@/types/types";
import { AddRequestToCreditTableHeaders } from "@/constants/returnToCredit.constants";

interface AddTableProps {
  tableData: AddReturnToCreditDTO[];
  handleDelete: (id: number) => void;
}

const AddTable: FC<AddTableProps> = ({ tableData, handleDelete }) => {
  return (
    <Box className={`${styles.tableContainer} iris_table`}>
      <TableContainer sx={{ overflow: "auto" }}>
        <Table sx={{ minWidth: 500 }}>
          <TableHead>
            <TableRow>
              {AddRequestToCreditTableHeaders.map((header, index) => (
                <TableCell sx={{ width: header.width }} key={index} className="tableHeadContent">
                  <div className="textIconWrapper">
                    <span className="tableHeadText">{header.name}</span>
                  </div>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {tableData.map((row, index) => (
              <TableRow key={index}>
                <TableCell className="tableRowContent">{row.productName}</TableCell>
                <TableCell className="tableRowContent">{row.orderNumber}</TableCell>
                <TableCell className="tableRowContent">{row.qty}</TableCell>
                <TableCell className="tableRowContent">
                  {/* <Tooltip title="Edit" arrow>
                    <IconButton onClick={() => handleEdit(index)}>
                      <Image src={EditIcon} alt="Edit-icon" height={20} width={20} />
                    </IconButton>
                  </Tooltip> */}
                  <Tooltip title="Delete" arrow>
                    <IconButton onClick={() => handleDelete(index)}>
                      <Image src={TrashIcon} alt="Edit-icon" height={20} width={20} />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
            {tableData.length === 0 && (
              <TableRow>
                <Typography className={styles.noDataFoundText} variant="body1" component="p">
                  {NO_RECORD_FOUND}
                </Typography>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default AddTable;
