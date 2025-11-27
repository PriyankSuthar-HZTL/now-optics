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
import styles from "../PurchaseCondition.module.scss";
import React, { useState, useEffect, FC } from "react";
import dynamic from "next/dynamic";
import { IconDTO } from "../../../../../../host/src/types/IconSVG.types";
import { CustomTablePaginationDTO } from "../../../../../../host/src/types/customTablePagination.types";
import { AxiosError } from "axios";
import { useSnackBar } from "../../../../contexts/Snackbar/SnackbarContext";
import { STORE_ERROR_MESSAGE } from "../../../../../../host/src/constants/store.constants";
import { NO_RECORD_FOUND, SNACKBAR_COLOR_TYPE } from "../../../../../../host/src/constants/common.constants";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { TableFilterDTO } from "../../../../../../host/src/types/TableFilter.types";
import { PurchaseConditionGridAPI, PurchaseConditionGridDTO } from "@/types/loyaltyClub.types";
import { LABELS, PurchaseConditionTableHeader } from "@/constants/loyaltyClubs.constants";
import Image from "next/image";
import DeleteIcon from "@root/assets/Images/icons/delete.svg";
import EditIcon from "@root/assets/Images/icons/editIcon.svg";
import EditPurchaseConditionModal from "../EditPurchaseConditionModal/EditPurchaseConditionModal";
import {
  deletePurchaseConditionById,
  getLoyaltyClubPurchaseConditionGrid,
  getLoyaltyClubPurchaseConditionHistoryGrid,
} from "@/service/loyaltyClub.services";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(() => import("Host/CustomTablePagination"), {
  ssr: false,
}) as React.FunctionComponent<CustomTablePaginationDTO>;

const TableFilter = dynamic(() => import("Host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

interface PurchaseConditionGridProps {
  setSelectedId: React.Dispatch<React.SetStateAction<number>>;
  handleOpenEditModal: () => void;
  selectedId: number;
  selectedLoyaltyClubId: number;
  showAddEditModal: boolean;
  openAddEditModal: () => void;
  closeAddEditModal: () => void;
  editMode: boolean;
  historyMode?: boolean;
  version?: number;
}

const PurchaseConditionGridTable: FC<PurchaseConditionGridProps> = ({
  selectedId,
  setSelectedId,
  handleOpenEditModal,
  selectedLoyaltyClubId,
  closeAddEditModal,
  editMode,
  openAddEditModal,
  showAddEditModal,
  historyMode,
  version,
}) => {
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [order, setOrder] = useState<"asc" | "desc">("asc");
  const [orderBy, setOrderBy] = useState<string | null>("Id");
  const [filters, setFilters] = useState("");
  const [purchaseConditionGridData, setPurchaseConditionGridData] = useState<PurchaseConditionGridDTO[]>([]);
  const [purchaseConditionGridDataRowCount, setPurchaseConditionGridDataRowCount] = useState(0);
  const [deletePurchaseCondition, setDeletePurchaseCondition] = useState(false);

  const isLoading = useAxiosLoader();

  const { showSnackBar } = useSnackBar();

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleRequestSort = (event: React.MouseEvent<unknown>, property: string) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } = useTableFilter(
    PurchaseConditionTableHeader,
    (filterText) => {
      setPage(0);
      setFilters(filterText);
    }
  );

  const openEditModal = (id: number) => {
    setSelectedId(id);
    handleOpenEditModal();
  };

  const openDeleteModal = (id: number) => {
    setSelectedId(id);
    setDeletePurchaseCondition(true);
  };

  const getPurchaseConditionData = async () => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    let data: PurchaseConditionGridAPI;
    try {
      if (historyMode && version)
        data = await getLoyaltyClubPurchaseConditionHistoryGrid(selectedLoyaltyClubId, params, filters, version);
      else data = await getLoyaltyClubPurchaseConditionGrid(selectedLoyaltyClubId, params, filters);

      setPurchaseConditionGridData([...data.data.Result.Results]);
      setPurchaseConditionGridDataRowCount(data.data.Result.RowCount);
    } catch (err: any) {
      if (err?.response?.status === 404) {
        setPurchaseConditionGridData([]);
        setPurchaseConditionGridDataRowCount(0);
      } else {
        const errorMessage = (err as AxiosError).message
          ? (err as AxiosError).message
          : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      }
    }
  };

  useEffect(() => {
    getPurchaseConditionData();
  }, [page, rowsPerPage, order, orderBy, filters]);

  const handleDelete = () => {
    deletePurchaseConditionById(selectedId)
      .then((resp: any) => {
        const data = resp?.data;
        showSnackBar(data.SuccessMessage, SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor);
        getPurchaseConditionData();
      })
      .catch((error) => {
        const errorMessage = error?.response?.data?.Error?.Description;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  return (
    <>
      <Box className="iris_table">
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {PurchaseConditionTableHeader.map((header, index) =>
                  historyMode && header.name === "Action" ? (
                    <></>
                  ) : (
                    <TableCell key={index} className="tableHeadContent">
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
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {purchaseConditionGridData.map((row, index) => (
                <TableRow key={index}>
                  <TableCell className="tableRowContent">{row.ProductType}</TableCell>
                  <TableCell className="tableRowContent">{row.MaxQty}</TableCell>
                  <TableCell className="tableRowContent">{row.MinQty}</TableCell>
                  <TableCell className="tableRowContent">{row.MasterProductName}</TableCell>
                  {!historyMode && (
                    <TableCell className="tableRowContent" sx={{ display: "flex", gap: "10px" }}>
                      <Tooltip title="Edit" onClick={() => openEditModal(row.Id)} style={{ paddingLeft: "0px" }} arrow>
                        <IconButton>
                          <Image src={EditIcon} alt="Edit-icon" height={20} width={20} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete" onClick={() => openDeleteModal(row.Id)} style={{ paddingLeft: "0px" }} arrow>
                        <IconButton>
                          <Image height={20} width={20} src={DeleteIcon} alt="delete-icon" />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  )}
                </TableRow>
              ))}
              {!isLoading && purchaseConditionGridData.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} sx={{ border: "none", padding: "7.5px" }}>
                    <Typography variant="body1" component="p" className={styles.statusText}>
                      {NO_RECORD_FOUND}
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <CustomTablePagination
          dataCount={purchaseConditionGridDataRowCount}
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
        setModalOpen={openAddEditModal}
        modalInner={
          <EditPurchaseConditionModal
            editMode={editMode}
            getPurchaseConditionData={getPurchaseConditionData}
            handleCloseModal={closeAddEditModal}
            selectedId={selectedId}
            selectedLoyaltyClubId={selectedLoyaltyClubId}
          />
        }
        cstmStyle={"purchaseConditionAddEditModal"}
      />
      <ConfirmationModal
        content={LABELS.DELETE_PURCHASE_CONDITION}
        open={deletePurchaseCondition}
        handleClose={() => {
          setDeletePurchaseCondition(false);
          setSelectedId(0);
        }}
        performAction={() => {
          setDeletePurchaseCondition(false);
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

export default PurchaseConditionGridTable;
