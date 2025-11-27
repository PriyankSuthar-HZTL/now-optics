import {
  AlertColor,
  Autocomplete,
  Box,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { FC, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { ReplenishmentDetailsTableHeader } from "@/constants/replenishment.constants";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import { CustomTablePaginationDTO } from "../../../../../host/src/types/customTablePagination.types";
import {
  LOADING_TEXT,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "../../../../../host/src/constants/common.constants";
import {
  DropdownDTO,
  ReplenishmentDetailsTableDTO,
} from "@/types/replenishment.types";
import dayjs from "dayjs";
import { DATE_FORMAT } from "../../../../../host/src/constants/common.constants";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { TableFilterDTO } from "../../../../../host/src/types/TableFilter.types";
import styles from "../ReplenishmentDetailModal/ReplenishmentDetailModal.module.scss";
import Image from "next/image";
import EditIcon from "@root/assets/Images/icons/editIcon.svg";
import CheckIcon from "@root/assets/Images/icons/checkMarkFilled(complete).svg";
import CancelIcon from "@root/assets/Images/icons/cancelledStop.svg";
import {
  getReplenishmentRequestProductFilter,
  updateHilcoQuantity,
  updateReplenishmentItem,
} from "@/service/replenishment.service";
import styled from "@emotion/styled";
import { useDebounce } from "@/hooks/useDebounce";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { STORE_ERROR_MESSAGE } from "@root/host/src/constants/store.constants";
import { AxiosError } from "axios";

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important", // Adjust the value as needed
    padding: "3px 0px 1px 5px",
  },
}));

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

interface ReplenishmentDetailsGridProps {
  order: "asc" | "desc";
  setOrder: React.Dispatch<React.SetStateAction<"asc" | "desc">>;
  orderBy: string | null;
  setOrderBy: React.Dispatch<React.SetStateAction<string | null>>;
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  rowsPerPage: number;
  setRowsPerPage: React.Dispatch<React.SetStateAction<number>>;
  setFilters: React.Dispatch<React.SetStateAction<string>>;
  replenishmentDetailsData: ReplenishmentDetailsTableDTO[];
  isLoading: boolean;
  replenishmentDetailsDataRowCount: number;
  id: number;
  getReplenishmentDetailsTableData: () => void;
  isLunaAndOrderValidating: boolean;
  isHilcoOrderValidating: boolean;
  hilcoRequestedQtyId: number;
  setHilcoRequestedQtyId: React.Dispatch<React.SetStateAction<any>>;
}

const ReplenishmentDetailTable: FC<ReplenishmentDetailsGridProps> = ({
  order,
  orderBy,
  setOrder,
  setOrderBy,
  page,
  setPage,
  rowsPerPage,
  setRowsPerPage,
  setFilters,
  replenishmentDetailsData,
  isLoading,
  replenishmentDetailsDataRowCount,
  id,
  getReplenishmentDetailsTableData,
  isLunaAndOrderValidating,
  isHilcoOrderValidating,
  hilcoRequestedQtyId,
  setHilcoRequestedQtyId,
}) => {
  const [editId, setEditId] = useState(0);
  // const [hilcoEditRequestedQtyId, setHilcoEditRequestedQtyId] = useState(0);
  const [hilcoRequestedQty, setHilcoRequestedQty] = useState<number | string>(
    0
  );
  const [editItemSearchTerm, setEditItemSearchTerm] = useState("");
  const debouncedEditItemSearchTerm = useDebounce(editItemSearchTerm, 500);
  const [autoCompleteEditItemLoading, setAutoCompleteEditItemLoading] =
    useState(false);
  const [autoCompleteEditItemOptions, setAutoCompleteEditItemOptions] =
    useState<DropdownDTO[]>([]);
  const [selectedOption, setSelectedOption] = useState<DropdownDTO | undefined>(
    undefined
  );

  const { showSnackBar } = useSnackBar();

  const handleEditItemSearchTerm = (term: string) => {
    if (term.length < 3) {
      return;
    }
    if (selectedOption && selectedOption.Code === term) return;
    setAutoCompleteEditItemLoading(true);
    getReplenishmentRequestProductFilter(id, term)
      .then((data) => {
        setAutoCompleteEditItemOptions(data.data.Result);
      })
      .catch((err: any) => {
        const errorMessage = (err as AxiosError).message
          ? (err as AxiosError).message
          : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      })
      .finally(() => setAutoCompleteEditItemLoading(false));
  };

  const handleUpdateReplenishmentItem = () => {
    if (!selectedOption || selectedOption.Id === editId) return;
    updateReplenishmentItem(editId, selectedOption.Id)
      .then((res) => {
        showSnackBar(
          res.data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        resetEditMode();
        getReplenishmentDetailsTableData();
      })
      .catch((err: any) => {
        const errorMessage = (err as AxiosError).message
          ? (err as AxiosError).message
          : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  useEffect(
    () => handleEditItemSearchTerm(debouncedEditItemSearchTerm),
    [debouncedEditItemSearchTerm]
  );

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const resetEditMode = () => {
    setEditId(0);
    setAutoCompleteEditItemOptions([]);
    setSelectedOption(undefined);
    setEditItemSearchTerm("");
  };

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string
  ) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(ReplenishmentDetailsTableHeader, (filterText) => {
      setPage(0);
      setFilters(filterText);
    });

  const getTableHeader = () => {
    const LunaAndOrderValidatingTableHeader = [
      ...ReplenishmentDetailsTableHeader,
    ];
    LunaAndOrderValidatingTableHeader.splice(3, 0, {
      name: "Price",
      isSort: false,
      isFilter: false,
      type: "number",
      id: "Price",
    });
    return isLunaAndOrderValidating
      ? LunaAndOrderValidatingTableHeader
      : ReplenishmentDetailsTableHeader;
  };

  function handleUpdateRequestedQty(id: number, variantId: number): void {
    updateHilcoQuantity(id, variantId, +hilcoRequestedQty)
      .then((res) => {
        setHilcoRequestedQtyId(0);
        getReplenishmentDetailsTableData();
        showSnackBar(
          res.data.SuccessMessage
            ? res.data.SuccessMessage
            : "Reuest qauntity updated successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  }

  return (
    <>
      <Box className="iris_table">
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {getTableHeader().map((header, index) => (
                  <TableCell key={index} className="tableHeadContent">
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <div
                          className="tableHeadIcons"
                          data-testid={`sort-click-${header.name}`}
                          onClick={(e) => handleRequestSort(e, header.id)}
                        >
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={orderBy === header.id ? order : "asc"}
                          >
                            <span className="tableHeadText">{header.name}</span>
                          </TableSortLabel>
                        </div>
                      ) : (
                        <span className="tableHeadText">{header.name}</span>
                      )}
                      {header.isFilter ? (
                        <div
                          className="tableHeadIcons"
                          aria-label="Filter icon"
                          onClick={(e) =>
                            methods.handleFilterClick(e, header, index)
                          }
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
              {replenishmentDetailsData.map((row, index) => (
                <TableRow key={index}>
                  <TableCell className="tableRowContent">
                    {row.LensOrderType}
                  </TableCell>
                  <TableCell
                    sx={{ width: `${editId === row.Id && "220px"}` }}
                    className="tableRowContent"
                  >
                    {editId !== row.Id ? (
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        {row.Item}
                        {isLunaAndOrderValidating && (
                          <Tooltip
                            title="Edit"
                            style={{ paddingLeft: "0px" }}
                            arrow
                          >
                            <IconButton
                              onClick={() => {
                                setEditId(row.Id);
                                setSelectedOption({
                                  Code: row.Item,
                                  Description: row.Item,
                                  Id: row.Id,
                                });
                              }}
                            >
                              <Image
                                src={EditIcon}
                                alt="Edit-icon"
                                height={20}
                                width={20}
                              />
                            </IconButton>
                          </Tooltip>
                        )}
                      </Box>
                    ) : (
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: "10px",
                          alignItems: "center",
                        }}
                      >
                        <Autocomplete
                          key={editId}
                          options={autoCompleteEditItemOptions}
                          inputValue={editItemSearchTerm}
                          disableClearable
                          onInputChange={(e, newValue) => {
                            setEditItemSearchTerm(newValue);
                          }}
                          getOptionLabel={(option) => option.Code}
                          loading={autoCompleteEditItemLoading}
                          onChange={(e, value) => {
                            if (value === null) return;
                            setSelectedOption(
                              autoCompleteEditItemOptions.filter(
                                (option) => option.Id === value.Id
                              )[0]
                            );
                          }}
                          value={selectedOption}
                          PaperComponent={(props) => (
                            <Box className={styles.autoCompleteBox}>
                              {props.children}
                            </Box>
                          )}
                          renderInput={(params) => (
                            <CustomTextField
                              {...params}
                              margin="normal"
                              placeholder="Enter Item"
                              fullWidth
                              className={`${styles.textInput} ${styles.editIdInput}`}
                            />
                          )}
                        />
                        <Box className={styles.editIcons}>
                          <Tooltip
                            title="Confirm"
                            style={{ paddingLeft: "0px" }}
                            arrow
                          >
                            <IconButton onClick={handleUpdateReplenishmentItem}>
                              <Image
                                src={CheckIcon}
                                alt="Check-icon"
                                height={20}
                                width={20}
                              />
                            </IconButton>
                          </Tooltip>
                          <Tooltip
                            title="Cancel"
                            style={{ paddingLeft: "0px" }}
                            arrow
                          >
                            <IconButton onClick={resetEditMode}>
                              <Image
                                src={CancelIcon}
                                alt="Cancel-icon"
                                height={20}
                                width={20}
                              />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </Box>
                    )}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row.Description}
                  </TableCell>
                  {isLunaAndOrderValidating && (
                    <TableCell className="tableRowContent">
                      {row.Price && `$${row.Price}`}
                    </TableCell>
                  )}
                  <TableCell className="tableRowContent">
                    {row.ConfirmationNumber}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {hilcoRequestedQtyId !== row.Id ? (
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        {row.RequestedQuantity}
                        {isHilcoOrderValidating && (
                          <Tooltip
                            title="Edit"
                            style={{ paddingLeft: "0px" }}
                            arrow
                          >
                            <IconButton
                              onClick={() => {
                                setHilcoRequestedQtyId(row.Id);
                                setHilcoRequestedQty(row.RequestedQuantity);
                              }}
                            >
                              <Image
                                src={EditIcon}
                                alt="Edit-icon"
                                height={20}
                                width={20}
                              />
                            </IconButton>
                          </Tooltip>
                        )}
                      </Box>
                    ) : (
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: "10px",
                          alignItems: "center",
                        }}
                      >
                        <CustomTextField
                          type="number"
                          value={hilcoRequestedQty}
                          onChange={(e) => {
                            if (!e.target.value) setHilcoRequestedQty("");
                            else setHilcoRequestedQty(+e.target.value);
                          }}
                          className={`${styles.textInput} ${styles.editIdInput}`}
                        />
                        <Box className={styles.editIcons}>
                          <Tooltip
                            title="Confirm"
                            style={{ paddingLeft: "0px" }}
                            arrow
                          >
                            <IconButton
                              onClick={() =>
                                handleUpdateRequestedQty(
                                  row.Id,
                                  row.ProductVariantId
                                )
                              }
                            >
                              <Image
                                src={CheckIcon}
                                alt="Check-icon"
                                height={20}
                                width={20}
                              />
                            </IconButton>
                          </Tooltip>
                          <Tooltip
                            title="Cancel"
                            style={{ paddingLeft: "0px" }}
                            arrow
                          >
                            <IconButton
                              onClick={() => setHilcoRequestedQtyId(0)}
                            >
                              <Image
                                src={CancelIcon}
                                alt="Cancel-icon"
                                height={20}
                                width={20}
                              />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </Box>
                    )}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row.BackOrderQuantity}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row.ShippedQuantity}
                  </TableCell>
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
                  <TableCell className="tableRowContent">
                    {row.ReceivedQuantity}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row.ReceivedDate &&
                      dayjs(new Date(row.ReceivedDate)).format(DATE_FORMAT)}
                  </TableCell>
                </TableRow>
              ))}
              {isLoading && replenishmentDetailsData.length === 0 && (
                <TableRow>
                  <Typography
                    className={styles.noDataFoundText}
                    variant="body1"
                    component="p"
                  >
                    {LOADING_TEXT}
                  </Typography>
                </TableRow>
              )}
              {!isLoading && replenishmentDetailsData.length === 0 && (
                <TableRow>
                  <Typography
                    className={styles.noDataFoundText}
                    variant="body1"
                    component="p"
                  >
                    {NO_RECORD_FOUND}
                  </Typography>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <CustomTablePagination
          dataCount={replenishmentDetailsDataRowCount}
          page={page}
          setPage={setPage}
          setRowsPerPage={rowsPerPageChange}
          rowsPerPage={rowsPerPage}
        />
        {anchorEl ? (
          <TableFilter
            open={filterOpen}
            anchorEl={anchorEl}
            handleClose={methods.handleFilterClose}
            options={filterOptions}
            filterStateValues={activeFilter}
            setFilterStateValues={methods.setFilterStateValue}
            handleFilterClear={methods.handleFilterClear}
            data-testid="table-filter"
          />
        ) : null}
      </Box>
    </>
  );
};

export default ReplenishmentDetailTable;
