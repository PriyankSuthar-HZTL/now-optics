import React, { useState, FunctionComponent, useEffect } from "react";
import dynamic from "next/dynamic";
import { BreadcrumbProps } from "../../../../host/src/types/Breadcrumb.types";
import { IconDTO } from "../../../../host/src/types/IconSVG.types";
import style from "./BillingClaimStatus.module.scss";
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
import Image from "next/image";
import tableActionIcon from "../../../../assets/Images/icons/tableActionIcon.svg";
import cancelledIcon from "../../../../assets/Images/icons/stop(cancelled).svg";
import DeleteIcon from "@root/assets/Images/icons/delete.svg";
import { links } from "@/constants/billingClaim.constants";
import { billingClaimTableHeader } from "@/constants/billingClaim.constants";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  LOADING_TEXT,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  ActivateBillingClaimStatus,
  DeleteBillingClaimStatus,
  GetBillingClaimStatusGridData,
} from "@/service/billingClaimStatus.service";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  BillingClaimDataDTO,
  BillingClaimTableHeaderDTO,
} from "@/types/billingClaim";
import AddNewBillingClaimStatus from "./AddNewBillingClaimStatus/AddNewBillingClaimStatus";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import useTableFilter from "../../../../host/src/hooks/useTableFilter";
import { useAppSelector } from "@/hooks/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import Permissions from "@/constants/managedCarePermission.constant";
import usePermission from "../../../../host/src/hooks/usePermission";
import useAxiosLoader from "@/hooks/useAxiosLoader";

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const ConfirmationModal = dynamic(
  () => import("host/ConfirmationModal"),
  { ssr: false }
) as React.FunctionComponent<ConfirmationModalProps>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

export default function BillingClaim() {
  const isLoading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [billingClaimRowsCount, setBillingClaimRowCount] = useState<number>(0);
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<string | null>("Id");
  const [isBillingClaimEditMode, setIsBillingClaimEditMode] =
    useState<boolean>(false);
  const [editBillingClaimId, setEditBillingClaimId] = useState<number>(0);
  const [deleteBillingClaimModalOpen, setDeleteBillingClaimModalOpen] =
    useState(false);
  const [deleteBillingClaimId, setDeleteBillingClaimId] = useState<number>(0);
  const [showDeleted, setShowDeleted] = useState<boolean>(false);
  const [deletedRoles, setDeletedRoles] = useState<boolean>(false);
  const [selectedDeletedRole, setSelectedDeletedRole] =
    useState<BillingClaimDataDTO | null>(null);
  const [billingClaimData, setBillingClaimData] = useState<
    BillingClaimDataDTO[]
  >([]);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [addNewBillingClaimStatus, setAddNewBillingClaimStatus] =
    useState(false);

  const [filters, setFilter] = useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(
      billingClaimTableHeader.map((header: BillingClaimTableHeaderDTO) => {
        return {
          id: header.dataKey,
          name: header.label,
          isSort: header.sorting,
          isFilter: header.isFilter,
          type: header.type,
        };
      }),
      (filters) => {
        setPage(0);
        setFilter(filters);
      }
    );

  const [
    isBillingClaimStatusAddPermission,
    isBillingClaimStatusUpdatePermission,
    isBillingClaimStatusDeletePermission,
    isBillingClaimStatusReactivatePermission,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [
        Permissions.BILLING_CLAIM_STATUS.ADD,
        Permissions.BILLING_CLAIM_STATUS.EDIT,
        Permissions.BILLING_CLAIM_STATUS.DELETE,
        Permissions.BILLING_CLAIM_STATUS.REACTIVATE,
      ],
    })
  ) as boolean[];

  usePermission({
    PAGE: Permissions.BILLING_CLAIM_STATUS.PAGE,
    TABS: [],
  });

  const handleAddNewBillingClaimStatusModalOpen = () => {
    setIsBillingClaimEditMode(false);
    setAddNewBillingClaimStatus(true);
  };

  const handeleEditBillingClaimStatusModalOpen = (Id: number) => {
    setEditBillingClaimId(Id);
    setIsBillingClaimEditMode(true);
    setAddNewBillingClaimStatus(true);
  };

  const handleDeleteBillingClaimModalOpen = (Id: number) => {
    setDeleteBillingClaimId(Id);
    setDeleteBillingClaimModalOpen(true);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleReload = () => {
    getBillingClaimStatusGridData();
  };

  const handleSort = (fieldKey: keyof BillingClaimDataDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const deleteBillingClaimStatus = (id: number) => {
    DeleteBillingClaimStatus(id)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getBillingClaimStatusGridData();
        setDeleteBillingClaimModalOpen(false);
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

  const activateDeletedBillingClaimStatus = (role: BillingClaimDataDTO) => {
    ActivateBillingClaimStatus(role.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setShowDeleted(false);
      })
      .catch((err) => {
        const message = err.response
          ? err.response.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const getBillingClaimStatusGridData = async () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetBillingClaimStatusGridData({ ...params, filters }, showDeleted)
      .then((res) => {
        const data = res?.data?.Result;
        setBillingClaimData(data?.Results);
        setBillingClaimRowCount(data?.RowCount);
        setReloadButtonDisabled(false);
        setDeletedRoles(showDeleted);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setReloadButtonDisabled(false);
        setDeletedRoles(showDeleted);
      });
  };

  const showActionColumn = () => {
    if (
      (isBillingClaimStatusDeletePermission ||
        isBillingClaimStatusUpdatePermission) &&
      !deletedRoles
    ) {
      return true;
    } else if (deletedRoles && isBillingClaimStatusReactivatePermission) {
      return true;
    } else {
      return false;
    }
  };

  const headers = () => {
    return billingClaimTableHeader.filter(
      (header: BillingClaimTableHeaderDTO) => {
        if (header.label !== "Action") {
          return header;
        } else if (header.label === "Action" && showActionColumn()) {
          return header;
        }
      }
    );
  };

  useEffect(() => {
    getBillingClaimStatusGridData();
  }, [page, rowsPerPage, order, orderBy, filters, showDeleted]);

  return (
    <>
      {deleteBillingClaimModalOpen && (
        <ConfirmationModal
          content="Are you sure you want to deactivate billing claim status?"
          open={deleteBillingClaimModalOpen}
          handleClose={() => {
            setDeleteBillingClaimModalOpen(false);
          }}
          performAction={() => {
            deleteBillingClaimStatus(deleteBillingClaimId);
          }}
          Id={deleteBillingClaimId}
          btnOneText="CANCEL"
          btnTwoText="YES"
        />
      )}
      {selectedDeletedRole && (
        <ConfirmationModal
          content={
            "Are you sure you want to reactivate this billing claim status?"
          }
          open={selectedDeletedRole ? true : false}
          handleClose={() => {
            setSelectedDeletedRole(null);
          }}
          performAction={() => {
            activateDeletedBillingClaimStatus(selectedDeletedRole!);
            setSelectedDeletedRole(null);
          }}
          Id={selectedDeletedRole!.Id && (selectedDeletedRole!.Id as number)}
          btnOneText={"CANCEL"}
          btnTwoText={"YES"}
        />
      )}
      <Box className={style.billingClaimWrapper}>
        <Breadcrumb links={links} />
        <Box className={style.billingClaimContainer}>
          <Box className={`cardSection ${style.tableContainer}`}>
            <Box className={style.billingClaimHeader}>
              <Box className={style.headerLeft}>
                <Typography className="iris_table_heading">
                  Billing Claim Status
                </Typography>
                <Button
                  onClick={() => {
                    if (filters) {
                      methods.reset();
                    } else {
                      handleReload();
                    }
                  }}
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
                {isBillingClaimStatusReactivatePermission && (
                  <FormControlLabel
                    className={style.viewDeactivatedStoreCheckBoxLabel}
                    control={
                      <Checkbox
                        checked={showDeleted}
                        className={style.viewDeactivatedStoreCheckBox}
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
                {isBillingClaimStatusAddPermission && (
                  <Button
                    className={style.addButton}
                    onClick={handleAddNewBillingClaimStatusModalOpen}
                  >
                    ADD New
                  </Button>
                )}
                <PrimaryModal
                  cstmStyle={"managedCareAddNewBillingClaimStatusModal"}
                  modalOpen={addNewBillingClaimStatus}
                  setModalOpen={setAddNewBillingClaimStatus}
                  modalInner={
                    <AddNewBillingClaimStatus
                      setModalOpen={setAddNewBillingClaimStatus}
                      isBillingClaimEditMode={isBillingClaimEditMode}
                      editBillingClaimId={editBillingClaimId}
                      getBillingClaimData={getBillingClaimStatusGridData}
                    />
                  }
                />
              </Box>
            </Box>
            <Box className={style.billingClaimBody}>
              <div className="iris_table">
                <TableContainer sx={{ overflow: "auto" }}>
                  <Table sx={{ minWidth: 500 }}>
                    <TableHead>
                      <TableRow>
                        {headers().map(
                          (
                            header: BillingClaimTableHeaderDTO,
                            index: number
                          ) => (
                            <TableCell key={index} className="tableHeadContent">
                              <div className="textIconWrapper">
                                {header.sorting ? (
                                  <div
                                    className="tableHeadIcons"
                                    data-testid="sort-click"
                                    onClick={() =>
                                      handleSort(
                                        header.dataKey as keyof BillingClaimDataDTO
                                      )
                                    }
                                  >
                                    <TableSortLabel
                                      active={orderBy === header.dataKey}
                                      direction={
                                        orderBy === header.dataKey
                                          ? order
                                          : "asc"
                                      }
                                    >
                                      <span className="tableHeadText">
                                        {header.label === "Action" &&
                                        deletedRoles
                                          ? "Reactivate"
                                          : header.label}
                                      </span>
                                    </TableSortLabel>
                                  </div>
                                ) : (
                                  <span className="tableHeadText">
                                    {header.label === "Action" && deletedRoles
                                      ? "Reactivate"
                                      : header.label}
                                  </span>
                                )}
                                {header.isFilter ? (
                                  <div
                                    onClick={(e) =>
                                      methods?.handleFilterClick(
                                        e,
                                        {
                                          id: header.dataKey,
                                          name: header.label,
                                          type: header.type,
                                          isSort: header.sorting,
                                          isFilter: header.isFilter,
                                        },
                                        index
                                      )
                                    }
                                    className="tableHeadIcons"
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
                          )
                        )}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {billingClaimData && billingClaimData.length > 0
                        ? billingClaimData.map(
                            (row: BillingClaimDataDTO, index: number) => {
                              return (
                                <TableRow key={index}>
                                  <TableCell className="tableRowContent">
                                    <span className={style.viewImageStyle}>
                                      {row.Name}
                                    </span>
                                  </TableCell>
                                  <TableCell className="tableRowContent">
                                    <span className={style.viewImageStyle}>
                                      {row.Description}
                                    </span>
                                  </TableCell>
                                  <TableCell
                                    className="tableRowContent"
                                    id={style.actionContainer}
                                  >
                                    {showActionColumn() && (
                                      <>
                                        {deletedRoles ? (
                                          <Switch
                                            className={`${style.customSwitchStyle} switchMuiRootStyle `}
                                            classes={{
                                              track: "trackColor",
                                              thumb: "thumbColor",
                                            }}
                                            checked={
                                              selectedDeletedRole?.Id === row.Id
                                            }
                                            onChange={() =>
                                              setSelectedDeletedRole(row)
                                            }
                                          />
                                        ) : (
                                          <div
                                            className={`${style.actionIconContainer} actionIconWrapper `}
                                          >
                                            {!row.IsEditable ? (
                                              <Tooltip title="Cancel">
                                                <Button>
                                                  <Image
                                                    src={cancelledIcon}
                                                    alt="Cancel"
                                                    height={24}
                                                    width={24}
                                                  />
                                                </Button>
                                              </Tooltip>
                                            ) : (
                                              <>
                                                {isBillingClaimStatusUpdatePermission && (
                                                  <Tooltip title="Edit">
                                                    <Button
                                                      onClick={() => {
                                                        handeleEditBillingClaimStatusModalOpen(
                                                          row.Id
                                                        );
                                                      }}
                                                    >
                                                      <Image
                                                        src={tableActionIcon}
                                                        alt="Edit"
                                                        height={24}
                                                        width={24}
                                                      />
                                                    </Button>
                                                  </Tooltip>
                                                )}
                                                {isBillingClaimStatusDeletePermission && (
                                                  <Tooltip title="Deactivate ">
                                                    <Button
                                                      onClick={() => {
                                                        handleDeleteBillingClaimModalOpen(
                                                          row.Id
                                                        );
                                                      }}
                                                    >
                                                      <Image
                                                        src={DeleteIcon}
                                                        alt="deactivate "
                                                        height={20}
                                                        width={16}
                                                      />
                                                    </Button>
                                                  </Tooltip>
                                                )}
                                              </>
                                            )}
                                          </div>
                                        )}
                                      </>
                                    )}
                                  </TableCell>
                                </TableRow>
                              );
                            }
                          )
                        : null}
                      {isLoading &&
                      billingClaimData &&
                      billingClaimData.length === 0 ? (
                        <TableRow
                          sx={{
                            "&:last-child td, &:last-child th": { border: 0 },
                          }}
                        >
                          <TableCell colSpan={6}>{LOADING_TEXT}</TableCell>
                        </TableRow>
                      ) : null}
                      {!isLoading &&
                      billingClaimData &&
                      billingClaimData.length === 0 ? (
                        <TableRow
                          sx={{
                            "&:last-child td, &:last-child th": { border: 0 },
                          }}
                        >
                          <TableCell colSpan={6}>No Record Found</TableCell>
                        </TableRow>
                      ) : null}
                    </TableBody>
                  </Table>
                </TableContainer>
                {billingClaimRowsCount ? (
                  <CustomTablePagination
                    dataCount={billingClaimRowsCount}
                    page={page}
                    setPage={setPage}
                    setRowsPerPage={rowsPerPageChange}
                    rowsPerPage={rowsPerPage}
                  />
                ) : null}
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
              </div>
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}
