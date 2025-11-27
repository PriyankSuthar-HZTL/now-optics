import {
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
import style from "./InsuranceCarrierCredentials.module.scss";
import dynamic from "next/dynamic";
import { FunctionComponent, useEffect, useState } from "react";
import { BreadcrumbProps } from "../../../../host/src/types/Breadcrumb.types";
import { useSnackBar } from "../../contexts/Snackbar/SnackbarContext";
import {
  LOADING_TEXT,
  SNACKBAR_COLOR_TYPE,
} from "../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../host/src/constants/auth.constants";
import { tableQueryParams } from "../../../../host/src/utils/getTableQueryParams";
import { IconDTO } from "../../../../host/src/types/IconSVG.types";
import tableActionIcon from "../../../../assets/Images/icons/tableActionIcon.svg";
import deleteIcon from "../../../../assets/Images/icons/deleteIcon.svg";
import { CustomTablePaginationDTO } from "../../../../host/src/types/customTablePagination.types";
import Image from "next/image";
import { TableFilterDTO } from "../../../../host/src/types/TableFilter.types";
import {
  insuranceCarrierCredentialsTableHeader,
  links,
} from "@/constants/insuranceCarrierCredentials.constant";
import {
  ActivateInsuranceCarrierCredentials,
  DeleteInsuranceCarrierCredentials,
  GetInsuranceCarriersCredentialsGridData,
} from "@/service/insuranceCarrierCredentials.service";
import {
  InsuranceCarrierCredentialsDataDTO,
  InsuranceCarrierCredentialsTableHeaderDTO,
} from "@/types/insuranceCarrierCredentials.types";
import AddNewInsuranceCarrierCredentials from "./AddNewInsuranceCarrierCredentials/AddNewinsuranceCarrierCredentials";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import useTableFilter from "../../../../host/src/hooks/useTableFilter";
import { useAppSelector } from "@/hooks/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import Permissions from "@/constants/managedCarePermission.constant";
import usePermission from "../../../../host/src/hooks/usePermission";
import useAxiosLoader from "@/hooks/useAxiosLoader";

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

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

function InsuranceCarrierCredentials() {
  const isLoading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const [reloadButtonDisabled, setReloadButtonDisabled] = useState(false);
  const [insuranceCarrierCredentialsData, setInsuranceCarrierCredentialsData] =
    useState<InsuranceCarrierCredentialsDataDTO[]>([]);
  const [
    insuranceCarrierCredentialsDataRowCount,
    setInsuranceCarrierCredentialsDataRowCount,
  ] = useState<number>(0);
  const [selectedDeletedRole, setSelectedDeletedRole] =
    useState<InsuranceCarrierCredentialsDataDTO | null>(null);
  const [deletedRoles, setDeletedRoles] = useState<boolean>(false);
  const [showDeleted, setShowDeleted] = useState<boolean>(false);
  const [addNewInsuranceCarrier, setAddNewInsuranceCarrier] = useState(false);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<string>("Id");
  const [isInsuranceCarrierEditMode, setIsInsuranceCarrierEditMode] =
    useState<boolean>(false);
  const [editInsuranceCarrierId, setEditInsuranceCarrierId] =
    useState<number>(0);
  const [deleteInsuranceCarrierModalOpen, setDeleteInsuranceCarrierModalOpen] =
    useState(false);
  const [deleteInsuranceCarrierId, setDeleteInsuranceCarrierId] =
    useState<number>(0);

  const [filters, setFilter] = useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(
      insuranceCarrierCredentialsTableHeader.map(
        (header: InsuranceCarrierCredentialsTableHeaderDTO) => {
          return {
            id: header.dataKey,
            name: header.label,
            isSort: header.sorting,
            isFilter: header.isFilter,
            type: header.type,
          };
        }
      ),
      (filters) => {
        setPage(0);
        setFilter(filters);
      }
    );

  const [
    isInsuranceCarrierCredentialsAddPermission,
    isInsuranceCarrierCredentialsUpdatePermission,
    isInsuranceCarrierCredentialsDeletePermission,
    isInsuranceCarrierCredentialsReactivatePermission,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [
        Permissions.INSURANCE_CARRIER_CREDENTIALS.ADD,
        Permissions.INSURANCE_CARRIER_CREDENTIALS.EDIT,
        Permissions.INSURANCE_CARRIER_CREDENTIALS.DELETE,
        Permissions.INSURANCE_CARRIER_CREDENTIALS.REACTIVATE,
      ],
    })
  ) as boolean[];

  usePermission({
    PAGE: Permissions.INSURANCE_CARRIER_CREDENTIALS.PAGE,
    TABS: [],
  });

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleSort = (fieldKey: keyof InsuranceCarrierCredentialsDataDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const handleAddNewCarrierModalOpen = () => {
    setIsInsuranceCarrierEditMode(false);
    setAddNewInsuranceCarrier(true);
  };

  const handleEditCarrierModalOpen = (Id: number) => {
    setEditInsuranceCarrierId(Id);
    setIsInsuranceCarrierEditMode(true);
    setAddNewInsuranceCarrier(true);
  };

  const handleReload = () => {
    getInsuranceCarrierCredentialsData();
  };

  const handleDeleteInsuranceModalOpen = (Id: number) => {
    setDeleteInsuranceCarrierId(Id);
    setDeleteInsuranceCarrierModalOpen(true);
  };

  const handleViewDeactivatedRecords = () => {
    setPage(0);
    setShowDeleted(!showDeleted);
  };

  const getInsuranceCarrierCredentialsData = async () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetInsuranceCarriersCredentialsGridData({ ...params, filters }, showDeleted)
      .then((res) => {
        const data = res?.data?.Result;
        setInsuranceCarrierCredentialsData(data?.Results);
        setInsuranceCarrierCredentialsDataRowCount(data?.RowCount);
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

  const deleteInsuranceCarrierCredentials = (id: number) => {
    DeleteInsuranceCarrierCredentials(id)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getInsuranceCarrierCredentialsData();
        setDeleteInsuranceCarrierModalOpen(false);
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

  const activateDeletedInsuranceCarrierCredentials = (
    role: InsuranceCarrierCredentialsDataDTO
  ) => {
    ActivateInsuranceCarrierCredentials(role.Id)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setShowDeleted(false);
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

  const showActionColumn = () => {
    if (
      (isInsuranceCarrierCredentialsDeletePermission ||
        isInsuranceCarrierCredentialsUpdatePermission) &&
      !deletedRoles
    ) {
      return true;
    } else if (
      deletedRoles &&
      isInsuranceCarrierCredentialsReactivatePermission
    ) {
      return true;
    } else {
      return false;
    }
  };

  const headers = () => {
    return insuranceCarrierCredentialsTableHeader.filter(
      (header: InsuranceCarrierCredentialsTableHeaderDTO) => {
        if (header.label !== "Action") {
          return header;
        } else if (header.label === "Action" && showActionColumn()) {
          return header;
        }
      }
    );
  };

  useEffect(() => {
    getInsuranceCarrierCredentialsData();
  }, [page, rowsPerPage, order, orderBy, filters, showDeleted]);
  return (
    <>
      {deleteInsuranceCarrierModalOpen && (
        <ConfirmationModal
          content="Are you sure you want to deactivate store credentials?"
          open={deleteInsuranceCarrierModalOpen}
          handleClose={() => {
            setDeleteInsuranceCarrierModalOpen(false);
          }}
          performAction={() => {
            deleteInsuranceCarrierCredentials(deleteInsuranceCarrierId);
          }}
          Id={deleteInsuranceCarrierId}
          btnOneText="CANCEL"
          btnTwoText="YES"
        />
      )}
      {selectedDeletedRole && (
        <ConfirmationModal
          content={
            "Are you sure you want to reactivate this store credentials?"
          }
          open={selectedDeletedRole ? true : false}
          handleClose={() => {
            setSelectedDeletedRole(null);
          }}
          performAction={() => {
            activateDeletedInsuranceCarrierCredentials(selectedDeletedRole!);
            setSelectedDeletedRole(null);
          }}
          Id={selectedDeletedRole!.Id && (selectedDeletedRole!.Id as number)}
          btnOneText={"CANCEL"}
          btnTwoText={"YES"}
        />
      )}
      <Box className={style.InsuranceCarrierCredentialsWrapper}>
        <Breadcrumb links={links} />
        <Box className={style.InsuranceCarrierCredentialsContainer}>
          <Box className={`cardSection ${style.tableContainer}`}>
            <Box className={style.InsuranceCarrierCredentialsHeader}>
              <Box className={style.headerLeft}>
                <Typography className="iris_table_heading">
                  Store Credentials
                </Typography>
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
                {isInsuranceCarrierCredentialsReactivatePermission && (
                  <FormControlLabel
                    className={style.viewDeactivatedRecordsCheckBoxLabel}
                    control={
                      <Checkbox
                        checked={showDeleted}
                        className={style.viewDeactivatedRecordsCheckBox}
                        onChange={handleViewDeactivatedRecords}
                      />
                    }
                    label={
                      <span
                        className={
                          style.viewDeactivatedRecordsCheckBoxLabelText
                        }
                      >
                        View Deactivated
                      </span>
                    }
                  />
                )}
                {isInsuranceCarrierCredentialsAddPermission && (
                  <Button
                    className={style.addButton}
                    onClick={handleAddNewCarrierModalOpen}
                  >
                    ADD New
                  </Button>
                )}
                <PrimaryModal
                  cstmStyle={"managedCareAddNewInsuranceCarrierModal"}
                  modalOpen={addNewInsuranceCarrier}
                  setModalOpen={setAddNewInsuranceCarrier}
                  modalInner={
                    <AddNewInsuranceCarrierCredentials
                      setModalOpen={setAddNewInsuranceCarrier}
                      isInsuranceCarrierEditMode={isInsuranceCarrierEditMode}
                      editInsuranceCarrierId={editInsuranceCarrierId}
                      getInsuranceCarrierData={
                        getInsuranceCarrierCredentialsData
                      }
                    />
                  }
                />
              </Box>
            </Box>
            <Box>
              <div className="iris_table">
                <TableContainer sx={{ overflow: "auto" }}>
                  <Table sx={{ minWidth: 500 }}>
                    <TableHead>
                      <TableRow>
                        {headers().map(
                          (
                            header: InsuranceCarrierCredentialsTableHeaderDTO,
                            index: number
                          ) => (
                            <TableCell
                              key={index}
                              className="tableHeadContent"
                              style={{
                                width: header.label == "Action" ? "6%" : "",
                              }}
                            >
                              <div className="textIconWrapper">
                                {header.sorting ? (
                                  <div
                                    className="tableHeadIcons"
                                    aria-label="Sort button"
                                    onClick={() =>
                                      handleSort(
                                        header.dataKey as keyof InsuranceCarrierCredentialsDataDTO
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
                      {insuranceCarrierCredentialsData &&
                      insuranceCarrierCredentialsData.length > 0
                        ? insuranceCarrierCredentialsData.map(
                            (row: InsuranceCarrierCredentialsDataDTO) => (
                              <TableRow key={row.Id}>
                                <TableCell className="tableRowContent">
                                  {row.InsuranceCarrierName}
                                </TableCell>
                                <TableCell className="tableRowContent">
                                  {row.StoreName}
                                </TableCell>
                                <TableCell className="tableRowContent">
                                  {row.CredentialType}
                                </TableCell>
                                <TableCell className="tableRowContent">
                                  {row.ExamUsername}
                                </TableCell>
                                <TableCell className="tableRowContent">
                                  {row.ExamPassword}
                                </TableCell>
                                <TableCell className="tableRowContent">
                                  {row.MaterialUsername}
                                </TableCell>
                                <TableCell className="tableRowContent">
                                  {row.MaterialPassword}
                                </TableCell>
                                {showActionColumn() && (
                                  <>
                                    {deletedRoles ? (
                                      <TableCell
                                        className="tableRowContent"
                                        id={style.actionContainer}
                                      >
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
                                      </TableCell>
                                    ) : (
                                      <TableCell className="tableRowContent">
                                        <div className="actionIconWrapper">
                                          {isInsuranceCarrierCredentialsUpdatePermission && (
                                            <Tooltip title="Edit">
                                              <Button
                                                onClick={() =>
                                                  handleEditCarrierModalOpen(
                                                    row.Id
                                                  )
                                                }
                                              >
                                                <Image
                                                  src={tableActionIcon}
                                                  width={24}
                                                  height={24}
                                                  alt={"Edit"}
                                                />
                                              </Button>
                                            </Tooltip>
                                          )}

                                          {isInsuranceCarrierCredentialsDeletePermission && (
                                            <Tooltip title="Deactivate ">
                                              <Button
                                                onClick={() =>
                                                  handleDeleteInsuranceModalOpen(
                                                    row.Id
                                                  )
                                                }
                                              >
                                                <Image
                                                  src={deleteIcon}
                                                  width={20}
                                                  height={16}
                                                  alt={"Deactivate"}
                                                />
                                              </Button>
                                            </Tooltip>
                                          )}
                                        </div>
                                      </TableCell>
                                    )}
                                  </>
                                )}
                              </TableRow>
                            )
                          )
                        : null}
                      {isLoading &&
                      insuranceCarrierCredentialsData &&
                      insuranceCarrierCredentialsData.length == 0 ? (
                        <TableRow
                          sx={{
                            "&:last-child td, &:last-child th": { border: 0 },
                          }}
                        >
                          <TableCell colSpan={6}>{LOADING_TEXT}</TableCell>
                        </TableRow>
                      ) : null}
                      {!isLoading &&
                      insuranceCarrierCredentialsData &&
                      insuranceCarrierCredentialsData.length == 0 ? (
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
              </div>
              {insuranceCarrierCredentialsDataRowCount ? (
                <CustomTablePagination
                  dataCount={insuranceCarrierCredentialsDataRowCount}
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
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default InsuranceCarrierCredentials;
