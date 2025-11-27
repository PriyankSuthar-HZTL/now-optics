import style from "./PatientInsuranceGrid.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import React, { FunctionComponent, useEffect } from "react";
import {
  AlertColor,
  Box,
  MenuItem,
  Select,
  SelectChangeEvent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  TableSortLabel,
  Button,
} from "@mui/material";
import DeleteIcon from "@root/assets/Images/icons/deleteIcon.svg";
import EditIcon from "@root/assets/Images/icons/editIcon.svg";
import CopyIcon from "@root/assets/Images/icons/copy.svg";
import Image from "next/image";
import dayjs from "dayjs";
import {
  DATE_FORMAT,
  DEBOUNCE_TIME_FOR_FUNCTION,
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { Order } from "@/types/MyAccount.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import {
  InsuranceTableHeader,
  filterByStatusOptions,
} from "@/constants/patientInsurance.constants";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { DeleteInsurance, getAllInsurance } from "@/service/insurance.service";
import {
  PatientInsuranceGridDataType,
  PatientInsuranceGridProps,
} from "@/types/Patient.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/patient-permission.constant";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import useDebounceFunction from "@root/host/src/hooks/useDebounceFunction";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const PatientInsuranceGrid = (props: PatientInsuranceGridProps) => {
  const [canUpdate, canDelete, canAdd, canCopy] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.INSURANCE,
    })
  ) as boolean[];
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const { showSnackBar } = useSnackBar();
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [order, setOrder] = React.useState<Order>("desc");
  const [orderBy, setOrderBy] = React.useState<string>("Id");
  const [insuranceData, setInsuranceData] = React.useState<
    PatientInsuranceGridDataType[]
  >([]);
  const [insuraneCount, setInsuranceCount] = React.useState<number>(0);
  const [deleteModalOpen, setDeleteModalOpen] = React.useState(false);
  const [filterByStatus, setFilterByStatus] = React.useState<string>("true");
  const [deleteInsuranceRow, setDeleteInsuranceRow] =
    React.useState<PatientInsuranceGridDataType | null>(null);
  const [filters, setFilter] = React.useState("");
  const loading = useAxiosLoader();

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(InsuranceTableHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const getInsuranceData = async () => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);

    getAllInsurance(props.patientId, filterByStatus, params, filters)
      .then((response) => {
        const data = response?.data?.Result;
        setInsuranceData(data?.Results);
        setPage(data?.CurrentPage - 1);
        setInsuranceCount(data?.RowCount);
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getInsuranceDataDebounced = useDebounceFunction(() => {
    if (props?.patientId) {
      getInsuranceData();
    }
  }, DEBOUNCE_TIME_FOR_FUNCTION);

  useEffect(() => {
    getInsuranceDataDebounced();
  }, [page, rowsPerPage, order, orderBy, filters, filterByStatus]);

  const handleDeleteBtnClick = (
    e: React.MouseEvent<HTMLImageElement, MouseEvent>,
    row: PatientInsuranceGridDataType
  ) => {
    setDeleteModalOpen(true);
    setDeleteInsuranceRow(row);
  };

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string
  ) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleAddNewPlanClick = () => {
    props.setIsAddNewPlanSection(true);
  };

  const handleEditBtnClick = (
    e: React.MouseEvent<HTMLImageElement, MouseEvent>,
    row: PatientInsuranceGridDataType
  ) => {
    props.setRowDataEditForInsurance(row);
    props.setIsAddNewPlanSection(true);
  };

  const handleCopyBtnClick = (
    e: React.MouseEvent<HTMLImageElement, MouseEvent>,
    row: PatientInsuranceGridDataType
  ) => {
    props.setIsCopyInsurance(true);
    props.setRowDataEditForInsurance(row);
    props.setIsAddNewPlanSection(true);
  };

  const deleteInsuranceById = async (id: number) => {
    await DeleteInsurance(id)
      .then((res) => {
        showSnackBar(
          res?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setDeleteModalOpen(false);
        getInsuranceData();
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

  /**
   * Filter table header based on permission
   * @returns
   */
  const headers = () => {
    return InsuranceTableHeader.filter((header: any) => {
      if (header.id !== "action") {
        return header;
      } else if (
        header.id === "action" &&
        (canCopy || canUpdate || canDelete) &&
        !isCDC
      ) {
        return header;
      }
    });
  };

  const handleReload = () => {
    if (
      page !== 0 ||
      order !== "desc" ||
      orderBy !== "Id" ||
      rowsPerPage !== 5 ||
      filters !== ""
    ) {
      methods.reset();
      setOrder("desc");
      setOrderBy("Id");
      setRowsPerPage(5);
      setPage(0);
    } else {
      getInsuranceDataDebounced();
    }
  };

  return (
    <div className={`cardSection ${style.insuranceGridContainer}`}>
      <div className={style.pageHeadingSection}>
        <h1 className="iris_table_heading">
          Insurance{" "}
          <Button
            className={`${style.reloadButton} reloadButton`}
            onClick={handleReload}
            data-testid="reload-button"
            aria-labelledby="refresh_button"
          >
            <IconSVG
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="#7B7E7B"
              name="refresh_button"
            />
          </Button>
        </h1>
        <div>
          <Select
            className={style.selectInput}
            onChange={(event: SelectChangeEvent) =>
              setFilterByStatus(event?.target?.value)
            }
            value={filterByStatus}
            data-testid={"select-view-notes-option"}
          >
            {filterByStatusOptions.map(({ value, label }, index) => {
              return (
                <MenuItem key={index} value={value}>
                  {label}
                </MenuItem>
              );
            })}
          </Select>
          {canAdd && !isCDC && (
            <button
              className={style.addNewPlanBtn}
              data-testid="add-new-plan-btn"
              onClick={handleAddNewPlanClick}
            >
              ADD NEW PLAN
            </button>
          )}
        </div>
      </div>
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
                          data-testid={`sort-click-${header.id}`}
                          onClick={(e) => handleRequestSort(e, header.id)}
                        >
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={orderBy === header?.id ? order! : "asc"}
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
                            methods?.handleFilterClick(e, header, index)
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
              {insuranceData &&
                (insuranceData.length > 0
                  ? insuranceData.map((row, index) => {
                      return (
                        <TableRow key={index}>
                          <TableCell className="tableRowContent">
                            {row.PlanName}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.CarrierName}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.Type}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.Status}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.RelationshipTypeName}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.GuarantorName}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {dayjs(row.ExpirationDate).format(DATE_FORMAT)}
                          </TableCell>
                          {!isCDC && (canCopy || canUpdate || canDelete) && (
                            <TableCell className="tableRowContent">
                              <Box className={style.actionWrapper}>
                                {canUpdate && (
                                  <Tooltip
                                    title={row.IsActive ? "Edit" : "View"}
                                  >
                                    <Image
                                      src={EditIcon}
                                      alt="Edit"
                                      height={24}
                                      width={24}
                                      className={style.viewImageStyle}
                                      data-testid={`edit-action-${row?.Id}`}
                                      onClick={(e) =>
                                        handleEditBtnClick(e, row)
                                      }
                                    />
                                  </Tooltip>
                                )}
                                {canCopy && (
                                  <Tooltip title="Copy">
                                    <Image
                                      src={CopyIcon}
                                      alt="copy"
                                      height={20}
                                      width={16}
                                      className={style.delImageStyle}
                                      onClick={(e) =>
                                        handleCopyBtnClick(e, row)
                                      }
                                    />
                                  </Tooltip>
                                )}
                                {canDelete && !isCDC && row.IsActive && (
                                  <Tooltip title="Delete">
                                    <Image
                                      src={DeleteIcon}
                                      alt="print"
                                      height={20}
                                      width={16}
                                      className={style.delImageStyle}
                                      onClick={(e) =>
                                        handleDeleteBtnClick(e, row)
                                      }
                                    />
                                  </Tooltip>
                                )}
                              </Box>
                            </TableCell>
                          )}
                        </TableRow>
                      );
                    })
                  : insuranceData?.length === 0 && (
                      <TableRow
                        className={style.noRecordFoundText}
                        sx={{
                          "&:last-child td, &:last-child th": { border: 0 },
                        }}
                      >
                        <TableCell colSpan={6} data-testid="empty-cell">
                          {loading ? LOADING : NO_RECORD_FOUND}
                        </TableCell>
                      </TableRow>
                    ))}
            </TableBody>
          </Table>
        </TableContainer>
        {insuraneCount ? (
          <CustomTablePagination
            dataCount={insuraneCount}
            page={page}
            setPage={setPage}
            setRowsPerPage={rowsPerPageChange}
            rowsPerPage={rowsPerPage}
          />
        ) : null}
      </div>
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
      {deleteModalOpen && (
        <ConfirmationModal
          content={"Do you want to Delete the added Insurance"}
          open={deleteModalOpen}
          handleClose={() => {
            setDeleteModalOpen(false);
          }}
          performAction={deleteInsuranceById}
          Id={deleteInsuranceRow?.Id as number}
          btnOneText={"CANCEL"}
          btnTwoText={"YES"}
        />
      )}
    </div>
  );
};

export default PatientInsuranceGrid;
