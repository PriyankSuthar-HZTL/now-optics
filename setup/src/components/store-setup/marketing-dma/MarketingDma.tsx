import React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";

import { MarketingDmaHeader } from "@/constants/marketingDma.constants";
import {
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  ACTION_TOOLTIP_LABEL,
} from "@root/host/src/constants/common.constants";

import {
  AlertColor,
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Tooltip,
  TableSortLabel,
  Switch,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import style from "./MarketingDma.module.scss";
import editIcon from "../../../../../assets/Images/icons/editIcon.svg";
import deleteIcon from "../../../../../assets/Images/icons/deleteIcon.svg";

import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";

import { SortOrder } from "@/types/BaseInput.types";

import {
  DeleteMarketingDma,
  GetAllMarketingDmaWithGrid,
  RestoreMarketingDma,
} from "@/service/marketingdma.service";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { MarketingDmaMockDTO } from "@/types/marketingDma.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { useSnackBar } from "../../../contexts/Snackbar/SnackbarContext";

import AddNewMarketingDma from "./AddNewMarketingDma/AddNewMarketingDma";
import { MESSAGES } from "@/constants/store.constants";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import useNonInitialEffect from "@root/host/src/hooks/useNonInitialEffect";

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

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const MarketingDma = () => {
  const [canRemove, canAdd, canEdit, canActivate] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.STORE_SETUP.MARKETING_DOMAIN,
    })
  ) as boolean[];
  const { showSnackBar } = useSnackBar();
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [marketingDmaData, setMarketingDmaData] = React.useState<
    MarketingDmaMockDTO[]
  >([]);
  const [marketingDmaDataRowCount, setMarketingDmaDataRowCount] =
    React.useState<number>(0);
  const [filters, setFilters] = React.useState("");
  const [order, setOrder] = React.useState<SortOrder>("desc");
  const [orderBy, setOrderBy] = React.useState<string>("Id");
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    React.useState<boolean>(false);
  const [viewDeactivatedRecords, setViewDeactivatedRecords] =
    React.useState<boolean>(false);
  const [addNewMarketingDmaModalOpen, setAddNewMarketingDmaModalOpen] =
    React.useState(false);
  const [editMarketingDmaId, setEditMarketingDmaId] = React.useState<number>(0);
  const [isMarketingDmaEditMode, setIsMarketingDmaEditMode] =
    React.useState<boolean>(false);
  const [selectedDeletedMarketingDma, setSelectedDeletedMarketingDma] =
    React.useState<MarketingDmaMockDTO | null>(null);
  const [selectedMarketingDma, setSelectedMarketingDma] =
    React.useState<MarketingDmaMockDTO | null>(null);
  const [deleteMarketingDma, setDeleteMarketingDma] =
    React.useState<boolean>(false);
  const isLoading = useAxiosLoader();

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(MarketingDmaHeader, (filters) => {
      setPage(0);
      setFilters(filters);
    });

  const handleReload = () => {
    if (filters) {
      methods.reset();
    }
    getMarketingDmaData();
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const getMarketingDmaData = async () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);

    GetAllMarketingDmaWithGrid(viewDeactivatedRecords, params, filters || "")
      .then((res) => {
        const data = res?.data?.Result;
        setMarketingDmaData(data?.Results);
        setMarketingDmaDataRowCount(data?.RowCount);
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

  const handleViewDeactivatedRecordsChange = () => {
    setViewDeactivatedRecords(!viewDeactivatedRecords);
  };

  const removeMarketingDma = (marketingDma: MarketingDmaMockDTO) => {
    DeleteMarketingDma(marketingDma.Id)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getMarketingDmaData();
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleAddNewMarketingDmaModalOpen = () => {
    setAddNewMarketingDmaModalOpen(true);
    setIsMarketingDmaEditMode(false);
  };

  const handleMarketingDmaEdit = (id: number) => {
    setAddNewMarketingDmaModalOpen(true);
    setEditMarketingDmaId(id);
    setIsMarketingDmaEditMode(true);
  };

  const restoreStoreMarketingDma = (storeDma: MarketingDmaMockDTO) => {
    RestoreMarketingDma(storeDma.Id)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setViewDeactivatedRecords(false);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleRestoreDeactivatedRecords = (
    event: React.ChangeEvent<HTMLInputElement>,
    id: number
  ) => {
    if (event.target.checked) {
      setSelectedDeletedMarketingDma(
        marketingDmaData.find((storeDma) => storeDma.Id === id) || null
      );
      setViewDeactivatedRecords(true);
    }
  };

  const handleDeleteMarketingDma = (id: number) => {
    setDeleteMarketingDma(true);
    setSelectedMarketingDma(
      marketingDmaData.find((storeDma) => storeDma.Id === id) || null
    );
  };

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string
  ) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  useNonInitialEffect(() => {
    if (filters) {
      methods.reset();
    } else {
      if (page === 0) {
        getMarketingDmaData();
      } else {
        setPage(0);
      }
    }
  }, [viewDeactivatedRecords]);

  React.useEffect(() => {
    getMarketingDmaData();
  }, [page, rowsPerPage, order, orderBy, filters]);

  /**
   * hide or un hide action column based on permission
   * @returns
   */
  const showActionColumn = () => {
    if ((canRemove || canEdit) && !viewDeactivatedRecords) {
      return true;
    } else if (canActivate && viewDeactivatedRecords) {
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
    return MarketingDmaHeader.filter((header: any) => {
      if (header.id !== "action") {
        return header;
      } else if (header.id === "action" && (canRemove || canEdit)) {
        return header;
      }
    });
  };

  return (
    <Box className={style.marketingDmaContainer}>
      <Box className={style.marketingDmaHeader}>
        <Box className={style.headerLeft}>
          <Typography component={"h2"} className="iris_table_heading">
            Marketing DMA
          </Typography>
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
          {canActivate && (
            <FormControlLabel
              className={style.viewDeactivatedRecordsCheckBoxLabel}
              control={
                <Checkbox
                  value={viewDeactivatedRecords}
                  checked={viewDeactivatedRecords}
                  className={style.viewDeactivatedRecordsCheckBox}
                  onChange={handleViewDeactivatedRecordsChange}
                  data-testid="view-deactivated-records-checkbox"
                />
              }
              label={
                <span className={style.viewDeactivatedRecordsCheckBoxLabelText}>
                  View Deactivated
                </span>
              }
            />
          )}
          {canAdd && (
            <Button
              className={style.addButton}
              onClick={handleAddNewMarketingDmaModalOpen}
              data-testid="add-new-store-modal-open-button"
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
                {headers().map((header, index) => (
                  <TableCell key={index} className="tableHeadContent">
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <div
                          className="tableHeadIcons"
                          data-testid="sort-click"
                          onClick={(e) => handleRequestSort(e, header.id)}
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
              {marketingDmaData.map((row, index) => {
                return (
                  <TableRow key={index} data-testid="store-table-rows">
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-marketing-dma-description`}
                    >
                      {row?.Description}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-marketing-dma-code`}
                    >
                      {row?.Code}
                    </TableCell>
                    {(canEdit || canRemove) && (
                      <TableCell
                        className="tableRowContent"
                        id={style.actionBtnContainer}
                      >
                        <Box className={style.actionCell}>
                          {viewDeactivatedRecords ? (
                            <Switch
                              name="isViewDeactivated"
                              classes={{
                                track: "trackColor",
                                thumb: "thumbColor",
                              }}
                              className="switchMuiRootStyle"
                              data-testid="toggle-switch"
                              checked={
                                selectedDeletedMarketingDma?.Id === row.Id
                              }
                              onChange={(event) =>
                                handleRestoreDeactivatedRecords(event, row.Id)
                              }
                            />
                          ) : (
                            <>
                              {canEdit && (
                                <Tooltip title="Edit" placement="top">
                                  <Image
                                    src={editIcon}
                                    width={24}
                                    height={20}
                                    alt="edit icon"
                                    onClick={() =>
                                      handleMarketingDmaEdit(row.Id)
                                    }
                                    data-testid={`edit-button`}
                                  />
                                </Tooltip>
                              )}
                              {canRemove && (
                                <Tooltip
                                  title={`${ACTION_TOOLTIP_LABEL.DEACTIVATE}`}
                                  placement="top"
                                >
                                  <Image
                                    src={deleteIcon}
                                    width={16}
                                    height={20}
                                    alt="delete icon"
                                    onClick={() => {
                                      handleDeleteMarketingDma(row.Id);
                                    }}
                                    data-testid={`delete-button`}
                                  />
                                </Tooltip>
                              )}
                            </>
                          )}
                        </Box>
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}
              {marketingDmaData.length === 0 && isLoading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!isLoading && marketingDmaData.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
        <CustomTablePagination
          dataCount={marketingDmaDataRowCount}
          page={page}
          setPage={setPage}
          setRowsPerPage={rowsPerPageChange}
          rowsPerPage={rowsPerPage}
          data-testid="store-table-pagination"
        />
      </div>
      <PrimaryModal
        cstmStyle={"marketingDmaAddModal"}
        modalOpen={addNewMarketingDmaModalOpen}
        setModalOpen={setAddNewMarketingDmaModalOpen}
        modalInner={
          <AddNewMarketingDma
            setModalOpen={setAddNewMarketingDmaModalOpen}
            getMarketingDmaData={getMarketingDmaData}
            editMarketingDmaId={editMarketingDmaId}
            isMarketingDmaEditMode={isMarketingDmaEditMode}
          />
        }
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
      {deleteMarketingDma && (
        <ConfirmationModal
          content={MESSAGES.DELETE_MARKETING_DMA}
          open={deleteMarketingDma}
          handleClose={() => {
            setDeleteMarketingDma(false);
            setSelectedMarketingDma(null);
          }}
          performAction={() => {
            removeMarketingDma(selectedMarketingDma!);
            setDeleteMarketingDma(false);
            setSelectedMarketingDma(null);
          }}
          Id={selectedMarketingDma!.Id && (selectedMarketingDma!.Id as number)}
          btnOneText="CANCEL"
          btnTwoText="YES"
        />
      )}
      {selectedDeletedMarketingDma && (
        <ConfirmationModal
          content={MESSAGES.ARCHIVE_MARKETING_DMA}
          open={selectedDeletedMarketingDma ? true : false}
          handleClose={() => {
            setSelectedDeletedMarketingDma(null);
          }}
          performAction={() => {
            restoreStoreMarketingDma(selectedDeletedMarketingDma);
            setSelectedDeletedMarketingDma(null);
          }}
          Id={
            selectedDeletedMarketingDma!.Id &&
            (selectedDeletedMarketingDma!.Id as number)
          }
          btnOneText="CANCEL"
          btnTwoText="YES"
        />
      )}
    </Box>
  );
};

export default MarketingDma;
