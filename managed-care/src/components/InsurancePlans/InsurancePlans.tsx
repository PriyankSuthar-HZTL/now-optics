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
import style from "./InsurancePlans.module.scss";
import {
  insurancePlansTableHeader,
  links,
} from "../../constants/insurancePlans.constants";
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
import {
  ActivateInsurancePlan,
  DeleteInsurancePlan,
  GetInsurancePlansDataGrid,
} from "../../service/insurancePlans.service";
import { useRouter } from "next/router";
import { IconDTO } from "../../../../host/src/types/IconSVG.types";
import tableActionIcon from "../../../../assets/Images/icons/tableActionIcon.svg";
import deleteIcon from "../../../../assets/Images/icons/deleteIcon.svg";
import { CustomTablePaginationDTO } from "../../../../host/src/types/customTablePagination.types";
import {
  InsurancePlanDataDTO,
  InsurancePlansTableHeaderDTO,
} from "../../types/insurancePlans.types";
import Image from "next/image";
import { TableFilterDTO } from "../../../../host/src/types/TableFilter.types";
import { ConfirmationModalProps } from "../../../../host/src/types/confirmationModal.types";
import AddNewPlan from "./AddNewPlan/AddNewPlan";
import { PrimaryModalDTO } from "../../../../host/src/types/PrimaryModal.types";
import useTableFilter from "../../../../host/src/hooks/useTableFilter";
import Permissions from "@/constants/managedCarePermission.constant";
import { useAppSelector } from "../../hooks/useStore";
import { GetPermissionConfig } from "../../../../host/src/config/permissionConfig";
import usePermission from "@root/host/src/hooks/usePermission";
import useAxiosLoader from "@/hooks/useAxiosLoader";

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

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

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

function InsurancePlans() {
  const isLoading = useAxiosLoader();
  const router = useRouter();
  const { showSnackBar } = useSnackBar();
  const [reloadButtonDisabled, setReloadButtonDisabled] = useState(false);
  const [insurancePlansData, setInsurencePlansData] = useState<
    InsurancePlanDataDTO[]
  >([]);
  const [insurancePlansDataRowCount, setInsurancePlansDataRowCount] =
    useState<number>(0);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<string>("Id");
  const [selectedDeletedRole, setSelectedDeletedRole] =
    useState<InsurancePlanDataDTO | null>(null);
  const [deletedRoles, setDeletedRoles] = useState<boolean>(false);
  const [showDeleted, setShowDeleted] = useState<boolean>(false);
  const [deletePlanId, setDeletePlanId] = useState<number>(0);
  const [openPlanDeleteModal, setOpenPlanDeleteModal] =
    useState<boolean>(false);
  const [editPlanId, setEditPlanId] = useState<number>(0);
  const [editPlanModalOpen, setEditPlanModalOpen] = useState<boolean>(false);

  const [filters, setFilter] = useState("");

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(
      insurancePlansTableHeader.map((header: InsurancePlansTableHeaderDTO) => {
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

  const [carrierId, setCarrierId] = useState<number | null>(
    parseInt(router.query?.carrierId as string)
  );

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleSort = (fieldKey: keyof InsurancePlanDataDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const deletePlan = (id: number) => {
    DeleteInsurancePlan(id)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getInsurancePlansData();
        setOpenPlanDeleteModal(false);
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

  const handleDeletePlan = (id: number) => {
    setDeletePlanId(id);
    setOpenPlanDeleteModal(true);
  };

  const handleViewDeactivatedRecords = () => {
    setPage(0);
    setShowDeleted(!showDeleted);
  };

  const handleReload = () => {
    getInsurancePlansData();
  };

  const getInsurancePlansData = async () => {
    if (carrierId === 0 || (carrierId && carrierId < 0)) {
      return;
    }
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);

    GetInsurancePlansDataGrid(showDeleted, { ...params, filters }, carrierId)
      .then((res) => {
        const data = res?.data?.Result;
        setInsurencePlansData(data?.Results);
        setInsurancePlansDataRowCount(data?.RowCount);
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

  const handlePlanEdit = (id: number) => {
    setEditPlanModalOpen(true);
    setEditPlanId(id);
  };

  const activateDeletedInsurancePlan = (role: InsurancePlanDataDTO) => {
    ActivateInsurancePlan(role.Id)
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

  const [
    isUpdateInsurancePlanPermission,
    isRemoveInsurancePlanPermission,
    isReactiveInsurancePlanPermission,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [
        Permissions.INSURANCE_PLAN.EDIT,
        Permissions.INSURANCE_PLAN.DELETE,
        Permissions.INSURANCE_PLAN.REACTIVATE,
      ],
    })
  ) as boolean[];

  usePermission({
    PAGE: Permissions.INSURANCE_PLAN.PAGE,
    TABS: [],
  });

  const showActionColumn = () => {
    if (
      (isRemoveInsurancePlanPermission || isUpdateInsurancePlanPermission) &&
      !deletedRoles
    ) {
      return true;
    } else if (deletedRoles && isReactiveInsurancePlanPermission) {
      return true;
    } else {
      return false;
    }
  };

  const headers = () => {
    return insurancePlansTableHeader.filter(
      (header: InsurancePlansTableHeaderDTO) => {
        if (header.label !== "Action") {
          return header;
        } else if (header.label === "Action" && showActionColumn()) {
          return header;
        }
      }
    );
  };

  useEffect(() => {
    router.query?.carrierId
      ? setCarrierId(parseInt(router.query?.carrierId as string))
      : setCarrierId(null);
  }, [router.query?.carrierId]);

  useEffect(() => {
    getInsurancePlansData();
  }, [carrierId, showDeleted, page, rowsPerPage, order, orderBy, filters]);

  return (
    <>
      {openPlanDeleteModal && (
        <ConfirmationModal
          content="Are you sure you want to deactivate insurance plan?"
          open={openPlanDeleteModal}
          handleClose={() => {
            setOpenPlanDeleteModal(false);
            setDeletePlanId(0);
          }}
          performAction={() => {
            deletePlan(deletePlanId);
          }}
          Id={deletePlanId}
          btnOneText="CANCEL"
          btnTwoText="YES"
        />
      )}
      <PrimaryModal
        cstmStyle={"managedCareAddNewPlanModal"}
        modalOpen={editPlanModalOpen}
        setModalOpen={setEditPlanModalOpen}
        modalInner={
          <AddNewPlan
            setModalOpen={setEditPlanModalOpen}
            editPlanId={editPlanId}
            isInEditMode={true}
            getInsurancePlansData={getInsurancePlansData}
          />
        }
      />
      {selectedDeletedRole && (
        <ConfirmationModal
          content={"Are you sure you want to reactivate this insurance plan?"}
          open={selectedDeletedRole ? true : false}
          handleClose={() => {
            setSelectedDeletedRole(null);
          }}
          performAction={() => {
            activateDeletedInsurancePlan(selectedDeletedRole!);
            setSelectedDeletedRole(null);
          }}
          Id={selectedDeletedRole!.Id && (selectedDeletedRole!.Id as number)}
          btnOneText={"CANCEL"}
          btnTwoText={"YES"}
        />
      )}
      <Box className={style.InsurancePlansWrapper}>
        <Breadcrumb links={links} />
        <Box className={style.InsurancePlansContainer}>
          <Box className={`cardSection ${style.tableContainer}`}>
            <Box className={style.InsurancePlansHeader}>
              <Box className={style.headerLeft}>
                <Typography className="iris_table_heading">
                  Insurance Plans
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
                  aria-label="Reload button"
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
              </Box>
            </Box>
            <Box className={style.insurancePlansBody}>
              <div className="iris_table">
                <TableContainer sx={{ overflow: "auto" }}>
                  <Table sx={{ minWidth: 500 }}>
                    <TableHead>
                      <TableRow>
                        {headers().map(
                          (
                            header: InsurancePlansTableHeaderDTO,
                            index: number
                          ) => (
                            <TableCell key={index} className="tableHeadContent">
                              <div className="textIconWrapper">
                                {header.sorting ? (
                                  <div
                                    className="tableHeadIcons"
                                    data-testid={`sort-button-${header.dataKey}`}
                                    aria-label="Sort button"
                                    onClick={() =>
                                      handleSort(
                                        header.dataKey as keyof InsurancePlanDataDTO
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
                                    className={`tableHeadIcons`}
                                    data-testid={`filter-icon-${header.dataKey}`}
                                    aria-label="Filter icon"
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
                      {insurancePlansData && insurancePlansData?.length !== 0
                        ? insurancePlansData.map(
                            (row: InsurancePlanDataDTO) => (
                              <TableRow key={row.Code}>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-description`}
                                >
                                  {row.Description}
                                </TableCell>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-code`}
                                >
                                  {row.Code}
                                </TableCell>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-insurance-carrier`}
                                >
                                  {row.InsuranceCarrier}
                                </TableCell>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-is-discounted`}
                                >
                                  {row.IsDiscounted ? "Yes" : "No"}
                                </TableCell>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-member-id-mask`}
                                >
                                  {row.MemberIdMask}
                                </TableCell>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-group-id-mask`}
                                >
                                  {row.GroupIdMask}
                                </TableCell>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-exam-authorization`}
                                >
                                  {row.IsExamAuthorizationRequired
                                    ? "Yes"
                                    : "No"}
                                </TableCell>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-material-authorization`}
                                >
                                  {row.IsMaterialAuthorizationRequired
                                    ? "Yes"
                                    : "No"}
                                </TableCell>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-is-group-id-mandatory`}
                                >
                                  {row.IsGroupIdMandatory ? "Yes" : "No"}
                                </TableCell>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-is-employee-name-mandatory`}
                                >
                                  {row.IsEmployerNameMandatory ? "Yes" : "No"}
                                </TableCell>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-is-web-export`}
                                >
                                  {row.IsWebExport ? "Yes" : "No"}
                                </TableCell>
                                <TableCell
                                  className="tableRowContent"
                                  data-testid={`table-cell-web-name`}
                                >
                                  {row.WebName}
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
                                        <Box
                                          display={"flex"}
                                          flexDirection={"row"}
                                          justifyContent={"space-around"}
                                          alignItems={"center"}
                                        >
                                          {isUpdateInsurancePlanPermission && (
                                            <Tooltip title="Edit" arrow>
                                              <Button
                                                className={
                                                  style.tableActionButton
                                                }
                                                onClick={() =>
                                                  handlePlanEdit(row.Id)
                                                }
                                                data-testid={`edit-button`}
                                                aria-label="Edit button"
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
                                          {isRemoveInsurancePlanPermission && (
                                            <Tooltip title="Deactivate" arrow>
                                              <Button
                                                className={
                                                  style.tableActionButton
                                                }
                                                data-testid={`delete-button`}
                                                onClick={() =>
                                                  handleDeletePlan(row.Id)
                                                }
                                                aria-label="Deactivate button"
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
                      insurancePlansData &&
                      insurancePlansData?.length === 0 ? (
                        <TableRow
                          sx={{
                            "&:last-child td, &:last-child th": { border: 0 },
                          }}
                        >
                          <TableCell colSpan={6}>{LOADING_TEXT}</TableCell>
                        </TableRow>
                      ) : null}
                      {!isLoading &&
                      insurancePlansData &&
                      insurancePlansData?.length === 0 ? (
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
                dataCount={insurancePlansDataRowCount}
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

export default InsurancePlans;
