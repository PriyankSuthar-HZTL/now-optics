import {
  AlertColor,
  Button,
  Checkbox,
  FormControlLabel,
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
import style from "./availableRebates.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { useEffect, useState } from "react";
import { SortOrder } from "@/types/BaseInput.types";
import { AvailableRebatesHeader } from "@/constants/contactLensRebates.constants";
import Image from "next/image";
import {
  DEBOUNCE_TIME_FOR_FUNCTION,
  LOADING_TEXT,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import editIcon from "../../../../../assets/Images/icons/editIcon.svg";
import deleteIcon from "../../../../../assets/Images/icons/deleteIcon.svg";
import AddNewAvailableRebate from "./addNewAvailabaleRebates";
import {
  deleteAvailableRebate,
  getAvailableRebateDetailsById,
  getAvailableRebatesGrid,
  reactivateAvailableRebate,
} from "@/service/contactLensRebates.service";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import useDebounceFunction from "@root/host/src/hooks/useDebounceFunction";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;
const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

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

const AvailableRebates = () => {
  const { showSnackBar } = useSnackBar();
  const [canAddRebate, canRemoveRebate, canActivateRebate, canUpdateRebate] =
    useAppSelector((state) =>
      GetPermissionConfig({
        ...state,
        permissionName: Permission.CONTACT_LENS_REBATE_SETUP.MANUFACTURER,
      })
    ) as boolean[];

  const [filters, setFilters] = useState("");
  const [order, setOrder] = useState<SortOrder>("desc");
  const [orderBy, setOrderBy] = useState<string>("Id");
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [availableRebatesData, setAvailableRebatesData] = useState([]);
  const [openAddNewAvailableRebate, setOpenAddNewAvailableRebate] =
    useState(false);
  const [viewDeactivatedAvailableRebates, setViewDeactivatedAvailableRebates] =
    useState(false);
  const [availableRebatesDataCount, setAvailableRebatesDataCount] = useState(0);
  const [selectedRebateToDelete, setSelectedRebateToDelete] = useState(null);
  const [rebateToReactivate, setRebateToReactivate] = useState(null);
  const [isAvailableRebatesDataLoading, setIsAvailableRebatesDataLoading] =
    useState(false);
  const [editMode, setEditMode] = useState(false);
  const [rebateFormData, setRebateFormData] = useState<any>(null);

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(AvailableRebatesHeader, (filters) => {
      setPage(0);
      setFilters(filters);
    });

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

  const getAvailableRebatesData = () => {
    setIsAvailableRebatesDataLoading(true);
    const params: any = tableQueryParams(page, rowsPerPage, order, orderBy);
    if (filters) {
      params["filters"] = filters;
    }
    if (viewDeactivatedAvailableRebates) {
      params["showDeleted"] = true;
    }
    getAvailableRebatesGrid(params)
      .then((response) => {
        setIsAvailableRebatesDataLoading(false);
        const result = response.data?.Result?.Results;
        setAvailableRebatesData(result);
        setAvailableRebatesDataCount(response.data.Result?.RowCount);
      })
      .catch((error) => {
        setIsAvailableRebatesDataLoading(false);
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const deleteAvailableRebateRow = (id: string) => {
    deleteAvailableRebate(id)
      .then((response) => {
        getAvailableRebatesData();
        setSelectedRebateToDelete(null);
        showSnackBar(
          response.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getAvailableRebatesData();
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const reactivateAvailableRebateRow = (id: string) => {
    reactivateAvailableRebate(id)
      .then((response) => {
        getAvailableRebatesData();
        setRebateToReactivate(null);
        showSnackBar(
          response.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getAvailableRebatesData();
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getGridDataDebounced = useDebounceFunction(() => {
    getAvailableRebatesData();
  }, DEBOUNCE_TIME_FOR_FUNCTION);

  const getAvailableRebateRowData = (id: string) => {
    getAvailableRebateDetailsById(id)
      .then((response) => {
        const result = response.data.Result;
        setEditMode(true);
        setOpenAddNewAvailableRebate(true);
        setRebateFormData({
          id: result.Id,
          manufacturer: result.Manufacturer?.Id,
          brand: result.Brand,
          subBrand: result.SubBrand,
          annualNewWearer: result.AnnualNewWearer,
          sixMonthNewWearer: result.SixMonthNewWearer,
          threeMonthNewWearer: result.ThreeMonthNewWearer,
          annualRepurchase: result.AnnualRepurchase,
          isExclusive: result.IsExclusive,
        });
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleReload = () => {
    if (
      page !== 0 ||
      order !== "desc" ||
      orderBy !== "Id" ||
      rowsPerPage !== 10 ||
      filters !== "" ||
      viewDeactivatedAvailableRebates
    ) {
      methods.reset();
      setOrder("desc");
      setOrderBy("Id");
      setRowsPerPage(10);
      setPage(0);
      setViewDeactivatedAvailableRebates(false);
    } else {
      getGridDataDebounced();
    }
  };

  useEffect(() => {
    getAvailableRebatesData();
  }, [page, rowsPerPage, filters, order, viewDeactivatedAvailableRebates, orderBy]);
  const headers = () => {
    return AvailableRebatesHeader.filter((header: any) => {
      if (header.id !== "Action") {
        return header;
      } else if (
        header.id === "Action" &&
        (canRemoveRebate || canUpdateRebate)
      ) {
        return header;
      }
    });
  };

  return (
    <div className={style.availableRebatesContainer}>
      <div className={style.availableRebatesHeader}>
        <div className={style.headerLeft}>
          <Typography component={"h2"} className="iris_table_heading">
            Available Rebates
          </Typography>
          <Button
            className={`${style.reloadButton} reloadButton`}
            onClick={() => {
              handleReload();
            }}
          >
            <IconSVG
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="#7B7E7B"
              name="refresh_button"
            />
          </Button>
        </div>
        <div className={style.headerRight}>
          {canActivateRebate && (
            <FormControlLabel
              className={style.viewDeactivatedManufacturersLabel}
              control={
                <Checkbox
                  className={style.viewAvailableRebates}
                  data-testid="view-deactivated-manufacturer-checkbox"
                  checked={viewDeactivatedAvailableRebates}
                  value={viewDeactivatedAvailableRebates}
                  onChange={() => {
                    setAvailableRebatesData([]);
                    setAvailableRebatesDataCount(0);
                    setPage(0);
                    setViewDeactivatedAvailableRebates(
                      !viewDeactivatedAvailableRebates
                    );
                  }}
                />
              }
              label={
                <span className={style.viewDeactivatedManufacturersText}>
                  View Deactivated
                </span>
              }
            />
          )}
          {canAddRebate && (
            <Button
              className={style.AddNewButton}
              onClick={() => setOpenAddNewAvailableRebate(true)}
            >
              Add New
            </Button>
          )}
        </div>
      </div>
      <div className="iris_table">
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {headers().map((header, index) => (
                  <TableCell key={index} className="tableHeadContent">
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <div
                          className="tableHeadIcons"
                          data-testid="sort-click"
                          onClick={(e) => handleRequestSort(e, header.id)}
                        >
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={orderBy === header.id ? order : "asc"}
                          >
                            <span className="tableHeadText">
                              {header.name === "Action" &&
                              viewDeactivatedAvailableRebates
                                ? "Reactivate"
                                : header.name}
                            </span>{" "}
                          </TableSortLabel>
                        </div>
                      ) : (
                        <span className="tableHeadText">
                          {header.name === "Action" &&
                          viewDeactivatedAvailableRebates
                            ? "Reactivate"
                            : header.name}
                        </span>
                      )}
                      {header.isFilter ? (
                        <div
                          onClick={(e) =>
                            methods.handleFilterClick(e, header, index)
                          }
                          className={style.headerIcon}
                          data-testid={`filter-icon-${header.id}`}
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
              {availableRebatesData && availableRebatesData.length ? (
                availableRebatesData.map((row: any, index) => (
                  <TableRow key={index}>
                    <TableCell
                      className={`tableRowContent ${style.borderLeft}`}
                    >
                      {row.Manufacturer}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.Brand}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.SubBrand}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.AnnualNewWearer ? "$" + row.AnnualNewWearer : ""}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.SixMonthNewWearer ? "$" + row.SixMonthNewWearer : ""}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.ThreeMonthNewWearer
                        ? "$" + row.ThreeMonthNewWearer
                        : ""}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.AnnualRepurchase ? "$" + row.AnnualRepurchase : ""}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.IsExclusive ? "True" : "False"}
                    </TableCell>
                    {(canUpdateRebate || canRemoveRebate) && (
                      <TableCell
                        className="tableRowContent"
                        id={style.actionBtnContainer}
                      >
                        {viewDeactivatedAvailableRebates ? (
                          <Switch
                            name="isViewDeactivated"
                            classes={{
                              track: "trackColor",
                              thumb: "thumbColor",
                            }}
                            className={`switchMuiRootStyle ${style.customSwitchStyle}`}
                            data-testid="toggle-switch"
                            checked={rebateToReactivate === row.Id}
                            onChange={(event) => {
                              event.target.checked
                                ? setRebateToReactivate(row.Id)
                                : setRebateToReactivate(null);
                            }}
                          />
                        ) : (
                          <div style={{ display: "flex", gap: "10px" }}>
                            {canUpdateRebate && (
                              <Tooltip title="Edit" placement="top">
                                <Image
                                  src={editIcon}
                                  width={24}
                                  height={24}
                                  alt="edit icon"
                                  onClick={() => {
                                    setEditMode(false);
                                    getAvailableRebateRowData(row.Id);
                                  }}
                                  style={{ cursor: "pointer" }}
                                />
                              </Tooltip>
                            )}
                            {canRemoveRebate && (
                              <Tooltip
                                title={
                                  viewDeactivatedAvailableRebates
                                    ? "Reactivate"
                                    : "Delete"
                                }
                                placement="top"
                              >
                                <Image
                                  src={deleteIcon}
                                  width={16}
                                  height={20}
                                  alt="delete icon"
                                  onClick={() => {
                                    setSelectedRebateToDelete(row.Id);
                                  }}
                                  style={{ cursor: "pointer" }}
                                />
                              </Tooltip>
                            )}
                          </div>
                        )}
                      </TableCell>
                    )}
                  </TableRow>
                ))
              ) : isAvailableRebatesDataLoading ? (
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
                      {LOADING_TEXT}
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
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
          dataCount={availableRebatesDataCount}
          page={page}
          setPage={setPage}
          setRowsPerPage={rowsPerPageChange}
          rowsPerPage={rowsPerPage}
          data-testid="store-table-pagination"
        />
        {anchorEl ? (
          <TableFilter
            open={filterOpen}
            anchorEl={anchorEl}
            handleClose={methods?.handleFilterClose}
            options={filterOptions}
            filterStateValues={activeFilter}
            setFilterStateValues={methods.setFilterStateValue}
            handleFilterClear={methods.handleFilterClear}
          />
        ) : null}
      </div>
      {openAddNewAvailableRebate && (
        <PrimaryModal
          modalOpen={openAddNewAvailableRebate}
          modalInner={
            <AddNewAvailableRebate
              setModalOpen={setOpenAddNewAvailableRebate}
              setEditMode={setEditMode}
              editMode={editMode}
              formData={rebateFormData}
              getRebateGridData={getAvailableRebatesData}
              setFormData={setRebateFormData}
            />
          }
          setModalOpen={setOpenAddNewAvailableRebate}
          cstmStyle="addNewAvailableRebateModal"
        />
      )}
      {selectedRebateToDelete && (
        <ConfirmationModal
          content="Are you sure you want to delete rebate?"
          open={selectedRebateToDelete ? true : false}
          handleClose={() => {
            setSelectedRebateToDelete(null);
          }}
          performAction={() => {
            deleteAvailableRebateRow(selectedRebateToDelete);
          }}
          Id={selectedRebateToDelete}
          btnOneText="CANCEL"
          btnTwoText="DELETE"
        />
      )}
      {rebateToReactivate && (
        <ConfirmationModal
          content="Are you sure you want to reactivate rebate?"
          open={rebateToReactivate ? true : false}
          handleClose={() => {
            setRebateToReactivate(null);
          }}
          performAction={() => {
            reactivateAvailableRebateRow(rebateToReactivate);
          }}
          Id={rebateToReactivate}
          btnOneText="NO"
          btnTwoText="YES"
        />
      )}
    </div>
  );
};

export default AvailableRebates;
