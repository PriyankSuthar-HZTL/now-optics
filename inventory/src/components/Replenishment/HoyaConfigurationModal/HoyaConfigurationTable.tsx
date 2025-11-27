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
  TableSortLabel,
  Tooltip,
  Typography,
} from "@mui/material";
import styles from "./HoyaConfigurationModal.module.scss";
import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { HoyaConfigurationTableHeaders } from "@/constants/replenishment.constants";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import { CustomTablePaginationDTO } from "../../../../../host/src/types/customTablePagination.types";
import { getHoyaConfigurationGrid } from "@/service/replenishment.service";
import { tableQueryParams } from "../../../../../host/src/utils/getTableQueryParams";
import { AxiosError } from "axios";
import { useSnackBar } from "../../../contexts/Snackbar/SnackbarContext";
import { STORE_ERROR_MESSAGE } from "../../../../../host/src/constants/store.constants";
import { LOADING_TEXT, NO_RECORD_FOUND, SNACKBAR_COLOR_TYPE } from "../../../../../host/src/constants/common.constants";
import { HoyaConfigurationDTO } from "@/types/replenishment.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { TableFilterDTO } from "../../../../../host/src/types/TableFilter.types";
import Image from "next/image";
import EditIcon from "@root/assets/Images/icons/editIcon.svg";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import EditFreqModal from "../EditFreqModal/EditFreqModal";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import Permissions from "@/constants/inventory-permission.constant";
import { useAppSelector } from "@root/host/src/store/useStore";
import useAxiosLoader from "@/hooks/useAxiosLoader";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(() => import("host/CustomTablePagination"), {
  ssr: false,
}) as React.FunctionComponent<CustomTablePaginationDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const HoyaConfigurationTable = () => {
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [order, setOrder] = useState<"asc" | "desc">("asc");
  const [orderBy, setOrderBy] = useState<string | null>("Id");
  const [filters, setFilters] = useState("");
  const [hoyaConfigurationtData, setHoyaConfigurationtData] = useState<HoyaConfigurationDTO[]>([]);
  const [hoyaConfigurationtDataRowCount, setHoyaConfigurationtDataRowCount] = useState(0);
  const [selectedConfigurationId, setSelectedConfigurationId] = useState(0);
  const [showEditFreqModal, setShowEditFreqModal] = useState(false);
  const isLoading = useAxiosLoader();

  const [isInventoryReplenishmentHoyaFreqEditPermission] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [Permissions.INVENTORY_REPLENISHMENT.HOYA_FREQ_EDIT],
    })
  ) as boolean[];

  const { showSnackBar } = useSnackBar();

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleRequestSort = (event: React.MouseEvent<unknown>, property: string) => {
    const isAsc = orderBy === property && order === "desc";
    setOrder(isAsc ? "asc" : "desc");
    setOrderBy(property);
  };

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } = useTableFilter(
    HoyaConfigurationTableHeaders,
    (filterText) => {
      setPage(0);
      setFilters(filterText);
    }
  );

  const getHoyaConfigurationTable = () => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getHoyaConfigurationGrid(filters || "", params)
      .then((data) => {
        setHoyaConfigurationtData(data.data.Result.Results);
        setHoyaConfigurationtDataRowCount(data.data.Result.RowCount);
      })
      .catch((err) => {
        const errorMessage = (err as AxiosError).message
          ? (err as AxiosError).message
          : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  useEffect(() => {
    getHoyaConfigurationTable();
  }, [page, rowsPerPage, order, orderBy, filters]);

  const handleEdit = (id: number) => {
    setSelectedConfigurationId(id);
    setShowEditFreqModal(true);
  };

  return (
    <>
      <Box className={`${styles.tableContainer} iris_table`}>
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {HoyaConfigurationTableHeaders.map((header, index) =>
                  header.name !== "Action" ? (
                    <TableCell sx={{ width: header.width }} key={index} className="tableHeadContent">
                      <div className="textIconWrapper">
                        {header.isSort ? (
                          <div
                            className="tableHeadIcons"
                            data-testid={`sort-click-${header.name}`}
                            onClick={(e) => handleRequestSort(e, header.id)}
                          >
                            <TableSortLabel active={orderBy === header.id} direction={orderBy === header.id ? order : "asc"}>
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
                            onClick={(e) => methods.handleFilterClick(e, header, index)}
                          >
                            <IconSVG width="20" height="16" viewBox="0 0 20 16" fill="#7B7E7B" name="filter_solid_icon" />
                          </div>
                        ) : null}
                      </div>
                    </TableCell>
                  ) : (
                    isInventoryReplenishmentHoyaFreqEditPermission && (
                      <TableCell sx={{ width: header.width }} key={index} className="tableHeadContent">
                        <div className="textIconWrapper">
                          {header.isSort ? (
                            <div
                              className="tableHeadIcons"
                              data-testid={`sort-click-${header.name}`}
                              onClick={(e) => handleRequestSort(e, header.id)}
                            >
                              <TableSortLabel active={orderBy === header.id} direction={orderBy === header.id ? order : "asc"}>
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
                              onClick={(e) => methods.handleFilterClick(e, header, index)}
                            >
                              <IconSVG width="20" height="16" viewBox="0 0 20 16" fill="#7B7E7B" name="filter_solid_icon" />
                            </div>
                          ) : null}
                        </div>
                      </TableCell>
                    )
                  )
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {hoyaConfigurationtData.map((row, index) => (
                <TableRow key={index}>
                  <TableCell className="tableRowContent">{row.Code}</TableCell>
                  <TableCell className="tableRowContent">{row.Description}</TableCell>
                  <TableCell className="tableRowContent">{row.FrequencyEstHour}</TableCell>
                  <TableCell className="tableRowContent">{row.HilcoFrequencyHour}</TableCell>
                  {isInventoryReplenishmentHoyaFreqEditPermission && (
                    <TableCell className="tableRowContent">
                      <Tooltip title="Edit" arrow>
                        <IconButton onClick={() => handleEdit(row.Id)}>
                          <Image src={EditIcon} alt="Edit-icon" height={20} width={20} />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  )}
                </TableRow>
              ))}
              {isLoading && hoyaConfigurationtData.length === 0 && (
                <TableRow>
                  <Typography className={styles.noDataFoundText} variant="body1" component="p">
                    {LOADING_TEXT}
                  </Typography>
                </TableRow>
              )}
              {!isLoading && hoyaConfigurationtData.length === 0 && (
                <TableRow>
                  <Typography className={styles.noDataFoundText} variant="body1" component="p">
                    {NO_RECORD_FOUND}
                  </Typography>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <CustomTablePagination
          dataCount={hoyaConfigurationtDataRowCount}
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
      <PrimaryModal
        modalOpen={showEditFreqModal}
        setModalOpen={() => {
          setShowEditFreqModal(true);
        }}
        modalInner={
          <EditFreqModal
            selectedId={selectedConfigurationId}
            getHoyaConfigurationTable={getHoyaConfigurationTable}
            handleCloseModal={() => {
              setShowEditFreqModal(false);
            }}
          />
        }
        cstmStyle={"addAndEditModal"}
      />
    </>
  );
};

export default HoyaConfigurationTable;
