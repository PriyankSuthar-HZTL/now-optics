import {
  AlertColor,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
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
import style from "./TenderType.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import Image from "next/image";
import editIcon from "../../../../../assets/Images/icons/editIcon.svg";
import deleteIcon from "../../../../../assets/Images/icons/deleteIcon.svg";

import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import {
  deleteTenderTypeById,
  getAllTenderTypeDataWithGrid,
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
  FormDataTenderTypeSetupDTO,
  TenderTypeTableDataResultDTO,
} from "@/types/order.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import AddTenderType from "./AddTenderType/AddTenderType";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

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

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

type Props = {
  tab: string;
  tabHeader: any;
};

const TenderType: FC<Props> = ({ tab, tabHeader }) => {
  const [tenderTypeSave, tenderTypeUpdate, tenderTypeDelete] = useAppSelector(
    (state) =>
      GetPermissionConfig({
        ...state,
        permissionName: Permission.ORDER_SETUP.TENDER_TYPE,
      })
  ) as boolean[];
  const { showSnackBar } = useSnackBar();
  const [tenderTypeData, setTenderTypeData] = useState<
    TenderTypeTableDataResultDTO[]
  >([]);
  const [tenderTypeRowCount, setTenderTypeRowCount] = useState<number>(0);
  const [deleteTenderTypeModal, setDeleteTenderTypeModal] =
    React.useState<boolean>(false);
  const [getModalOpen, setModalOpen] = React.useState(false);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [viewDeactivatedTendertypes, setViewDeactivatedTendertypes] =
    useState<boolean>(false);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = React.useState<SortOrder>("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("Code");
  const [selectedTenderTypeId, setSelectedTenderTypeId] = useState<number>(0);
  const [selectedTenderTypeData, setSelectedTenderTypeData] =
    useState<FormDataTenderTypeSetupDTO>();
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [filters, setFilter] = useState("");
  const isLoading = useAxiosLoader();

  const handleReload = () => {
    getAllTenderTypeDataWithGrid(viewDeactivatedTendertypes);
  };

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(tabHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const handleSort = (fieldKey: keyof TenderTypeTableDataResultDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const handleViewDeactivatedTenderTypeChange = () => {
    setViewDeactivatedTendertypes(!viewDeactivatedTendertypes);
    setPage(0);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const getTenderTypeTableData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getAllTenderTypeDataWithGrid(viewDeactivatedTendertypes, params, filters)
      .then((res) => {
        const data = res?.data?.Result;
        setTenderTypeData(data?.Results);
        setTenderTypeRowCount(data?.RowCount);
        setReloadButtonDisabled(false);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleDeleteTenderTypeModalOpen = (Id: number) => {
    setSelectedTenderTypeId(Id);
    setDeleteTenderTypeModal(true);
  };

  const deleteTenderType = () => {
    if (selectedTenderTypeId) {
      deleteTenderTypeById(selectedTenderTypeId)
        .then((res) => {
          const data = res?.data;
          showSnackBar(
            data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          getTenderTypeTableData();
          setDeleteTenderTypeModal(false);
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

  useEffect(() => {
    getTenderTypeTableData();
  }, [viewDeactivatedTendertypes, page, rowsPerPage, order, orderBy, filters]);

  const showActionColumn = () => {
    if ((tenderTypeDelete || tenderTypeUpdate) && !viewDeactivatedTendertypes) {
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

  return (
    <Box className={style.storeContainer}>
      <Box className={style.storeHeader}>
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
          <FormControlLabel
            className={style.viewDeactivatedStoreCheckBoxLabel}
            control={
              <Checkbox
                className={style.viewDeactivatedStoreCheckBox}
                data-testid="view-deactivated-lab-types-checkbox"
                checked={viewDeactivatedTendertypes}
                value={viewDeactivatedTendertypes}
                onChange={handleViewDeactivatedTenderTypeChange}
              />
            }
            label={
              <span className={style.viewDeactivatedStoreCheckBoxLabelText}>
                View Deactivated
              </span>
            }
          />
          {tenderTypeSave && (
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
                          className="tableHeadIcons"
                          data-testid="sort-click"
                          onClick={() =>
                            handleSort(
                              header.id as keyof TenderTypeTableDataResultDTO
                            )
                          }
                        >
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={orderBy === header.id ? order : "asc"}
                          >
                            <span className="tableHeadText">{header.name}</span>
                          </TableSortLabel>
                        </div>
                      ) : (
                        <span className="tableHeadText">{header.name}</span>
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
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {tenderTypeData.map((row, index) => {
                return (
                  <TableRow
                    data-testid="user-setup-user-table-rows"
                    key={index}
                  >
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-first-name`}
                    >
                      {row?.Code}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.Description}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.PaymentCategory}
                    </TableCell>

                    {showActionColumn() && (
                      <TableCell
                        className="tableRowContent"
                        id={style.actionBtnContainer}
                      >
                        <div className="actionIconWrapper">
                          {tenderTypeUpdate && (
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
                                    ("");
                                    setModalOpen(true);
                                    setIsEditMode(true);
                                    setSelectedTenderTypeData(row);
                                  }}
                                />
                              </IconButton>
                            </Tooltip>
                          )}
                          {tenderTypeDelete && (
                            <Tooltip
                              title={`${ACTION_TOOLTIP_LABEL.DELETE}`}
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
                                    handleDeleteTenderTypeModalOpen(row?.Id);
                                  }}
                                />
                              </IconButton>
                            </Tooltip>
                          )}
                        </div>
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}
              {tenderTypeData.length === 0 && isLoading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!isLoading && tenderTypeData.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
      <PrimaryModal
        modalOpen={getModalOpen}
        setModalOpen={setModalOpen}
        modalInner={
          <AddTenderType
            setModalOpen={setModalOpen}
            isEditMode={isEditMode}
            setIsEditMode={setIsEditMode}
            selectedTenderTypeData={selectedTenderTypeData}
            getTenderTypeTableData={getTenderTypeTableData}
          />
        }
        cstmStyle={"addLabTypeStatusModal"}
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
      {deleteTenderTypeModal && (
        <ConfirmationModal
          content="Are you sure you want to delete this tender type?"
          open={deleteTenderTypeModal}
          handleClose={() => {
            setDeleteTenderTypeModal(false);
            setSelectedTenderTypeId(0);
          }}
          performAction={deleteTenderType}
          Id={selectedTenderTypeId && (selectedTenderTypeId as number)}
          btnOneText="CANCEL"
          btnTwoText="DELETE"
        />
      )}
      <CustomTablePagination
        dataCount={tenderTypeRowCount}
        page={page}
        setPage={setPage}
        setRowsPerPage={rowsPerPageChange}
        rowsPerPage={rowsPerPage}
      />
    </Box>
  );
};

export default TenderType;
