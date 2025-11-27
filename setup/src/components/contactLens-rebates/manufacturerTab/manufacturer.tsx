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
import editIcon from "../../../../../assets/Images/icons/editIcon.svg";
import deleteIcon from "../../../../../assets/Images/icons/deleteIcon.svg";
import style from "./manufacturer.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { ManufacturerHeader } from "@/constants/contactLensRebates.constants";
import { useEffect, useState } from "react";
import { SortOrder } from "@/types/BaseInput.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import AddNewManufacturer from "./addNewManufacturer";
import {
  deleteContactLensManufacturer,
  getContactLensManufacturerDetailsById,
  getContactLensManufacturers,
  reactivateContactLensManufacturer,
} from "@/service/contactLensRebates.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  DEBOUNCE_TIME_FOR_FUNCTION,
  LOADING_TEXT,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import Image from "next/image";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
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

const Manufacturer = () => {
  const [
    canAddManufacturer,
    canRemoveManufacturer,
    canActivateManufacturer,
    canUpdateManufacturer,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.CONTACT_LENS_REBATE_SETUP.MANUFACTURER,
    })
  ) as boolean[];
  const { showSnackBar } = useSnackBar();
  const [filters, setFilters] = useState("");
  const [order, setOrder] = useState<SortOrder>("desc");
  const [orderBy, setOrderBy] = useState<string>("Id");
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [manufacturerData, setManufacturerData] = useState([]);
  const [openAddNewManufacturer, setOpenAddNewManufacturer] = useState(false);
  const [viewDeactivatedManufacturers, setViewDeactivatedManufacturers] =
    useState(false);
  const [manufacturerDataRowCount, setManufacturerDataRowCount] = useState(0);
  const [selectedManufacturerToDelete, setSelectedManufacturerToDelete] =
    useState<any>(null);
  const [ManufacturerToReactivate, setManufacturerToReactivate] =
    useState<any>(null);
  const [isManufacturerDataLoading, setIsManufacturerDataLoading] =
    useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editFormData, setEditFormData] = useState<{
    Id: number;
    Manufacturer: any;
    RebateUrl: string;
  }>({
    Id: 0,
    Manufacturer: null,
    RebateUrl: "",
  });

  const headers = () => {
    return ManufacturerHeader.filter((header: any) => {
      if (header.id !== "Action") {
        return header;
      } else if (
        header.id === "Action" &&
        (canRemoveManufacturer || canUpdateManufacturer)
      ) {
        return header;
      }
    });
  };
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(ManufacturerHeader, (filters) => {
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

  const getManufacturerGridData = () => {
    setIsManufacturerDataLoading(true);
    const params: any = tableQueryParams(page, rowsPerPage, order, orderBy);
    if (filters) {
      params["filters"] = filters;
    }
    if (viewDeactivatedManufacturers) {
      params["showDeleted"] = viewDeactivatedManufacturers;
    }
    getContactLensManufacturers(params)
      .then((response) => {
        setIsManufacturerDataLoading(false);
        const result = response.data.Result?.Results;
        setManufacturerData(result);
        setManufacturerDataRowCount(response.data.Result?.RowCount);
      })
      .catch((err) => {
        setIsManufacturerDataLoading(false);
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const deleteManufacturerRow = (id: string) => {
    deleteContactLensManufacturer(id)
      .then((response) => {
        getManufacturerGridData();
        setSelectedManufacturerToDelete(null);
        showSnackBar(
          response.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const reactivateManufacturerRow = (id: string) => {
    reactivateContactLensManufacturer(id)
      .then((response) => {
        getManufacturerGridData();
        setManufacturerToReactivate(null);
        showSnackBar(
          response.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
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
    getManufacturerGridData();
  }, DEBOUNCE_TIME_FOR_FUNCTION);

  const getManufactureRowData = (id: string) => {
    getContactLensManufacturerDetailsById(id)
      .then((response) => {
        const result = response.data.Result;
        setOpenAddNewManufacturer(true);
        setEditFormData({
          Id: result.Id,
          Manufacturer: result.Manufacturer,
          RebateUrl: result.ManufacturerRebateUrl,
        });
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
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
      filters !== ""
    ) {
      methods.reset();
      setOrder("desc");
      setOrderBy("Id");
      setRowsPerPage(10);
      setPage(0);
    } else {
      getGridDataDebounced();
    }
  };
  useEffect(() => {
    getGridDataDebounced();
  }, [
    page,
    rowsPerPage,
    filters,
    order,
    orderBy,
    viewDeactivatedManufacturers,
  ]);

  return (
    <div className={style.manufacturerContainer}>
      <div className={style.manufacturerHeader}>
        <div className={style.headerLeft}>
          <Typography component={"h2"} className="iris_table_heading">
            Manufacturer
          </Typography>
          <Button
            className={`${style.reloadButton} reloadButton`}
            data-testid="reload-button"
            onClick={() => {
              setViewDeactivatedManufacturers(false);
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
          {canActivateManufacturer && (
            <FormControlLabel
              className={style.viewDeactivatedManufacturersLabel}
              control={
                <Checkbox
                  className={style.viewDeactivatedManufacturers}
                  data-testid="view-deactivated-manufacturer-checkbox"
                  checked={viewDeactivatedManufacturers}
                  value={viewDeactivatedManufacturers}
                  onChange={() => {
                    setManufacturerData([]);
                    setManufacturerDataRowCount(0);
                    setPage(0);
                    setViewDeactivatedManufacturers(
                      !viewDeactivatedManufacturers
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
          {canAddManufacturer && (
            <Button
              className={style.AddNewButton}
              onClick={() => setOpenAddNewManufacturer(true)}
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
                              viewDeactivatedManufacturers
                                ? "Reactivate"
                                : header.name}
                            </span>{" "}
                          </TableSortLabel>
                        </div>
                      ) : (
                        <span className="tableHeadText">
                          {header.name === "Action" &&
                          viewDeactivatedManufacturers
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
              {manufacturerData && manufacturerData.length ? (
                manufacturerData.map((row: any, index) => (
                  <TableRow key={index}>
                    <TableCell
                      className={`tableRowContent ${style.borderLeft}`}
                    >
                      {row.Manufacturer}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.ManufacturerRebateUrl}
                    </TableCell>

                    {(canRemoveManufacturer || canUpdateManufacturer) && (
                      <TableCell
                        className="tableRowContent"
                        id={style.actionBtnContainer}
                      >
                        {viewDeactivatedManufacturers ? (
                          <Switch
                            name="isViewDeactivated"
                            classes={{
                              track: "trackColor",
                              thumb: "thumbColor",
                            }}
                            className={`switchMuiRootStyle ${style.customSwitchStyle}`}
                            data-testid="toggle-switch"
                            checked={ManufacturerToReactivate === row.Id}
                            onChange={(event) => {
                              event.target.checked
                                ? setManufacturerToReactivate(row.Id)
                                : setManufacturerToReactivate(null);
                            }}
                          />
                        ) : (
                          <div style={{ display: "flex", gap: "10px" }}>
                            {canUpdateManufacturer && (
                              <Tooltip title="Edit" placement="top">
                                <Image
                                  src={editIcon}
                                  width={24}
                                  height={24}
                                  alt="edit icon"
                                  onClick={() => {
                                    setEditMode(true);
                                    getManufactureRowData(row.Id);
                                  }}
                                  style={{ cursor: "pointer" }}
                                />
                              </Tooltip>
                            )}
                            {canRemoveManufacturer && (
                              <Tooltip
                                title={
                                  viewDeactivatedManufacturers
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
                                    setSelectedManufacturerToDelete(row?.Id);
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
              ) : isManufacturerDataLoading ? (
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
          dataCount={manufacturerDataRowCount}
          page={page}
          setPage={setPage}
          setRowsPerPage={rowsPerPageChange}
          rowsPerPage={rowsPerPage}
          data-testid="store-table-pagination"
        />
      </div>
      {openAddNewManufacturer && (
        <PrimaryModal
          modalOpen={openAddNewManufacturer}
          modalInner={
            <AddNewManufacturer
              editMode={editMode}
              setModalOpen={setOpenAddNewManufacturer}
              editFormData={editFormData}
              getManufacturerGridData={getManufacturerGridData}
              setEditMode={setEditMode}
              setEditFormData={setEditFormData}
            />
          }
          setModalOpen={setOpenAddNewManufacturer}
          cstmStyle="addNewManufacturerModal"
        />
      )}
      {selectedManufacturerToDelete && (
        <ConfirmationModal
          content="Are you sure you want to delete manufacturer?"
          open={selectedManufacturerToDelete ? true : false}
          handleClose={() => {
            setSelectedManufacturerToDelete(null);
          }}
          performAction={() => {
            deleteManufacturerRow(selectedManufacturerToDelete);
          }}
          Id={selectedManufacturerToDelete}
          btnOneText="CANCEL"
          btnTwoText="DELETE"
        />
      )}
      {ManufacturerToReactivate && (
        <ConfirmationModal
          content="Are you sure you want to reactivate manufacturer?"
          open={ManufacturerToReactivate ? true : false}
          handleClose={() => {
            setManufacturerToReactivate(null);
          }}
          performAction={() => {
            reactivateManufacturerRow(ManufacturerToReactivate);
          }}
          Id={ManufacturerToReactivate}
          btnOneText="NO"
          btnTwoText="YES"
        />
      )}
    </div>
  );
};

export default Manufacturer;
