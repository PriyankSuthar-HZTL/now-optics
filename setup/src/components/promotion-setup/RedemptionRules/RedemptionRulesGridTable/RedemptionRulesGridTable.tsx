import {
  AlertColor,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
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
import styles from "../RedemptionRules.module.scss";
import React, { useState, useEffect, FC } from "react";
import dynamic from "next/dynamic";
import { IconDTO } from "../../../../../../host/src/types/IconSVG.types";
import { CustomTablePaginationDTO } from "../../../../../../host/src/types/customTablePagination.types";
import { AxiosError } from "axios";
import { useSnackBar } from "../../../../contexts/Snackbar/SnackbarContext";
import { STORE_ERROR_MESSAGE } from "../../../../../../host/src/constants/store.constants";
import {
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "../../../../../../host/src/constants/common.constants";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { TableFilterDTO } from "../../../../../../host/src/types/TableFilter.types";
import {
  RedemptionRulesGridAPI,
  RedemptionRulesGridDTO,
  RedemptionRulesHeaderFormData,
} from "@/types/loyaltyClub.types";
import {
  LABELS,
  RedemptionRulesTableHeader,
} from "@/constants/loyaltyClubs.constants";
import Image from "next/image";
import DeleteIcon from "@root/assets/Images/icons/delete.svg";
import EditIcon from "@root/assets/Images/icons/editIcon.svg";
import ViewIcon from "@root/assets/Images/icons/printIcon.svg";
import {
  deleteRedemptionRuleById,
  getRedemptionRulesGrid,
  getRedemptionRulesHistoryGrid,
} from "@/service/loyaltyClub.services";
import AddEditRedemptionRulesModal from "../AddEditRedemptionRulesModal/AddEditRedemptionRulesModal";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(
  () => import("Host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const TableFilter = dynamic(() => import("Host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

interface RedemptionRulesGridTableProps {
  selectedLoyaltyClubId: number;
  formData: RedemptionRulesHeaderFormData;
  setFormData: React.Dispatch<
    React.SetStateAction<RedemptionRulesHeaderFormData>
  >;
  historyMode?: boolean;
  version?: number;
}

const RedemptionRulesGridTable: FC<RedemptionRulesGridTableProps> = ({
  selectedLoyaltyClubId,
  formData,
  setFormData,
  historyMode,
  version,
}) => {
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [order, setOrder] = useState<"asc" | "desc">("asc");
  const [orderBy, setOrderBy] = useState<string | null>("Id");
  const [filters, setFilters] = useState("");
  const [redemptionRulesGridData, setRedemptionRulesGridData] = useState<
    RedemptionRulesGridDTO[]
  >([]);
  const [redemptionRulesGridDataRowCount, setRedemptionRulesGridDataRowCount] =
    useState(0);
  const [showAddEditModal, setShowAddEditModal] = useState<boolean>(false);
  const [editMode, setEditMode] = useState<boolean>(false);
  const [selectedId, setSelectedId] = useState<number>(0);
  const [deleteRedemptionRule, setDeleteRedemptionRule] = useState(false);

  const isLoading = useAxiosLoader();

  const handleOpenEditModal = () => {
    setEditMode(true);
    setShowAddEditModal(true);
  };

  const handleOpenAddModal = () => {
    setEditMode(false);
    setSelectedId(0);
    setShowAddEditModal(true);
  };

  const { showSnackBar } = useSnackBar();

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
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
    useTableFilter(RedemptionRulesTableHeader, (filterText) => {
      setPage(0);
      setFilters(filterText);
    });

  const openEditModal = (id: number) => {
    setSelectedId(id);
    handleOpenEditModal();
  };

  const getRedemptionRulesData = async () => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    let data: RedemptionRulesGridAPI;

    try {
      if (historyMode && version)
        data = await getRedemptionRulesHistoryGrid(
          selectedLoyaltyClubId,
          params,
          filters,
          version
        );
      else
        data = await getRedemptionRulesGrid(
          selectedLoyaltyClubId,
          params,
          filters
        );
      setRedemptionRulesGridData([...data.data.Result.Results]);
      setRedemptionRulesGridDataRowCount(data.data.Result.RowCount);
    } catch (err: any) {
      if (err?.response?.status === 404) {
        setRedemptionRulesGridData([]);
        setRedemptionRulesGridDataRowCount(0);
      } else {
        const errorMessage = (err as AxiosError).message
          ? (err as AxiosError).message
          : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      }
    }
  };

  useEffect(() => {
    getRedemptionRulesData();
  }, [page, rowsPerPage, order, orderBy, filters]);

  const openDeleteModal = (id: number) => {
    setSelectedId(id);
    setDeleteRedemptionRule(true);
  };

  const handleDelete = () => {
    deleteRedemptionRuleById(selectedId)
      .then((resp: any) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getRedemptionRulesData();
      })
      .catch((error) => {
        const errorMessage = error?.response?.data?.Error?.Description;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  return (
    <>
      <Box className={styles.header}>
        <Box className={styles.checkBox}>
          <FormControlLabel
            className={styles.checkBoxLabel}
            label={
              <span className={styles.checkBoxLabelText}>
                Can redeem at purchase?
              </span>
            }
            labelPlacement="end"
            control={
              <Checkbox
                name="canBeRedeemedDuringSale"
                id="canBeRedeemedDuringSale"
                checked={formData.canBeRedeemedDuringSale}
                disabled={historyMode}
                onChange={() =>
                  setFormData({
                    ...formData,
                    canBeRedeemedDuringSale: !formData.canBeRedeemedDuringSale,
                  })
                }
                className={styles.checkBox}
                data-testid="add-new-store-lab-is-service-lab"
              />
            }
          />
          <FormControlLabel
            className={styles.checkBoxLabel}
            label={
              <span className={styles.checkBoxLabelText}>
                Can be redeemed with balance due?
              </span>
            }
            labelPlacement="end"
            control={
              <Checkbox
                name="isServicingLab"
                id="addNewStoreLabIsServiceLab"
                checked={formData.canBeRedeemedWithBalanceDue}
                disabled={historyMode}
                onChange={() =>
                  setFormData({
                    ...formData,
                    canBeRedeemedWithBalanceDue:
                      !formData.canBeRedeemedWithBalanceDue,
                  })
                }
                className={styles.checkBox}
                data-testid="add-new-store-lab-is-service-lab"
              />
            }
          />
        </Box>
        {!historyMode && (
          <Button onClick={handleOpenAddModal} className={styles.addButton}>
            ADD
          </Button>
        )}
      </Box>
      <Box className="iris_table">
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {RedemptionRulesTableHeader.map((header, index) => (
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
                          onClick={(e) => {
                            methods.handleFilterClick(e, header, index);
                          }}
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
              {redemptionRulesGridData.map((row, index) => (
                <TableRow key={index}>
                  <TableCell className="tableRowContent">
                    {row.RuleId}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row.ProductType}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row.OrderType}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row.ClSupplyType}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row.MaxQty}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row.DiscountValue}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row.ValidityPeriodInDays}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row.WaitingPeriodInDays}
                  </TableCell>
                  {!historyMode && (
                    <TableCell
                      className="tableRowContent"
                      sx={{ display: "flex", gap: "10px" }}
                    >
                      <Tooltip
                        title="Edit"
                        onClick={() => openEditModal(row.RuleId)}
                        style={{ paddingLeft: "0px" }}
                        arrow
                      >
                        <IconButton>
                          <Image
                            src={EditIcon}
                            alt="Edit-icon"
                            height={20}
                            width={20}
                          />
                        </IconButton>
                      </Tooltip>
                      <Tooltip
                        title="Delete"
                        onClick={() => openDeleteModal(row.RuleId)}
                        style={{ paddingLeft: "0px" }}
                        arrow
                      >
                        <IconButton>
                          <Image
                            height={20}
                            width={20}
                            src={DeleteIcon}
                            alt="delete-icon"
                          />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  )}
                  {historyMode && (
                    <TableCell
                      className="tableRowContent"
                      sx={{ display: "flex", gap: "10px" }}
                    >
                      <Tooltip
                        title="View"
                        onClick={() => openEditModal(row.RuleId)}
                        style={{ paddingLeft: "0px" }}
                        arrow
                      >
                        <IconButton>
                          <Image
                            src={ViewIcon}
                            alt="View-icon"
                            height={20}
                            width={20}
                          />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  )}
                </TableRow>
              ))}
              {!isLoading && redemptionRulesGridData.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    sx={{ border: "none", padding: "7.5px" }}
                  >
                    <Typography
                      variant="body1"
                      component="p"
                      className={styles.statusText}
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
          dataCount={redemptionRulesGridDataRowCount}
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
        modalOpen={showAddEditModal}
        setModalOpen={() => {
          setShowAddEditModal(true);
        }}
        modalInner={
          <AddEditRedemptionRulesModal
            getRedemptionRulesData={getRedemptionRulesData}
            selectedLoyaltyClubId={selectedLoyaltyClubId}
            editMode={editMode}
            handleCloseModal={() => {
              setShowAddEditModal(false);
            }}
            selectedId={selectedId}
            historyMode={historyMode}
            version={version}
          />
        }
        cstmStyle={"inventoryCountDetailModal"}
      />
      <ConfirmationModal
        content={LABELS.DELETE_REDEMPTION_RULE}
        open={deleteRedemptionRule}
        handleClose={() => {
          setDeleteRedemptionRule(false);
          setSelectedId(0);
        }}
        performAction={() => {
          setDeleteRedemptionRule(false);
          setSelectedId(0);
          handleDelete();
        }}
        Id={selectedId}
        btnOneText="CANCEL"
        btnTwoText="DELETE"
      />
    </>
  );
};

export default RedemptionRulesGridTable;
