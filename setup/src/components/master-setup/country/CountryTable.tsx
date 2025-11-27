import Image from "next/image";
import dynamic from "next/dynamic";
import React, { FunctionComponent, useState, useEffect, FC } from "react";
import { MESSAGES } from "@/constants/master-setup.constant";

import {
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
  Tooltip,
  Button,
  FormControlLabel,
  Checkbox,
  Typography,
  AlertColor,
  FormGroup,
  Switch,
  TableSortLabel,
} from "@mui/material";

import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";

import EditIcon from "@root/assets/Images/icons/editIcon.svg";
import DeleteIcon from "@root/assets/Images/icons/delete.svg";

import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  ACTION_TOOLTIP_LABEL,
} from "@root/host/src/constants/common.constants";
import useNonInitialEffect from "@root/host/src/hooks/useNonInitialEffect";

import { Order } from "@/types/BaseInput.types";

import { IconDTO } from "@root/host/src/types/IconSVG.types";

import { CountryDTO, CountryFormDTO } from "@/types/master-setup.types";

import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

import {
  ActivateCountry,
  DeleteCountry,
  GetAllCountriesForTable,
  GetCountryDetails,
} from "@/service/country.service";

import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import style from "../MasterSetup.module.scss";
import AddCountry from "@/components/master-setup/add-new/country/AddCountry";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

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

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const BackdropLoader = dynamic(() => import("Host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const CountryTable: FC<{ tab: string; tabHeader: any }> = ({
  tab,
  tabHeader,
}) => {
  const [canSave, canActivate, canRemove, canUpdate] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.MASTER_SETUP.COUNTRY,
    })
  ) as boolean[];
  const loading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const [filters, setFilters] = useState("");
  const [order, setOrder] = useState<Order>("desc");
  const [page, setPage] = useState<number>(0);
  const [orderBy, setOrderBy] = useState<string>("id");
  const [modalOpen, setModalOpen] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);

  const [countryTable, setCountryTable] = useState<CountryDTO[]>([]);
  const [editFormData, setEditFormData] = useState<CountryFormDTO | null>(null);
  const [deleteCountry, setDeleteCountry] = useState(false);

  const [selectedDeleteCountry, setSelectedDeleteCountry] =
    useState<CountryDTO | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<CountryDTO | null>(
    null
  );
  const [viewDeactivatedCountry, setViewDeactivatedCountry] =
    useState<boolean>(false);
  const [deactivatedCountry, setDeactivatedCountry] = useState<boolean>(false);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);

  const [totalCountryCount, setTotalCountryCount] = useState<number>(0);

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(tabHeader, (filterText) => {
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

  const handleViewDeactivatedCountry = () => {
    setViewDeactivatedCountry(!viewDeactivatedCountry);
  };

  const getCountryTableData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetAllCountriesForTable(viewDeactivatedCountry, filters || "", params)
      .then((res) => {
        const data = res?.data?.Result;
        setCountryTable(data?.Results);
        setTotalCountryCount(Number(data?.RowCount));
        setDeactivatedCountry(viewDeactivatedCountry);
        setReloadButtonDisabled(false);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setDeactivatedCountry(false);
      });
  };

  useEffect(() => {
    getCountryTableData();
  }, [viewDeactivatedCountry, page, rowsPerPage, order, orderBy, filters]);

  useNonInitialEffect(() => {
    if (filters) {
      methods.reset();
    } else {
      if (page === 0) {
        getCountryTableData();
      } else {
        setPage(0);
      }
    }
  }, [viewDeactivatedCountry]);

  const handleDelete = (data: CountryDTO) => {
    DeleteCountry(data.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getCountryTableData();
      })
      .catch((error) => {
        const errorMessage = error?.response?.data?.Error?.Description;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  // active
  const activateDeletedCountry = (data: CountryDTO) => {
    ActivateCountry(data.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setViewDeactivatedCountry(false);
      })
      .catch((error) => {
        const errorMessage = error?.response?.data?.Error?.Description;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  // openEditCountryModal
  const openEditCountryModal = (country: CountryDTO) => {
    GetCountryDetails(country.Id)
      .then((resp) => {
        const data = resp?.data;
        const countryDetails = data.Result;
        setSelectedCountry(countryDetails);
        setEditFormData({
          code: countryDetails.Code,
          id: countryDetails.Id,
          name: countryDetails.Name,
          isdcode: countryDetails.Isdcode,
        });
        setModalOpen(true);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const handleReload = () => {
    getCountryTableData();
  };

  const resetEditFormData = () => {
    setEditFormData(null);
  };

  /**
   * hide or un hide action column based on permission
   * @returns
   */
  const showActionColumn = () => {
    if ((canRemove || canUpdate) && !deactivatedCountry) {
      return true;
    } else if (deactivatedCountry && canActivate) {
      return true;
    } else {
      return false;
    }
  };
  /**
   * Filter table header based on permission
   * @returns
   */
  const headers = () => {
    return tabHeader.filter((header: any) => {
      if (header.id !== "action") {
        return header;
      } else if (header.id === "action" && showActionColumn()) {
        return header;
      }
    });
  };

  return (
    <>
      <BackdropLoader openLoader={loading} />
      <div>
        <Box className={style.tableHeader}>
          <Box className={style.headerLeft}>
            <Typography className="iris_table_heading">{tab}</Typography>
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
            {canActivate && (
              <FormControlLabel
                className={style.viewDeactivatedCheckBoxLabel}
                control={
                  <Checkbox
                    className={style.viewDeactivatedCheckBox}
                    checked={viewDeactivatedCountry}
                    value={viewDeactivatedCountry}
                    onChange={handleViewDeactivatedCountry}
                  />
                }
                label={
                  <span className={style.viewDeactivatedCheckBoxLabelText}>
                    View Deactivated
                  </span>
                }
              />
            )}
            {canSave && (
              <Button
                className={style.addButton}
                data-testid="add-country-modal-open-button"
                onClick={() => {
                  resetEditFormData();
                  setModalOpen(true);
                }}
              >
                ADD NEW
              </Button>
            )}
          </Box>
        </Box>
        <Box sx={{ maxWidth: 1620, overflow: "hidden" }}>
          <div className="iris_table">
            <TableContainer sx={{ overflow: "auto" }}>
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow>
                    {headers().map((header: any, index: number) => {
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
                                onClick={(e) => handleRequestSort(e, header.id)}
                              >
                                <TableSortLabel
                                  active={orderBy === header.id}
                                  direction={
                                    orderBy === header?.id ? order! : "asc"
                                  }
                                  classes={{
                                    active: "true",
                                  }}
                                >
                                  <span className="tableHeadText">
                                    {header.name === "Action" &&
                                    deactivatedCountry
                                      ? "Reactivate"
                                      : header.name}
                                  </span>
                                </TableSortLabel>
                              </div>
                            ) : (
                              <span className="tableHeadText">
                                {header.name === "Action" && deactivatedCountry
                                  ? "Reactivate"
                                  : header.name}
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
                    })}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {countryTable.map((row, index) => {
                    return (
                      <>
                        <TableRow key={index}>
                          <TableCell className="tableRowContent">
                            {row?.Code}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.Name}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.Isdcode}
                          </TableCell>
                          {showActionColumn() && (
                            <TableCell className="tableRowContent">
                              {!deactivatedCountry ? (
                                <div
                                  className="actionIconWrapper"
                                  style={{
                                    justifyContent: "start",
                                    gap: "10px",
                                  }}
                                >
                                  {canUpdate && (
                                    <Tooltip
                                      title="Edit"
                                      style={{ paddingLeft: "0px" }}
                                      arrow
                                    >
                                      <IconButton
                                        onClick={(e) =>
                                          openEditCountryModal(row)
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
                                  {canRemove && (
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
                                            setDeleteCountry(true);
                                            setSelectedCountry(row);
                                          }}
                                        />
                                      </IconButton>
                                    </Tooltip>
                                  )}
                                </div>
                              ) : (
                                <div className={style.switchWrapper}>
                                  <FormGroup>
                                    <FormControlLabel
                                      control={
                                        <Switch
                                          className="switchMuiRootStyle"
                                          classes={{
                                            track: "trackColor",
                                            thumb: "thumbColor",
                                          }}
                                          checked={
                                            selectedDeleteCountry?.Id === row.Id
                                          }
                                          onChange={(event) =>
                                            setSelectedDeleteCountry(row)
                                          }
                                        />
                                      }
                                      label={null}
                                    />
                                  </FormGroup>
                                </div>
                              )}
                            </TableCell>
                          )}
                        </TableRow>
                      </>
                    );
                  })}
                  {countryTable.length === 0 && loading && (
                    <LoadingScreen screenType={LOADING} />
                  )}
                  {!loading && countryTable.length === 0 ? (
                    <LoadingScreen screenType={NO_RECORD_FOUND} />
                  ) : null}
                </TableBody>
              </Table>
            </TableContainer>
            <CustomTablePagination
              dataCount={totalCountryCount}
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
              setModalOpen={setModalOpen}
              modalInner={
                <AddCountry
                  setModalOpen={setModalOpen}
                  formData={editFormData!}
                  countryDetails={selectedCountry}
                  editMode={editFormData ? true : false}
                  handleCloseModal={(reload) => {
                    setModalOpen(false);
                    setEditFormData(null);
                    setSelectedCountry(null);
                    if (reload) {
                      getCountryTableData();
                    }
                  }}
                />
              }
              cstmStyle={"addAndEditCountyModal"}
            />

            {deleteCountry && (
              <ConfirmationModal
                content={MESSAGES.DELETE_COUNTRY}
                open={deleteCountry}
                handleClose={() => {
                  setDeleteCountry(false);
                  setSelectedCountry(null);
                }}
                performAction={() => {
                  handleDelete(selectedCountry!);
                  setDeleteCountry(false);
                  setSelectedCountry(null);
                }}
                Id={selectedCountry!.Id && (selectedCountry!.Id as number)}
                btnOneText="CANCEL"
                btnTwoText="DELETE"
              />
            )}
            {selectedDeleteCountry && (
              <ConfirmationModal
                content={MESSAGES.ARCHIVE_COUNTRY}
                open={selectedDeleteCountry ? true : false}
                handleClose={() => {
                  setSelectedDeleteCountry(null);
                }}
                performAction={() => {
                  activateDeletedCountry(selectedDeleteCountry!);
                  setSelectedDeleteCountry(null);
                }}
                Id={
                  selectedDeleteCountry!.Id &&
                  (selectedDeleteCountry!.Id as number)
                }
                btnOneText={"CANCEL"}
                btnTwoText={"YES"}
              />
            )}
          </div>
        </Box>
      </div>
    </>
  );
};

export default CountryTable;
