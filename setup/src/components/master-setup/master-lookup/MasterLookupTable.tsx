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
import { MasterLookupDTO } from "@/types/masterSetup.types";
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
import {
  activateMasterLookup,
  deleteMasterLookupById,
  getMasterLookupGrid,
} from "@/service/masterlookup.service";
import AddMasterLookupModal from "./AddMasterLookupModal/AddMasterLookupModal";
import EditMasterLookupModal from "./EditMasterLookupModal/EditMasterLookupModal";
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

const MasterLookupTable: FC<{ tab: string; tableHeader: TableHeaderDTO[] }> = ({
  tab,
  tableHeader,
}) => {
  const [canSave, canActivate, canRemove, canUpdate] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.MASTER_SETUP.MASTER_LOOKUP,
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
  const [masterLookup, setMasterLookup] = useState<MasterLookupDTO[]>([]);
  const [showEditMasterLookupModal, setShowEditMasterLookupModal] =
    useState(false);
  const [showDeleteMasterLookupModal, setShowDeleteMasterLookupModal] =
    useState(false);
  const [showActivateMasterLookupModal, setShowActivateMasterLookupModal] =
    useState(false);
  const [selectedMasterLookupId, setSelectedMasterLookupId] = useState(0);
  const [viewDeactivatedMasterLookups, setViewDeactivatedMasterLookups] =
    useState<boolean>(false);
  const [deactivatedMasterLookups, setDeactivatedMasterLookups] =
    useState<boolean>(false);
  const [totalMasterLookupCount, setTotalMasterLookupCount] =
    useState<number>(0);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);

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

  const handleViewDeactivatedMasterLookups = () => {
    setViewDeactivatedMasterLookups(!viewDeactivatedMasterLookups);
  };

  const getMasterLookupTableData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);

    getMasterLookupGrid(viewDeactivatedMasterLookups, filters || "", params)
      .then((res) => {
        const data = res?.data?.Result;
        setMasterLookup(data?.Results);
        setTotalMasterLookupCount(Number(data?.RowCount));
        setDeactivatedMasterLookups(viewDeactivatedMasterLookups);
        setReloadButtonDisabled(false);
      })
      .catch((err) => {
        const errorMessage = (err as AxiosError).message
          ? (err as AxiosError).message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        setDeactivatedMasterLookups(false);
      });
  };

  useEffect(() => {
    getMasterLookupTableData();
  }, [
    viewDeactivatedMasterLookups,
    page,
    rowsPerPage,
    order,
    orderBy,
    filters,
  ]);

  const handleDelete = () => {
    deleteMasterLookupById(selectedMasterLookupId)
      .then((resp: any) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getMasterLookupTableData();
      })
      .catch((err: any) => {
        const message =
          err && err.message
            ? err.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const activateDeletedMasterLookup = () => {
    activateMasterLookup(selectedMasterLookupId)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setSelectedMasterLookupId(0);
        setViewDeactivatedMasterLookups(false);
        setShowActivateMasterLookupModal(false);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const openEditMasterLookupModal = (id: number) => {
    setSelectedMasterLookupId(id);
    setShowEditMasterLookupModal(true);
  };

  /**
   * hide or un hide action column based on permission
   * @returns
   */
  const showActionColumn = () => {
    if ((canRemove || canUpdate) && !deactivatedMasterLookups) {
      return true;
    } else if (deactivatedMasterLookups && canActivate) {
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
                  getMasterLookupTableData();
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
                    checked={viewDeactivatedMasterLookups}
                    value={viewDeactivatedMasterLookups}
                    onChange={handleViewDeactivatedMasterLookups}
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
                                    deactivatedMasterLookups
                                      ? "Reactivate"
                                      : header.name}
                                  </span>
                                </TableSortLabel>
                              </div>
                            ) : (
                              <span className="tableHeadText">
                                {header.name === "Action" &&
                                deactivatedMasterLookups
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
                  {masterLookup.map((row, index) => {
                    return (
                      <TableRow key={index}>
                        <TableCell className="tableRowContent">
                          {row.Code}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.MasterLookUpType}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.Description}
                        </TableCell>
                        {showActionColumn() && (
                          <TableCell className="tableRowContent">
                            {!deactivatedMasterLookups
                              ? row.IsEditableFromUI && (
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
                                          onClick={() =>
                                            openEditMasterLookupModal(row.Id)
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
                                              setShowDeleteMasterLookupModal(
                                                true
                                              );
                                              setSelectedMasterLookupId(row.Id);
                                            }}
                                          />
                                        </IconButton>
                                      </Tooltip>
                                    )}
                                  </div>
                                )
                              : row.IsEditableFromUI && (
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
                                              row.Id === selectedMasterLookupId
                                            }
                                            onChange={(event: any) => {
                                              setSelectedMasterLookupId(row.Id);
                                              setShowActivateMasterLookupModal(
                                                true
                                              );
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
                  {masterLookup.length === 0 && loading && (
                    <LoadingScreen screenType={LOADING} />
                  )}
                  {!loading && masterLookup.length === 0 ? (
                    <LoadingScreen screenType={NO_RECORD_FOUND} />
                  ) : null}
                </TableBody>
              </Table>
            </TableContainer>
            <CustomTablePagination
              dataCount={totalMasterLookupCount}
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
                <AddMasterLookupModal
                  handleCloseModal={(reload) => {
                    setModalOpen(false);
                    if (reload) {
                      getMasterLookupTableData();
                    }
                  }}
                />
              }
              cstmStyle={"addAndEditModal"}
            />
            <PrimaryModal
              modalOpen={showEditMasterLookupModal}
              setModalOpen={() => {
                setShowEditMasterLookupModal(false);
              }}
              modalInner={
                <EditMasterLookupModal
                  selectedMasterLookupId={selectedMasterLookupId}
                  handleCloseModal={(reload) => {
                    setShowEditMasterLookupModal(false);
                    if (reload) {
                      getMasterLookupTableData();
                    }
                  }}
                />
              }
              cstmStyle={"addAndEditModal"}
            />
            {
              <ConfirmationModal
                content={MESSAGES.DELETE_MASTER_LOOKUP}
                open={showDeleteMasterLookupModal}
                handleClose={() => {
                  setShowDeleteMasterLookupModal(false);
                  setSelectedMasterLookupId(0);
                }}
                performAction={() => {
                  handleDelete();
                  setShowDeleteMasterLookupModal(false);
                  setSelectedMasterLookupId(0);
                }}
                Id={selectedMasterLookupId}
                btnOneText="CANCEL"
                btnTwoText="DELETE"
              />
            }
            {
              <ConfirmationModal
                content={MESSAGES.ACTIVATE_MASTER_LOOKUP}
                open={showActivateMasterLookupModal}
                handleClose={() => {
                  setSelectedMasterLookupId(0);
                  setShowActivateMasterLookupModal(false);
                }}
                performAction={() => {
                  activateDeletedMasterLookup();
                }}
                Id={selectedMasterLookupId}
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

export default MasterLookupTable;
