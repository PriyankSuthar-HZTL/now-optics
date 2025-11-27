import dynamic from "next/dynamic";
import Image from "next/image";
import dayjs from "dayjs";
import React, { FunctionComponent, useEffect } from "react";

import ErrorIcon from "@root/assets/Images/icons/error.svg";
import PrintIcon from "@root/assets/Images/icons/printIcon.svg";
import DeleteIcon from "@root/assets/Images/icons/deleteIcon.svg";
import DownloadIcon from "@root/assets/Images/icons/download.svg";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { Order } from "@/types/MyAccount.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { NoteType } from "@/types/notes.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { EmptyScreen } from "@/components/common/myAccountEmptyScreen/EmptyScreen";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { GetQueryParamsType } from "@/types/common.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { archiveNote, deleteNote, getAllNotes } from "@/service/notes.service";
import {
  DATE_TIME_FORMAT,
  LOADING,
  NO_RECORD_FOUND,
} from "@root/host/src/constants/common.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import {
  PatientTableHeader,
  Patient_NOTES_FILTER_VIEW_TYPE,
} from "@/constants/patientNotes.constant";
import {
  AlertColor,
  Button,
  MenuItem,
  Select,
  SelectChangeEvent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  TableSortLabel,
} from "@mui/material";

import AddCommentsModal from "./AddCommentsModal/AddCommentsModal";
import AddNotesModal from "./AddNotesModal/AddNotesModal";
import commonStyle from "../../styles/Patient.module.scss";
import style from "./patientNotes.module.scss";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/patient-permission.constant";
import { getAllMasterLookupByType } from "@root/host/src/service/common.service";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const PatientNotes = (props: { patientId: string }) => {
  const [canDelete, canCreate, canArchive, canView] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.NOTES,
    })
  ) as boolean[];
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const [notes, setNotes] = React.useState<NoteType[]>([]);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [viewNotesOption, setViewNotesOption] = React.useState<number | null>(
    null
  );
  const [viewNotesOptions, setViewNotesOptions] = React.useState<
    { Id: number; Code: string; Description: string }[]
  >([]);
  const [currentNoteId, setCurrentNoteId] = React.useState<number>(0);
  const [currentCategory, setCurrentCategory] = React.useState<string>("");
  const [page, setPage] = React.useState<number>(0);
  const [notesCount, setNotesCount] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [order, setOrder] = React.useState<Order | null>("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("Date");
  const [openAddNotesModal, setOpenAddNotesModal] =
    React.useState<boolean>(false);
  const [openViewNoteCommentsModal, setOpenViewNoteCommentsModal] =
    React.useState<boolean>(false);
  const [openDeleteConfirmationModal, setOpenDeleteConfirmationModal] =
    React.useState<boolean>(false);
  const [openArchiveConfirmationModal, setOpenArchiveConfirmationModal] =
    React.useState<boolean>(false);
  const [filters, setFilter] = React.useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(PatientTableHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const patientId = props?.patientId;

  const { showSnackBar } = useSnackBar();

  const getNotes = async () => {
    const params: GetQueryParamsType = {
      pageNumber: page + 1,
      pageSize: rowsPerPage,
    };

    if (orderBy) {
      const sortDescending = order === "desc";
      params.sortField = orderBy;
      params.sortDescending = sortDescending;
    } else {
      delete params.sortField;
      delete params.sortDescending;
    }

    if (filters) {
      params.filters = filters;
    } else {
      delete params.filters;
    }

    patientId &&
      viewNotesOption &&
      getAllNotes(parseInt(patientId), Number(viewNotesOption), params)
        .then((response) => {
          const data = response?.data?.Result;
          setNotes(data?.Results);
          setPage(data?.CurrentPage - 1);
          setNotesCount(data?.RowCount);
        })
        .catch((error) => {
          showSnackBar(
            error.response
              ? error?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        })
        .finally(() => {
          setLoading(false);
        });
  };

  const getNotesOptions = async () => {
    getAllMasterLookupByType(Patient_NOTES_FILTER_VIEW_TYPE)
      .then((res) => {
        const notesOptions = res?.data?.Result;
        setViewNotesOptions(notesOptions);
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

  useEffect(() => {
    patientId && getNotes();
  }, [patientId, page, rowsPerPage, order, orderBy, filters, viewNotesOption]);

  useEffect(() => {
    setPage(0);
  }, [viewNotesOption]);

  useEffect(() => {
    const activeOption = viewNotesOptions?.find(
      (option: any) => option?.Code === "Active"
    )?.Id;
    setViewNotesOption(activeOption || null);
  }, [viewNotesOptions]);

  useEffect(() => {
    getNotesOptions();
  }, []);

  const openAddNewNoteModal = () => setOpenAddNotesModal(true);

  const openComments = (id: number, category: string) => {
    setCurrentNoteId(id);
    setCurrentCategory(category);
    setOpenViewNoteCommentsModal(true);
  };

  const openDeleteModal = (id: number) => {
    setCurrentNoteId(id);
    setOpenDeleteConfirmationModal(true);
  };

  const openArchiveModal = (id: number) => {
    setCurrentNoteId(id);
    setOpenArchiveConfirmationModal(true);
  };

  const onCloseDeleteModal = () => {
    setOpenDeleteConfirmationModal(false);
  };

  const onCloseArchiveModal = () => {
    setOpenArchiveConfirmationModal(false);
  };

  const onDeleteNote = async (id: number) => {
    deleteNote(id)
      .then((response) => {
        if (response?.status === 200) {
          getNotes();
          onCloseDeleteModal();
          showSnackBar(
            response?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        }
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

  const onArchiveNote = async (id: number) => {
    archiveNote(id, true)
      .then((response) => {
        if (response?.status === 200) {
          getNotes();
          onCloseArchiveModal();
          showSnackBar(
            response?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        }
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

  const currentNote = notes?.find((note) => note?.Id === currentNoteId);

  return (
    <div className={`cardSection ${commonStyle.patientPageContainer}`}>
      <div className={style.pageHeadingSection}>
        <div className={style.pageHeadingItems}>
          <h2 className={"iris_table_heading"}>Notes</h2>
          <div className={style.headingIcon} onClick={getNotes}>
            <IconSVG
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="#7B7E7B"
              name="refresh_button"
            />
          </div>
        </div>
        <div className={style.pageHeadingItems}>
          <Select
            className={style.selectInput}
            onChange={(event: SelectChangeEvent) =>
              setViewNotesOption(Number(event?.target?.value))
            }
            value={viewNotesOption ? viewNotesOption?.toString() : ""}
            defaultValue={
              viewNotesOptions
                ?.find((option) => option?.Code === "Active")
                ?.Id?.toString() || ""
            }
            data-testid={"select-view-notes-option"}
          >
            {viewNotesOptions.map(({ Id, Description }, index) => {
              return (
                <MenuItem
                  className={style.viewNotesOptions}
                  key={index}
                  value={Id}
                  data-testid={`select-view-notes-option-${Id}`}
                >
                  {Description}
                </MenuItem>
              );
            })}
          </Select>
          {canCreate && !isCDC && (
            <Button
              className={style.addButton}
              data-testid={"add-new-note"}
              onClick={openAddNewNoteModal}
            >
              ADD NEW
            </Button>
          )}
        </div>
      </div>
      <div className="iris_table">
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {PatientTableHeader.map((header, index) => (
                  <TableCell key={index} className="tableHeadContent">
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <div
                          data-testid={`sort-click-${header.id}`}
                          onClick={(e) => handleRequestSort(e, header.id)}
                        >
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={orderBy === header?.id ? order! : "asc"}
                          >
                            <span
                              className="tableHeadText"
                              data-testid={`notes-table-${header.id}`}
                            >
                              {header.name}
                            </span>
                          </TableSortLabel>
                        </div>
                      ) : (
                        <span className="tableHeadText">{header.name}</span>
                      )}
                      {header.isFilter ? (
                        <div
                          onClick={(e) =>
                            methods?.handleFilterClick(e, header, index)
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
              {notes?.length > 0 ? (
                notes.map((row, index) => {
                  const isDisabled = !row?.IsActive;
                  return (
                    <TableRow key={index} data-testid={"notes-table-row"}>
                      <TableCell
                        className={`tableRowContent ${
                          isDisabled ? "disabled" : ""
                        }`}
                        data-testid={`notes-datetime-${row?.Id}`}
                      >
                        {dayjs(row.Date).format(DATE_TIME_FORMAT)}
                      </TableCell>
                      <TableCell
                        className={`tableRowContent ${
                          isDisabled ? "disabled" : ""
                        }`}
                        data-testid={`notes-orderNumber-${row?.Id}`}
                      >
                        {row.OrderNumber}
                      </TableCell>
                      <TableCell
                        className={`tableRowContent ${
                          isDisabled ? "disabled" : ""
                        }`}
                        data-testid={`notes-category-${row?.Id}`}
                      >
                        {row.Category}
                      </TableCell>
                      <TableCell
                        className={`tableRowContent ${
                          isDisabled ? "disabled" : ""
                        }`}
                        data-testid={`notes-summary-${row?.Id}`}
                      >
                        {row.Summary}
                      </TableCell>
                      <TableCell
                        className={`tableRowContent ${
                          isDisabled ? "disabled" : ""
                        }`}
                        data-testid={`notes-createdBy-${row?.Id}`}
                      >
                        {row.CreatedBy}
                      </TableCell>
                      <TableCell
                        className={`tableRowContent ${
                          isDisabled ? "disabled" : ""
                        }`}
                        data-testid={`notes-modifiedBy-${row?.Id}`}
                      >
                        {row.ModifiedBy || "-"}
                      </TableCell>
                      <TableCell
                        className={`tableRowContent ${
                          isDisabled ? "disabled" : ""
                        }`}
                      >
                        <div
                          className={`actionIconWrapper ${style.actionIcon}`}
                          data-testid={`notes-table-error-icon-${row?.Id}`}
                        >
                          {row?.IsAlertSet && (
                            <div
                              data-testid={`notes-table-alerts-icon-${row?.Id}`}
                            >
                              <Tooltip title="Alert" arrow>
                                <Image
                                  src={ErrorIcon}
                                  alt="alets"
                                  height={24}
                                  width={24}
                                  className={style.iconStyle}
                                />
                              </Tooltip>
                            </div>
                          )}
                          {canView && row?.IsActive && (
                            <div
                              onClick={() =>
                                openComments(row?.Id, row?.Category)
                              }
                              data-testid={`notes-table-openComments-icon-${row?.Id}`}
                            >
                              <Tooltip title="View Note">
                                <Image
                                  src={PrintIcon}
                                  alt="comments"
                                  height={24}
                                  width={24}
                                  className={style.iconStyle}
                                />
                              </Tooltip>
                            </div>
                          )}
                          {canDelete && row?.IsActive && !isCDC && (
                            <div
                              onClick={() => openDeleteModal(row?.Id)}
                              data-testid={`notes-table-delete-icon-${row?.Id}`}
                            >
                              <Tooltip title="Delete">
                                <Image
                                  src={DeleteIcon}
                                  alt="delete"
                                  height={24}
                                  width={24}
                                  className={style.iconStyle}
                                />
                              </Tooltip>
                            </div>
                          )}
                          {canArchive &&
                            row?.IsActive &&
                            !row?.IsArchived &&
                            !isCDC && (
                              <div
                                onClick={() => openArchiveModal(row?.Id)}
                                data-testid={`notes-table-archive-icon-${row?.Id}`}
                              >
                                <Tooltip title="Complete">
                                  <Image
                                    src={DownloadIcon}
                                    alt="archive"
                                    height={24}
                                    width={24}
                                    className={style.iconStyle}
                                  />
                                </Tooltip>
                              </div>
                            )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : loading ? (
                <EmptyScreen actions={false} message={LOADING} />
              ) : (
                <EmptyScreen actions={false} message={NO_RECORD_FOUND} />
              )}
            </TableBody>
          </Table>
        </TableContainer>
        {notes?.length > 0 && (
          <CustomTablePagination
            dataCount={notesCount}
            page={page}
            setPage={setPage}
            setRowsPerPage={rowsPerPageChange}
            rowsPerPage={rowsPerPage}
          />
        )}
      </div>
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
      {openAddNotesModal && (
        <AddNotesModal
          getNotes={getNotes}
          modalOpen={openAddNotesModal}
          patientId={parseInt(patientId)}
          setModalOpen={setOpenAddNotesModal}
        />
      )}
      {openViewNoteCommentsModal && (
        <AddCommentsModal
          category={currentCategory}
          currentNoteId={currentNoteId}
          modalOpen={openViewNoteCommentsModal}
          setModalOpen={setOpenViewNoteCommentsModal}
          currentNote={currentNote}
        />
      )}
      {openDeleteConfirmationModal && (
        <ConfirmationModal
          open={openDeleteConfirmationModal}
          handleClose={onCloseDeleteModal}
          performAction={onDeleteNote}
          content={
            "Are you sure you want to delete this note? If Yes, you cannot undo this action."
          }
          Id={currentNoteId}
          btnOneText={"CANCEL"}
          btnTwoText={"YES"}
        />
      )}
      {openArchiveConfirmationModal && (
        <ConfirmationModal
          open={openArchiveConfirmationModal}
          handleClose={onCloseArchiveModal}
          performAction={onArchiveNote}
          content={
            "Are you sure you want to archive this note? If Yes, you cannot undo this action."
          }
          Id={currentNoteId}
          btnOneText={"CANCEL"}
          btnTwoText={"YES"}
        />
      )}
    </div>
  );
};

export default PatientNotes;
