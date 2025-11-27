import {
  AlertColor,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormGroup,
  IconButton,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
  TableSortLabel,
} from "@mui/material";
import dynamic from "next/dynamic";
import Image from "next/image";
import React, { FC, FunctionComponent, useEffect, useState } from "react";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import DeleteIcon from "@root/assets/Images/icons/delete.svg";
import EditIcon from "@root/assets/Images/icons/editIcon.svg";
import style from "../MasterSetup.module.scss";
import { Order } from "@/types/BaseInput.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { MESSAGES } from "@/constants/master-setup.constant";
import { CityGridDTO } from "@/types/masterSetup.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  ACTION_TOOLTIP_LABEL,
} from "@root/host/src/constants/common.constants";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { TableHeaderDTO } from "@/types/scheduler.types";
import { AxiosError } from "axios";
import AddCityModal from "../add-new/city/AddCityModal";
import {
  activateCity,
  deleteCityById,
  getCityDetailsByCityId,
  getCityGrid,
} from "@/service/city.service";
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
}) as FunctionComponent<LoadingScreenPropsDTO>;

const BackdropLoader = dynamic(() => import("Host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const CityTable: FC<{ tab: string; tableHeader: TableHeaderDTO[] }> = ({
  tab,
  tableHeader,
}) => {
  const [canSave, canActivate, canRemove, canUpdate] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.MASTER_SETUP.CITY,
    })
  ) as boolean[];
  const loading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const [filters, setFilters] = useState("");
  const [order, setOrder] = useState<Order>("desc");
  const [page, setPage] = useState<number>(0);
  const [orderBy, setOrderBy] = useState<string>("Id");
  const [modalOpen, setModalOpen] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [city, setCity] = useState<CityGridDTO[]>([]);
  const [showDeleteCityModal, setShowDeleteCityModal] = useState(false);
  const [showActivateCityModal, setShowActivateCityModal] = useState(false);
  const [activateCityId, setActivateCityId] = useState(0);
  const [selectedCityId, setSelectedCityId] = useState(0);
  const [viewDeactivatedCities, setViewDeactivatedCities] =
    useState<boolean>(false);
  const [deactivatedCities, setDeactivatedCities] = useState<boolean>(false);
  const [totalCityCount, setTotalCityCount] = useState<number>(0);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [editFormData, setEditFormData] = useState<CityGridDTO | null>(null);

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(tableHeader, (filterText) => {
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

  const handleViewDeactivatedCities = () => {
    setViewDeactivatedCities(!viewDeactivatedCities);
  };

  const getCityTableData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getCityGrid(viewDeactivatedCities, filters || "", params)
      .then((res) => {
        const data = res?.data?.Result;
        setCity(data?.Results);
        setTotalCityCount(Number(data?.RowCount));
        setDeactivatedCities(viewDeactivatedCities);
        setReloadButtonDisabled(false);
      })
      .catch((err) => {
        const errorMessage = (err as AxiosError).message
          ? (err as AxiosError).message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        setDeactivatedCities(false);
      });
  };

  useEffect(() => {
    getCityTableData();
  }, [viewDeactivatedCities, page, rowsPerPage, order, orderBy, filters]);

  const handleDelete = () => {
    deleteCityById(selectedCityId)
      .then((resp: any) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getCityTableData();
      })
      .catch((error) => {
        const errorMessage = error?.response?.data?.Error?.Description;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const activateDeletedCity = () => {
    activateCity(activateCityId)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setActivateCityId(0);
        setViewDeactivatedCities(false);
        setShowActivateCityModal(false);
      })
      .catch((error) => {
        const errorMessage = error?.response?.data?.Error?.Description;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const openEditCityModal = async (data: CityGridDTO) => {
    if (data) {
      try {
        const response = await getCityDetailsByCityId(data.Id);
        const cityDetails = response?.data?.Result;
        setEditFormData(cityDetails);
      } catch (error: any) {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      }
    }
    setModalOpen(true);
  };

  /**
   * hide or un hide action column based on permission
   * @returns
   */
  const showActionColumn = () => {
    if ((canRemove || canUpdate) && !deactivatedCities) {
      return true;
    } else if (deactivatedCities && canActivate) {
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
    return tableHeader.filter((header: any) => {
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
                  getCityTableData();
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
                className={style.viewDeactivatedCountyCheckBoxLabel}
                control={
                  <Checkbox
                    className={style.viewDeactivatedCountyCheckBox}
                    checked={viewDeactivatedCities}
                    value={viewDeactivatedCities}
                    onChange={handleViewDeactivatedCities}
                  />
                }
                label={
                  <span
                    className={style.viewDeactivatedCountyCheckBoxLabelText}
                  >
                    View Deactivated
                  </span>
                }
              />
            )}
            {canSave && (
              <Button
                className={style.addButton}
                data-testid="add-city-modal-open-button"
                onClick={() => {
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
                    {headers().map((header, index) => {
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
                                >
                                  <span className="tableHeadText">
                                    {header.name === "Action" &&
                                    deactivatedCities
                                      ? "Reactivate"
                                      : header.name}
                                  </span>
                                </TableSortLabel>
                              </div>
                            ) : (
                              <span className="tableHeadText">
                                {header.name === "Action" && deactivatedCities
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
                  {city.map((row, index) => {
                    return (
                      <TableRow key={index}>
                        <TableCell className="tableRowContent">
                          {row.Name}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.County}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.State}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.Country}
                        </TableCell>
                        {showActionColumn() && (
                          <TableCell className="tableRowContent">
                            {!deactivatedCities ? (
                              <div
                                style={{
                                  justifyContent: "start",
                                  gap: "10px",
                                }}
                                className="actionIconWrapper"
                              >
                                {canUpdate && (
                                  <Tooltip
                                    style={{ paddingLeft: "0px" }}
                                    title="Edit"
                                    arrow
                                  >
                                    <IconButton
                                      onClick={() => openEditCityModal(row)}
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
                                    style={{ paddingLeft: "0px" }}
                                    title={`${ACTION_TOOLTIP_LABEL.DEACTIVATE}`}
                                    arrow
                                  >
                                    <IconButton>
                                      <Image
                                        height={20}
                                        width={20}
                                        src={DeleteIcon}
                                        alt="delete-icon"
                                        onClick={() => {
                                          setShowDeleteCityModal(true);
                                          setSelectedCityId(row.Id);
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
                                        checked={row.Id === activateCityId}
                                        onChange={(event: any) => {
                                          setActivateCityId(row.Id);
                                          setShowActivateCityModal(true);
                                        }}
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
                    );
                  })}
                  {city.length === 0 && loading && (
                    <LoadingScreen screenType={LOADING} />
                  )}
                  {!loading && city.length === 0 ? (
                    <LoadingScreen screenType={NO_RECORD_FOUND} />
                  ) : null}
                </TableBody>
              </Table>
            </TableContainer>
            <CustomTablePagination
              dataCount={totalCityCount}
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
                setEditFormData(null);
              }}
              modalInner={
                <AddCityModal
                  formData={editFormData!}
                  editMode={editFormData ? true : false}
                  handleCloseModal={(reload) => {
                    setModalOpen(false);
                    setEditFormData(null);
                    if (reload) {
                      getCityTableData();
                    }
                  }}
                />
              }
              cstmStyle={"addAndEditModal"}
            />
            {
              <ConfirmationModal
                content={MESSAGES.DELETE_CITY}
                open={showDeleteCityModal}
                handleClose={() => {
                  setShowDeleteCityModal(false);
                  setSelectedCityId(0);
                }}
                performAction={() => {
                  handleDelete();
                  setShowDeleteCityModal(false);
                  setSelectedCityId(0);
                }}
                Id={selectedCityId}
                btnOneText="CANCEL"
                btnTwoText="DELETE"
              />
            }
            {
              <ConfirmationModal
                content={MESSAGES.ACTIVATE_CITY}
                open={showActivateCityModal}
                handleClose={() => {
                  setActivateCityId(0);
                  setShowActivateCityModal(false);
                }}
                performAction={() => {
                  activateDeletedCity();
                }}
                Id={activateCityId}
                btnOneText={"CANCEL"}
                btnTwoText={"YES"}
              />
            }
          </div>
        </Box>
      </div>
    </>
  );
};

export default CityTable;
