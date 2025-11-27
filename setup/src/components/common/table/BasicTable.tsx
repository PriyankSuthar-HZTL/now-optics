import React from "react";
import dynamic from "next/dynamic";
import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Tooltip,
  Typography,
} from "@mui/material";
import Image from "next/image";
import tableActionIcon from "@root/assets/Images/icons/tableActionIcon.svg";
import deleteIcon from "@root/assets/Images/icons/deleteIcon.svg";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { BasicTableProps } from "@/types/common.types";
import {
  DATE_FORMAT,
  NO_RECORD_FOUND,
} from "@root/host/src/constants/common.constants";
import dayjs from "dayjs";
const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(
  () => import("Host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

function BasicTable(props: BasicTableProps) {
  const {
    columns,
    rows,
    showTableAction,
    page,
    setPage,
    rowsPerPage,
    setRowsPerPage,
    dataCount,
    handleRequestSort,
    action,
    actionOnEdit,
    actionOnDelete,
    orderBy,
    order,
  } = props;

  const getRowValue = (
    value: number | boolean | string | number[],
    allSelected: boolean,
    id: string
  ) => {
    if (allSelected && id === "StoreCode") return "All";
    if (typeof value === "boolean") return value ? "True" : "False";
    if (Array.isArray(value)) return value.join(", ");
    return value;
  };

  return (
    <div data-testid="basic-table" className="iris_table">
      <TableContainer sx={{ overflow: "auto" }}>
        <Table sx={{ minWidth: 500 }}>
          <TableHead>
            <TableRow>
              {columns.map((header, index) => (
                <TableCell key={index} className="tableHeadContent">
                  <div className="textIconWrapper">
                    <div className="tableHeadIcons">
                      {header.sorting ? (
                        <div
                          data-testid={`sort-click-${header.id}`}
                          onClick={(e: React.MouseEvent<unknown>) =>
                            handleRequestSort(e, header.id)
                          }
                        >
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={
                              orderBy === header.id
                                ? (order as "asc" | "desc")
                                : "asc"
                            }
                          >
                            <span className="tableHeadText">
                              {header.label}
                            </span>
                          </TableSortLabel>
                        </div>
                      ) : (
                        <span className="tableHeadText">{header.label}</span>
                      )}
                    </div>
                  </div>
                </TableCell>
              ))}
              {showTableAction && (
                <TableCell className="tableHeadContent">
                  <div className="textIconWrapper">
                    <span className="tableHeadText">Action</span>
                  </div>
                </TableCell>
              )}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow hover role="checkbox" tabIndex={-1} key={row.id}>
                {columns.map((column) => (
                  <TableCell
                    key={column.id}
                    align={column.align || "left"}
                    className="tableRowContent"
                  >
                    {column.id === "StartDate"
                      ? dayjs(row["StartDate"]).format(DATE_FORMAT)
                      : getRowValue(
                          row[column.id],
                          row.StoreNumber === "",
                          column.id
                        )}
                  </TableCell>
                ))}
                {showTableAction && (
                  <TableCell className="tableRowContent">
                    <Box sx={{ display: "flex" }}>
                      <Tooltip title="Edit" arrow>
                        <Button
                          onClick={() => {
                            if (actionOnEdit) actionOnEdit(row.Id);
                          }}
                          data-testid="table-edit-button"
                        >
                          <Image
                            src={tableActionIcon}
                            width="20"
                            height="20"
                            alt={"edit icon"}
                          />
                        </Button>
                      </Tooltip>
                      <Tooltip title="Delete" arrow>
                        <Button
                          onClick={() => {
                            if (actionOnDelete) actionOnDelete(row.Id);
                          }}
                          data-testid="table-delete-button"
                        >
                          <Image
                            src={deleteIcon}
                            width="20"
                            height="20"
                            alt={"delete icon"}
                          />
                        </Button>
                      </Tooltip>
                    </Box>
                  </TableCell>
                )}
              </TableRow>
            ))}
            {rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={13} className="tableRowContent">
                  <Typography>{NO_RECORD_FOUND}</Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      {action === "update" && (
        <div data-testid="pagination-container">
          <CustomTablePagination
            dataCount={dataCount}
            page={page}
            setPage={setPage}
            setRowsPerPage={setRowsPerPage}
            rowsPerPage={rowsPerPage}
          />
        </div>
      )}
    </div>
  );
}

export default BasicTable;
