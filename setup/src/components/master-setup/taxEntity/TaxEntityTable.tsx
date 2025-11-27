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
  Typography,
  AlertColor,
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
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import { TaxEntityDTO, TaxEntityFormDTO } from "@/types/masterSetup.types";
import {
  GetAllTaxEntity,
  DeleteTaxEntity,
  GetTaxEntityById,
} from "@/service/masterSetup.service";
import AddNewTaxEntityModal from "../add-new/taxEntity/AddTaxEntityModel";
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

const TaxEntityTable: FC<{ tab: string; tabHeader: any }> = ({
  tab,
  tabHeader,
}) => {
  const [taxEntityAdd, taxEntityUpdate, taxEntityRemove] = useAppSelector(
    (state) =>
      GetPermissionConfig({
        ...state,
        permissionName: Permission.MASTER_SETUP.TAX_ENTITY,
      })
  ) as boolean[];

  const isLoading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const [filters, setFilters] = useState("");
  const [order, setOrder] = useState<Order>("desc");
  const [page, setPage] = useState<number>(0);
  const [orderBy, setOrderBy] = useState<string>("id");
  const [modalOpen, setModalOpen] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [taxEntityTable, setTaxEntityTable] = useState<TaxEntityDTO[]>([]);
  const [editFormData, setEditFormData] = useState<TaxEntityFormDTO | null>(
    null
  );
  const [deleteTaxEntity, setDeleteTaxEntity] = useState(false);
  const [selectedTaxEntity, setSelectedTaxEntity] =
    useState<TaxEntityDTO | null>(null);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [totalTaxEntityCount, setTotalTaxEntityCount] = useState<number>(0);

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

  const getTaxEntityTableData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetAllTaxEntity(filters || "", params)
      .then((res) => {
        const data = res?.data?.Result;
        setTaxEntityTable(data?.Results);
        setTotalTaxEntityCount(Number(data?.RowCount));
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

  useEffect(() => {
    getTaxEntityTableData();
  }, [page, rowsPerPage, order, orderBy, filters]);

  useNonInitialEffect(() => {
    if (filters) {
      methods.reset();
    } else {
      if (page === 0) {
        getTaxEntityTableData();
      } else {
        setPage(0);
      }
    }
  }, []);

  const handleDelete = (data: any) => {
    DeleteTaxEntity(data.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getTaxEntityTableData();
      })
      .catch((error) => {
        const errorMessage = error?.response?.data?.Error?.Description;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const openEditTaxEntityModal = (taxEntity: any) => {
    GetTaxEntityById(taxEntity.Id)
      .then((resp) => {
        const data = resp?.data;
        const taxDetailById = data?.Result;

        setEditFormData({
          taxEntity: {
            id: taxDetailById?.TaxEntity?.Id,
            code: taxDetailById?.TaxEntity?.Code,
            name: taxDetailById?.TaxEntity?.Name,
            ein: taxDetailById?.TaxEntity?.Ein,
            npiNumber: taxDetailById?.TaxEntity?.NpiNumber,
          },
          address: {
            id: taxDetailById?.Address?.Id,
            addressLine1: taxDetailById?.Address?.AddressLine1,
            addressLine2: taxDetailById?.Address?.AddressLine2,
            addressLine3: taxDetailById?.Address?.AddressLine3,
            zipCode: taxDetailById?.Address?.ZipCode,
          },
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
    getTaxEntityTableData();
  };

  const resetEditFormData = () => {
    setEditFormData(null);
  };

  const showActionColumn = () => {
    if (taxEntityRemove || taxEntityUpdate) {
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
    <>
      <BackdropLoader openLoader={isLoading} />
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
            {taxEntityAdd && (
              <Button
                className={style.addButton}
                data-testid="add-tax-entity-open-button"
                onClick={() => {
                  resetEditFormData();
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
                                    {header.name}
                                  </span>
                                </TableSortLabel>
                              </div>
                            ) : (
                              <span className="tableHeadText">
                                {header.name}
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
                  {taxEntityTable.map((row, index) => {
                    return (
                      <>
                        <TableRow key={index}>
                          <TableCell className="tableRowContent">
                            {row?.Code}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.Name}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.Ein}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.NpiNumber}
                          </TableCell>
                          {showActionColumn() && (
                            <TableCell className="tableRowContent">
                              <div
                                className="actionIconWrapper"
                                style={{
                                  justifyContent: "start",
                                  gap: "10px",
                                }}
                              >
                                {taxEntityUpdate && (
                                  <Tooltip
                                    title="Edit"
                                    style={{ paddingLeft: "0px" }}
                                    arrow
                                  >
                                    <IconButton
                                      onClick={(e: any) =>
                                        openEditTaxEntityModal(row)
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
                                {taxEntityRemove && (
                                  <Tooltip
                                    title={`${ACTION_TOOLTIP_LABEL.DELETE}`}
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
                                          setDeleteTaxEntity(true);
                                          setSelectedTaxEntity(row);
                                        }}
                                      />
                                    </IconButton>
                                  </Tooltip>
                                )}
                              </div>
                            </TableCell>
                          )}
                        </TableRow>
                      </>
                    );
                  })}
                  {taxEntityTable.length === 0 && isLoading && (
                    <LoadingScreen screenType={LOADING} />
                  )}
                  {!isLoading && taxEntityTable.length === 0 ? (
                    <LoadingScreen screenType={NO_RECORD_FOUND} />
                  ) : null}
                </TableBody>
              </Table>
            </TableContainer>
            <CustomTablePagination
              dataCount={totalTaxEntityCount}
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
                <AddNewTaxEntityModal
                  formData={editFormData!}
                  editMode={editFormData ? true : false}
                  handleCloseModal={(reload) => {
                    setModalOpen(false);
                    setEditFormData(null);
                    if (reload) {
                      getTaxEntityTableData();
                    }
                  }}
                />
              }
              cstmStyle={"addAndEditCountyModal"}
            />
            {deleteTaxEntity && (
              <ConfirmationModal
                content={MESSAGES.DELETE_TAX_ENTITY}
                open={deleteTaxEntity}
                handleClose={() => {
                  setDeleteTaxEntity(false);
                  setSelectedTaxEntity(null);
                }}
                performAction={() => {
                  handleDelete(selectedTaxEntity!);
                  setDeleteTaxEntity(false);
                  setSelectedTaxEntity(null);
                }}
                Id={selectedTaxEntity!.Id && (selectedTaxEntity!.Id as number)}
                btnOneText="CANCEL"
                btnTwoText="DELETE"
              />
            )}
          </div>
        </Box>
      </div>
    </>
  );
};

export default TaxEntityTable;
