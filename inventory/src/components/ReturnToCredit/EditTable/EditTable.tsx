/* eslint-disable react-hooks/exhaustive-deps */
import {
  AlertColor,
  Box,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import styles from "./EditTable.module.scss";
import React, { useState, FC } from "react";
import { NO_RECORD_FOUND, SNACKBAR_COLOR_TYPE } from "../../../../../host/src/constants/common.constants";
import Image from "next/image";
import EditIcon from "@root/assets/Images/icons/editIcon.svg";
import { EditReturnToCreditDTO, UpdateQtyDTO } from "@/types/types";
import { EditRequestToCreditTableHeaders } from "@/constants/returnToCredit.constants";
import CheckIcon from "@root/assets/Images/icons/checkMarkFilled(complete).svg";
import CancelIcon from "@root/assets/Images/icons/cancelledStop.svg";
import { updateQty } from "@/service/returnToCredit.service";
import { STORE_ERROR_MESSAGE } from "@root/host/src/constants/store.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

interface EditTableProps {
  returnToCreditId: number;
  tableData: EditReturnToCreditDTO[];
  fetchTableData: () => void;
  showEditQuantity: boolean;
}

const EditTable: FC<EditTableProps> = ({ tableData, returnToCreditId, fetchTableData , showEditQuantity}) => {
  const [editRow, setEditRow] = useState<EditReturnToCreditDTO | null>(null);
  const [editQtyValue, setEditQtyValue] = useState(0);

  const { showSnackBar } = useSnackBar();

  const handleUpdateQty = () => {
    if (!editRow) return;
    const data: UpdateQtyDTO = {
      Id: editRow.Id,
      OrderId: editRow.OrderId,
      ProductVariantId: editRow.ProductVariantId,
      Quantity: editQtyValue,
      StoreReplenishmentLunaReturnFormId: returnToCreditId,
    };

    updateQty(data)
      .then((data) => {
        setEditRow(null);
        showSnackBar(data?.data?.SuccessMessage ?? "Updated successfully", SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor);
        fetchTableData();
      })
      .catch((err) => {
        showSnackBar(
          err.response ? err.response.data?.Error?.Message : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  return (
    <Box className={`${styles.tableContainer} iris_table`}>
      <TableContainer sx={{ overflow: "auto" }}>
        <Table sx={{ minWidth: 500 }}>
          <TableHead>
            <TableRow>
              {EditRequestToCreditTableHeaders.map((header, index) => (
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
                <TableCell className="tableRowContent">{row.ProductName}</TableCell>
                <TableCell className="tableRowContent">{row.OrderNumber}</TableCell>
                {editRow?.Id !== row.Id ? (
                  <TableCell className="tableRowContent">
                    {row.Quantity}{" "}
                    {showEditQuantity && <Tooltip title="Edit" style={{ paddingLeft: "5px", marginTop: "-5px" }} arrow>
                      <IconButton
                        onClick={() => {
                          setEditRow(row);
                          setEditQtyValue(row.Quantity);
                        }}
                      >
                        <Image src={EditIcon} alt="Edit-icon" height={20} width={20} />
                      </IconButton>
                    </Tooltip>}
                  </TableCell>
                ) : (
                  <TableCell className={`tableRowContent`}>
                    <Box className={styles.editableCell}>
                      <TextField
                        margin="normal"
                        fullWidth
                        id="scanCountEdit"
                        name="scanCountEdit"
                        type="text"
                        className={`${styles.textInput}`}
                        value={editQtyValue}
                        onChange={(e) => {
                          if (parseInt(e.target.value) < 0 || parseInt(e.target.value) > row.MaxQuantity) return;
                          e.target.value !== "" ? setEditQtyValue(parseInt(e.target.value)) : setEditQtyValue(0);
                        }}
                      />
                      <Box className={styles.editIcons}>
                        <Tooltip title="Confirm" style={{ paddingLeft: "0px" }} arrow>
                          <IconButton onClick={handleUpdateQty}>
                            <Image src={CheckIcon} alt="Check-icon" height={20} width={20} />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Cancel" style={{ paddingLeft: "0px" }} arrow>
                          <IconButton
                            onClick={() => {
                              setEditRow(null);
                              setEditQtyValue(0);
                            }}
                          >
                            <Image src={CancelIcon} alt="Cancel-icon" height={20} width={20} />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </Box>
                    <Box sx={{ paddingTop: "5px" }}>Max Qty: {row.MaxQuantity}</Box>
                  </TableCell>
                )}
                <TableCell className="tableRowContent">{row.Upc}</TableCell>
                <TableCell className="tableRowContent">{row.ReturnStatus}</TableCell>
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

export default EditTable;
