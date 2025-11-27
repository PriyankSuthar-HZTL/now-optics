import React, { FC } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";

import { AutoLogoutTypeConst, StoreHeader } from "@/constants/store.constants";
import {
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  ACTION_TOOLTIP_LABEL,
} from "@root/host/src/constants/common.constants";

import {
  AlertColor,
  Button,
  Checkbox,
  FormControlLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
  Switch,
  Box,
  TableSortLabel,
} from "@mui/material";
import style from "./Store.module.scss";
import editIcon from "../../../../../assets/Images/icons/editIcon.svg";
import deleteIcon from "../../../../../assets/Images/icons/deleteIcon.svg";
import viewIcon from "../../../../../assets/Images/icons/viewIcon.svg";
import logoutIcon from "../../../../../assets/Images/icons/logout.svg";

import AddNewStore from "./addNewStore/AddNewStoreRefactor";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";

import { SortOrder } from "@/types/BaseInput.types";

import {
  DeleteStore,
  GetAllStoresWithGrid,
  GetStoreLocatorById,
  RestoreStore,
  RequestLogoutSingleStore,
  RequestLogoutAllStore,
} from "@/service/store.service";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { AutoLogoutType, StoreMockDTO } from "@/types/Store.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import useNonInitialEffect from "@root/host/src/hooks/useNonInitialEffect";
import { MESSAGES } from "@/constants/store.constants";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import StoreDetails from "@/components/storeDetails-setup/StoreDetailsSetup";
import { StoreSetupDTO } from "@/types/storeDetailssetup.types";
import { StoreDetailSetup } from "@/mocks/StoreDetailssetup.mock";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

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

const Store : FC<{ env : {
  [key: string]: string | undefined;
} | null}> = ({ env }) => {
  const [
    canRemoveStore,
    canUpdateStore,
    canActivateStore,
    canUpdateStoreAddress,
    canUpdateStorePhone,
    canUpdateStoreTenderType,
    canRemoveTenderType,
    canSaveTenderType,
    canUpdateStoreLab,
    canRemoveServicingLab,
    canGetServicingLab,
    canAddStore,
    canGetAllTenderType,
    canLogoutForAllStore,
    canlogoutForSingleStore,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.STORE_SETUP.STORE,
    })
  ) as boolean[];
  const isLoading = useAxiosLoader();

  // Value must be set in the host module env
  const isAutoLogoutFeatureEnabled =
    window?.NEXT_PUBLIC_STORE_AUTO_LOGOUT_ENABLE === "true";

  const { showSnackBar } = useSnackBar();
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [addStoreModalOpen, setAddStoreModalOpen] =
    React.useState<boolean>(false);
  const [storeData, setStoreData] = React.useState<StoreMockDTO[]>([]);
  const [storeDataRowCount, setStoreDataRowCount] = React.useState<number>(0);
  const [filters, setFilters] = React.useState("");
  const [order, setOrder] = React.useState<SortOrder>("desc");
  const [orderBy, setOrderBy] = React.useState<string>("Id");
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    React.useState<boolean>(false);
  const [viewDeactivatedStores, setViewDeactivatedStores] =
    React.useState<boolean>(false);
  const [openStoreDeleteModal, setOpenStoreDeleteModal] =
    React.useState<boolean>(false);
  const [openStoreViewModal, setOpenStoreViewModal] =
    React.useState<boolean>(false);
  const [openStoreViewSetupModal, setOpenStoreViewSetupModal] =
    React.useState<boolean>(false);
  const [storeId, setStoreId] = React.useState<number | null>(null);
  const [storeName, setStoreName] = React.useState<string>("");
  const [editStoreId, setEditStoreId] = React.useState<number>(0);
  const [isStoreEditMode, setIsStoreEditMode] = React.useState<boolean>(false);
  const [selectedStore, setSelectedStore] = React.useState<StoreMockDTO | null>(
    null
  );

  const [deleteStore, setDeleteStore] = React.useState<boolean>(false);
  const [selectedDeletedStore, setSelectedDeletedStore] =
    React.useState<StoreMockDTO | null>(null);

  const [logoutType, setLogoutType] = React.useState<AutoLogoutType>(
    AutoLogoutTypeConst.AllStore
  );
  const [showAutoLogOutWarning, setShowAutoLogOutWarning] =
    React.useState<boolean>(false);
  const [autoLogOutWarningMessage, setAutoLogOutWarningMessage] =
    React.useState<string>(MESSAGES.LOGOUT_ALL_STORE);
  const [selectedStoreId, setSelectedStoreId] = React.useState<number | null>(
    null
  );

  const [storeDetailSetupData, setStoreDetailSetupData] =
    React.useState<StoreSetupDTO>(StoreDetailSetup);

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(StoreHeader, (filters) => {
      setPage(0);
      setFilters(filters);
    });

  const handleReload = () => {
    if (filters) {
      methods.reset();
    }
    getStoreData();
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const getStoreData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);

    GetAllStoresWithGrid(viewDeactivatedStores, params, filters || "")
      .then((res) => {
        const data = res?.data?.Result;
        setStoreData(data?.Results);
        setStoreDataRowCount(data?.RowCount);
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

  const handleViewDeactivatedStoresChange = () => {
    setViewDeactivatedStores(!viewDeactivatedStores);
  };

  const handleAddStoreModalOpen = () => {
    setIsStoreEditMode(false);
    setAddStoreModalOpen(true);
    setEditStoreId(0);
  };

  const handleViewModalOpen = (id: number, storeName: string) => {
    GetStoreLocatorById(id)
      .then((res) => {
        const data = res?.data?.Result;
        setOpenStoreViewModal(true);
        setStoreId(id);
        setStoreName(storeName);
        if (Object.keys(data).length) {
          setStoreDetailSetupData(data);
        } else {
          setStoreDetailSetupData(StoreDetailSetup);
        }
      })
      .catch((err) => {
        err.response
          ? err.response.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor;
      });
  };

  const handleDeleteStore = (id: number) => {
    setDeleteStore(true);
    setSelectedStore(
      storeData.find((eachStore) => eachStore.Id === id) || null
    );
  };

  const handleRequestLogoutSingleStore = async (id: number) => {
    if (!canlogoutForSingleStore || !id) return;

    try {
      const res = await RequestLogoutSingleStore(id);

      if (!res?.data?.SuccessMessage) return;
      showSnackBar(
        res.data.SuccessMessage,
        SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
      );
    } catch (err: any) {
      showSnackBar(
        err.response
          ? err.response.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const handleRequestLogoutAllStore = async () => {
    if (!canLogoutForAllStore) return;
    try {
      const res = await RequestLogoutAllStore();

      if (!res?.data?.SuccessMessage) return;
      showSnackBar(
        res.data.SuccessMessage,
        SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
      );
    } catch (err: any) {
      showSnackBar(
        err.response
          ? err.response.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const handleStoreEdit = (id: number) => {
    setAddStoreModalOpen(true);
    setEditStoreId(id);
    setIsStoreEditMode(true);
  };

  const removeStore = (store: StoreMockDTO) => {
    DeleteStore(store.Id)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getStoreData();
      })
      .catch((err) => {
        err.response
          ? err.response.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor;
      });
  };

  const handleRestoreDeactivatedRecords = (
    event: React.ChangeEvent<HTMLInputElement>,
    id: number
  ) => {
    if (event.target.checked) {
      setSelectedDeletedStore(
        storeData.find((eachStore) => eachStore.Id === id) || null
      );
      setViewDeactivatedStores(true);
    }
  };

  const restoreStore = (storeData: StoreMockDTO) => {
    RestoreStore(storeData.Id)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setViewDeactivatedStores(false);
      })
      .catch((err) => {
        err.response
          ? err.response.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor;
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

  useNonInitialEffect(() => {
    if (filters) {
      methods.reset();
    } else {
      if (page === 0) {
        getStoreData();
      } else {
        setPage(0);
      }
    }
  }, [viewDeactivatedStores]);

  React.useEffect(() => {
    getStoreData();
  }, [page, rowsPerPage, order, orderBy, filters]);

  const canEditStore = () =>
    canUpdateStore ||
    canUpdateStoreAddress ||
    canUpdateStoreLab ||
    (canGetAllTenderType && canUpdateStoreTenderType) ||
    canUpdateStorePhone;

  const closeAutoLogoutSingleStoreWarning = () => {
    setSelectedStoreId(null);
    setAutoLogOutWarningMessage(MESSAGES.LOGOUT_ALL_STORE);
    setLogoutType(AutoLogoutTypeConst.AllStore);
    setShowAutoLogOutWarning(false);
  };

  return (
    <div className={style.storeContainer}>
      <div className={style.storeHeader}>
        <div className={style.headerLeft}>
          <Typography component={"h2"} className="iris_table_heading">
            Store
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
        </div>
        <div className={style.headerRight}>
          {canLogoutForAllStore && isAutoLogoutFeatureEnabled && (
            <Button
              className={style.logOutAllStoreButton}
              data-testid="logout-all-store"
              onClick={() => {
                setAutoLogOutWarningMessage(MESSAGES.LOGOUT_ALL_STORE);
                setLogoutType(AutoLogoutTypeConst.AllStore);
                setShowAutoLogOutWarning(true);
              }}
            >
              Logout All Store
            </Button>
          )}
          {canActivateStore && (
            <FormControlLabel
              className={style.viewDeactivatedStoreCheckBoxLabel}
              control={
                <Checkbox
                  className={style.viewDeactivatedStoreCheckBox}
                  data-testid="view-deactivated-store-checkbox"
                  checked={viewDeactivatedStores}
                  value={viewDeactivatedStores}
                  onChange={handleViewDeactivatedStoresChange}
                />
              }
              label={
                <span className={style.viewDeactivatedStoreCheckBoxLabelText}>
                  View Deactivated
                </span>
              }
            />
          )}
          {canAddStore && (
            <Button
              className={style.addButton}
              data-testid="add-new-store-modal-open-button"
              onClick={handleAddStoreModalOpen}
            >
              ADD NEW
            </Button>
          )}

          {isAutoLogoutFeatureEnabled &&
            (canLogoutForAllStore || canlogoutForSingleStore) && (
              <ConfirmationModal
                content={autoLogOutWarningMessage}
                open={showAutoLogOutWarning}
                handleClose={closeAutoLogoutSingleStoreWarning}
                performAction={() => {
                  if (logoutType === AutoLogoutTypeConst.AllStore) {
                    handleRequestLogoutAllStore();
                    setShowAutoLogOutWarning(false);
                  } else if (
                    logoutType === AutoLogoutTypeConst.SingleStore &&
                    selectedStoreId
                  ) {
                    handleRequestLogoutSingleStore(selectedStoreId);
                    closeAutoLogoutSingleStoreWarning();
                  }
                }}
                Id={logoutType}
                btnOneText="CANCEL"
                btnTwoText="YES"
              />
            )}

          <PrimaryModal
            modalOpen={addStoreModalOpen}
            setModalOpen={setAddStoreModalOpen}
            modalInner={
              <AddNewStore
                setModalOpen={setAddStoreModalOpen}
                getStoreData={getStoreData}
                editStoreId={editStoreId}
                isStoreEditMode={isStoreEditMode}
                canUpdateStoreAddress={canUpdateStoreAddress}
                canUpdateStorePhone={canUpdateStorePhone}
                canUpdateStoreTenderType={canUpdateStoreTenderType}
                canRemoveTenderType={canRemoveTenderType}
                canSaveTenderType={canSaveTenderType}
                canUpdateStoreLab={canUpdateStoreLab}
                canRemoveServicingLab={canRemoveServicingLab}
                canGetServicingLab={canGetServicingLab}
                canGetAllTenderType={canGetAllTenderType}
                canUpdateStore={canUpdateStore}
              />
            }
            cstmStyle={"addStoreModal"}
          />
        </div>
      </div>
      <div className="iris_table">
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {StoreHeader.map((header, index) => (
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
              {storeData.map((row, index) => {
                return (
                  <TableRow key={index} data-testid="store-table-rows">
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-store-number`}
                    >
                      {row?.StoreNumber}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-pos-description`}
                    >
                      {row?.PosDescription}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-company-type`}
                    >
                      {row?.CompanyType}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-brand-name`}
                    >
                      {row?.BrandName}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-lab-type`}
                    >
                      {row?.LabType}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-is-operational`}
                    >
                      {row?.IsOperational ? "Yes" : "No"}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-marketing-dma`}
                    >
                      {row?.MarketingDma}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-associated-store-number`}
                    >
                      {row?.AssociatedStoreNumber}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-store-status`}
                    >
                      {row?.StoreStatus}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-store-status`}
                    >
                      {row?.StoreType}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`table-cell-store-status`}
                    >
                      {row?.IntakeTemplateId}
                    </TableCell>
                    {viewDeactivatedStores ? (
                      <Switch
                        name="isViewDeactivated"
                        classes={{
                          track: "trackColor",
                          thumb: "thumbColor",
                        }}
                        className="switchMuiRootStyle"
                        data-testid="toggle-switch"
                        checked={selectedDeletedStore?.Id === row.Id}
                        onChange={(event) =>
                          handleRestoreDeactivatedRecords(event, row.Id)
                        }
                      />
                    ) : (
                      <TableCell
                        className="tableRowContent"
                        id={style.actionBtnContainer}
                      >
                        <Box className={style.actionCell}>
                          {canEditStore() && (
                            <Tooltip title="Edit" placement="top">
                              <Image
                                src={editIcon}
                                width={24}
                                height={24}
                                alt="edit icon"
                                onClick={() => handleStoreEdit(row.Id)}
                              />
                            </Tooltip>
                          )}
                          <Tooltip title="Store Details Setup" placement="top">
                            <Image
                              src={viewIcon}
                              width={16}
                              height={20}
                              alt="view icon"
                              onClick={() =>
                                handleViewModalOpen(
                                  row?.Id,
                                  row?.WebDescription
                                )
                              }
                              data-testid={`store-detail-setup`}
                            />
                          </Tooltip>
                          {canRemoveStore && (
                            <Tooltip
                              title={`${ACTION_TOOLTIP_LABEL.DEACTIVATE}`}
                              placement="top"
                            >
                              <Image
                                src={deleteIcon}
                                width={16}
                                height={20}
                                alt="delete icon"
                                onClick={() => handleDeleteStore(row.Id)}
                                data-testid={`delete-button`}
                              />
                            </Tooltip>
                          )}
                          {canlogoutForSingleStore &&
                            isAutoLogoutFeatureEnabled && (
                              <Tooltip
                                title={`${ACTION_TOOLTIP_LABEL.LOGOUT_STORE?.replace(
                                  "{0}",
                                  row?.StoreNumber
                                )}`}
                                placement="top"
                              >
                                <Image
                                  src={logoutIcon}
                                  alt="logout"
                                  width={20}
                                  height={20}
                                  onClick={() => {
                                    setSelectedStoreId(row?.Id);
                                    setAutoLogOutWarningMessage(
                                      MESSAGES.LOGOUT_SINGLE_STORE.replace(
                                        "{0}",
                                        row?.StoreNumber
                                      )
                                    );
                                    setLogoutType(
                                      AutoLogoutTypeConst.SingleStore
                                    );
                                    setShowAutoLogOutWarning(true);
                                  }}
                                  data-testid={`logout-button`}
                                />
                              </Tooltip>
                            )}
                        </Box>
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}
              {storeData.length === 0 && isLoading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!isLoading && storeData.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
        <CustomTablePagination
          dataCount={storeDataRowCount}
          page={page}
          setPage={setPage}
          setRowsPerPage={rowsPerPageChange}
          rowsPerPage={rowsPerPage}
          data-testid="store-table-pagination"
        />
      </div>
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
      {deleteStore && (
        <ConfirmationModal
          content={MESSAGES.DELETE_STORE}
          open={deleteStore}
          handleClose={() => {
            setDeleteStore(false);
            setSelectedStore(null);
          }}
          performAction={() => {
            removeStore(selectedStore!);
            setDeleteStore(false);
            setSelectedStore(null);
          }}
          Id={selectedStore!.Id && (selectedStore!.Id as number)}
          btnOneText="CANCEL"
          btnTwoText="YES"
        />
      )}
      <PrimaryModal
        modalOpen={openStoreViewModal}
        setModalOpen={setOpenStoreDeleteModal}
        modalInner={
          <StoreDetails
            setModalOpen={setOpenStoreViewModal}
            storeId={storeId!}
            storeName={storeName}
            storeSetupData={storeDetailSetupData}
          />
        }
        cstmStyle={"dcModalForm"}
      />
      {selectedDeletedStore && (
        <ConfirmationModal
          content={MESSAGES.ARCHIVE_STORE}
          open={selectedDeletedStore ? true : false}
          handleClose={() => {
            setSelectedDeletedStore(null);
          }}
          performAction={() => {
            restoreStore(selectedDeletedStore);
            setSelectedDeletedStore(null);
          }}
          Id={selectedDeletedStore!.Id && (selectedDeletedStore!.Id as number)}
          btnOneText="CANCEL"
          btnTwoText="YES"
        />
      )}
    </div>
  );
};

export default Store;
