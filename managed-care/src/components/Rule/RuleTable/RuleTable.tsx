import { ruleTableHeader } from "../../../constants/rule.constants";
import { RuleDataDTO, RuleTableHeader } from "../../../types/rule.types";
import style from "./RuleTable.module.scss";
import tableActionIcon from "../../../../../assets/Images/icons/tableActionIcon.svg";
import deleteIcon from "../../../../../assets/Images/icons/deleteIcon.svg";
import dayjs from "dayjs";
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
import RuleModal from "./RuleModal";
import { PrimaryModalDTO } from "../../../../../host/src/types/PrimaryModal.types";
import {
  DATE_FORMAT,
  LOADING_TEXT,
} from "../../../../../host/src/constants/common.constants";
import {
  ActivateRule,
  DeleteRule,
  GetRulesDataGrid,
} from "../../../service/rule.service";
import { CustomTablePaginationDTO } from "../../../../../host/src/types/customTablePagination.types";
import { tableQueryParams } from "../../../../../host/src/utils/getTableQueryParams";
import { useSnackBar } from "../../../contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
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

function RuleTable() {
  const isLoading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const [addNewModalOpen, setAddNewModalOpen] = React.useState(false);
  const [rulesData, setRulesData] = React.useState<RuleDataDTO[]>([]);
  const [selectedDeletedRole, setSelectedDeletedRole] =
    React.useState<RuleDataDTO | null>(null);
  const [deletedRoles, setDeletedRoles] = React.useState<boolean>(false);
  const [showDeleted, setShowDeleted] = React.useState<boolean>(false);
  const [rulesDataRowCount, setRulesDataRowCount] = React.useState<number>(0);
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [order, setOrder] = React.useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = React.useState<keyof RuleDataDTO>("Id");
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    React.useState<boolean>(false);
  const [deleteRuleModalOpen, setDeleteRuleModalOpen] =
    React.useState<boolean>(false);
  const [deleteRuleId, setDeleteRuleId] = React.useState<number>(0);
  const [editModalOpen, setEditModalOpen] = React.useState<boolean>(false);
  const [editRuleId, setEditRuleId] = React.useState<number>(0);
  const [filters, setFilter] = useState("");

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(
      ruleTableHeader.map((header: RuleTableHeader) => {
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
    isRuleAddPermission,
    isRuleUpdatePermission,
    isRuleDeletePermission,
    isRuleReactivatePermission,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [
        Permissions.RULE.ADD,
        Permissions.RULE.EDIT,
        Permissions.RULE.DELETE,
        Permissions.RULE.REACTIVATE,
      ],
    })
  ) as boolean[];

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleOpen = () => setAddNewModalOpen(true);

  const handleEdit = (editRuleId: number) => {
    setEditModalOpen(true);
    setEditRuleId(editRuleId);
  };

  const handleSort = (fieldKey: keyof RuleDataDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const getRulesData = async () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetRulesDataGrid(showDeleted, { ...params, filters })
      .then((res) => {
        const data = res?.data?.Result;
        setRulesData(data?.Results);
        setRulesDataRowCount(data?.RowCount);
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

  const handleShowDeactivatedRecords = () => {
    setPage(0);
    setShowDeleted(!showDeleted);
  };

  const activateDeletedRule = (role: RuleDataDTO) => {
    ActivateRule(role.Id)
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

  const handleReload = () => {
    getRulesData();
  };

  const handleDeleteRule = (id: number) => {
    setDeleteRuleId(id);
    setDeleteRuleModalOpen(true);
  };

  const deleteRule = (id: number) => {
    DeleteRule(id)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getRulesData();
        setDeleteRuleModalOpen(false);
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
    if ((isRuleDeletePermission || isRuleUpdatePermission) && !deletedRoles) {
      return true;
    } else if (deletedRoles && isRuleReactivatePermission) {
      return true;
    } else {
      return false;
    }
  };

  const headers = () => {
    return ruleTableHeader.filter((header: RuleTableHeader) => {
      if (header.label !== "Action") {
        return header;
      } else if (header.label === "Action" && showActionColumn()) {
        return header;
      }
    });
  };

  useEffect(() => {
    getRulesData();
  }, [page, rowsPerPage, order, orderBy, showDeleted, filters]);

  return (
    <>
      {deleteRuleModalOpen && (
        <ConfirmationModal
          content="Are you sure you want to deactivate rule?"
          open={deleteRuleModalOpen}
          handleClose={() => {
            setDeleteRuleModalOpen(false);
          }}
          performAction={() => {
            deleteRule(deleteRuleId);
          }}
          Id={deleteRuleId}
          btnOneText="CANCEL"
          btnTwoText="YES"
        />
      )}
      <PrimaryModal
        modalOpen={editModalOpen}
        setModalOpen={setEditModalOpen}
        modalInner={
          <RuleModal
            setModalOpen={setEditModalOpen}
            editMode={true}
            editRuleId={editRuleId}
            getRulesData={getRulesData}
          />
        }
        cstmStyle={"managedCareModal"}
      />
      {selectedDeletedRole && (
        <ConfirmationModal
          content={"Are you sure you want to reactivate this rule?"}
          open={selectedDeletedRole ? true : false}
          handleClose={() => {
            setSelectedDeletedRole(null);
          }}
          performAction={() => {
            activateDeletedRule(selectedDeletedRole!);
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
            <Typography className="iris_table_heading">Rule</Typography>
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
            {isRuleReactivatePermission && (
              <FormControlLabel
                className={style.viewDRCheckBoxLabel}
                control={
                  <Checkbox
                    className={style.viewDRCheckBox}
                    checked={showDeleted}
                    onChange={handleShowDeactivatedRecords}
                  />
                }
                label={
                  <span className={style.viewDRCheckBoxLabelText}>
                    View Deactivated
                  </span>
                }
                data-testid="view-deactivated-records-checkbox"
              />
            )}
            {isRuleAddPermission && (
              <Button
                className={style.addButton}
                onClick={handleOpen}
                data-testid="add-new-rule-button"
              >
                ADD New
              </Button>
            )}
            <PrimaryModal
              modalOpen={addNewModalOpen}
              setModalOpen={setAddNewModalOpen}
              modalInner={
                <RuleModal
                  setModalOpen={setAddNewModalOpen}
                  getRulesData={getRulesData}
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
                    {headers().map((header: RuleTableHeader, index: number) => (
                      <TableCell key={index} className="tableHeadContent">
                        <div className="textIconWrapper">
                          {header.sorting ? (
                            <div
                              className="tableHeadIcons"
                              data-testid={`sort-button-${header.dataKey}`}
                              onClick={() =>
                                handleSort(header.dataKey as keyof RuleDataDTO)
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
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rulesData && rulesData?.length !== 0
                    ? (rulesData as RuleDataDTO[]).map((row: RuleDataDTO) => (
                        <TableRow key={row.Id}>
                          <TableCell
                            className="tableRowContent"
                            data-testid="table-cell-store"
                          >
                            {row.Store}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid="table-cell-insurance-carrier"
                          >
                            {row.InsuranceCarrier}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid="table-cell-claim-type"
                          >
                            {row.ClaimType}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid="table-cell-rule-type"
                          >
                            {row.RuleType}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid="table-cell-from-date"
                          >
                            {row?.FromDate
                              ? dayjs(row.FromDate).format(DATE_FORMAT)
                              : ""}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid="table-cell-to-date"
                          >
                            {row?.ToDate
                              ? dayjs(row.ToDate).format(DATE_FORMAT)
                              : ""}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid="table-cell-ein"
                          >
                            {row.Ein}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid="table-cell-npi-number"
                          >
                            {row.Npinumber}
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
                                    checked={selectedDeletedRole?.Id === row.Id}
                                    onChange={() => setSelectedDeletedRole(row)}
                                  />
                                </TableCell>
                              ) : (
                                <TableCell className="tableRowContent">
                                  <Box
                                    className={style.tableActionBtnsContainer}
                                    display={"flex"}
                                    flexDirection={"row"}
                                  >
                                    {isRuleUpdatePermission && (
                                      <Tooltip title="Edit" arrow>
                                        <Button
                                          onClick={() => handleEdit(row.Id)}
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

                                    {isRuleDeletePermission && (
                                      <Tooltip title="Deactivate" arrow>
                                        <Button
                                          onClick={() =>
                                            handleDeleteRule(row.Id)
                                          }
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
                      ))
                    : null}
                  {isLoading && rulesData && rulesData?.length === 0 ? (
                    <TableRow
                      sx={{
                        "&:last-child td, &:last-child th": { border: 0 },
                      }}
                    >
                      <TableCell colSpan={6}>{LOADING_TEXT}</TableCell>
                    </TableRow>
                  ) : null}
                  {!isLoading && rulesData && rulesData?.length === 0 ? (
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
            dataCount={rulesDataRowCount}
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

export default RuleTable;
