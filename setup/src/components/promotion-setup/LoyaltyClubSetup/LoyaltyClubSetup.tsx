import dynamic from "next/dynamic";
import Image from "next/image";
import React, { FunctionComponent, useEffect, useState } from "react";

import {
  AlertColor,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  Switch,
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

import DeleteIcon from "@root/assets/Images/icons/delete.svg";
import HistoryIcon from "@root/assets/Images/icons/clock.svg";
import EditIcon from "@root/assets/Images/icons/editIcon.svg";

import style from "./LoyaltySetup.module.scss";

import { SortOrder } from "@/types/BaseInput.types";

import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";

import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import useAxiosLoader from "@/hooks/useAxiosLoader";

import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  LOADING_TEXT,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  ACTION_TOOLTIP_LABEL,
} from "@root/host/src/constants/common.constants";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/promotion-permission.constants";
import {
  LABELS,
  LoyaltyClubTableHeader,
} from "@/constants/loyaltyClubs.constants";
import AddLoyaltyClubModal from "../AddLoyaltyClubModal/AddLoyaltyClubModal";
import {
  deleteLoyaltyClubById,
  getLoyaltyClubGrid,
  reactivateLoyaltyClubById,
} from "@/service/loyaltyClub.services";
import { LoyaltyClubGridDTO } from "@/types/loyaltyClub.types";
import { TableHeaderDTO } from "@/types/scheduler.types";
import HistoryModal from "../HistoryModal/HistoryModal";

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

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const LoyaltyClubSetup = () => {
  const [canEdit, canDelete] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.PROMOTION_SETUP.LOYALTY_CLUB_SETUP,
    })
  ) as boolean[];
  const { showSnackBar } = useSnackBar();
  const [filters, setFilters] = useState("");
  const [order, setOrder] = useState<SortOrder>("desc");
  const [page, setPage] = useState<number>(0);
  const [orderBy, setOrderBy] = useState<string>("Id");
  const [modalOpen, setModalOpen] = useState(false);
  const [historyModalOpen, setHistoryModalOpen] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [loyaltyClub, setLoyaltyClub] = useState<LoyaltyClubGridDTO[]>([]);
  const [deleteLoyaltyClub, setDeleteLoyaltyClub] = useState(false);
  const [selectedReactivateId, setSelectedReactivateId] = useState(0);
  const [showReactivateConfirmModal, setShowReactivateConfirmModal] =
    useState(false);
  const [selectedLoyaltyClubId, setSelectedLoyaltyClubId] =
    useState<number>(-1);
  const [viewDeactivatedLoyaltyClubs, setViewDeactivatedLoyaltyClubs] =
    useState<boolean>(false);
  const [deactivatedLoyaltyClubs, setDeactivatedLoyaltyClubs] =
    useState<boolean>(false);
  const [totalLoyaltyClubCount, setTotalLoyaltyClubCount] = useState<number>(0);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [selectedLoyaltyClubHistoryId, setSelectedLoyaltyClubHistoryId] =
    useState(0);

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

  const handleViewDeactivatedLoyaltyClubs = () => {
    setViewDeactivatedLoyaltyClubs(!viewDeactivatedLoyaltyClubs);
  };

  const getLoyaltyClubData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getLoyaltyClubGrid(viewDeactivatedLoyaltyClubs, params, filters || "")
      .then(({ data }) => {
        setLoyaltyClub(data.Result.Results);
        setTotalLoyaltyClubCount(Number(data?.Result.RowCount));
        setDeactivatedLoyaltyClubs(viewDeactivatedLoyaltyClubs);
        setReloadButtonDisabled(false);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setDeactivatedLoyaltyClubs(false);
      });
  };

  useEffect(() => {
    getLoyaltyClubData();
  }, [viewDeactivatedLoyaltyClubs, page, rowsPerPage, order, orderBy, filters]);

  const openEditLoyaltyClubModal = (loyaltyClub: LoyaltyClubGridDTO) => {
    setSelectedLoyaltyClubId(loyaltyClub.MasterProductId);
    setModalOpen(true);
  };

  const handleReload = () => {
    getLoyaltyClubData();
  };

  const handleDelete = () => {
    deleteLoyaltyClubById(selectedLoyaltyClubId)
      .then((resp: any) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getLoyaltyClubData();
      })
      .catch((error: any) => {
        const errorMessage = error?.response?.data?.Error?.Description;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const handleReactivate = () => {
    reactivateLoyaltyClubById(selectedReactivateId)
      .then((resp: any) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getLoyaltyClubData();
        setViewDeactivatedLoyaltyClubs(false);
      })
      .catch((error: any) => {
        const errorMessage = error?.response?.data?.Error?.Description;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const showActionColumn = () => {
    if ((canEdit || canDelete) && !deactivatedLoyaltyClubs) {
      return true;
    } else if (deactivatedLoyaltyClubs && true) {
      return true;
    } else {
      return false;
    }
  };

  return (
    <div className={style.mainBox}>
      <>
        <Box className={style.tableHeader}>
          <Box className={style.headerLeft}>
            <Typography className="iris_table_heading">
              {LABELS.TITLE}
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
          <Box className={style.headerRight}>
            {true && (
              <FormControlLabel
                className={style.viewDeactivatedCheckBoxLabel}
                control={
                  <Checkbox
                    className={style.viewDeactivatedCheckBox}
                    checked={viewDeactivatedLoyaltyClubs}
                    value={viewDeactivatedLoyaltyClubs}
                    onChange={handleViewDeactivatedLoyaltyClubs}
                  />
                }
                label={
                  <span className={style.viewDeactivatedCheckBoxLabelText}>
                    View Deactivated
                  </span>
                }
              />
            )}
          </Box>
        </Box>
        <Box sx={{ maxWidth: 1620, overflow: "hidden" }}>
          <div className="iris_table">
            <TableContainer sx={{ overflow: "auto" }}>
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow>
                    {LoyaltyClubTableHeader.map(
                      (header: TableHeaderDTO, index: number) => {
                        if (header.name === "Action" && !canEdit && !canDelete)
                          return <></>;
                        else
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
                                        {header.name === "Action" &&
                                        deactivatedLoyaltyClubs
                                          ? "Reactivate"
                                          : header.name}
                                      </span>
                                    </TableSortLabel>
                                  </div>
                                ) : (
                                  <span className="tableHeadText">
                                    {header.name === "Action" &&
                                    deactivatedLoyaltyClubs
                                      ? "Reactivate"
                                      : header.name}
                                  </span>
                                )}
                                {header.isFilter ? (
                                  <div
                                    className="tableHeadIcons"
                                    data-testid="filter-click"
                                    onClick={(e) =>
                                      methods.handleFilterClick(
                                        e,
                                        header,
                                        index
                                      )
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
                  {loyaltyClub?.length > 0 &&
                    loyaltyClub.map((row, index) => {
                      return (
                        <TableRow key={index}>
                          <TableCell className="tableRowContent">
                            {row.ProductCode}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.ProductName}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            ${row.RetailPrice}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.ValidityPeriodInDays}
                          </TableCell>
                          {showActionColumn() && (
                            <TableCell className="tableRowContent">
                              {!deactivatedLoyaltyClubs ? (
                                <div
                                  className="actionIconWrapper"
                                  style={{
                                    justifyContent: "start",
                                    gap: "10px",
                                  }}
                                >
                                  {canEdit && (
                                    <Tooltip
                                      title="Edit"
                                      style={{ paddingLeft: "0px" }}
                                      arrow
                                    >
                                      <IconButton
                                        onClick={() =>
                                          openEditLoyaltyClubModal(row)
                                        }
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
                                  {canDelete && (
                                    <Tooltip
                                      title={`${ACTION_TOOLTIP_LABEL.DEACTIVATE}`}
                                      style={{ paddingLeft: "0px" }}
                                      arrow
                                    >
                                      <IconButton>
                                        <Image
                                          height={20}
                                          width={20}
                                          src={DeleteIcon}
                                          alt="delete-icon"
                                          onClick={() => {
                                            setDeleteLoyaltyClub(true);
                                            setSelectedLoyaltyClubId(
                                              row.MasterProductId
                                            );
                                          }}
                                        />
                                      </IconButton>
                                    </Tooltip>
                                  )}

                                  <Tooltip
                                    onClick={() => {
                                      setSelectedLoyaltyClubHistoryId(
                                        row.MasterProductId
                                      );
                                      setHistoryModalOpen(true);
                                    }}
                                    title="History"
                                    style={{ paddingLeft: "0px" }}
                                    arrow
                                  >
                                    <IconButton>
                                      <Image
                                        height={20}
                                        width={20}
                                        src={HistoryIcon}
                                        alt="History-icon"
                                      />
                                    </IconButton>
                                  </Tooltip>
                                </div>
                              ) : (
                                <div className={style.switchWrapper}>
                                  <Switch
                                    className={`${style.customSwitchStyle} switchMuiRootStyle `}
                                    classes={{
                                      track: "trackColor",
                                      thumb: "thumbColor",
                                    }}
                                    checked={
                                      row.MasterProductId ===
                                      selectedReactivateId
                                    }
                                    onChange={() => {
                                      setSelectedReactivateId(
                                        row.MasterProductId
                                      );
                                      setShowReactivateConfirmModal(true);
                                    }}
                                  />
                                </div>
                              )}
                            </TableCell>
                          )}
                        </TableRow>
                      );
                    })}
                  {isLoading && loyaltyClub.length === 0 && (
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
                  {!isLoading && loyaltyClub.length === 0 && (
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
                />
              }
              cstmStyle={"addStoreModal"}
            />
            <PrimaryModal
              modalOpen={historyModalOpen}
              setModalOpen={() => {
                setHistoryModalOpen(false);
              }}
              modalInner={
                <HistoryModal
                  handleCloseModal={() => setHistoryModalOpen(false)}
                  selectedId={selectedLoyaltyClubHistoryId}
                />
              }
              cstmStyle={"addStoreModal"}
            />

            <ConfirmationModal
              content={LABELS.DELETE_LOYALTY_CLUB}
              open={deleteLoyaltyClub}
              handleClose={() => {
                setDeleteLoyaltyClub(false);
                setSelectedLoyaltyClubId(0);
              }}
              performAction={() => {
                setDeleteLoyaltyClub(false);
                setSelectedLoyaltyClubId(0);
                handleDelete();
              }}
              Id={selectedLoyaltyClubId}
              btnOneText="CANCEL"
              btnTwoText="DELETE"
            />
            <ConfirmationModal
              content={LABELS.REACTIVATE_LOYALTY_CLUB}
              open={showReactivateConfirmModal}
              handleClose={() => {
                setShowReactivateConfirmModal(false);
                setSelectedReactivateId(0);
              }}
              performAction={() => {
                setShowReactivateConfirmModal(false);
                setSelectedReactivateId(0);
                handleReactivate();
              }}
              Id={selectedReactivateId}
              btnOneText="CANCEL"
              btnTwoText="YES"
            />
          </div>
        </Box>
      </>
    </div>
  );
};

export default LoyaltyClubSetup;
