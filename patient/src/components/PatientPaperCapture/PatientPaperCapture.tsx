import dayjs from "dayjs";
import Image from "next/image";
import dynamic from "next/dynamic";
import React, { FunctionComponent, useEffect } from "react";

import EditIcon from "@root/assets/Images/icons/editIcon.svg";
import PrintIcon from "@root/assets/Images/icons/printIcon.svg";
import DeleteIcon from "@root/assets/Images/icons/deleteIcon.svg";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { Order } from "@/types/MyAccount.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { PaperCaptureType } from "@root/host/src/types/paperCapture.types";
import { PatientTableHeader } from "@/constants/patientPaperCapture.constants";
import { GetQueryParamsType } from "@/types/common.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import {
  deletePaperCapture,
  getPaperCapture,
} from "@/service/paperCapture.service";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import {
  DATE_FORMAT,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  LOADING,
} from "@root/host/src/constants/common.constants";
import {
  AlertColor,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  TableSortLabel,
} from "@mui/material";

import PaperCaptureUploadModal from "../common/paperCaptureUploadModal/PaperCaptureUploadModal";
import PaperCaptureModal from "./PaperCaptureModal/PaperCaptureModal";
import commonStyle from "../../styles/Patient.module.scss";
import style from "./patientPaperCapture.module.scss";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/patient-permission.constant";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const PatientPaperCapture = (props: { patientId: string }) => {
  const [canAdd, canDelete, canView, canUpdate] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.PAPER_CAPTURE,
    })
  ) as boolean[];
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const [papers, setPapers] = React.useState<PaperCaptureType[]>([]);
  const loading = useAxiosLoader();
  const [page, setPage] = React.useState<number>(0);
  const [papersCount, setPapersCount] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [order, setOrder] = React.useState<Order | null>("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("UploadedOn");
  const [modalOpen, setModalOpen] = React.useState<{
    id: null | string;
  }>({ id: null });
  const [openDeleteConfirmationModal, setOpenDeleteConfirmationModal] =
    React.useState<boolean>(false);
  const [currentPaperCaptureId, setCurrentPaperCaptureId] =
    React.useState<string>("");
  const [isModalEditible, setIsModalEditible] = React.useState<boolean>(false);
  const [openPaperCaptureUploadModal, setOpenPaperCaptureUploadModal] =
    React.useState(false);
  const [filters, setFilter] = React.useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(PatientTableHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const { showSnackBar } = useSnackBar();

  const patientId = props?.patientId;

  const getPapers = async () => {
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

    getPaperCapture(parseInt(patientId), params)
      .then((response) => {
        if (response?.status === 200) {
          const data = response?.data?.Result;
          setPapers(data?.Results);
          setPapersCount(data?.RowCount);
        }
      })
      .catch((error) => {
        setPapers([]);
        setPage(0);
        setPapersCount(0);
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    patientId && getPapers();
  }, [patientId, page, order, orderBy, rowsPerPage, filters]);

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

  const handleViewIconClick = (id: string, isEditible: boolean) => {
    setModalOpen({ id: id });
    setIsModalEditible(isEditible);
  };

  const onDeletePaperCapture = (id: number) => {
    deletePaperCapture(parseInt(patientId), id)
      .then((response) => {
        if (response?.status === 200) {
          getPapers();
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

  const openDeleteModal = (id: string) => {
    setCurrentPaperCaptureId(id);
    setOpenDeleteConfirmationModal(true);
  };

  const onCloseDeleteModal = () => {
    setOpenDeleteConfirmationModal(false);
  };

  const onUploadPaperCaptureModal = () => {
    setOpenPaperCaptureUploadModal(true);
  };

  /**
   * Filter table header based on permission
   * @returns
   */
  const headers = () => {
    return PatientTableHeader.filter((header: any) => {
      if (header.id !== "Action") {
        return header;
      } else if (header.id === "Action" && showActionColumn()) {
        return header;
      }
    });
  };

  const showActionColumn = () => {
    if ((canDelete || canView || canUpdate) && !isCDC) {
      return true;
    } else {
      return false;
    }
  };

  return (
    <div className={`cardSection ${commonStyle.patientPageContainer}`}>
      <div className={style.pageHeadingSection}>
        <div className={style.pageHeadingItems}>
          <h2 className={"iris_table_heading"}>Paper Capture</h2>
          <div
            className={style.headingIcon}
            onClick={() => {
              if (patientId) getPapers();
            }}
          >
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
          {canAdd && !isCDC && (
            <Button
              className={style.uploadButton}
              onClick={onUploadPaperCaptureModal}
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
                        <div onClick={(e) => handleRequestSort(e, header.id)}>
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={orderBy === header?.id ? order! : "asc"}
                          >
                            <span className="tableHeadText">{header.name}</span>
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
              {papers.map((row, index) => {
                return (
                  <TableRow key={index}>
                    <TableCell className={"tableRowContent"}>
                      {row?.Category}
                    </TableCell>
                    <TableCell className={"tableRowContent"}>
                      {row?.SubCategory}
                    </TableCell>
                    <TableCell className={"tableRowContent"}>
                      {row?.Remark}
                    </TableCell>
                    <TableCell className={"tableRowContent"}>
                      {row?.OrderGroupId}
                    </TableCell>
                    <TableCell className={"tableRowContent"}>
                      {row?.OrderCartGroupId}
                    </TableCell>
                    <TableCell className={"tableRowContent"}>
                      {dayjs(row?.UploadedOn).format(DATE_FORMAT)}
                    </TableCell>
                    {showActionColumn() && (
                      <TableCell className={"tableRowContent"}>
                        <div
                          className={`actionIconWrapper ${style.actionIcon}`}
                        >
                          {canView && (
                            <div
                              onClick={() =>
                                handleViewIconClick(row?.Id?.toString(), false)
                              }
                            >
                              <Tooltip title="View">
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
                          {canUpdate && row?.IsEditable && (
                            <div
                              onClick={() => {
                                handleViewIconClick(row?.Id?.toString(), true);
                              }}
                            >
                              <Tooltip title="Edit">
                                <Image
                                  src={EditIcon}
                                  alt="edit"
                                  height={24}
                                  width={24}
                                  className={style.iconStyle}
                                />
                              </Tooltip>
                            </div>
                          )}
                          {canDelete && row?.IsEditable && (
                            <div
                              onClick={() =>
                                openDeleteModal(row?.Id?.toString())
                              }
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
                          <PrimaryModal
                            modalOpen={
                              modalOpen?.id?.toString() === row?.Id?.toString()
                            }
                            setModalOpenWIthId={setModalOpen}
                            modalInner={
                              <PaperCaptureModal
                                patientId={props?.patientId}
                                setModalOpen={setModalOpen}
                                id={row?.Id}
                                isEditible={isModalEditible}
                                setIsEditible={setIsModalEditible}
                                title={"Paper Capture"}
                                getPapers={getPapers}
                                editShow={row?.IsEditable}
                                category={row?.Category}
                                subCategory={row?.SubCategory}
                              />
                            }
                            cstmStyle={"paperCaptureModal"}
                          />
                        </div>
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}
              {papers.length === 0 && loading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!loading && papers.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
        {papers?.length > 0 && (
          <CustomTablePagination
            dataCount={papersCount}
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
      {openDeleteConfirmationModal && (
        <ConfirmationModal
          open={openDeleteConfirmationModal}
          handleClose={onCloseDeleteModal}
          performAction={onDeletePaperCapture}
          content={"Are you sure you want to delete this paper capture ?"}
          Id={parseInt(currentPaperCaptureId)}
          btnOneText={"CANCEL"}
          btnTwoText={"YES"}
        />
      )}
      {openPaperCaptureUploadModal && (
        <PrimaryModal
          modalOpen={openPaperCaptureUploadModal}
          setModalOpen={setOpenPaperCaptureUploadModal}
          modalInner={
            <PaperCaptureUploadModal
              getPapers={getPapers}
              setOpenPaperCaptureUploadModal={setOpenPaperCaptureUploadModal}
              headingText={"Paper Capture"}
              patientId={props?.patientId}
              dragNDropText={"file"}
              setSnackbar={showSnackBar}
            />
          }
          cstmStyle={"patientPaperCaptureUploadModal"}
        />
      )}
    </div>
  );
};

export default PatientPaperCapture;
