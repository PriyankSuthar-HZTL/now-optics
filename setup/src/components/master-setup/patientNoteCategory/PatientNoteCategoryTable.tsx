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

import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import style from "../MasterSetup.module.scss";
import {
  GetAllPatientNoteCategory,
  DeletePatientNoteCategory,
  ActivatePatientNoteCategory,
  GetPatientNoteCategoryById,
} from "@/service/masterSetup.service";
import {
  PatientNoteCategoryDTO,
  PatientNoteCategoryFormDTO,
} from "@/types/masterSetup.types";
import AddPatientNotCategory from "../add-new/patientNoteCategory/AddPatientNoteCategory";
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

const PatientNoteCategoryTable: FC<{ tab: string; tabHeader: any }> = ({
  tab,
  tabHeader,
}) => {
  const [canSave, canActivate, canRemove, canUpdate] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.MASTER_SETUP.PATIENT_NOTE_CATEGORY,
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

  const [patientNoteCategoryTable, setPatientNoteCategoryTable] = useState<
    PatientNoteCategoryDTO[]
  >([]);
  const [editFormData, setEditFormData] =
    useState<PatientNoteCategoryFormDTO | null>(null);

  const [deletePatientNoteCategory, setDeletePatientNoteCategory] =
    useState(false);
  const [
    selectedDeletePatientNoteCategory,
    setSelectedDeletePatientNoteCategory,
  ] = useState<PatientNoteCategoryDTO | null>(null);
  const [selectedPatientNoteCategory, setSelectedPatientNoteCategory] =
    useState<PatientNoteCategoryDTO | null>(null);
  const [
    viewDeactivatedPatientNoteCategory,
    setViewDeactivatedPatientNoteCategory,
  ] = useState<boolean>(false);
  const [deactivatedPatientNoteCategory, setDeactivatedPatientNoteCategory] =
    useState<boolean>(false);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);

  const [totalPatientNoteCategoryCount, setTotalPatientNoteCategoryCount] =
    useState<number>(0);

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

  const handleViewDeactivatedPatientNoteCategory = () => {
    setViewDeactivatedPatientNoteCategory(!viewDeactivatedPatientNoteCategory);
  };

  const getPatientNoteCategoryTableData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetAllPatientNoteCategory(
      viewDeactivatedPatientNoteCategory,
      filters || "",
      params
    )
      .then((res) => {
        const data = res?.data?.Result;
        setPatientNoteCategoryTable(data?.Results);
        setTotalPatientNoteCategoryCount(Number(data?.RowCount));
        setDeactivatedPatientNoteCategory(viewDeactivatedPatientNoteCategory);
        setReloadButtonDisabled(false);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setDeactivatedPatientNoteCategory(false);
      });
  };

  useEffect(() => {
    getPatientNoteCategoryTableData();
  }, [
    viewDeactivatedPatientNoteCategory,
    page,
    rowsPerPage,
    order,
    orderBy,
    filters,
  ]);

  useNonInitialEffect(() => {
    if (filters) {
      methods.reset();
    } else {
      if (page === 0) {
        getPatientNoteCategoryTableData();
      } else {
        setPage(0);
      }
    }
  }, [viewDeactivatedPatientNoteCategory]);

  // Delete
  const handleDelete = (data: PatientNoteCategoryDTO) => {
    DeletePatientNoteCategory(data.Id)
      .then((resp) => {
        const data = resp?.data;

        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getPatientNoteCategoryTableData();
      })
      .catch((error) => {
        const errorMessage = error?.response?.data?.Error?.Description;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  // Active
  const activateDeletedPatientNoteCategory = (data: PatientNoteCategoryDTO) => {
    ActivatePatientNoteCategory(data.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setViewDeactivatedPatientNoteCategory(false);
      })
      .catch((error) => {
        const errorMessage = error?.response?.data?.Error?.Description;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  // openEditCountryModal
  const openEditPatientNoteCategoryModal = (
    // country: CountryDTO
    patientNoteCategory: PatientNoteCategoryDTO
  ) => {
    GetPatientNoteCategoryById(patientNoteCategory.Id)
      .then((resp) => {
        const data = resp?.data;
        const patientNoteCategoryDetails = data?.Result;

        setSelectedPatientNoteCategory(patientNoteCategoryDetails);
        setEditFormData({
          id: patientNoteCategoryDetails.Id,
          name: patientNoteCategoryDetails.Name,
          setAlert: patientNoteCategoryDetails.SetAlert,
          autoArchiveAfterOrder:
            patientNoteCategoryDetails.AutoArchiveAfterOrder,
          archiveAutomatically: patientNoteCategoryDetails.ArchiveAutomatically,
          createdAutomatically: patientNoteCategoryDetails.CreatedAutomatically,
          archiveManually: patientNoteCategoryDetails.ArchiveManually,
          autoArchiveAfterOrderDispensed:
            patientNoteCategoryDetails.AutoArchiveAfterOrderDispensed,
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
    getPatientNoteCategoryTableData();
  };

  const resetEditFormData = () => {
    setEditFormData(null);
  };

  /**
   * hide or un hide action column based on permission
   * @returns
   */
  const showActionColumn = () => {
    if ((canRemove || canUpdate) && !deactivatedPatientNoteCategory) {
      return true;
    } else if (deactivatedPatientNoteCategory && canActivate) {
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
                    checked={viewDeactivatedPatientNoteCategory}
                    value={viewDeactivatedPatientNoteCategory}
                    onChange={handleViewDeactivatedPatientNoteCategory}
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
                  resetEditFormData;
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
                                >
                                  <span className="tableHeadText">
                                    {header.name === "Action" &&
                                    deactivatedPatientNoteCategory
                                      ? "Reactivate"
                                      : header.name}
                                  </span>
                                </TableSortLabel>
                              </div>
                            ) : (
                              <span className="tableHeadText">
                                {header.name === "Action" &&
                                deactivatedPatientNoteCategory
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
                  {patientNoteCategoryTable.map((row, index) => {
                    return (
                      <>
                        <TableRow key={index}>
                          <TableCell className="tableRowContent">
                            {row?.Name}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.SetAlert == true ? "Yes" : "No"}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.AutoArchiveAfterOrder == true ? "Yes" : "No"}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.ArchiveAutomatically == true ? "Yes" : "No"}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.CreatedAutomatically == true ? "Yes" : "No"}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.ArchiveManually == true ? "Yes" : "No"}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.AutoArchiveAfterOrderDispensed == true
                              ? "Yes"
                              : "No"}
                          </TableCell>
                          {showActionColumn() && (
                            <TableCell className="tableRowContent">
                              {!deactivatedPatientNoteCategory ? (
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
                                          openEditPatientNoteCategoryModal(row)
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
                                            setDeletePatientNoteCategory(true);
                                            setSelectedPatientNoteCategory(row);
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
                                            selectedDeletePatientNoteCategory?.Id ===
                                            row.Id
                                          }
                                          onChange={(event) =>
                                            setSelectedDeletePatientNoteCategory(
                                              row
                                            )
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
                  {patientNoteCategoryTable.length === 0 && loading && (
                    <LoadingScreen screenType={LOADING} />
                  )}
                  {!loading && patientNoteCategoryTable.length === 0 ? (
                    <LoadingScreen screenType={NO_RECORD_FOUND} />
                  ) : null}
                </TableBody>
              </Table>
            </TableContainer>
            <CustomTablePagination
              dataCount={totalPatientNoteCategoryCount}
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
                <AddPatientNotCategory
                  setModalOpen={setModalOpen}
                  formData={editFormData!}
                  patientNoteCategoryDetails={selectedPatientNoteCategory}
                  editMode={editFormData ? true : false}
                  handleCloseModal={(reload) => {
                    setModalOpen(false);
                    setEditFormData(null);
                    setSelectedPatientNoteCategory(null);
                    if (reload) {
                      getPatientNoteCategoryTableData();
                    }
                  }}
                />
              }
              cstmStyle={"addAndEditCountyModal"}
            />

            {deletePatientNoteCategory && (
              <ConfirmationModal
                content={MESSAGES.DELETE_PATIENT_NOTE_CATEGORY}
                open={deletePatientNoteCategory}
                handleClose={() => {
                  setDeletePatientNoteCategory(false);
                  setSelectedDeletePatientNoteCategory(null);
                }}
                performAction={() => {
                  handleDelete(selectedPatientNoteCategory!);
                  setDeletePatientNoteCategory(false);
                  setSelectedPatientNoteCategory(null);
                }}
                Id={
                  selectedPatientNoteCategory!.Id &&
                  (selectedPatientNoteCategory!.Id as number)
                }
                btnOneText="CANCEL"
                btnTwoText="DELETE"
              />
            )}
            {selectedDeletePatientNoteCategory && (
              <ConfirmationModal
                content={MESSAGES.ACTIVATE_PATIENT_NOTE_CATEGORY}
                open={selectedDeletePatientNoteCategory ? true : false}
                handleClose={() => {
                  setSelectedDeletePatientNoteCategory(null);
                }}
                performAction={() => {
                  activateDeletedPatientNoteCategory(
                    selectedDeletePatientNoteCategory!
                  );
                  setSelectedDeletePatientNoteCategory(null);
                }}
                Id={
                  selectedDeletePatientNoteCategory!.Id &&
                  (selectedDeletePatientNoteCategory!.Id as number)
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

export default PatientNoteCategoryTable;
