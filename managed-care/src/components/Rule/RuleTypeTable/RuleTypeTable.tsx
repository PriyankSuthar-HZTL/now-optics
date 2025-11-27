import { RuleTypeTableHeaders } from "../../../constants/ruleType.constants";
import {
  RuleTypeDataDTO,
  RuleTypeTableHeader,
} from "../../../types/ruleType.types";
import style from "./RuleTypeTable.module.scss";
import tableActionIcon from "../../../../../assets/Images/icons/tableActionIcon.svg";
import tableDeleteIcon from "../../../../../assets/Images/icons/delete.svg";
import {
  Box,
  Typography,
  FormControlLabel,
  Checkbox,
  Button,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Tooltip,
  Switch,
  TableSortLabel,
} from "@mui/material";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { PrimaryModalDTO } from "../../../../../host/src/types/PrimaryModal.types";
import RuleTypeModal from "./RuleTypeModal";
import { tableQueryParams } from "../../../../../host/src/utils/getTableQueryParams";
import {
  ActivateRuleType,
  DeleteRuleType,
  GetRuleTypesDataGrid,
} from "../../../service/ruleType.service";
import { useSnackBar } from "../../../contexts/Snackbar/SnackbarContext";
import {
  LOADING_TEXT,
  SNACKBAR_COLOR_TYPE,
} from "../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import { CustomTablePaginationDTO } from "../../../../../host/src/types/customTablePagination.types";
import { ConfirmationModalProps } from "../../../../../host/src/types/confirmationModal.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import useTableFilter from "../../../../../host/src/hooks/useTableFilter";
import { useAppSelector } from "@/hooks/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import Permissions from "@/constants/managedCarePermission.constant";
import useAxiosLoader from "@/hooks/useAxiosLoader";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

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

function RuleTypeTable() {
  const isLoading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const [addNewmodalOpen, setAddNewModalOpen] = React.useState(false);
  const handleOpen = () => setAddNewModalOpen(true);
  const [ruleTypesData, setRuleTypesData] = React.useState<RuleTypeDataDTO[]>(
    []
  );
  const [ruleTypesDataRowsCount, setRuleTypesDataRowsCount] =
    React.useState<number>(0);
  const [selectedDeletedRole, setSelectedDeletedRole] =
    React.useState<RuleTypeDataDTO | null>(null);
  const [deletedRoles, setDeletedRoles] = React.useState<boolean>(false);
  const [showDeleted, setShowDeleted] = React.useState<boolean>(false);
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [order, setOrder] = React.useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = React.useState<keyof RuleTypeDataDTO>("Id");
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    React.useState<boolean>(false);
  const [deleteRuleTypeId, setDeleteRuleTypeId] = React.useState<number>(0);
  const [openRuleTypeDeleteModal, setOpenRuleTypeDeleteModal] =
    React.useState<boolean>(false);
  const [editModalOpen, setEditModalOpen] = React.useState<boolean>(false);
  const [editRuleTypeId, setEditRuleTypeId] = React.useState<number>(0);
  const [filters, setFilter] = useState("");

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(
      RuleTypeTableHeaders.map((header: RuleTypeTableHeader) => {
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
    isRuleTypeAddPermission,
    isRuleTypeUpdatePermission,
    isRuleTypeDeletePermission,
    isRuleTypeReactivatePermission,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [
        Permissions.RULE_TYPE.ADD,
        Permissions.RULE_TYPE.EDIT,
        Permissions.RULE_TYPE.DELETE,
        Permissions.RULE_TYPE.REACTIVATE,
      ],
    })
  ) as boolean[];
  const getRuleTypesData = () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);

    GetRuleTypesDataGrid(showDeleted, { ...params, filters })
      .then((res) => {
        const data = res?.data?.Result;
        setRuleTypesData(data?.Results);
        setRuleTypesDataRowsCount(data?.RowCount);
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

  const deleteRuleType = (id: number) => {
    DeleteRuleType(id)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getRuleTypesData();
        setOpenRuleTypeDeleteModal(false);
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

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleViewDeactivatedRecords = () => {
    setPage(0);
    setShowDeleted(!showDeleted);
  };

  const handleSort = (property: keyof RuleTypeDataDTO) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleDeleteRuleType = (id: number) => {
    setDeleteRuleTypeId(id);
    setOpenRuleTypeDeleteModal(true);
  };

  const handleReload = () => {
    getRuleTypesData();
  };
  const activateDeletedRuleType = (role: RuleTypeDataDTO) => {
    ActivateRuleType(role.Id)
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

  const handleEditRuleType = (id: number) => {
    setEditRuleTypeId(id);
    setEditModalOpen(true);
  };

  const showActionColumn = () => {
    if (
      (isRuleTypeDeletePermission || isRuleTypeUpdatePermission) &&
      !deletedRoles
    ) {
      return true;
    } else if (deletedRoles && isRuleTypeReactivatePermission) {
      return true;
    } else {
      return false;
    }
  };

  const headers = () => {
    return RuleTypeTableHeaders.filter((header: RuleTypeTableHeader) => {
      if (header.label !== "Action") {
        return header;
      } else if (header.label === "Action" && showActionColumn()) {
        return header;
      }
    });
  };

  useEffect(() => {
    getRuleTypesData();
  }, [page, rowsPerPage, order, orderBy, filters, showDeleted]);

  return (
    <>
      {openRuleTypeDeleteModal && (
        <ConfirmationModal
          content="Are you sure you want to deactivate rule type?"
          open={openRuleTypeDeleteModal}
          handleClose={() => {
            setOpenRuleTypeDeleteModal(false);
            setDeleteRuleTypeId(0);
          }}
          performAction={() => {
            deleteRuleType(deleteRuleTypeId);
          }}
          Id={deleteRuleTypeId}
          btnOneText="CANCEL"
          btnTwoText="YES"
        />
      )}
      <PrimaryModal
        modalOpen={editModalOpen}
        setModalOpen={setEditModalOpen}
        modalInner={
          <RuleTypeModal
            setModalOpen={setEditModalOpen}
            getRuleTypesData={getRuleTypesData}
            id={editRuleTypeId}
            isEditMode={true}
          />
        }
        cstmStyle={"managedCareModal"}
      />
      {selectedDeletedRole && (
        <ConfirmationModal
          content={"Are you sure you want to reactivate this rule type?"}
          open={selectedDeletedRole ? true : false}
          handleClose={() => {
            setSelectedDeletedRole(null);
          }}
          performAction={() => {
            activateDeletedRuleType(selectedDeletedRole!);
            setSelectedDeletedRole(null);
          }}
          Id={selectedDeletedRole!.Id && (selectedDeletedRole!.Id as number)}
          btnOneText={"CANCEL"}
          btnTwoText={"YES"}
        />
      )}
      <Box className={`cardSection ${style.tableContainer}`}>
        <Box className={style.ruleHeader}>
          <Box className={style.headerLeft}>
            <Typography className="iris_table_heading">Rule Type</Typography>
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
            {isRuleTypeReactivatePermission && (
              <FormControlLabel
                className={style.viewDRCheckBoxLabel}
                control={
                  <Checkbox
                    checked={showDeleted}
                    onChange={handleViewDeactivatedRecords}
                    data-testid="view-deactivated-records-checkbox"
                    className={style.viewDRCheckBox}
                  />
                }
                data-testid="view-deactivated-records-checkbox"
                label={
                  <span className={style.viewDRCheckBoxLabelText}>
                    View Deactivated
                  </span>
                }
              />
            )}
            {isRuleTypeAddPermission && (
              <Button
                className={style.addButton}
                onClick={handleOpen}
                data-testid="add-new-rule-type-button"
              >
                ADD New
              </Button>
            )}
            <PrimaryModal
              modalOpen={addNewmodalOpen}
              setModalOpen={setAddNewModalOpen}
              modalInner={
                <RuleTypeModal
                  setModalOpen={setAddNewModalOpen}
                  getRuleTypesData={getRuleTypesData}
                />
              }
              cstmStyle={"managedCareModal"}
            />
          </Box>
        </Box>
        <Box className={style.ruleBody}>
          <div className="iris_table">
            <TableContainer sx={{ overflow: "auto" }}>
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow>
                    {headers().map(
                      (header: RuleTypeTableHeader, index: number) => (
                        <TableCell key={index} className="tableHeadContent">
                          <div className="textIconWrapper">
                            {header.sorting ? (
                              <div
                                className="tableHeadIcons"
                                data-testid={`sort-button-${header.dataKey}`}
                                onClick={() =>
                                  handleSort(
                                    header.dataKey as keyof RuleTypeDataDTO
                                  )
                                }
                              >
                                <TableSortLabel
                                  active={orderBy === header.dataKey}
                                  direction={
                                    orderBy === header.dataKey ? order : "asc"
                                  }
                                >
                                  <span className="tableHeadText">
                                    {header.label === "Action" && deletedRoles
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
                  {ruleTypesData && ruleTypesData?.length !== 0
                    ? (ruleTypesData as RuleTypeDataDTO[]).map(
                        (row: RuleTypeDataDTO) => (
                          <TableRow key={row.Id}>
                            <TableCell
                              className="tableRowContent"
                              data-testid="table-cell-name"
                            >
                              {row.Name}
                            </TableCell>
                            <TableCell
                              className="tableRowContent"
                              data-testid="table-cell-exam-rendering-npi"
                            >
                              {row.EyeExamRenderingNpi}
                            </TableCell>
                            <TableCell
                              className="tableRowContent"
                              data-testid="table-cell-exam-tax-id"
                            >
                              {row.EyeExamTax}
                            </TableCell>
                            <TableCell
                              className="tableRowContent"
                              data-testid="table-cell-exam-billing-npi"
                            >
                              {row.EyeExamBillingNpi}
                            </TableCell>
                            <TableCell
                              className="tableRowContent"
                              data-testid="table-cell-material-rendering-npi"
                            >
                              {row.MaterialRenderingNpi}
                            </TableCell>
                            <TableCell
                              className="tableRowContent"
                              data-testid="table-cell-material-tax-id"
                            >
                              {row.MaterialTax}
                            </TableCell>
                            <TableCell
                              className="tableRowContent"
                              data-testid="table-cell-material-billing-npi"
                            >
                              {row.MaterialBillingNpi}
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
                                      className={style.tableActionBtnsContainer}
                                      display={"flex"}
                                      flexDirection={"row"}
                                    >
                                      {isRuleTypeUpdatePermission && (
                                        <Tooltip title="Edit" arrow>
                                          <Button
                                            onClick={() => {
                                              handleEditRuleType(row.Id);
                                            }}
                                            data-testid="edit-button"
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
                                      {isRuleTypeDeletePermission && (
                                        <Tooltip title="Deactivate" arrow>
                                          <Button
                                            onClick={() => {
                                              handleDeleteRuleType(row.Id);
                                            }}
                                            data-testid="delete-rule-type-button"
                                          >
                                            <Image
                                              src={tableDeleteIcon}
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
                  {isLoading && ruleTypesData && ruleTypesData?.length === 0 ? (
                    <TableRow
                      sx={{
                        "&:last-child td, &:last-child th": { border: 0 },
                      }}
                    >
                      <TableCell colSpan={6}>{LOADING_TEXT}</TableCell>
                    </TableRow>
                  ) : null}
                  {!isLoading &&
                  ruleTypesData &&
                  ruleTypesData?.length === 0 ? (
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
            dataCount={ruleTypesDataRowsCount}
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
    </>
  );
}

export default RuleTypeTable;
