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
  TableSortLabel,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { FC, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import style from "./RxRangeSetup.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import Image from "next/image";
import editIcon from "@root/assets/Images/icons/editIcon.svg";
import deleteIcon from "@root/assets/Images/icons/delete.svg";

import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import {
  activateRxRangeSetupById,
  deleteRxRangeSetupById,
  getAllRxRangeDataWithGrid,
} from "@/service/orderSetup.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  ACTION_TOOLTIP_LABEL,
} from "@root/host/src/constants/common.constants";
import { SortOrder } from "@/types/BaseInput.types";
import {
  FormDataLabTypeSetupDTO,
  RxRangeTableDataResultDTO,
  labTypeTableDataResultDTO,
} from "@/types/order.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import AddRxRangeSetup from "./AddRxRangeSetup/AddRxRangeSetup";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import { rxRangeSetupMessageConstants } from "@/constants/order.constants";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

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

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

type Props = {
  tab: string;
  tabHeader: any;
};

const RxRangeSetup: FC<Props> = ({ tab, tabHeader }) => {
  const [
    rxRangeSetupSave,
    rxRangeSetupUpdate,
    rxRangeSetupDelete,
    rxRangeSetupActivate,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.ORDER_SETUP.RX_RANGE_SETUP,
    })
  ) as boolean[];
  const [viewDeactivatedRxRange, setViewDeactivatedRxRange] =
    useState<boolean>(false);
  const [deactivated, setDeactivated] = useState<boolean>(false);

  const { showSnackBar } = useSnackBar();
  const [getModalOpen, setModalOpen] = React.useState(false);
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [labRxRangeTypeData, setLabRxRangeTypeData] = useState<
    RxRangeTableDataResultDTO[]
  >([]);
  const [labTypeRowCount, setLabTypeRowCount] = useState<number>(0);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = React.useState<SortOrder>("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>(
    "SpectacleLensDetail"
  );
  useState<FormDataLabTypeSetupDTO>();
  const [filters, setFilters] = React.useState("");
  const [selectedRxId, setSelectedRxId] = useState<number>(0);
  const [deleteRxModal, setDeleteRxModal] = React.useState<boolean>(false);
  const isLoading = useAxiosLoader();
  const [selectedDelete, setSelectedDelete] = useState<number | null>(null);

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(tabHeader, (filters) => {
      setPage(0);
      setFilters(filters);
    });

  const handleReload = () => {
    if (filters) {
      methods.reset();
    }
    getRxRangeTableData();
  };

  const handleSort = (fieldKey: keyof labTypeTableDataResultDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const getRxRangeTableData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getAllRxRangeDataWithGrid(params, filters || "", viewDeactivatedRxRange)
      .then((res) => {
        const data = res?.data?.Result;
        setLabRxRangeTypeData(data?.Results);
        setLabTypeRowCount(data?.RowCount);
        setReloadButtonDisabled(false);
        setDeactivated(viewDeactivatedRxRange);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setDeactivated(false);
      });
  };

  useEffect(() => {
    getRxRangeTableData();
  }, [viewDeactivatedRxRange, page, rowsPerPage, order, orderBy, filters]);

  const deleteRxRangeSetup = () => {
    if (selectedRxId) {
      deleteRxRangeSetupById(selectedRxId)
        .then((res) => {
          const data = res?.data;
          showSnackBar(
            data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          getRxRangeTableData();
          setDeleteRxModal(false);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const handleDeleteModalOpen = (Id: number) => {
    setSelectedRxId(Id);
    setDeleteRxModal(true);
  };

  const showActionColumn = () => {
    if ((rxRangeSetupDelete || rxRangeSetupUpdate) && !deactivated) {
      return true;
    } else if (deactivated && rxRangeSetupActivate) {
      return true;
    } else {
      return false;
    }
  };

  const headers = () => {
    return tabHeader.filter((header: any) => {
      if (header.id !== "Action") {
        return header;
      } else if (header.id === "Action" && showActionColumn()) {
        return header;
      }
    });
  };
  const activateDeletedRxRange = (Id: number) => {
    activateRxRangeSetupById(Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setViewDeactivatedRxRange(false);
      })
      .catch((error) => {
        const errorMessage = error?.response?.data?.Error?.Description;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const handleViewDeactivatedCounties = () => {
    setViewDeactivatedRxRange(!viewDeactivatedRxRange);
  };

  return (
    <Box className={style.storeContainer}>
      <Box className={style.storeHeader}>
        <Box className={style.headerLeft}>
          <Typography className="iris_table_heading">{tab}</Typography>
          <Button
            className={`${style.reloadButton} reloadButton`}
            onClick={handleReload}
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
          {rxRangeSetupActivate && (
            <FormControlLabel
              className={style.viewDeactivatedCheckBoxLabel}
              control={
                <Checkbox
                  className={style.viewDeactivatedCheckBox}
                  checked={viewDeactivatedRxRange}
                  value={viewDeactivatedRxRange}
                  onChange={handleViewDeactivatedCounties}
                />
              }
              label={
                <span className={style.viewDeactivatedCheckBoxLabelText}>
                  View Deactivated
                </span>
              }
            />
          )}
          {rxRangeSetupSave && (
            <Button
              className={style.addButton}
              data-testid="add-new-rule-modal-open-button"
              onClick={() => {
                setIsEditMode(false);
                setModalOpen(true);
              }}
            >
              ADD NEW
            </Button>
          )}
        </Box>
      </Box>
      <div className="iris_table">
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {headers().map((header: any, index: number) => (
                  <TableCell key={index} className="tableHeadContent">
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <div
                          data-testid={`sort-button-${header.id}`}
                          className="tableHeadIcons"
                          onClick={() =>
                            handleSort(
                              header.id as keyof labTypeTableDataResultDTO
                            )
                          }
                        >
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={orderBy === header.id ? order : "asc"}
                          >
                            <span className="tableHeadText">
                              {header.name === "Action" && deactivated
                                ? "Reactivate"
                                : header.name}
                            </span>
                          </TableSortLabel>
                        </div>
                      ) : (
                        <span className="tableHeadText">
                          {header.name === "Action" && deactivated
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
              {labRxRangeTypeData.map((row, index) => {
                return (
                  <TableRow
                    data-testid="user-setup-user-table-rows"
                    key={index}
                  >
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-first-name`}
                    >
                      {row?.LabGroup}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-first-name`}
                    >
                      {row?.Lab}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.SpectacleLensDetail}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.ProductName}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.LensType}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.LensSubType}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.LensMaterial}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.SphereMin}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.SphereMax}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.CylMin}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.CylMax}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.AddMin}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.AddMax}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.EffectiveDiameterMin}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.EffectiveDiameterMax}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.PrismMin}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.PrismMax}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.SegmentHeightMin}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.SegmentHeightMax}
                    </TableCell>
                    {showActionColumn() && (
                      <TableCell
                        className="tableRowContent"
                        id={style.actionBtnContainer}
                      >
                        {" "}
                        {!deactivated ? (
                          <div className="actionIconWrapper">
                            {rxRangeSetupUpdate && (
                              <Tooltip title="Edit" placement="top">
                                <IconButton>
                                  <Image
                                    src={editIcon}
                                    height={26}
                                    width={28}
                                    id={style.editIcon}
                                    alt="edit icon"
                                    data-testid={"edit-button"}
                                    onClick={() => {
                                      setModalOpen(true);
                                      setIsEditMode(true);
                                      setSelectedRxId(row?.Id);
                                    }}
                                  />
                                </IconButton>
                              </Tooltip>
                            )}
                            {rxRangeSetupDelete && (
                              <Tooltip
                                title={`${ACTION_TOOLTIP_LABEL.DEACTIVATE}`}
                                placement="top"
                              >
                                <IconButton>
                                  <Image
                                    src={deleteIcon}
                                    height={23}
                                    width={24}
                                    id={style.deleteIcon}
                                    alt="delete icon"
                                    data-testid={"delete-button"}
                                    onClick={() => {
                                      handleDeleteModalOpen(row?.Id);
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
                                    checked={selectedDelete === row.Id}
                                    onChange={(event: any) =>
                                      setSelectedDelete(row.Id)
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
              {labRxRangeTypeData.length === 0 && isLoading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!isLoading && labRxRangeTypeData.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
      <CustomTablePagination
        dataCount={labTypeRowCount}
        page={page}
        setPage={setPage}
        setRowsPerPage={rowsPerPageChange}
        rowsPerPage={rowsPerPage}
      />
      <PrimaryModal
        modalOpen={getModalOpen}
        setModalOpen={setModalOpen}
        modalInner={
          <AddRxRangeSetup
            setModalOpen={setModalOpen}
            isEditMode={isEditMode}
            setIsEditMode={setIsEditMode}
            selectedRxId={selectedRxId}
            getRxRangeTableData={getRxRangeTableData}
          />
        }
        cstmStyle={"addJobHubRuleModal"}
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
        />
      ) : null}
      {deleteRxModal && (
        <ConfirmationModal
          content="Are you sure you want to delete this rx range setup?"
          open={deleteRxModal}
          handleClose={() => {
            setDeleteRxModal(false);
            setSelectedRxId(0);
          }}
          performAction={deleteRxRangeSetup}
          Id={selectedRxId && (selectedRxId as number)}
          btnOneText="CANCEL"
          btnTwoText="DELETE"
        />
      )}
      {selectedDelete && (
        <ConfirmationModal
          content={rxRangeSetupMessageConstants.MESSAGE.REACTIVATE_RX_RANGE}
          open={selectedDelete ? true : false}
          handleClose={() => {
            setSelectedDelete(null);
          }}
          performAction={() => {
            activateDeletedRxRange(selectedDelete as number);
            setSelectedDelete(null);
          }}
          Id={selectedDelete && (selectedDelete as number)}
          btnOneText={"CANCEL"}
          btnTwoText={"YES"}
        />
      )}
    </Box>
  );
};

export default RxRangeSetup;
