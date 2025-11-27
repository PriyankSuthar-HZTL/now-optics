import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import Box from "@mui/material/Box";
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import dynamic from "next/dynamic";
import React, { FunctionComponent, useEffect, useState } from "react";
import style from "./DistributionCenter.module.scss";
import {
  LINKS,
  DC_HEADING,
  DCTableHeader,
} from "@/constants/DistributionCenter.constants";
import Typography from "@mui/material/Typography";
import { Button } from "@mui/material";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import DistributionCenterTable from "./DistributionCenterTable.tsx/DistributionCenterTable";
import {
  DeleteDistributionCenter,
  GetDistributionCenterGrid,
  GetDistributionDetails,
  UpdateDistributionCenter,
} from "@/service/distribution.service";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { AlertColor } from "@mui/material/Alert";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import {
  Distribution,
  DistributionCenterGridResponse,
  DistributionForm,
  EditDCModalData,
} from "@/types/DistributionCenter.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import DistributionCenterModal from "./DistributionCenterModal/DistributionCenterModal";

import useTableFilter from "@root/host/src/hooks/useTableFilter";
import useNonInitialEffect from "@root/host/src/hooks/useNonInitialEffect";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";
import usePermission from "@root/host/src/hooks/usePermission";

const CustomTablePagination = dynamic(
  () => import("Host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const Breadcrumb = dynamic(() => import("Host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const BackdropLoader = dynamic(() => import("Host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const TableFilter = dynamic(() => import("Host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const DistributionCenter = () => {
  const { page: DcPagePermission } = usePermission({
    TABS: [],
    PAGE: Permission.DC_SETUP.PAGE,
  });
  const loading = useAxiosLoader();
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<string | null>("Id");
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [totalDCCount, setTotalDCCount] = useState<number>(0);
  const [distributions, setDistributions] = useState<Distribution[]>([]);
  const [showDeleted, setShowDeleted] = useState<boolean>(false);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const { showSnackBar } = useSnackBar();
  const [filters, setFilter] = useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(DCTableHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });
  const [distributionModal, setDistributionModal] = useState(false);
  const [modalEditMode, setModalEditMaode] = useState(false);
  const [deletedDC, setDeletedDC] = useState(false);
  const [selectedDeletedDC, setSelectedDeletedDC] =
    useState<Distribution | null>(null);

  const [editDcData, setEditDcData] = useState<EditDCModalData | null>(null);

  const [
    shouldCreateDC,
    shouldEditBasicDetails,
    shouldEditLabDetails,
    shouldDeleteDC,
    shouldActivateDC,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [
        Permission.DC_SETUP.ADD_DC,
        Permission.DC_SETUP.EDIT_DC_BASIC_DETAILS,
        Permission.DC_SETUP.EDIT_DC_LAB_DETAILS,
        Permission.DC_SETUP.DELETE_DC,
        Permission.DC_SETUP.ACTIVATE_DC,
      ],
    })
  ) as boolean[];

  const getDistributionList = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetDistributionCenterGrid(params, showDeleted, filters || "")
      .then((resp) => {
        const result: DistributionCenterGridResponse = resp.data?.Result;
        setDistributions(result.Results);
        setTotalDCCount(result.RowCount);
        setReloadButtonDisabled(false);
        setDeletedDC(showDeleted);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        setReloadButtonDisabled(false);
      });
  };

  useEffect(() => {
    getDistributionList();
  }, [page, rowsPerPage, orderBy, order, filters]);

  useNonInitialEffect(() => {
    if (filters) {
      methods.reset();
    } else {
      if (page === 0) {
        getDistributionList();
      } else {
        setPage(0);
      }
    }
  }, [showDeleted]);

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleTableSort = (property: string) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const deleteDistributionHandler = (distribution: Distribution) => {
    DeleteDistributionCenter(distribution.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getDistributionList();
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        setReloadButtonDisabled(false);
      });
  };

  const openAddNewModal = () => {
    setDistributionModal(true);
    setModalEditMaode(false);
  };

  const openEditModal = (distribution: Distribution) => {
    GetDistributionDetails(distribution.Id)
      .then((resp) => {
        const distributionDetails: DistributionForm = resp.data.Result;
        createEditDCModalData(
          distributionDetails,
          distribution.Id,
          distributionDetails.Lab?.Id!
        );
        setDistributionModal(true);
        setModalEditMaode(true);
        setSelectedDeletedDC(null);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        setReloadButtonDisabled(false);
        setSelectedDeletedDC(null);
      });
  };

  const createEditDCModalData = (
    editData: DistributionForm,
    id: number,
    labId: number
  ) => {
    setEditDcData({
      id,
      labId,
      formData: {
        DistributionNumber: editData.DistributionNumber,
        Name: editData.Name,
        LensSelectionRank: editData.LensSelectionRank,
        StockSelectionRank: editData.StockSelectionRank,
        InnovationLabNumber: editData.InnovationLabNumber,
        InventoryTypeId: editData.InventoryTypeId,
        HoyaCustomerNumber: editData.HoyaCustomerNumber,
        Address: {
          CountryCode: editData.Address?.CountryCode,
          AddressLine1: editData.Address?.AddressLine1,
          AddressLine2: editData.Address?.AddressLine2,
          AddressLine3: editData.Address?.AddressLine3,
          ZipCode: editData.Address?.ZipCode,
          Country: editData.Address?.Country,
          State: editData.Address?.State,
          City: editData.Address?.City,
          County: editData.Address?.Country,
        },
        Email: editData.Email,
        PhoneNumber: editData.PhoneNumber,
        Lab: {
          LabTypeId: editData.Lab?.LabTypeId,
          CanShipToPatient: editData.Lab?.CanShipToPatient || false,
          InnovationUrl: editData.Lab?.InnovationUrl,
          Rxifolder: editData.Lab?.Rxifolder,
          IsOperational: editData.Lab?.IsOperational || false,
          CanAcceptSafetyJob: editData.Lab?.CanAcceptSafetyJob || false,
        },
        CanSupportEcomInventory: editData.CanSupportEcomInventory,
        IsMountingAtStoreAllowed: editData.IsMountingAtStoreAllowed,
      },
    });
  };

  const activateDeletedDCHandler = (distribution: Distribution) => {
    UpdateDistributionCenter(distribution.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setShowDeleted(false);
        setReloadButtonDisabled(false);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        setReloadButtonDisabled(false);
        setSelectedDeletedDC(null);
      });
  };

  if (!DcPagePermission) {
    return <></>;
  }

  return (
    <>
      <Breadcrumb links={LINKS} data-testid="breadcrumb" />
      <Box className={style.dcContainerWrapper}>
        <Box className={`cardSection ${style.dcContainer}`}>
          <Box className={style.dcHeader}>
            <Box className={style.headerLeft}>
              <Typography
                className="iris_table_heading"
                data-testid="dc-heading"
              >
                {DC_HEADING}
              </Typography>
              <Button
                className={`${style.reloadButton} reloadButton`}
                disabled={reloadButtonDisabled}
                data-testid="reload-button"
                onClick={() => {
                  if (filters) {
                    methods.reset();
                  } else {
                    getDistributionList();
                  }
                }}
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
              {shouldActivateDC && (
                <FormControlLabel
                  className={style.viewDeactivatedStoreCheckBoxLabel}
                  control={
                    <Checkbox
                      checked={showDeleted}
                      className={style.viewDeactivatedStoreCheckBox}
                      data-testid="view-deactivated-users-checkbox"
                      onChange={() => setShowDeleted(!showDeleted)}
                    />
                  }
                  label={
                    <span
                      className={style.viewDeactivatedStoreCheckBoxLabelText}
                    >
                      View Deactivated
                    </span>
                  }
                />
              )}
              {shouldCreateDC && (
                <Button
                  className={style.addButton}
                  data-testid="add-new-store-modal-open-button"
                  onClick={openAddNewModal}
                >
                  ADD NEW
                </Button>
              )}
            </Box>
          </Box>
          <BackdropLoader openLoader={loading} />
          <DistributionCenterTable
            data={distributions}
            handleSort={handleTableSort}
            handleFilterClick={methods.handleFilterClick}
            handleDeleteDC={deleteDistributionHandler}
            deletedDC={deletedDC}
            selectedDeletedDC={selectedDeletedDC}
            setSelectedDeletedDC={setSelectedDeletedDC}
            activateDeletedDC={activateDeletedDCHandler}
            openEditDC={openEditModal}
            shouldEditBasicDetails={shouldEditBasicDetails}
            shouldEditLabDetails={shouldEditLabDetails}
            shouldDeleteDC={shouldDeleteDC}
            shouldActivateDC={shouldActivateDC}
            order={order}
            orderBy={orderBy}
          />
          <CustomTablePagination
            dataCount={totalDCCount}
            page={page}
            setPage={setPage}
            setRowsPerPage={rowsPerPageChange}
            rowsPerPage={rowsPerPage}
          />
        </Box>
      </Box>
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
        modalOpen={distributionModal}
        setModalOpen={setDistributionModal}
        modalInner={
          <DistributionCenterModal
            editData={editDcData}
            handleCloseModal={(reload?: boolean) => {
              if (reload) {
                getDistributionList();
              }
              setDistributionModal(false);
              setEditDcData(null);
            }}
            editMode={modalEditMode}
            shouldEditBasicDetails={editDcData ? shouldEditBasicDetails : true}
            shouldEditLabDetails={editDcData ? shouldEditLabDetails : true}
          />
        }
        cstmStyle={"dcModalForm"}
      />
    </>
  );
};

export default DistributionCenter;
