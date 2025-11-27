import dynamic from "next/dynamic";
import React, { FunctionComponent, useEffect, useState } from "react";
import dayjs from "dayjs";
import { BreadcrumbProps } from "../../../../host/src/types/Breadcrumb.types";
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
import style from "./InsuranceCarriers.module.scss";
import { IconDTO } from "../../../../host/src/types/IconSVG.types";
import {
  links,
  insuranceCarriersTableHeader,
} from "../../constants/insuranceCarriers.constants";
import Image from "next/image";
import tableActionIcon from "../../../../assets/Images/icons/tableActionIcon.svg";
import addFormIcon from "../../../../assets/Images/icons/addFormIcon.svg";
import deleteIcon from "../../../../assets/Images/icons/deleteIcon.svg";
import printIcon from "../../../../assets/Images/icons/printIcon.svg";
import { PrimaryModalDTO } from "../../../../host/src/types/PrimaryModal.types";
import AddNewCarrier from "./AddNewCarrier/AddNewCarrier";
import {
  InsuranceCarrierDataDTO,
  InsuranceCarrierTableHeaderDTO,
} from "../../types/insuranceCarriers.types";
import {
  ActivateInsuranceCarrier,
  DeleteInsuranceCarrier,
  GetInsuranceCarriersGridData,
} from "../../service/insuranceCarrier.service";
import { CustomTablePaginationDTO } from "../../../../host/src/types/customTablePagination.types";
import { tableQueryParams } from "../../../../host/src/utils/getTableQueryParams";
import { useSnackBar } from "../../contexts/Snackbar/SnackbarContext";
import {
  DATE_FORMAT,
  LOADING_TEXT,
  SNACKBAR_COLOR_TYPE,
} from "../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../host/src/constants/auth.constants";
import { useRouter } from "next/router";
import AddNewPlan from "../InsurancePlans/AddNewPlan/AddNewPlan";
import { ConfirmationModalProps } from "../../../../host/src/types/confirmationModal.types";
import { TableFilterDTO } from "../../../../host/src/types/TableFilter.types";
import Link from "next/link";
import useTableFilter from "../../../../host/src/hooks/useTableFilter";
import { useAppSelector } from "../../hooks/useStore";
import { GetPermissionConfig } from "../../../../host/src/config/permissionConfig";
import usePermission from "@root/host/src/hooks/usePermission";
import Permissions from "@/constants/managedCarePermission.constant";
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

function InsuranceCarriers() {
  const { showSnackBar } = useSnackBar();
  const isLoading = useAxiosLoader();
  const router = useRouter();
  const [addNewCarrierModalOpen, setAddNewCarrierModalOpen] = useState(false);
  const [insurenceCarriersData, setInsurenceCarriersData] = useState<
    InsuranceCarrierDataDTO[]
  >([]);
  const [insuranceCarriersDataRowCount, setInsuranceCarriersDataRowCount] =
    useState<number>(0);
  const [selectedDeletedRole, setSelectedDeletedRole] =
    useState<InsuranceCarrierDataDTO | null>(null);
  const [deletedRoles, setDeletedRoles] = useState<boolean>(false);
  const [showDeleted, setShowDeleted] = useState<boolean>(false);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = React.useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("Id");
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [deleteCarrierModalOpen, setDeleteCarrierModalOpen] = useState(false);
  const [deleteCarrierId, setDeleteCarrierId] = useState<number>(0);
  const [isCarrierEditMode, setIsCarrierEditMode] = useState<boolean>(false);
  const [editCarrierId, setEditCarrierId] = useState<number>(0);
  const [addNewPlanModalOpen, setAddNewPlanModalOpen] = useState(false);
  const [addPlanInsuranceCarrier, setAddPlanInsuranceCarrier] =
    useState<InsuranceCarrierDataDTO>({} as InsuranceCarrierDataDTO);

  const [filters, setFilter] = useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(
      insuranceCarriersTableHeader.map(
        (header: InsuranceCarrierTableHeaderDTO) => {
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

  const handleAddNewCarrierModalOpen = () => {
    setIsCarrierEditMode(false);
    setAddNewCarrierModalOpen(true);
  };

  const handleDeleteCarrierModalOpen = (Id: number) => {
    setDeleteCarrierId(Id);
    setDeleteCarrierModalOpen(true);
  };

  const handeleEditCarrierModalOpen = (Id: number) => {
    setEditCarrierId(Id);
    setIsCarrierEditMode(true);
    setAddNewCarrierModalOpen(true);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const getInsuranceCarriersData = async () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetInsuranceCarriersGridData(showDeleted, { ...params, filters })
      .then((res) => {
        const data = res?.data?.Result;
        setInsurenceCarriersData(data?.Results);
        setInsuranceCarriersDataRowCount(data?.RowCount);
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

  const handleSort = (fieldKey: keyof InsuranceCarrierDataDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const handleReload = () => {
    getInsuranceCarriersData();
  };

  const handleViewInsurancePlan = (id: number) => {
    router.push({
      pathname: `${router.asPath}/insurance-plans/`,
      query: { carrierId: id },
    });
  };

  const handleViewDeactivatedRecords = () => {
    setPage(0);
    setShowDeleted(!showDeleted);
  };

  const handleAddNewPlan = (insuranceCarrier: InsuranceCarrierDataDTO) => {
    setAddNewPlanModalOpen(true);
    setAddPlanInsuranceCarrier(insuranceCarrier);
  };

  const activateDeletedInsuranceCarrier = (role: InsuranceCarrierDataDTO) => {
    ActivateInsuranceCarrier(role.Id)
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

  const deleteInsuranceCarrier = (id: number) => {
    DeleteInsuranceCarrier(id)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getInsuranceCarriersData();
        setDeleteCarrierModalOpen(false);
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

  const [
    isSaveInsuranceCarrierPermission,
    isUpdateInsuranceCarrierPermission,
    isRemoveInsuranceCarrierPermission,
    isReactiveInsuranceCarrierByIdPermission,
    isSaveInsurancePlanPermission,
    isGetInsurancePlanGridPermission,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [
        Permissions.INSURANCE_CARRIER.ADD,
        Permissions.INSURANCE_CARRIER.EDIT,
        Permissions.INSURANCE_CARRIER.DELETE,
        Permissions.INSURANCE_CARRIER.REACTIVATE,
        Permissions.INSURANCE_PLAN.ADD,
        Permissions.INSURANCE_PLAN.GET_TABLE_DATA,
      ],
    })
  ) as boolean[];

  usePermission({
    PAGE: Permissions.INSURANCE_CARRIER.PAGE,
    TABS: [],
  });

  const showActionColumn = () => {
    if (
      (isSaveInsuranceCarrierPermission ||
        isUpdateInsuranceCarrierPermission) &&
      !deletedRoles
    ) {
      return true;
    } else if (deletedRoles && isReactiveInsuranceCarrierByIdPermission) {
      return true;
    } else {
      return false;
    }
  };

  const headers = () => {
    return insuranceCarriersTableHeader.filter(
      (header: InsuranceCarrierTableHeaderDTO) => {
        if (header.label !== "Action" && header.label != "Deactivated Date") {
          return header;
        } else if (header.label === "Action" && showActionColumn()) {
          return header;
        } else if (header.label === "Deactivated Date" && showDeleted) {
          return header;
        }
      }
    );
  };

  useEffect(() => {
    getInsuranceCarriersData();
  }, [page, rowsPerPage, order, orderBy, showDeleted, filters]);

  return (
    <>
      {deleteCarrierModalOpen && (
        <ConfirmationModal
          content="Are you sure you want to deactivate insurance carrier?"
          open={deleteCarrierModalOpen}
          handleClose={() => {
            setDeleteCarrierModalOpen(false);
          }}
          performAction={() => {
            deleteInsuranceCarrier(deleteCarrierId);
          }}
          Id={deleteCarrierId}
          btnOneText="CANCEL"
          btnTwoText="YES"
        />
      )}
      <PrimaryModal
        cstmStyle={"managedCareAddNewCarrierModal"}
        modalOpen={addNewCarrierModalOpen}
        setModalOpen={setAddNewCarrierModalOpen}
        modalInner={
          <AddNewCarrier
            setModalOpen={setAddNewCarrierModalOpen}
            isCarrierEditMode={isCarrierEditMode}
            editCarrierId={editCarrierId}
            getInsuranceCarriersData={getInsuranceCarriersData}
          />
        }
      />

      <PrimaryModal
        cstmStyle={"managedCareAddNewPlanModal"}
        modalOpen={addNewPlanModalOpen}
        setModalOpen={setAddNewPlanModalOpen}
        modalInner={
          <AddNewPlan
            setModalOpen={setAddNewPlanModalOpen}
            insuranceCarrier={addPlanInsuranceCarrier}
          />
        }
      />
      {selectedDeletedRole && (
        <ConfirmationModal
          content={
            "Are you sure you want to reactivate this insurance carrier?"
          }
          open={selectedDeletedRole ? true : false}
          handleClose={() => {
            setSelectedDeletedRole(null);
          }}
          performAction={() => {
            activateDeletedInsuranceCarrier(selectedDeletedRole!);
            setSelectedDeletedRole(null);
          }}
          Id={selectedDeletedRole!.Id && (selectedDeletedRole!.Id as number)}
          btnOneText={"CANCEL"}
          btnTwoText={"YES"}
        />
      )}
      <Box className={style.InsuranceCarriersWrapper}>
        <Breadcrumb links={links} />
        <Box className={style.InsuranceCarriersContainer}>
          <Box className={`cardSection ${style.tableContainer}`}>
            <Box className={style.InsuranceCarriersHeader}>
              <Box className={style.headerLeft}>
                <Typography
                  className="iris_table_heading"
                  variant="h1"
                  component="h1"
                >
                  Insurance Carriers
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
                  data-testid="reload-button"
                  aria-label="Reload Button"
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
                {isGetInsurancePlanGridPermission && (
                  <Link
                    href="/managed-care/insurance-plans"
                    className={style.viewAllPlanLink}
                  >
                    View All Insurance Plans
                  </Link>
                )}
                <FormControlLabel
                  className={style.viewDeactivatedRecordsCheckBoxLabel}
                  control={
                    <Checkbox
                      checked={showDeleted}
                      className={style.viewDeactivatedRecordsCheckBox}
                      onChange={handleViewDeactivatedRecords}
                      data-testid="view-deactivated-records-checkbox"
                    />
                  }
                  label={
                    <span
                      className={style.viewDeactivatedRecordsCheckBoxLabelText}
                    >
                      View Deactivated
                    </span>
                  }
                />
                {isSaveInsuranceCarrierPermission && (
                  <Button
                    className={style.addButton}
                    onClick={handleAddNewCarrierModalOpen}
                    data-testid="add-new-carrier-modal-open-button"
                  >
                    ADD New
                  </Button>
                )}
              </Box>
            </Box>
            <Box className={style.insuranceCarriersBody}>
              <div className="iris_table">
                <TableContainer sx={{ overflow: "auto" }}>
                  <Table sx={{ minWidth: 500 }}>
                    <TableHead>
                      <TableRow>
                        {headers().map(
                          (
                            header: InsuranceCarrierTableHeaderDTO,
                            index: number
                          ) => (
                            <TableCell key={index} className="tableHeadContent">
                              <div className="textIconWrapper">
                                {header.sorting ? (
                                  <div
                                    className="tableHeadIcons"
                                    aria-label="Sort Button"
                                    data-testid={`sort-button-${header.dataKey}`}
                                    onClick={() =>
                                      handleSort(
                                        header.dataKey as keyof InsuranceCarrierDataDTO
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
                      {insurenceCarriersData && insurenceCarriersData?.length
                        ? insurenceCarriersData.map(
                            (row: InsuranceCarrierDataDTO) => (
                              <TableRow key={row.Code}>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-code`}
                                >
                                  {row.Code}
                                </TableCell>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-carrier-type`}
                                >
                                  {row.CarrierType}
                                </TableCell>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-description`}
                                >
                                  {row.Description}
                                </TableCell>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-is-group-id-mandatory`}
                                >
                                  {row.IsGroupIdMandatory ? "Yes" : "No"}
                                </TableCell>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-is-employer-name-mandatory`}
                                >
                                  {row.IsEmployerNameMandatory ? "Yes" : "No"}
                                </TableCell>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-is-exam-authorization-required`}
                                >
                                  {row.IsExamAuthorizationRequired
                                    ? "Yes"
                                    : "No"}
                                </TableCell>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-is-material-authorization-required`}
                                >
                                  {row.IsMaterialAuthorizationRequired
                                    ? "Yes"
                                    : "No"}
                                </TableCell>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-process-mode`}
                                >
                                  {row.ProcessMode}
                                </TableCell>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-billing-cpt-code-id-for-new-patient`}
                                >
                                  {row.BillingCptCodeIdForNewPatient}
                                </TableCell>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-billing-cpt-code-id-for-existing-patient`}
                                >
                                  {row.BillingCptCodeIdForExistingPatient}
                                </TableCell>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-created-on`}
                                >
                                  {row.CreatedOn
                                    ? dayjs(row.CreatedOn).format(DATE_FORMAT)
                                    : ""}
                                </TableCell>
                                {showDeleted && (
                                  <TableCell
                                    className="tableRowContent"
                                    data-testid={`table-cell-billing-cpt-code-id-for-existing-patient`}
                                  >
                                    {row.DeactivatedOn != null &&
                                      dayjs(row.DeactivatedOn).format(
                                        DATE_FORMAT
                                      )}
                                  </TableCell>
                                )}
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
                                        <Box
                                          display={"flex"}
                                          flexDirection={"row"}
                                          justifyContent={"space-around"}
                                          alignItems={"center"}
                                        >
                                          {isSaveInsurancePlanPermission && (
                                            <Tooltip title="Add Plan" arrow>
                                              <Button
                                                className={
                                                  style.tableActionButton
                                                }
                                                onClick={() => {
                                                  handleAddNewPlan(row);
                                                }}
                                              >
                                                <Image
                                                  src={addFormIcon}
                                                  width={20}
                                                  height={20}
                                                  alt={"Add Plan"}
                                                />
                                              </Button>
                                            </Tooltip>
                                          )}
                                          {isGetInsurancePlanGridPermission && (
                                            <Tooltip title="View Plan" arrow>
                                              <Button
                                                className={
                                                  style.tableActionButton
                                                }
                                                data-testid={`view-plan-button`}
                                              >
                                                <Image
                                                  src={printIcon}
                                                  width={20}
                                                  height={20}
                                                  alt={"View Plan"}
                                                  onClick={() => {
                                                    handleViewInsurancePlan(
                                                      row.Id
                                                    );
                                                  }}
                                                />
                                              </Button>
                                            </Tooltip>
                                          )}
                                          {isUpdateInsuranceCarrierPermission && (
                                            <Tooltip title="Edit" arrow>
                                              <Button
                                                className={
                                                  style.tableActionButton
                                                }
                                                onClick={() => {
                                                  handeleEditCarrierModalOpen(
                                                    row.Id
                                                  );
                                                }}
                                                data-testid={`edit-button`}
                                              >
                                                <Image
                                                  src={tableActionIcon}
                                                  width={20}
                                                  height={20}
                                                  alt={"Edit"}
                                                />
                                              </Button>
                                            </Tooltip>
                                          )}
                                          {isRemoveInsuranceCarrierPermission && (
                                            <Tooltip title="Deactivate" arrow>
                                              <Button
                                                className={
                                                  style.tableActionButton
                                                }
                                                onClick={() => {
                                                  handleDeleteCarrierModalOpen(
                                                    row.Id
                                                  );
                                                }}
                                                data-testid={`delete-button`}
                                              >
                                                <Image
                                                  src={deleteIcon}
                                                  width={20}
                                                  height={20}
                                                  alt={"Deactivate"}
                                                />
                                              </Button>
                                            </Tooltip>
                                          )}
                                        </Box>
                                      </TableCell>
                                    )}
                                  </>
                                )}
                              </TableRow>
                            )
                          )
                        : null}
                      {isLoading &&
                      insurenceCarriersData &&
                      insurenceCarriersData?.length === 0 ? (
                        <TableRow
                          sx={{
                            "&:last-child td, &:last-child th": { border: 0 },
                          }}
                        >
                          <TableCell colSpan={6}>{LOADING_TEXT}</TableCell>
                        </TableRow>
                      ) : null}
                      {!isLoading &&
                      insurenceCarriersData &&
                      insurenceCarriersData?.length === 0 ? (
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
              <CustomTablePagination
                dataCount={insuranceCarriersDataRowCount}
                page={page}
                setPage={setPage}
                setRowsPerPage={rowsPerPageChange}
                rowsPerPage={rowsPerPage}
              />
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

export default InsuranceCarriers;
