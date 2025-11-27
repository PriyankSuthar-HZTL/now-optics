import Image from "next/image";
import dynamic from "next/dynamic";
import React, { FunctionComponent, useState, useEffect, FC } from "react";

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

import style from "../SchedulerNotes.module.scss";

import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  ACTION_TOOLTIP_LABEL,
} from "@root/host/src/constants/common.constants";

import { Order } from "@/types/BaseInput.types";

import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { SchedulerNotesCayegoryDTO } from "@/types/scheduler.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

import {
  ActivateSchedulerNotesCategory,
  DeleteSchedulerNoteCategory,
  GetAllSchedulerNotesCategory,
} from "@/service/scheduler.service";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { MESSAGES } from "@/constants/scheduler.constant";
import AddCategory from "../../add-new/schedulerStore/Categories";
import useNonInitialEffect from "@root/host/src/hooks/useNonInitialEffect";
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

const BackdropLoader = dynamic(() => import("Host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as FunctionComponent<LoadingScreenPropsDTO>;

type Props = {
  tab: string;
  tabHeader: any;
  permission: {
    schedulerNotesCategorySave: boolean;
    schedulerNotesCategoryDelete: boolean;
    schedulerNotesCategoryUpdate: boolean;
    schedulerNotesCategoryActivate: boolean;
  };
};

const CategoriesTable: FC<Props> = ({ tab, tabHeader, permission }) => {
  const isLoading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const [filters, setFilters] = useState("");
  const [order, setOrder] = useState<Order>("desc");
  const [page, setPage] = useState<number>(0);
  const [orderBy, setOrderBy] = useState<string>("Id");
  const [modalOpen, setModalOpen] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [schedulerNotesCategoty, setSchedulerNotesCategoty] = useState<
    SchedulerNotesCayegoryDTO[]
  >([]);
  const [editFormData, setEditFormData] =
    useState<SchedulerNotesCayegoryDTO | null>(null);
  const [deleteSchedulerNotesCategory, setDeleteSchedulerNotesCategory] =
    useState(false);
  const [
    selectedDeleteSchedulerNotesCategory,
    setSelectedDeleteSchedulerNotesCategory,
  ] = useState<SchedulerNotesCayegoryDTO | null>(null);
  const [selectedSchedulerNotesCategory, setSelectedSchedulerNotesCategory] =
    useState<SchedulerNotesCayegoryDTO | null>(null);
  const [
    viewDeactivatedSchedulerNotesCategory,
    setViewDeactivatedSchedulerNotesCategory,
  ] = useState<boolean>(false);
  const [
    deactivatedSchedulerNotesCategory,
    setDeactivatedSchedulerNotesCategory,
  ] = useState<boolean>(false);
  const [totalSchedulerNotesCategory, setTotalSchedulerNotesCategory] =
    useState<number>(0);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);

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

  const handleViewDeactivatedCategory = () => {
    setViewDeactivatedSchedulerNotesCategory(
      !viewDeactivatedSchedulerNotesCategory
    );
  };

  const getCategoryTableData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetAllSchedulerNotesCategory(
      viewDeactivatedSchedulerNotesCategory,
      filters || "",
      params
    )
      .then((res) => {
        const data = res?.data?.Result;
        setSchedulerNotesCategoty(data?.Results);
        setTotalSchedulerNotesCategory(Number(data?.RowCount));
        setDeactivatedSchedulerNotesCategory(
          viewDeactivatedSchedulerNotesCategory
        );
        setReloadButtonDisabled(false);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setDeactivatedSchedulerNotesCategory(false);
        setReloadButtonDisabled(false);
      });
  };

  useEffect(() => {
    getCategoryTableData();
  }, [page, rowsPerPage, order, orderBy, filters]);

  useNonInitialEffect(() => {
    if (filters) {
      methods.reset();
    } else {
      if (page === 0) {
        getCategoryTableData();
      } else {
        setPage(0);
      }
    }
  }, [viewDeactivatedSchedulerNotesCategory]);

  const handleDelete = (data: SchedulerNotesCayegoryDTO) => {
    DeleteSchedulerNoteCategory(data.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getCategoryTableData();
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const activateDeletedSchedulerNotes = (data: SchedulerNotesCayegoryDTO) => {
    ActivateSchedulerNotesCategory(data.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setViewDeactivatedSchedulerNotesCategory(false);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const openEditSchedulerNotesCategoryModal = (
    categoryData: SchedulerNotesCayegoryDTO
  ) => {
    setEditFormData(categoryData);
    setModalOpen(true);
  };
  /**
   * hide or un hide action column based on permission
   * @returns
   */
  const showActionColumn = () => {
    if (
      (permission.schedulerNotesCategoryDelete ||
        permission.schedulerNotesCategoryUpdate) &&
      !deactivatedSchedulerNotesCategory
    ) {
      return true;
    } else if (
      deactivatedSchedulerNotesCategory &&
      permission.schedulerNotesCategoryActivate
    ) {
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
      <BackdropLoader openLoader={isLoading} />
      <div>
        <Box className={style.storeHeader}>
          <Box className={style.headerLeft}>
            <Typography className="iris_table_heading">{tab}</Typography>
            <Button
              className={`${style.reloadButton} reloadButton`}
              disabled={reloadButtonDisabled}
              data-testid="reload-button"
              onClick={() => {
                if (filters) {
                  methods.reset();
                } else {
                  getCategoryTableData();
                }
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
          </Box>
          <Box className={style.headerRight}>
            {permission.schedulerNotesCategoryActivate && (
              <FormControlLabel
                className={style.checkBoxLabel}
                control={
                  <Checkbox
                    className={style.checkBox}
                    //data-testid="view-deactivated-users-checkbox"
                    checked={viewDeactivatedSchedulerNotesCategory}
                    value={viewDeactivatedSchedulerNotesCategory}
                    onChange={handleViewDeactivatedCategory}
                  />
                }
                label={
                  <span className={style.checkBoxLabelText}>
                    View Deactivated
                  </span>
                }
              />
            )}
            {permission.schedulerNotesCategorySave && (
              <Button
                className={style.addButton}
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
                                    deactivatedSchedulerNotesCategory
                                      ? "Reactivate"
                                      : header.name}
                                  </span>
                                </TableSortLabel>
                              </div>
                            ) : (
                              <span className="tableHeadText">
                                {header.name === "Action" &&
                                deactivatedSchedulerNotesCategory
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
                  {schedulerNotesCategoty.map((row, index) => {
                    return (
                      <TableRow key={index}>
                        <TableCell className="tableRowContent">
                          {row.Name}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.BackgroundColor}
                        </TableCell>
                        {showActionColumn() && (
                          <TableCell className="tableRowContent">
                            {!deactivatedSchedulerNotesCategory ? (
                              <div
                                className="actionIconWrapper"
                                style={{ alignItems: "center" }}
                              >
                                {permission.schedulerNotesCategoryUpdate && (
                                  <Tooltip title="Edit" arrow>
                                    <IconButton
                                      onClick={() =>
                                        openEditSchedulerNotesCategoryModal(row)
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
                                {permission.schedulerNotesCategoryDelete && (
                                  <Tooltip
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
                                          setDeleteSchedulerNotesCategory(true);
                                          setSelectedSchedulerNotesCategory(
                                            row
                                          );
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
                                        defaultChecked
                                        size="small"
                                        checked={
                                          selectedDeleteSchedulerNotesCategory?.Id ===
                                          row.Id
                                        }
                                        onChange={(event) =>
                                          setSelectedDeleteSchedulerNotesCategory(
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
                    );
                  })}
                  {schedulerNotesCategoty.length === 0 && isLoading && (
                    <LoadingScreen screenType={LOADING} />
                  )}
                  {!isLoading && schedulerNotesCategoty.length === 0 ? (
                    <LoadingScreen screenType={NO_RECORD_FOUND} />
                  ) : null}
                </TableBody>
              </Table>
            </TableContainer>
            <CustomTablePagination
              dataCount={totalSchedulerNotesCategory}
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
              preventBackdropClick={true}
              modalInner={
                <AddCategory
                  setModalOpen={setModalOpen}
                  handleCloseModal={(reload) => {
                    setModalOpen(false);
                    setEditFormData(null);
                    if (reload) {
                      getCategoryTableData();
                    }
                  }}
                  categoryDetails={editFormData}
                  editMode={editFormData ? true : false}
                />
              }
              cstmStyle={"appointmentTypesModal"}
            />
            {deleteSchedulerNotesCategory && (
              <ConfirmationModal
                content={MESSAGES.DELETE_SCHEDULER_NOTES_CATEGORY}
                open={deleteSchedulerNotesCategory}
                handleClose={() => {
                  setDeleteSchedulerNotesCategory(false);
                  setSelectedDeleteSchedulerNotesCategory(null);
                }}
                performAction={() => {
                  handleDelete(selectedSchedulerNotesCategory!);
                  setDeleteSchedulerNotesCategory(false);
                  setSelectedSchedulerNotesCategory(null);
                }}
                Id={
                  selectedSchedulerNotesCategory!.Id &&
                  (selectedSchedulerNotesCategory!.Id as number)
                }
                btnOneText="CANCEL"
                btnTwoText="DELETE"
              />
            )}
            {selectedDeleteSchedulerNotesCategory && (
              <ConfirmationModal
                content={MESSAGES.ARCHIVE_SCHEDULER_NOTES_CATEGORY}
                open={selectedDeleteSchedulerNotesCategory ? true : false}
                handleClose={() => {
                  setSelectedDeleteSchedulerNotesCategory(null);
                }}
                performAction={() => {
                  activateDeletedSchedulerNotes(
                    selectedDeleteSchedulerNotesCategory!
                  );
                  setSelectedDeleteSchedulerNotesCategory(null);
                }}
                Id={
                  selectedDeleteSchedulerNotesCategory!.Id &&
                  (selectedDeleteSchedulerNotesCategory!.Id as number)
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

export default CategoriesTable;
