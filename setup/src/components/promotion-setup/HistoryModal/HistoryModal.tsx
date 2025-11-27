import dynamic from "next/dynamic";
import Image from "next/image";
import React, { FunctionComponent, useEffect, useState } from "react";

import {
  AlertColor,
  Box,
  Button,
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
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import ViewIcon from "@root/assets/Images/icons/printIcon.svg";

import style from "./HistoryModal.module.scss";

import { SortOrder } from "@/types/BaseInput.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";

import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import useAxiosLoader from "@/hooks/useAxiosLoader";

import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  DATE_TIME_FORMAT,
  LOADING_TEXT,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import {
  LABELS,
  LoyaltyClubHistoryTableHeader,
  LoyaltyClubTableHeader,
} from "@/constants/loyaltyClubs.constants";
import AddLoyaltyClubModal from "../AddLoyaltyClubModal/AddLoyaltyClubModal";
import { getLoyaltyClubHistoryGrid } from "@/service/loyaltyClub.services";
import { LoyaltyClubHistoryGridDTO } from "@/types/loyaltyClub.types";
import { TableHeaderDTO } from "@/types/scheduler.types";
import dayjs from "dayjs";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const TableFilter = dynamic(() => import("Host/TableFilter"), {
  ssr: false,
}) as FunctionComponent<TableFilterDTO>;

const CustomTablePagination = dynamic(
  () => import("Host/CustomTablePagination"),
  {
    ssr: false,
  }
) as FunctionComponent<CustomTablePaginationDTO>;

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

interface HistoryModalProps {
  selectedId: number;
  handleCloseModal: () => void;
}

const HistoryModal: React.FC<HistoryModalProps> = ({
  selectedId,
  handleCloseModal,
}) => {
  const { showSnackBar } = useSnackBar();
  const [filters, setFilters] = useState("");
  const [order, setOrder] = useState<SortOrder>("desc");
  const [page, setPage] = useState<number>(0);
  const [orderBy, setOrderBy] = useState<string>("UpdateDate");
  const [modalOpen, setModalOpen] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [loyaltyClubHistoryGrid, setLoyaltyClubHistoryGrid] = useState<
    LoyaltyClubHistoryGridDTO[]
  >([]);
  const [selectedLoyaltyClubId, setSelectedLoyaltyClubId] =
    useState<number>(-1);
  const [totalLoyaltyClubCount, setTotalLoyaltyClubCount] = useState<number>(0);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [version, setVersion] = useState(0);
  const [code, setCode] = useState("");
  const [clubIdentifier, setClubIdentifier] = useState("");

  const isLoading = useAxiosLoader();

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(LoyaltyClubTableHeader, (filterText) => {
      setPage(0);
      setFilters(filterText);
    });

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

  const getLoyaltyClubData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getLoyaltyClubHistoryGrid(selectedId, params, filters)
      .then(({ data }) => {
        setLoyaltyClubHistoryGrid(data.Result.Results);
        setTotalLoyaltyClubCount(Number(data?.Result.RowCount));
        setReloadButtonDisabled(false);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    getLoyaltyClubData();
  }, [page, rowsPerPage, order, orderBy, filters]);

  const openViewLoyaltyClubModal = (row: LoyaltyClubHistoryGridDTO) => {
    setVersion(row.VersionNumber);
    setCode(row.ProductCode);
    setClubIdentifier(row.ProductName);
    setSelectedLoyaltyClubId(selectedId);
    setModalOpen(true);
  };

  const handleReload = () => {
    getLoyaltyClubData();
  };

  return (
    <div className={style.mainBox}>
      <>
        <Box className={style.tableHeader}>
          <Box className={style.headerLeft}>
            <Typography className="iris_table_heading">
              {LABELS.HISTORY_TITLE}
            </Typography>

            <Button
              className={`${style.reloadButton} reloadButton`}
              onClick={() => {
                if (filters) {
                  methods.reset();
                } else {
                  handleReload();
                }
              }}
              disabled={reloadButtonDisabled}
              data-testid="reload-button"
            >
              <IconSVG
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="#7B7E7B"
                name="refresh_button"
              />
            </Button>
          </Box>
          <Button
            className={style.crossBtn}
            data-testid="add-store-modal-close-button"
            onClick={handleCloseModal}
          >
            <IconSVG
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="var(--black)"
              name="modal_cross"
            />
          </Button>
        </Box>
        <Box
          sx={{ maxWidth: 1620, overflow: "hidden" }}
          className={style.container}
        >
          <div className="iris_table">
            <TableContainer sx={{ overflow: "auto" }}>
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow>
                    {LoyaltyClubHistoryTableHeader.map(
                      (header: TableHeaderDTO, index: number) => {
                        return (
                          <TableCell
                            sx={{ width: header.width }}
                            key={header.id}
                            className="tableHeadContent"
                          >
                            <div className="textIconWrapper">
                              {header.isSort ? (
                                <div
                                  className="tableHeadIcons"
                                  data-testid="sort-click"
                                  onClick={(e) =>
                                    handleRequestSort(e, header.id)
                                  }
                                >
                                  <TableSortLabel
                                    active={orderBy === header.id}
                                    direction={
                                      orderBy === header.id ? order : "asc"
                                    }
                                  >
                                    <span className="tableHeadText">
                                      {header.name}
                                    </span>
                                  </TableSortLabel>
                                </div>
                              ) : (
                                <span className="tableHeadText">
                                  {header.name}
                                </span>
                              )}

                              {header.isFilter ? (
                                <div
                                  className="tableHeadIcons"
                                  data-testid="filter-click"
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
                        );
                      }
                    )}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {loyaltyClubHistoryGrid?.length > 0 &&
                    loyaltyClubHistoryGrid.map((row, index) => {
                      return (
                        <TableRow key={index}>
                          <TableCell className="tableRowContent">
                            {row.ProductCode}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.ProductName}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {dayjs(row.UpdateDate).format(DATE_TIME_FORMAT)}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            <div
                              className="actionIconWrapper"
                              style={{
                                justifyContent: "start",
                                gap: "10px",
                              }}
                            >
                              <Tooltip
                                onClick={() => openViewLoyaltyClubModal(row)}
                                title="View"
                                arrow
                              >
                                <IconButton>
                                  <Image
                                    height={20}
                                    width={20}
                                    src={ViewIcon}
                                    alt="view-icon"
                                  />
                                </IconButton>
                              </Tooltip>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  {isLoading && loyaltyClubHistoryGrid.length === 0 && (
                    <TableRow>
                      <TableCell sx={{ border: "none", padding: "7.5px" }}>
                        <Typography
                          variant="body1"
                          component="p"
                          className={style.statusText}
                        >
                          {LOADING_TEXT}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )}
                  {!isLoading && loyaltyClubHistoryGrid.length === 0 && (
                    <TableRow className={style.statusText}>
                      <TableCell
                        sx={{ border: "none", padding: "7.5px" }}
                        colSpan={6}
                      >
                        <Typography
                          variant="body1"
                          component="p"
                          className={style.statusText}
                        >
                          {NO_RECORD_FOUND}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
            <CustomTablePagination
              dataCount={totalLoyaltyClubCount}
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
            <PrimaryModal
              modalOpen={modalOpen}
              setModalOpen={() => {
                setModalOpen(false);
              }}
              modalInner={
                <AddLoyaltyClubModal
                  selectedLoyaltyClubId={selectedLoyaltyClubId}
                  getLoyaltyClubData={getLoyaltyClubData}
                  handleCloseModal={() => {
                    setModalOpen(false);
                  }}
                  historyMode={true}
                  version={version}
                  clubIdentifier={clubIdentifier}
                  code={code}
                />
              }
              cstmStyle={"addStoreModal"}
            />
          </div>
        </Box>
      </>
    </div>
  );
};

export default HistoryModal;
