import {
  AlertColor,
  Box,
  Button,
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
import style from "./LabCutOutFormula.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import Image from "next/image";
import editIcon from "@root/assets/Images/icons/editIcon.svg";
import deleteIcon from "@root/assets/Images/icons/delete.svg";

import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import {
  deleteLabCutOutFormulaById,
  getAllLabCutOutFormulaDataWithGrid,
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
import { LabCutOutTableDataResultDTO } from "@/types/order.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import AddLabCutOutFormula from "./AddLabCutOut/AddLabCutOut";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import { useAppSelector } from "@root/host/src/store/useStore";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

const TableFilter = dynamic(() => import("Host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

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

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

type Props = {
  tab: string;
  tabHeader: any;
};

const LabCutOutFormula: FC<Props> = ({ tab, tabHeader }) => {
  const [labCutOutFormulaSave, labCutOutFormulaUpdate, labCutOutFormulaDelete] =
    useAppSelector((state) =>
      GetPermissionConfig({
        ...state,
        permissionName: Permission.ORDER_SETUP.LAB_CUT_OUT_FORMULA,
      })
    ) as boolean[];
  const { showSnackBar } = useSnackBar();
  const [labCutOutData, setLabCutOutData] = useState<
    LabCutOutTableDataResultDTO[]
  >([]);
  const [labCutOutRowCount, setLabCutOutRowCount] = useState<number>(0);
  const [deleteLabCutOutModal, setDeleteLabCutOutModal] =
    React.useState<boolean>(false);
  const [getModalOpen, setModalOpen] = React.useState(false);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = React.useState<SortOrder>("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("LabGroup");
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [selectedLabCutOutId, setSelectedLabCutOutId] = useState<number>(0);
  const [filters, setFilter] = useState("");
  const isLoading = useAxiosLoader();

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(tabHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const handleReload = () => {
    getAllLabCutOutFormulaDataWithGrid();
  };

  const handleSort = (fieldKey: keyof LabCutOutTableDataResultDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const getLabCutOffTableData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getAllLabCutOutFormulaDataWithGrid(params, filters)
      .then((res) => {
        const data = res?.data?.Result;
        setLabCutOutData(data?.Results);
        setLabCutOutRowCount(data?.RowCount);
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

  const handleDeleteRemakeReasonModalOpen = (Id: number) => {
    setSelectedLabCutOutId(Id);
    setDeleteLabCutOutModal(true);
  };
  const deleteLabCutOutFormula = () => {
    if (selectedLabCutOutId) {
      deleteLabCutOutFormulaById(selectedLabCutOutId)
        .then((res) => {
          const data = res?.data;
          showSnackBar(
            data.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          getLabCutOffTableData();
          setDeleteLabCutOutModal(false);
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

  const showActionColumn = () => {
    if (labCutOutFormulaDelete || labCutOutFormulaUpdate) {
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

  useEffect(() => {
    getLabCutOffTableData();
  }, [page, rowsPerPage, order, orderBy, filters]);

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
          {labCutOutFormulaSave && (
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
                              header.id as keyof LabCutOutTableDataResultDTO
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
              {labCutOutData.map((row, index) => {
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
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.Lab}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.SequenceNo}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-last-name`}
                    >
                      {row?.CutOutFormula1}
                    </TableCell>

                    {showActionColumn() && (
                      <TableCell
                        className="tableRowContent"
                        id={style.actionBtnContainer}
                      >
                        <div className="actionIconWrapper">
                          {labCutOutFormulaUpdate && (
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
                                    setSelectedLabCutOutId(row?.Id);
                                  }}
                                />
                              </IconButton>
                            </Tooltip>
                          )}

                          {labCutOutFormulaDelete && (
                            <Tooltip
                              title={`${ACTION_TOOLTIP_LABEL.DELETE}`}
                              placement="top"
                            >
                              <IconButton>
                                <Image
                                  src={deleteIcon}
                                  height={23}
                                  width={24}
                                  alt="delete icon"
                                  id={style.deleteIcon}
                                  data-testid={"delete-button"}
                                  onClick={() => {
                                    handleDeleteRemakeReasonModalOpen(row?.Id);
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
              {labCutOutData.length === 0 && isLoading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!isLoading && labCutOutData.length === 0 ? (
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
          <AddLabCutOutFormula
            setModalOpen={setModalOpen}
            isEditMode={isEditMode}
            setIsEditMode={setIsEditMode}
            getLabCutOffTableData={getLabCutOffTableData}
            selectedLabCutOutId={selectedLabCutOutId}
          />
        }
        cstmStyle={"addLabTypeStatusModal"}
      />
      {deleteLabCutOutModal && (
        <ConfirmationModal
          content="Are you sure you want to delete this lab cut off formula?"
          open={deleteLabCutOutModal}
          handleClose={() => {
            setDeleteLabCutOutModal(false);
            setSelectedLabCutOutId(0);
          }}
          performAction={deleteLabCutOutFormula}
          Id={selectedLabCutOutId && (selectedLabCutOutId as number)}
          btnOneText="CANCEL"
          btnTwoText="DELETE"
        />
      )}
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
      <CustomTablePagination
        dataCount={labCutOutRowCount}
        page={page}
        setPage={setPage}
        setRowsPerPage={rowsPerPageChange}
        rowsPerPage={rowsPerPage}
      />
    </Box>
  );
};

export default LabCutOutFormula;
