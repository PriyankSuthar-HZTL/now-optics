import dynamic from "next/dynamic";
import Image from "next/image";
import React, { FC, FunctionComponent, useEffect, useState } from "react";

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

import useTableFilter from "@root/host/src/hooks/useTableFilter";

import style from "../MasterSetup.module.scss";

import { Order } from "@/types/BaseInput.types";
import DeleteIcon from "@root/assets/Images/icons/delete.svg";

import EditIcon from "@root/assets/Images/icons/editIcon.svg";

import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";

import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import useAxiosLoader from "@/hooks/useAxiosLoader";

import { MESSAGES } from "@/constants/master-setup.constant";
import {
  ActivatePaperCaptureSubcategory,
  DeletePaperCaptureSubcategory,
  GetPaperCaptureSubcategoryGrid,
} from "@/service/masterSetup.service";
import { PaperCaptureSubcategoryDTO } from "@/types/masterSetup.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  ACTION_TOOLTIP_LABEL,
} from "@root/host/src/constants/common.constants";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import AddPaperCatureSubcategoryModal from "../add-new/paperCatureSubcategory/AddPaperCatureSubcategoryModal";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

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

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as FunctionComponent<LoadingScreenPropsDTO>;

const BackdropLoader = dynamic(() => import("Host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const PaperCaptureSubcategoryTable: FC<{ tab: string; tabHeader: any }> = ({
  tab,
  tabHeader,
}) => {
  const [canSave, canActivate, canRemove, canUpdate] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.MASTER_SETUP.PAPER_CAPTURE_SUB_CATEGORY,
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
  const [paperCaptureSubcategory, setPaperCaptureSubcategory] = useState<
    PaperCaptureSubcategoryDTO[]
  >([]);
  const [editFormData, setEditFormData] =
    useState<PaperCaptureSubcategoryDTO | null>(null);
  const [totalPaperCaptureSubcategory, setTotalPaperCaptureSubcategory] =
    useState<number>(0);

  const [deletePaperCaptureSubcategory, setDeletePaperCaptureSubcategory] =
    useState(false);
  const [
    deactivatedPaperCaptureSubcategory,
    setDeactivatedPaperCaptureSubcategory,
  ] = useState<boolean>(false);
  const [selectedPaperCaptureSubcategory, setSelectedPaperCaptureSubcategory] =
    useState<PaperCaptureSubcategoryDTO | null>(null);
  const [
    viewDeactivatedPaperCaptureSubcategory,
    setViewDeactivatedPaperCaptureSubcategory,
  ] = useState<boolean>(false);
  const [
    selectedDeletePaperCaptureSubcategory,
    setSelectedDeletePaperCaptureSubcategory,
  ] = useState<PaperCaptureSubcategoryDTO | null>(null);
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

  const handleViewDeactivatedPaperCaptureSubcategory = () => {
    setViewDeactivatedPaperCaptureSubcategory(
      !viewDeactivatedPaperCaptureSubcategory
    );
  };

  const activateDeletedPaperCaptureSubcategory = async (
    data: PaperCaptureSubcategoryDTO
  ) => {
    try {
      const response = await ActivatePaperCaptureSubcategory(data.Id);
      showSnackBar(
        response?.data.SuccessMessage,
        SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
      );
      setViewDeactivatedPaperCaptureSubcategory(false);
    } catch (err: any) {
      showSnackBar(
        err?.response
          ? err?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const getPaperCaptureSubcategoryTableData = async () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    try {
      const response = await GetPaperCaptureSubcategoryGrid(
        viewDeactivatedPaperCaptureSubcategory,
        filters || "",
        params
      );
      const paperCaptureSubcategoryList = response?.data?.Result;
      setPaperCaptureSubcategory(paperCaptureSubcategoryList?.Results);
      setTotalPaperCaptureSubcategory(
        Number(paperCaptureSubcategoryList?.RowCount)
      );
      setDeactivatedPaperCaptureSubcategory(
        viewDeactivatedPaperCaptureSubcategory
      );
      setReloadButtonDisabled(false);
    } catch (error: any) {
      showSnackBar(
        error?.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      setDeactivatedPaperCaptureSubcategory(false);
    }
  };

  useEffect(() => {
    getPaperCaptureSubcategoryTableData();
  }, [
    viewDeactivatedPaperCaptureSubcategory,
    page,
    rowsPerPage,
    order,
    orderBy,
    filters,
  ]);

  const openEditPaperCaptureSubcategoryModal = (data: any) => {
    setModalOpen(true);
    setEditFormData({ ...data });
  };

  const handleDelete = async (data: PaperCaptureSubcategoryDTO) => {
    try {
      const response = await DeletePaperCaptureSubcategory(data.Id);
      showSnackBar(
        response?.data.SuccessMessage,
        SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
      );
      getPaperCaptureSubcategoryTableData();
    } catch (err: any) {
      showSnackBar(
        err?.response
          ? err?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  /**
   * hide or un hide action column based on permission
   * @returns
   */
  const showActionColumn = () => {
    if ((canRemove || canUpdate) && !deactivatedPaperCaptureSubcategory) {
      return true;
    } else if (deactivatedPaperCaptureSubcategory && canActivate) {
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
                  getPaperCaptureSubcategoryTableData();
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
                    checked={viewDeactivatedPaperCaptureSubcategory}
                    value={viewDeactivatedPaperCaptureSubcategory}
                    onChange={handleViewDeactivatedPaperCaptureSubcategory}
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
                data-testid="add-paper-capture-sub-category-modal-open-button"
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
                                    deactivatedPaperCaptureSubcategory
                                      ? "Reactivate"
                                      : header.name}
                                  </span>
                                </TableSortLabel>
                              </div>
                            ) : (
                              <span className="tableHeadText">
                                {header.name === "Action" &&
                                deactivatedPaperCaptureSubcategory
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
                  {paperCaptureSubcategory.map((row, index) => {
                    return (
                      <TableRow key={index}>
                        <TableCell className="tableRowContent">
                          {row.Name}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.IsPhotoId ? "Yes" : "No"}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.IsInsuranceVerification ? "Yes" : "No"}
                        </TableCell>
                        <TableCell className="tableRowContent">
                          {row.IsAdvancedBeneficiaryNotice ? "Yes" : "No"}
                        </TableCell>

                        {showActionColumn() && (
                          <TableCell className="tableRowContent">
                            {!deactivatedPaperCaptureSubcategory ? (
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
                                      onClick={(e: any) =>
                                        openEditPaperCaptureSubcategoryModal(
                                          row
                                        )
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
                                          setDeletePaperCaptureSubcategory(
                                            true
                                          );
                                          setSelectedPaperCaptureSubcategory(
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
                                        className="switchMuiRootStyle"
                                        classes={{
                                          track: "trackColor",
                                          thumb: "thumbColor",
                                        }}
                                        checked={
                                          selectedDeletePaperCaptureSubcategory?.Id ===
                                          row.Id
                                        }
                                        onChange={(event: any) =>
                                          setSelectedDeletePaperCaptureSubcategory(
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
                  {paperCaptureSubcategory.length === 0 && loading && (
                    <LoadingScreen screenType={LOADING} />
                  )}
                  {!loading && paperCaptureSubcategory.length === 0 ? (
                    <LoadingScreen screenType={NO_RECORD_FOUND} />
                  ) : null}
                </TableBody>
              </Table>
            </TableContainer>
            <CustomTablePagination
              dataCount={totalPaperCaptureSubcategory}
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
                <AddPaperCatureSubcategoryModal
                  formData={editFormData!}
                  editMode={editFormData ? true : false}
                  handleCloseModal={(reload) => {
                    setModalOpen(false);
                    setEditFormData(null);
                    if (reload) {
                      getPaperCaptureSubcategoryTableData();
                    }
                  }}
                />
              }
              cstmStyle={"addAndEditPaperCaptureSubcategoryModal"}
            />
            {deletePaperCaptureSubcategory && (
              <ConfirmationModal
                content={MESSAGES.DELETE_PAPER_CAPTURE_SUBCATEGORY}
                open={deletePaperCaptureSubcategory}
                handleClose={() => {
                  setDeletePaperCaptureSubcategory(false);
                  setSelectedPaperCaptureSubcategory(null);
                }}
                performAction={() => {
                  handleDelete(selectedPaperCaptureSubcategory!);
                  setDeletePaperCaptureSubcategory(false);
                  setSelectedPaperCaptureSubcategory(null);
                }}
                Id={
                  selectedPaperCaptureSubcategory!.Id &&
                  (selectedPaperCaptureSubcategory!.Id as number)
                }
                btnOneText="CANCEL"
                btnTwoText="DELETE"
              />
            )}
            {selectedDeletePaperCaptureSubcategory && (
              <ConfirmationModal
                content={MESSAGES.REACTIVATE_PAPER_CAPTURE_SUBCATEGORY}
                open={selectedDeletePaperCaptureSubcategory ? true : false}
                handleClose={() => {
                  setSelectedDeletePaperCaptureSubcategory(null);
                }}
                performAction={() => {
                  activateDeletedPaperCaptureSubcategory(
                    selectedDeletePaperCaptureSubcategory!
                  );
                  setSelectedDeletePaperCaptureSubcategory(null);
                }}
                Id={
                  selectedDeletePaperCaptureSubcategory!.Id &&
                  (selectedDeletePaperCaptureSubcategory!.Id as number)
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

export default PaperCaptureSubcategoryTable;
