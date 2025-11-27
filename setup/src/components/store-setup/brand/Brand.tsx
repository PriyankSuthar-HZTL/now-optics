import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";

import { brandHeader } from "@/constants/brand.constants";
import {
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  ACTION_TOOLTIP_LABEL,
} from "@root/host/src/constants/common.constants";
import { SortOrder } from "@/types/BaseInput.types";

import {
  AlertColor,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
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
import style from "../marketing-dma/MarketingDma.module.scss";
import editIcon from "../../../../../assets/Images/icons/editIcon.svg";
import deleteIcon from "../../../../../assets/Images/icons/deleteIcon.svg";

import AddBrandModal from "./AddBrandModal";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";

import {
  DeleteBrand,
  GetAllBrandsInGrid,
  RestoreBrand,
} from "@/service/brand.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { BrandMockDTO } from "@/types/Store.types";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import { MESSAGES } from "@/constants/store.constants";
import useNonInitialEffect from "@root/host/src/hooks/useNonInitialEffect";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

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

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

function Brand() {
  const [canUpdateBrand, canAddBrand, canRemoveBrand, canActivate] =
    useAppSelector((state) =>
      GetPermissionConfig({
        ...state,
        permissionName: Permission.STORE_SETUP.BRAND,
      })
    ) as boolean[];
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [filters, setFilters] = React.useState("");
  const [order, setOrder] = React.useState<SortOrder>("desc");
  const [open, setOpen] = React.useState(false);
  const [Id, setId] = useState<number>(0);
  const { showSnackBar } = useSnackBar();
  const [orderBy, setOrderBy] = React.useState<string>("Id");
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    React.useState<boolean>(false);
  const [brandData, setBrandData] = React.useState<BrandMockDTO[]>([]);
  const [brandDataRowCount, setBrandDataRowCount] = React.useState<number>(0);
  const [viewDeactivatedRecords, setViewDeactivatedRecords] =
    React.useState<boolean>(false);
  const [selectedDeletedBrand, setSelectedDeletedBrand] =
    React.useState<BrandMockDTO | null>(null);
  const [selectedBrand, setSelectedBrand] = React.useState<BrandMockDTO | null>(
    null
  );
  const [deleteBrand, setDeleteBrand] = React.useState<boolean>(false);
  const isLoading = useAxiosLoader();
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(brandHeader, (filters) => {
      setPage(0);
      setFilters(filters);
    });

  const handleReload = () => {
    if (filters) {
      methods.reset();
    }
    fetchData();
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const fetchData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);

    GetAllBrandsInGrid(viewDeactivatedRecords, filters || "", params)
      .then((res) => {
        const data = res?.data?.Result;
        setBrandData(data?.Results);
        setBrandDataRowCount(data?.RowCount);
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

  const handleClickOnEdit = (Id: number) => {
    setOpen(true);
    setId(Id);
  };

  const handleClose = () => {
    setOpen(false);
    setId(0);
  };

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string
  ) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleRestoreDeactivatedRecords = (
    event: React.ChangeEvent<HTMLInputElement>,
    id: number
  ) => {
    if (event.target.checked) {
      setSelectedDeletedBrand(
        brandData.find((brand) => brand.Id === id) || null
      );
      setViewDeactivatedRecords(true);
    }
  };

  const restoreStoreMarketingDma = (brand: BrandMockDTO) => {
    RestoreBrand(brand.Id)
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

  const removeBrand = (brand: BrandMockDTO) => {
    DeleteBrand(brand.Id)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        fetchData();
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleDeleteBrand = (id: number) => {
    setDeleteBrand(true);
    setSelectedBrand(brandData.find((brand) => brand.Id === id) || null);
  };

  useEffect(() => {
    fetchData();
  }, [page, rowsPerPage, order, orderBy, filters]);

  /**
   * hide or un hide action column based on permission
   * @returns
   */
  const showActionColumn = () => {
    if ((canRemoveBrand || canUpdateBrand) && !viewDeactivatedRecords) {
      return true;
    } else if (canActivate && viewDeactivatedRecords) {
      return true;
    } else {
      return false;
    }
  };

  const headers = () => {
    return brandHeader.filter((header: any) => {
      if (header.id !== "Action") {
        return header;
      } else if (header.id === "Action" && (canRemoveBrand || canUpdateBrand)) {
        return header;
      }
    });
  };

  useNonInitialEffect(() => {
    if (filters) {
      methods.reset();
    } else {
      if (page === 0) {
        fetchData();
      } else {
        setPage(0);
      }
    }
  }, [viewDeactivatedRecords]);

  return (
    <Box className={style.marketingDmaContainer}>
      <Box className={style.marketingDmaHeader}>
        <Box className={style.headerLeft}>
          <Typography component={"h2"} className="iris_table_heading">
            Brand
          </Typography>
          <Button
            className={`${style.reloadButton} reloadButton`}
            onClick={handleReload}
            data-testid="reload-button"
            disabled={reloadButtonDisabled}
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
          {canAddBrand && (
            <Button
              className={style.addButton}
              data-testid="add-new-store-modal-open-button"
              onClick={() => setOpen(true)}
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
                          className={style.headerIcon}
                          data-testid={`filter-icon-${header.id}`}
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
              {brandData.map((row, index) => {
                return (
                  <TableRow key={index} data-testid="store-table-rows">
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-description`}
                    >
                      {row?.Description}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-pos-code`}
                    >
                      {row?.Code}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-web-logoPath`}
                    >
                      {row?.LogoPath}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-company-email`}
                    >
                      {row?.EmailId}
                    </TableCell>
                    {(canUpdateBrand || canRemoveBrand) && (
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
                              checked={selectedDeletedBrand?.Id === row.Id}
                              onChange={(event) =>
                                handleRestoreDeactivatedRecords(event, row.Id)
                              }
                            />
                          ) : (
                            <>
                              {canUpdateBrand && (
                                <Tooltip title="Edit" placement="top">
                                  <Image
                                    src={editIcon}
                                    width={24}
                                    height={20}
                                    alt="edit icon"
                                    data-testid="edit icon"
                                    onClick={() => handleClickOnEdit(row.Id)}
                                  />
                                </Tooltip>
                              )}
                              {canRemoveBrand && (
                                <Tooltip
                                  title={`${ACTION_TOOLTIP_LABEL.DEACTIVATE}`}
                                  placement="top"
                                >
                                  <Image
                                    src={deleteIcon}
                                    width={16}
                                    height={20}
                                    alt="delete icon"
                                    onClick={() => handleDeleteBrand(row.Id)}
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
              {brandData.length === 0 && isLoading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!isLoading && brandData.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
        <CustomTablePagination
          dataCount={brandDataRowCount}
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
          />
        ) : null}
      </div>
      {open && (
        <div data-testid="primary-modal-payinformation">
          <PrimaryModal
            modalOpen={open}
            setModalOpen={setOpen}
            cstmStyle={"marketingDmaAddModal"}
            modalInner={
              <AddBrandModal
                handleClose={handleClose}
                fetchData={fetchData}
                Id={Id}
              />
            }
          />
        </div>
      )}
      {deleteBrand && (
        <ConfirmationModal
          content={MESSAGES.DELETE_BRAND}
          open={deleteBrand}
          handleClose={() => {
            setDeleteBrand(false);
            setSelectedBrand(null);
          }}
          performAction={() => {
            removeBrand(selectedBrand!);
            setDeleteBrand(false);
            setSelectedBrand(null);
          }}
          Id={selectedBrand!.Id && (selectedBrand!.Id as number)}
          btnOneText="CANCEL"
          btnTwoText="YES"
        />
      )}
      {selectedDeletedBrand && (
        <ConfirmationModal
          content={MESSAGES.ARCHIVE_BRAND}
          open={selectedDeletedBrand ? true : false}
          handleClose={() => {
            setSelectedDeletedBrand(null);
          }}
          performAction={() => {
            restoreStoreMarketingDma(selectedDeletedBrand);
            setSelectedDeletedBrand(null);
          }}
          Id={selectedDeletedBrand!.Id && (selectedDeletedBrand!.Id as number)}
          btnOneText="CANCEL"
          btnTwoText="YES"
        />
      )}
    </Box>
  );
}

export default Brand;
