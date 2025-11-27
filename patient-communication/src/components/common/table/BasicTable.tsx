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
  Tooltip,
  Typography,
  Switch,
} from "@mui/material";
import Image from "next/image";
import tableActionIcon from "@root/assets/Images/icons/tableActionIcon.svg";
import deleteIcon from "@root/assets/Images/icons/deleteIcon.svg";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { BasicTableProps } from "@/types/patientCommunication.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import {
  convertHeaderAsPerFilter,
  getEmailTemplate,
  getRowValue,
} from "@/utils/helpers";
import {
  NO_RECORD_FOUND,
  ACTION_TOOLTIP_LABEL,
} from "@root/host/src/constants/common.constants";
import TableSortLabel from "@mui/material/TableSortLabel";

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
    actionOnEdit,
    actionOnDelete,
    deactive,
    setSwitchFlag,
    setId,
    handleFilterClick,
    canDelete,
    canUpdate,
    canActivate,
    orderBy,
    order,
    activeId,
    loading,
  } = props;

  /**
   * hide or un hide action column based on permission
   * @returns
   */
  const showActionColumn = () => {
    if ((canDelete || canUpdate) && !deactive) {
      return true;
    } else if (deactive && canActivate) {
      return true;
    } else {
      return false;
    }
  };

  return (
    <div
      data-testid="basic-table"
      className="iris_table"
      style={{ marginTop: 0 }}
    >
      <TableContainer sx={{ overflow: "auto" }}>
        <Table sx={{ minWidth: 500 }}>
          <TableHead>
            <TableRow>
              {columns.map((header, index) => (
                <TableCell key={index} className="tableHeadContent">
                  <div className="textIconWrapper">
                    <div className="tableHeadIcons">
                      {header.sorting ? (
                        <Button
                          data-testid={`sort-click-${header.id}`}
                          onClick={(e) => handleRequestSort(e, header.id)}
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
                        </Button>
                      ) : (
                        <span className="tableHeadText">{header.label}</span>
                      )}
                    </div>
                    {header.isFilter ? (
                      <Button
                        data-testid={`filter-click-${header.id}`}
                        onClick={(e) => {
                          const getHeaderFormat =
                            convertHeaderAsPerFilter(header);
                          handleFilterClick(e, getHeaderFormat, index);
                        }}
                      >
                        <IconSVG
                          width="20"
                          height="16"
                          viewBox="0 0 20 16"
                          fill="#7B7E7B"
                          name="filter_solid_icon"
                        />
                      </Button>
                    ) : null}
                  </div>
                </TableCell>
              ))}
              {showTableAction && showActionColumn() && (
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
                    {column.id === "EmailTemplates"
                      ? getEmailTemplate(row[column.id], column.id)
                      : getRowValue(row[column.id], column.id)}
                  </TableCell>
                ))}
                {showTableAction && (
                  <TableCell className="tableRowContent">
                    {deactive ? (
                      <Box sx={{ display: "flex" }}>
                        <Tooltip title="click here to activate">
                          <Switch
                            classes={{
                              track: "trackColor",
                              thumb: "thumbColor",
                            }}
                            className={`switchMuiRootStyle`}
                            checked={activeId === row.Id}
                            onChange={() => {
                              setId(row.Id);
                              setSwitchFlag && setSwitchFlag(true);
                            }}
                            inputProps={{ "aria-label": "controlled" }}
                          />
                        </Tooltip>
                      </Box>
                    ) : (
                      showActionColumn() && (
                        <Box sx={{ display: "flex" }}>
                          {canUpdate && (
                            <Tooltip title="Edit" placement="top">
                              <Button
                                data-testid="table-edit-button"
                                onClick={() => {
                                  actionOnEdit(row.Id);
                                }}
                              >
                                <Image
                                  src={tableActionIcon}
                                  width="20"
                                  height="20"
                                  alt={"edit icon"}
                                />
                              </Button>
                            </Tooltip>
                          )}
                          {canDelete && (
                            <Tooltip
                              title={`${ACTION_TOOLTIP_LABEL.DEACTIVATE}`}
                              placement="top"
                            >
                              <Button
                                data-testid="table-delete-button"
                                onClick={() => {
                                  actionOnDelete(row.Id);
                                }}
                              >
                                <Image
                                  src={deleteIcon}
                                  width="20"
                                  height="20"
                                  alt={"delete icon"}
                                />
                              </Button>
                            </Tooltip>
                          )}
                        </Box>
                      )
                    )}
                  </TableCell>
                )}
              </TableRow>
            ))}
            {rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={13} className="tableRowContent">
                  <Typography component={"span"}>{loading ? "Loading..." : NO_RECORD_FOUND }</Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <CustomTablePagination
        dataCount={dataCount}
        page={page}
        setPage={setPage}
        setRowsPerPage={setRowsPerPage}
        rowsPerPage={rowsPerPage}
      />
    </div>
  );
}

export default BasicTable;
