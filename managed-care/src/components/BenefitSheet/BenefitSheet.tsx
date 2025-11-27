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
import style from "./BenefitSheet.module.scss";
import dynamic from "next/dynamic";
import { FunctionComponent, useEffect, useState } from "react";
import tableActionIcon from "../../../../assets/Images/icons/tableActionIcon.svg";
import { BreadcrumbProps } from "../../../../host/src/types/Breadcrumb.types";
import { IconDTO } from "../../../../host/src/types/IconSVG.types";
import Image from "next/image";
import printIcon from "../../../../assets/Images/icons/printIcon.svg";
import copyIcon from "../../../../assets/Images/icons/copy.svg";
import deleteIcon from "../../../../assets/Images/icons/deleteIcon.svg";
import useTableFilter from "../../../../host/src/hooks/useTableFilter";

import {
  benefitSheetTableHeader,
  links,
} from "../../constants/benefitSheet.constants";
import {
  BenefitDataDTO,
  BenefitSheetDetailsData,
  BenefitSheetTableHeaderDTO,
} from "../../types/benefitSheet.types";
import { CustomTablePaginationDTO } from "../../../../host/src/types/customTablePagination.types";
import { tableQueryParams } from "../../../../host/src/utils/getTableQueryParams";
import { useSnackBar } from "../../contexts/Snackbar/SnackbarContext";
import {
  LOADING_TEXT,
  SNACKBAR_COLOR_TYPE,
} from "../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../host/src/constants/auth.constants";
import {
  ActivateBenefitSheet,
  DeleteBenefitSheet,
  GetBenefitSheetById,
  GetBenefitSheetGridData,
} from "../../service/benefitSheet.service";
import { PrimaryModalDTO } from "../../../../host/src/types/PrimaryModal.types";
import BenefitSheetForm from "./BenefitSheetForm/BenefitSheetForm";
import { ConfirmationModalProps } from "../../../../host/src/types/confirmationModal.types";
import BenefitSheetDetails from "./BenefitSheetDetails/BenefitSheetDetails";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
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

function BenefitSheet() {
  const isLoading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);

  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [selectedDeletedRole, setSelectedDeletedRole] =
    useState<BenefitDataDTO | null>(null);
  const [deletedRoles, setDeletedRoles] = useState<boolean>(false);
  const [showDeleted, setShowDeleted] = useState<boolean>(false);
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<string | null>("Id");
  const [benefitSheetTableData, setBenefitSheetTableData] = useState<
    BenefitDataDTO[]
  >([]);
  const [benefitSheetRowsCount, setBenefitSheetRowCount] = useState<number>(0);
  const [addNewModalOpen, setAddNewModalOpen] = useState<boolean>(false);
  const [deleteBenefitSheetId, setDeleteBenefitSheetId] = useState<number>(0);
  const [deleteConfirmationModalOpen, setDeleteConfirmationModalOpen] =
    useState<boolean>(false);
  const [viewDetailsModalOpen, setViewDetailsModalOpen] =
    useState<boolean>(false);
  const [viewDetailsBenefitSheetData, setViewDetailsBenefitSheetData] =
    useState<BenefitDataDTO>();
  const [editModalOpen, setEditModalOpen] = useState<boolean>(false);
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [editBenefitSheetId, setEditBenefitSheetId] = useState<number>(0);
  const [copyModalOpen, setCopyModalOpen] = useState<boolean>(false);
  const [isCopyMode, setIsCopyMode] = useState<boolean>(false);
  const [copyBenefitSheetId, setCopyBenefitSheetId] = useState<number>(0);
  const [benefitSheetDetails, setBenefitSheetDetails] =
    useState<BenefitSheetDetailsData | null>(null);
  const [filters, setFilter] = useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(
      benefitSheetTableHeader.map((header: BenefitSheetTableHeaderDTO) => {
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
    isBenefitSheetViewDetailsPermission,
    isBenefitSheetAddPermission,
    isBenefitSheetUpdatePermission,
    isBenefitSheetDeletePermission,
    isBenefitSheetReactivatePermission,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [
        Permissions.BENEFIT_SHEET.VIEW,
        Permissions.BENEFIT_SHEET.ADD,
        Permissions.BENEFIT_SHEET.EDIT,
        Permissions.BENEFIT_SHEET.DELETE,
        Permissions.BENEFIT_SHEET.REACTIVATE,
      ],
    })
  ) as boolean[];

  usePermission({
    PAGE: Permissions.BENEFIT_SHEET.PAGE,
    TABS: [],
  });

  const getBenefitSheetDetails = async (id: number) => {
    GetBenefitSheetById(id)
      .then((res) => {
        const data = res?.data?.Result;
        setBenefitSheetDetails(data);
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

  const getBenefitSheetData = async () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);

    GetBenefitSheetGridData(showDeleted, { ...params, filters })
      .then((res) => {
        const data = res?.data?.Result;
        setBenefitSheetTableData(data?.Results);
        setBenefitSheetRowCount(data?.RowCount);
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

  const deleteBenefitSheet = (id: number) => {
    DeleteBenefitSheet(id)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getBenefitSheetData();
        setDeleteConfirmationModalOpen(false);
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

  const activateDeletedIBenefitSheet = (role: BenefitDataDTO) => {
    ActivateBenefitSheet(role.Id)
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

  const handleDeleteBenefitSheet = (id: number) => {
    setDeleteBenefitSheetId(id);
    setDeleteConfirmationModalOpen(true);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleSort = (fieldKey: keyof BenefitDataDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const handleOpenAddNewModal = () => {
    setAddNewModalOpen(true);
  };

  const handleOpenViewDetailsModal = (data: BenefitDataDTO) => {
    setViewDetailsBenefitSheetData(data);
    setViewDetailsModalOpen(true);
  };

  const handleCopyBenefitSheet = (id: number) => {
    setCopyBenefitSheetId(id);
    setIsCopyMode(true);
    setCopyModalOpen(true);
  };

  const handleEditBenefitSheet = (id: number) => {
    setEditBenefitSheetId(id);
    setIsEditMode(true);
    setEditModalOpen(true);
  };

  const handleReload = () => {
    getBenefitSheetData();
  };

  useEffect(() => {
    getBenefitSheetData();
  }, [page, rowsPerPage, showDeleted, filters, order, orderBy]);

  const showActionColumn = () => {
    if (
      (isBenefitSheetDeletePermission || isBenefitSheetUpdatePermission) &&
      !deletedRoles
    ) {
      return true;
    } else if (deletedRoles && isBenefitSheetReactivatePermission) {
      return true;
    } else {
      return false;
    }
  };

  const headers = () => {
    return benefitSheetTableHeader.filter(
      (header: BenefitSheetTableHeaderDTO) => {
        if (header.label !== "Action") {
          return header;
        } else if (header.label === "Action" && showActionColumn()) {
          return header;
        }
      }
    );
  };

  useEffect(() => {
    if (viewDetailsBenefitSheetData) {
      getBenefitSheetDetails(viewDetailsBenefitSheetData?.Id);
    }
  }, [viewDetailsBenefitSheetData]);

  return (
    <>
      {deleteConfirmationModalOpen && (
        <ConfirmationModal
          content="Are you sure you want to deactivate benefit summary?"
          open={deleteConfirmationModalOpen}
          handleClose={() => {
            setDeleteConfirmationModalOpen(false);
            setDeleteBenefitSheetId(0);
          }}
          performAction={() => {
            deleteBenefitSheet(deleteBenefitSheetId);
          }}
          Id={deleteBenefitSheetId}
          btnOneText="CANCEL"
          btnTwoText="YES"
        />
      )}

      <PrimaryModal
        cstmStyle={"managedCareBenefitSheetDetailsViewModal"}
        modalOpen={viewDetailsModalOpen}
        setModalOpen={setViewDetailsModalOpen}
        modalInner={
          <BenefitSheetDetails
            setModalOpen={setViewDetailsModalOpen}
            benefitSheetDetails={benefitSheetDetails}
          />
        }
      />
      <PrimaryModal
        cstmStyle={"managedCareBenefitSheetModal"}
        modalOpen={editModalOpen}
        setModalOpen={setEditModalOpen}
        modalInner={
          <BenefitSheetForm
            setModalOpen={setEditModalOpen}
            getBenefitSheetData={getBenefitSheetData}
            isEditMode={isEditMode}
            editBenefitSheetId={editBenefitSheetId}
          />
        }
      />
      <PrimaryModal
        cstmStyle={"managedCareBenefitSheetModal"}
        modalOpen={copyModalOpen}
        setModalOpen={setCopyModalOpen}
        modalInner={
          <BenefitSheetForm
            setModalOpen={setCopyModalOpen}
            getBenefitSheetData={getBenefitSheetData}
            isCopyMode={isCopyMode}
            copyBenefitSheetId={copyBenefitSheetId}
          />
        }
      />
      {selectedDeletedRole && (
        <ConfirmationModal
          content={"Are you sure you want to reactivate this benefit summary?"}
          open={selectedDeletedRole ? true : false}
          handleClose={() => {
            setSelectedDeletedRole(null);
          }}
          performAction={() => {
            activateDeletedIBenefitSheet(selectedDeletedRole!);
            setSelectedDeletedRole(null);
          }}
          Id={selectedDeletedRole!.Id && (selectedDeletedRole!.Id as number)}
          btnOneText={"CANCEL"}
          btnTwoText={"YES"}
        />
      )}
      <Box className={style.benefitSheetWrapper}>
        <Breadcrumb links={links} />
        <Box className={style.benefitSheetContainer}>
          <Box className={`cardSection ${style.tableContainer}`}>
            <Box className={style.benefitSheetHeader}>
              <Box className={style.headerLeft}>
                <Typography
                  variant="h5"
                  component={"h1"}
                  className={"iris_table_heading"}
                >
                  Benefit Summary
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
                  data-testid="reload-button"
                  aria-label="reload"
                  disabled={reloadButtonDisabled}
                >
                  <IconSVG
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="#7B7E7B"
                    name="refresh_button"
                    aria-label="refresh"
                  />
                </Button>
              </Box>
              <Box className={style.headerRight}>
                {isBenefitSheetReactivatePermission && (
                  <FormControlLabel
                    className={style.viewDeactivatedRecordsCheckBoxLabel}
                    checked={showDeleted}
                    onChange={() => setShowDeleted(!showDeleted)}
                    data-testid="view-deactivated-records-checkbox"
                    control={
                      <Checkbox
                        className={style.viewDeactivatedRecordsCheckBox}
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
                {isBenefitSheetAddPermission && (
                  <Button
                    className={style.addButton}
                    data-testid="add-new-benefit-modal-open-button"
                    onClick={handleOpenAddNewModal}
                  >
                    ADD NEW
                  </Button>
                )}
                <PrimaryModal
                  cstmStyle={"managedCareBenefitSheetModal"}
                  modalOpen={addNewModalOpen}
                  setModalOpen={setAddNewModalOpen}
                  modalInner={
                    <BenefitSheetForm
                      setModalOpen={setAddNewModalOpen}
                      getBenefitSheetData={getBenefitSheetData}
                    />
                  }
                />
              </Box>
            </Box>
            <Box className={style.benefitSheetBody}>
              <div className="iris_table">
                <TableContainer sx={{ overflow: "auto" }}>
                  <Table sx={{ minWidth: 500 }}>
                    <TableHead>
                      <TableRow>
                        {headers().map(
                          (
                            header: BenefitSheetTableHeaderDTO,
                            index: number
                          ) => (
                            <TableCell key={index} className="tableHeadContent">
                              <div className={`textIconWrapper`}>
                                {header.sorting ? (
                                  <div
                                    data-testid={`sort-button-${header.dataKey}`}
                                    onClick={() =>
                                      handleSort(
                                        header.dataKey as keyof BenefitDataDTO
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
                      {benefitSheetTableData &&
                      benefitSheetTableData?.length > 0
                        ? benefitSheetTableData.map(
                            (row: BenefitDataDTO, index: number) => {
                              return (
                                <TableRow key={index}>
                                  <TableCell className="tableRowContent">
                                    {row.InsuranceCarrier}
                                  </TableCell>
                                  <TableCell className="tableRowContent">
                                    {row.InsurancePlan}
                                  </TableCell>
                                  <TableCell className="tableRowContent">
                                    {row.IsAuthorizationRequired ? "Yes" : "No"}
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
                                          <div
                                            className={
                                              style.benefitSheetTableActionButtonContainer
                                            }
                                          >
                                            {isBenefitSheetViewDetailsPermission && (
                                              <Tooltip title="View Details">
                                                <Button
                                                  aria-label="view details"
                                                  onClick={() =>
                                                    handleOpenViewDetailsModal(
                                                      row
                                                    )
                                                  }
                                                  data-testid={`view-details-button`}
                                                >
                                                  <Image
                                                    src={printIcon}
                                                    width={19}
                                                    height={20}
                                                    alt={"view details"}
                                                  />
                                                </Button>
                                              </Tooltip>
                                            )}
                                            {isBenefitSheetViewDetailsPermission &&
                                              isBenefitSheetAddPermission && (
                                                <Tooltip title="Copy">
                                                  <Button
                                                    aria-label="copy"
                                                    onClick={() => {
                                                      handleCopyBenefitSheet(
                                                        row.Id
                                                      );
                                                    }}
                                                    data-testid={`copy-button`}
                                                  >
                                                    <Image
                                                      src={copyIcon}
                                                      width={19}
                                                      height={20}
                                                      alt={"copy"}
                                                    />
                                                  </Button>
                                                </Tooltip>
                                              )}
                                            {isBenefitSheetUpdatePermission && (
                                              <Tooltip title="Edit">
                                                <Button
                                                  aria-label="edit"
                                                  onClick={() => {
                                                    handleEditBenefitSheet(
                                                      row.Id
                                                    );
                                                  }}
                                                  data-testid={`edit-button`}
                                                >
                                                  <Image
                                                    src={tableActionIcon}
                                                    width={19}
                                                    height={20}
                                                    alt={"edit"}
                                                  />
                                                </Button>
                                              </Tooltip>
                                            )}
                                            {isBenefitSheetDeletePermission && (
                                              <Tooltip title="Deactivate ">
                                                <Button
                                                  onClick={() =>
                                                    handleDeleteBenefitSheet(
                                                      row.Id
                                                    )
                                                  }
                                                  data-testid={`delete-button`}
                                                  aria-label="deactivate "
                                                >
                                                  <Image
                                                    src={deleteIcon}
                                                    width={19}
                                                    height={20}
                                                    alt={"deactivate "}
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
                              );
                            }
                          )
                        : null}
                      {isLoading &&
                      benefitSheetTableData &&
                      benefitSheetTableData?.length === 0 ? (
                        <TableRow
                          sx={{
                            "&:last-child td, &:last-child th": { border: 0 },
                          }}
                        >
                          <TableCell colSpan={6}>{LOADING_TEXT}</TableCell>
                        </TableRow>
                      ) : null}
                      {!isLoading &&
                      benefitSheetTableData &&
                      benefitSheetTableData?.length === 0 ? (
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
                dataCount={benefitSheetRowsCount}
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

export default BenefitSheet;
