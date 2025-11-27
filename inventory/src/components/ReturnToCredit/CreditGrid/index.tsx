import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  GetReturnToCreditGrid,
  deleteReturnToCreditRowById,
} from "@/service/returnToCredit.service";
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import dynamic from "next/dynamic";
import { FunctionComponent, useEffect, useState } from "react";
import Box from "@mui/material/Box";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import TableSortLabel from "@mui/material/TableSortLabel";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import dayjs from "dayjs";
import {
  DATE_TIME_FORMAT,
  LOADING_TEXT,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import styles from "../ReturnToCredit.module.scss";
import {
  ReturnToCreditHeader,
  returnToCreditLinks,
  RMA_STATUS,
} from "@/constants/returnToCredit.constants";
import { AdjustmentsHistoryTableDTO } from "@/types/adjustmentsStore.types";
import { ReturnToCreditGridResult } from "@/types/returnCredit.types";
import {
  BaseApiResponse,
} from "@root/host/src/types/intakeApi.types";
import { STORE_ERROR_MESSAGE } from "@root/host/src/constants/store.constants";
import { AxiosError } from "axios";
import Image from "next/image";
import EditIcon from "@root/assets/Images/icons/editIcon.svg";
import DeleteIcon from "@root/assets/Images/icons/deleteIcon.svg";
import AddReturnToCredit from "../AddReturnToCredit/AddReturnToCredit";
import EditReturnToCredit from "../EditReturnToCredit/EditReturnToCredit";
import { EditFormDetailsDTO } from "@/types/types";
import { AlertColor } from "@mui/material";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as FunctionComponent<CustomTablePaginationDTO>;
const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const ConfirmationModal = dynamic(
  () => import("host/ConfirmationModal"),
  {
    ssr: false,
  }
) as React.FunctionComponent<ConfirmationModalProps>;

const CreditGrid = () => {
  const isLoading = useAxiosLoader();
  const [gridResponse, setGridResponse] = useState<
    ReturnToCreditGridResult | undefined
  >(undefined);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<string>("Id");
  const [filters, setFilters] = useState("");
  const [showAddReturnToCreditModal, setShowAddReturnToCreditModal] =
    useState(false);
  const [showEditReturnToCreditModal, setShowEditReturnToCreditModal] =
    useState(false);
  const [editId, setEditId] = useState(-1);
  const [editFormDetails, setEditFormDetails] = useState<EditFormDetailsDTO>({
    rmaNumber: "",
    trackingNumber: "",
    shippedDate: "",
  });
  const [storeNumber, setStoreNumber] = useState("");
  const [deleteId, setDeleteId] = useState(-1);
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
  const [showSubmitButton, setShowSubmitButton] = useState(false);
  const [storeId, setStoreId] = useState("");
  const { showSnackBar } = useSnackBar();
  const cdc =
    typeof window !== "undefined"
      ? localStorage?.getItem("isCDCUser") === "1"
      : false;
  const [cdcView, setCdcView] = useState(cdc);

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(ReturnToCreditHeader, (filterText) => {
      setPage(0);
      setFilters(filterText);
    });

  const handleSort = (fieldKey: keyof AdjustmentsHistoryTableDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const getGridData = async () => {
    try {
      const response = await GetReturnToCreditGrid(
        {
          filters,
          pageNumber: page + 1,
          pageSize: rowsPerPage,
          sortField: orderBy,
          sortDescending: order === "desc",
        },
        !cdcView ? Number(storeId) : undefined
      );
      setGridResponse(response.data.Result);
    } catch (error) {
      const err = error as AxiosError<BaseApiResponse<null>>;
      showSnackBar(
        err?.response?.data?.Error?.Message ??
          STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        "error"
      );
    }
  };

  const handleDelete = () => {
    deleteReturnToCreditRowById(deleteId)
      .then((data) => {
        getGridData();
        showSnackBar(
          data?.data?.SuccessMessage ?? "Return To Credit removed successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      })
      .finally(() => {
        setDeleteId(-1);
        setShowDeleteConfirmation(false);
      });
  };

  useEffect(() => {
    if (cdcView) {
      getGridData();
    }
    else if (!cdcView && storeId) {
      getGridData();
    }
  }, [filters, page, rowsPerPage, order, orderBy, cdcView, storeId]);

  useEffect(() => {
    setCdcView(localStorage?.getItem("isCDCUser") === "1");
  }, [cdc]);

  useEffect(() => {
    if (typeof window !== undefined) {
      const storeId = JSON.parse(localStorage?.getItem("selectedStore") as string)
        ?.Id;
      setStoreId(storeId);
    }
  },[typeof window !== undefined &&  localStorage?.getItem("selectedStore"), cdcView]);

  return (
    <>
      <Box>
        <Box>
          <Breadcrumb links={returnToCreditLinks} />
        </Box>
        <Box className={styles.returnToCreditWrapper}>
          <Box className={`cardSection ${styles.container}`}>
            <Box className={styles.header}>
              <Typography
                variant="h1"
                className="iris_table_heading"
                style={{ display: "flex" }}
              >
                Return To Credit
                <div
                  onClick={getGridData}
                  style={{ marginLeft: "10px", cursor: "pointer" }}
                >
                  <IconSVG
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="#7B7E7B"
                    name="refresh_button"
                  />
                </div>
              </Typography>
              <Button
                className={`${styles.primaryButton}`}
                variant="outlined"
                onClick={() => setShowAddReturnToCreditModal(true)}
              >
                Add New
              </Button>
            </Box>
            <Box className="iris_table">
              <TableContainer sx={{ overflow: "auto" }}>
                <Table sx={{ minWidth: 500 }}>
                  <TableHead>
                    <TableRow>
                      {ReturnToCreditHeader.map((header, index) => {
                        return (
                          <TableCell
                            width={header.width ?? header.width}
                            key={index}
                            className="tableHeadContent"
                          >
                            <div
                              className={`${styles.claimsTableTextIconWrapper} textIconWrapper`}
                            >
                              {header.sorting ? (
                                <div
                                  className={`${styles.claimsTableHeadIcon} tableHeadIcons`}
                                  data-testid={`sort-click-${header.name}`}
                                  onClick={() =>
                                    handleSort(
                                      header.id as keyof AdjustmentsHistoryTableDTO
                                    )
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
                                  onClick={(e) =>
                                    methods.handleFilterClick(e, header, index)
                                  }
                                  className={`${styles.filterIcon} tableHeadIcons`}
                                  aria-label="Filter icon"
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
                      })}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {gridResponse &&
                      gridResponse?.Results.map((row, index) => (
                        <TableRow key={index}>
                          <TableCell className="tableRowContent">
                            {row.Id}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.StoreNumber}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {dayjs(new Date(row.Date)).format(DATE_TIME_FORMAT)}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.ShippedDate &&
                              dayjs(new Date(row.ShippedDate)).format(
                                DATE_TIME_FORMAT
                              )}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.Tracking}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.Quantity}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.RmaStatus}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            <Tooltip title="Edit">
                              <Button
                                onClick={() => {
                                  setEditId(row.Id);
                                  setShowEditReturnToCreditModal(true);
                                  setStoreNumber(row.StoreNumber);
                                  setEditFormDetails({
                                    rmaNumber: row.RmaNumber,
                                    shippedDate: row.ShippedDate ?? "",
                                    trackingNumber: row.Tracking ?? "",
                                  });
                                  row.RmaStatus === RMA_STATUS
                                    ? setShowSubmitButton(true)
                                    : setShowSubmitButton(false);
                                }}
                              >
                                <Image
                                  src={EditIcon}
                                  width={19}
                                  height={20}
                                  alt={"Edit"}
                                />
                              </Button>
                            </Tooltip>
                            <Tooltip title="Delete">
                              <Button
                                onClick={() => {
                                  setDeleteId(row.Id);
                                  setShowDeleteConfirmation(true);
                                }}
                              >
                                <Image
                                  src={DeleteIcon}
                                  width={17}
                                  height={18}
                                  alt={"Delete"}
                                />
                              </Button>
                            </Tooltip>
                          </TableCell>
                        </TableRow>
                      ))}
                    {gridResponse &&
                      gridResponse.Results.length === 0 &&
                      isLoading && (
                        <TableRow>
                          <TableCell sx={{ border: "none", padding: "7.5px" }}>
                            <Typography
                              variant="body1"
                              component="p"
                              className={styles.statusText}
                            >
                              {LOADING_TEXT}
                            </Typography>
                          </TableCell>
                        </TableRow>
                      )}
                    {!isLoading &&
                    gridResponse &&
                    gridResponse.Results.length === 0 ? (
                      <TableRow>
                        <TableCell sx={{ border: "none", padding: "7.5px" }}>
                          <Typography
                            variant="body1"
                            component="p"
                            className={styles.statusText}
                          >
                            {NO_RECORD_FOUND}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ) : null}
                  </TableBody>
                </Table>
              </TableContainer>
              <CustomTablePagination
                dataCount={gridResponse?.Results.length || 0}
                page={page}
                setPage={setPage}
                setRowsPerPage={rowsPerPageChange}
                rowsPerPage={rowsPerPage}
              />
              {anchorEl ? (
                <>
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
                </>
              ) : null}
            </Box>
          </Box>
        </Box>
      </Box>
      <PrimaryModal
        modalOpen={showAddReturnToCreditModal}
        setModalOpen={() => {
          setShowAddReturnToCreditModal(true);
        }}
        modalInner={
          <AddReturnToCredit
            handleCloseModal={() => {
              setShowAddReturnToCreditModal(false);
              getGridData();
            }}
          />
        }
        cstmStyle={"addReturnToCreditModal"}
      />
      <PrimaryModal
        modalOpen={showEditReturnToCreditModal}
        setModalOpen={() => {
          setShowEditReturnToCreditModal(true);
        }}
        modalInner={
          <EditReturnToCredit
            handleCloseModal={(updateGrid: boolean) => {
              setShowEditReturnToCreditModal(false);
              setEditId(-1);
              if (updateGrid) getGridData();
            }}
            editId={editId}
            editFormDetails={editFormDetails}
            showSubmitButton={showSubmitButton}
            storeNumber={storeNumber}
          />
        }
        cstmStyle={"addReturnToCreditModal"}
      />
      <ConfirmationModal
        content={"Are you sure you want to delete this row?"}
        open={showDeleteConfirmation}
        handleClose={() => setShowDeleteConfirmation(false)}
        performAction={handleDelete}
        Id={2}
        btnOneText="Yes"
        btnTwoText="No"
        reverseBtns={true}
      />
    </>
  );
};

export default CreditGrid;
