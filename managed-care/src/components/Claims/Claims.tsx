import {
  Box,
  Button,
  IconButton,
  MenuItem,
  Select,
  SelectChangeEvent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Tooltip,
  Skeleton,
  Typography,
} from "@mui/material";
import style from "./Claims.module.scss";
import dynamic from "next/dynamic";
import { FunctionComponent, useEffect, useState } from "react";
import { BreadcrumbProps } from "../../../../host/src/types/Breadcrumb.types";
import { IconDTO } from "../../../../host/src/types/IconSVG.types";
import Image from "next/image";
import {
  ClaimStatusAddRemarkConstants,
  ClaimTableHeader,
  claimExcelExportConstants,
  links,
} from "../../constants/claims.constants";
import {
  ClaimDataDTO,
  ClaimTableHeaderDTO,
  UpdateClaimStatusFormDTO,
} from "../../types/claims.types";

import pdfIcon from "../../../../assets/Images/icons/pdfIcon.svg";
import detailsIcon from "../../../../assets/Images/icons/detailsIcon.svg";
import { PrimaryModalDTO } from "../../../../host/src/types/PrimaryModal.types";
import ClaimStatusAddRemark from "./ClaimStatusAddRemark/ClaimStatusAddRemark";
import ClaimDetails from "./ClaimDetails/ClaimDetails";

import { tableQueryParams } from "../../../../host/src/utils/getTableQueryParams";
import { GetClaimsGridData } from "../../service/claims.service";
import { useSnackBar } from "../../contexts/Snackbar/SnackbarContext";
import {
  DATE_FORMAT,
  LOADING_TEXT,
  SNACKBAR_COLOR_TYPE,
} from "../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../host/src/constants/auth.constants";
import dayjs, { Dayjs } from "dayjs";
import { SelectOption } from "../../types/common.types";
import { GetBillingClaimStatusDropdownData } from "../../service/billingClaimStatus.service";
import { CustomTablePaginationDTO } from "../../../../host/src/types/customTablePagination.types";
import ClaimsTableSearchBox from "./ClaimsTableSearchBox/ClaimsTableSearchBox";
import ClaimStatusTracking from "./ClaimStatusTracking/ClaimStatusTracking";
import { useRouter } from "next/router";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import useTableFilter from "../../../../host/src/hooks/useTableFilter";
import { useAppSelector } from "../../hooks/useStore";
import { GetPermissionConfig } from "../../../../host/src/config/permissionConfig";
import usePermission from "@root/host/src/hooks/usePermission";
import Permissions from "@/constants/managedCarePermission.constant";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import ExcelJS from "exceljs";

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

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

export function Claims() {
  const isLoading = useAxiosLoader();
  const router = useRouter();
  const { showSnackBar } = useSnackBar();
  const [claimStatusTrackingModalOpen, setClaimStatusTrackingModalOpen] =
    useState(false);
  const [claimStatusTrackingClaimId, setClaimStatusTrackingClaimId] =
    useState<number>(0);
  const [claimDetailsModalView, setClaimDetailsModalView] = useState(false);
  const [claimDeatilsClaimId, setClaimDeatilsClaimId] = useState<number>(0);
  const [claimStatusAddRemarkModalView, setClaimStatusAddRemarkModalView] =
    useState(false);
  const [claimsData, setClaimsData] = useState<ClaimDataDTO[]>([]);
  const [claimsDataRowCount, setClaimsDataRowCount] = useState(0);
  const [reloadButtonDisabled, setReloadButtonDisabled] = useState(false);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<string | null>("Id");
  const [billingClaimStatusDropdownData, setBillingClaimStatusDropdownData] =
    useState<SelectOption[]>([]);
  const [fromOrderDate, setFromOrderDate] = useState<Dayjs | null>(null);
  const [toOrderDate, setToOrderDate] = useState<Dayjs | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isSelectLoading, setIsSelectLoading] = useState<boolean>(true);
  const [updateClaimStatusFormValues, setUpdateClaimStatusFormValues] =
    useState<UpdateClaimStatusFormDTO>({
      id: null,
      statusId: {
        value: null,
        error: false,
        errorMessage: ClaimStatusAddRemarkConstants.ERROR.STATUS,
      },
      remark: {
        value: "",
        error: false,
        errorMessage: ClaimStatusAddRemarkConstants.ERROR.REMARK,
      },
    });
  useState<boolean>(false);
  const [filters, setFilter] = useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(
      ClaimTableHeader.map((header: ClaimTableHeaderDTO) => {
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

  const getClaimsData = async () => {
    setReloadButtonDisabled(true);
    setLoading(true);
    const params = {
      fromDate: fromOrderDate?.format(DATE_FORMAT),
      endDate: toOrderDate?.format(DATE_FORMAT),
      ...tableQueryParams(page, rowsPerPage, order, orderBy),
      filters,
    };
    GetClaimsGridData(params)
      .then((res) => {
        const data = res?.data?.Result;
        setClaimsData(data.Results);
        setClaimsDataRowCount(data?.RowCount);
        setReloadButtonDisabled(false);
        setLoading(false);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setReloadButtonDisabled(false);
        setLoading(false);
      });
  };

  const getBillingClaimStatusDropdownData = async () => {
    setIsSelectLoading(true);
    GetBillingClaimStatusDropdownData()
      .then((res) => {
        const data = res?.data?.Result;
        setBillingClaimStatusDropdownData(data);
        setIsSelectLoading(false);
      })
      .catch((err) => {
        setIsSelectLoading(false);
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleClaimStatusTrackingModalOpen = (claimId: number) => {
    setClaimStatusTrackingClaimId(claimId);
    setClaimStatusTrackingModalOpen(true);
  };
  const handleClaimDetailsModalOpen = (claimId: number) => {
    setClaimDetailsModalView(true);
    setClaimDeatilsClaimId(claimId);
  };

  const handleUpdateClaimStatus = (e: SelectChangeEvent, claimId: number) => {
    const { value } = e.target;
    setUpdateClaimStatusFormValues({
      ...updateClaimStatusFormValues,
      id: claimId,
      statusId: {
        ...updateClaimStatusFormValues.statusId,
        value: parseInt(value),
        error: false,
      },
    });
    setClaimStatusAddRemarkModalView(true);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleSort = (fieldKey: keyof ClaimDataDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const handleReload = () => {
    getClaimsData();
  };

  const createAndDownloadClaimXlsx = (rows: any[]) => {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Sheet 1");
    worksheet.columns = [
      ...ClaimTableHeader.filter((column) => column.dataKey !== "Action").map(
        (column) => {
          return {
            header: column.label,
            key: column.dataKey,
            width: column.label.length + 1,
          };
        }
      ),
    ];
    rows.forEach((row: any) => {
      delete row.Id;
      delete row.action;
      worksheet.addRow(row);
    });

    workbook.xlsx.writeBuffer().then((buffer) => {
      const blob = new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${claimExcelExportConstants.SHEET_NAME}.xlsx`;
      a.click();
      URL.revokeObjectURL(url);
    });
  };

  const exportToExcel = async () => {
    const params = {
      fromDate: fromOrderDate?.format(DATE_FORMAT),
      endDate: toOrderDate?.format(DATE_FORMAT),
      ...tableQueryParams(
        0,
        claimExcelExportConstants.MAX_DATA_LIMIT,
        order,
        orderBy
      ),
      filters,
    };
    GetClaimsGridData(params)
      .then((res) => {
        const rows = res?.data?.Result?.Results?.map((row: ClaimDataDTO) => {
          return {
            ClaimStatus: row.ClaimStatus,
            StoreNumber: row.StoreNumber,
            Id: row.Id,
            ClaimDate: row.ClaimDate
              ? dayjs(row.ClaimDate).format(DATE_FORMAT)
              : "",
            PatientId: row.PatientId,
            PatientName: row.PatientName,
            OrderNumber: row.OrderNumber,
            OrderDate: row.OrderDate
              ? dayjs(row.OrderDate).format(DATE_FORMAT)
              : "",
            InsuranceCarrier: row.InsuranceCarrier,
            Copay: row.Copay,
            Collector: row.Collector,
            InsuranceResponsibility: row.InsuranceResponsibility,
            InsurancePayment: row.InsurancePayment,
            LastPaymentDate: row.LastPaymentDate
              ? dayjs(row.LastPaymentDate).format(DATE_FORMAT)
              : "",
            TotalWriteOff: row.TotalWriteOff,
            InsuranceBalance: row.InsuranceBalance,
            ClaimNumber: row.ClaimNumber,
          };
        });
        const rowCount = res?.data?.Result?.RowCount;

        if (rowCount > claimExcelExportConstants.MAX_DATA_LIMIT) {
          showSnackBar(
            claimExcelExportConstants.ERROR.DATA_LIMIT_EXCEEDED,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
          return;
        }
        createAndDownloadClaimXlsx(rows);
        // Commenting for reference, will enable in future if required
        // const worksheet = utils.json_to_sheet(rows);
        // const workbook = utils.book_new();
        // utils.book_append_sheet(
        //   workbook,
        //   worksheet,
        //   claimExcelExportConstants.SHEET_NAME
        // );
        // utils.sheet_add_aoa(
        //   worksheet,
        //   [
        //     ClaimTableHeader.map((header: ClaimTableHeaderDTO) => {
        //       if (header.label !== "Action") {
        //         return header.label;
        //       }
        //     }),
        //   ],
        //   {
        //     origin: "A1",
        //   }
        // );
        // const max_width = rows.reduce(
        //   (w: number, r: ClaimDataDTO) => Math.max(w, r.ClaimStatus.length),
        //   10
        // );
        // worksheet["!cols"] = [{ wch: max_width }];
        // writeFile(workbook, claimExcelExportConstants.FILE_NAME, {
        //   compression: true,
        // });
        showSnackBar(
          claimExcelExportConstants.SUCCESS.EXPORT_SUCCESS,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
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

  const handleOpenPatientFile = (patientId: string) => {
    window.open(`/patient/${patientId}`, "_blank");
  };

  const handlePdfView = (id: number) => {
    window.open(`${router.asPath}/hcfa-pdf?claimId=${id}`, "_blank");
  };

  const [
    isExportExcelClaimPermission,
    isGetClaimDetailsByIdPermission,
    isClaimHcfaPdfByIdPermission,
    isGetClaimStatusTrackingPermission,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [
        Permissions.CLAIM.EXPORT_EXCEL,
        Permissions.CLAIM.GET_CLAIM_DETAILS_GRID_BY_ID,
        Permissions.CLAIM.GET_CLAIM_HCFA_PDF,
        Permissions.CLAIM.CLAIM_UPDATE_STATUS,
        Permissions.CLAIM.GET_CLAIM_STATUS_TRACKING,
      ],
    })
  ) as boolean[];

  usePermission({
    PAGE: Permissions.CLAIM.PAGE,
    TABS: [],
  });

  const showActionColumn = () => {
    if (isGetClaimStatusTrackingPermission || isClaimHcfaPdfByIdPermission) {
      return true;
    } else {
      return false;
    }
  };

  const headers = () => {
    return ClaimTableHeader.filter((header: ClaimTableHeaderDTO) => {
      if (header.label !== "Action") {
        return header;
      } else if (header.label === "Action" && showActionColumn()) {
        return header;
      }
    });
  };

  useEffect(() => {
    getClaimsData();
  }, [page, rowsPerPage, order, orderBy, fromOrderDate, toOrderDate, filters]);

  useEffect(() => {
    getBillingClaimStatusDropdownData();
  }, []);

  return (
    <>
      <PrimaryModal
        cstmStyle={"managedCareModal"}
        modalOpen={claimStatusAddRemarkModalView}
        setModalOpen={setClaimStatusAddRemarkModalView}
        modalInner={
          <ClaimStatusAddRemark
            setModalOpen={setClaimStatusAddRemarkModalView}
            formValues={updateClaimStatusFormValues}
            setFormValues={setUpdateClaimStatusFormValues}
            statusDropdownOptions={billingClaimStatusDropdownData}
            getClaimsData={getClaimsData}
          />
        }
      />
      <PrimaryModal
        cstmStyle={"managedCareClaimDetailsModal"}
        modalOpen={claimDetailsModalView}
        setModalOpen={setClaimDetailsModalView}
        modalInner={
          <ClaimDetails
            setModalOpen={setClaimDetailsModalView}
            claimId={claimDeatilsClaimId}
          />
        }
      />
      <PrimaryModal
        cstmStyle={"managedCareClaimStatusTrackingModal"}
        modalOpen={claimStatusTrackingModalOpen}
        setModalOpen={setClaimStatusTrackingModalOpen}
        modalInner={
          <ClaimStatusTracking
            setModalOpen={setClaimStatusTrackingModalOpen}
            claimId={claimStatusTrackingClaimId}
          />
        }
      />
      <Box className={style.claimsWrapper}>
        <Breadcrumb links={links} />
        <Box className={style.claimsContainer}>
          <Box className={`cardSection ${style.tableContainer}`}>
            <ClaimsTableSearchBox
              setFromOrderDate={setFromOrderDate}
              setToOrderDate={setToOrderDate}
            />
            <Box className={style.claimsHeader}>
              <Box className={style.headerLeft}>
                <Typography
                  component="h1"
                  variant="h1"
                  className="iris_table_heading"
                >
                  Claims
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
                  area-aria-label="reload-button"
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
                {isExportExcelClaimPermission && (
                  <Button
                    className={style.exportToExcelButton}
                    data-testid="claims-export-to-excel-button"
                    onClick={exportToExcel}
                  >
                    EXPORT TO EXCEL
                  </Button>
                )}
              </Box>
            </Box>
            <Box className={style.claimsBody}>
              <div className="iris_table">
                <TableContainer sx={{ overflow: "auto" }}>
                  <Table sx={{ minWidth: 500 }}>
                    <TableHead>
                      <TableRow>
                        {headers().map(
                          (header: ClaimTableHeaderDTO, index: number) => (
                            <TableCell key={index} className="tableHeadContent">
                              <div className="textIconWrapper">
                                {header.sorting ? (
                                  <div
                                    className="tableHeadIcons"
                                    data-testid={`sort-button-${header.dataKey}`}
                                    onClick={() =>
                                      handleSort(
                                        header.dataKey as keyof ClaimDataDTO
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
                                      className={style.customTableSortLabel}
                                    >
                                      <span className="tableHeadText">
                                        {header.label}
                                      </span>
                                    </TableSortLabel>
                                  </div>
                                ) : (
                                  <span className="tableHeadText">
                                    {header.label}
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
                                        index,
                                        header.defaultFilterOption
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
                      {claimsData && claimsData?.length > 0
                        ? claimsData.map((row: ClaimDataDTO, index: number) => {
                            return (
                              <TableRow key={index}>
                                <TableCell className="tableRowContent">
                                  {!isSelectLoading ? (
                                    <Select
                                      id="claims"
                                      name="claims"
                                      value={row.ClaimStatusId}
                                      className={style.selectInput}
                                      data-testid="claims-select"
                                      displayEmpty
                                      onChange={(e: SelectChangeEvent) => {
                                        handleUpdateClaimStatus(e, row.Id);
                                      }}
                                      inputProps={{
                                        className: style.selectOption,
                                      }}
                                    >
                                      {billingClaimStatusDropdownData.map(
                                        (option: SelectOption) => {
                                          return (
                                            <MenuItem
                                              className={style.menuItem}
                                              value={option.Id}
                                              key={option.Id}
                                            >
                                              {option.Code}
                                            </MenuItem>
                                          );
                                        }
                                      )}
                                    </Select>
                                  ) : (
                                    <Skeleton
                                      variant="rectangular"
                                      width={100}
                                      height={40}
                                    />
                                  )}
                                </TableCell>
                                <TableCell className="tableRowContent">
                                  {row.StoreNumber}
                                </TableCell>
                                <TableCell className="tableRowContent">
                                  {isGetClaimDetailsByIdPermission ? (
                                    <span
                                      data-testid={`claim-id`}
                                      onClick={() =>
                                        handleClaimDetailsModalOpen(row.Id)
                                      }
                                      className={style.claimIdContainer}
                                    >
                                      {row.ClaimNumber}
                                    </span>
                                  ) : (
                                    row.ClaimNumber
                                  )}
                                </TableCell>
                                <TableCell className="tableRowContent">
                                  <span className={style.claimIdContainer}>
                                    {row.ClaimDate
                                      ? dayjs(row.ClaimDate).format(DATE_FORMAT)
                                      : ""}
                                  </span>
                                </TableCell>
                                <TableCell className="tableRowContent">
                                  <span
                                    data-testid="patient-id"
                                    onClick={() =>
                                      handleOpenPatientFile(row.PatientId)
                                    }
                                    className={style.patientIdContainer}
                                  >
                                    {row.PatientId}
                                  </span>
                                </TableCell>
                                <TableCell className="tableRowContent">
                                  {row.PatientName}
                                </TableCell>
                                <TableCell className="tableRowContent">
                                  {row.OrderNumber}
                                </TableCell>
                                <TableCell className="tableRowContent">
                                  {row.OrderDate
                                    ? dayjs(row.OrderDate).format(DATE_FORMAT)
                                    : ""}
                                </TableCell>
                                <TableCell className="tableRowContent">
                                  {row.InsuranceCarrier}
                                </TableCell>
                                <TableCell className="tableRowContent">
                                  ${row.Copay}
                                </TableCell>
                                <TableCell className="tableRowContent">
                                  {row.Collector}
                                </TableCell>
                                <TableCell className="tableRowContent">
                                  ${row.InsuranceResponsibility}
                                </TableCell>
                                <TableCell className="tableRowContent">
                                  ${row.InsurancePayment}
                                </TableCell>
                                <TableCell className="tableRowContent">
                                  {row.LastPaymentDate
                                    ? dayjs(row.LastPaymentDate).format(
                                        DATE_FORMAT
                                      )
                                    : ""}
                                </TableCell>
                                <TableCell className="tableRowContent">
                                  ${row.TotalWriteOff}
                                </TableCell>
                                <TableCell className="tableRowContent">
                                  ${row.InsuranceBalance}
                                </TableCell>
                                {isGetClaimStatusTrackingPermission &&
                                  isClaimHcfaPdfByIdPermission && (
                                    <TableCell
                                      className="tableRowContent"
                                      id={style.actionBtnContainer}
                                    >
                                      <div>
                                        {isGetClaimStatusTrackingPermission && (
                                          <Tooltip
                                            style={{ paddingLeft: "0px" }}
                                            title="Claim Status Tracking"
                                          >
                                            <IconButton
                                              data-testid={`claim-status-tracking-button`}
                                              onClick={() => {
                                                handleClaimStatusTrackingModalOpen(
                                                  row.Id
                                                );
                                              }}
                                            >
                                              <Image
                                                src={detailsIcon}
                                                width={17}
                                                height={18}
                                                alt={"details"}
                                              />
                                            </IconButton>
                                          </Tooltip>
                                        )}
                                        {isClaimHcfaPdfByIdPermission &&
                                          row.HasHcfa && (
                                            <Tooltip
                                              style={{ paddingLeft: "5px" }}
                                              title="PDF"
                                            >
                                              <IconButton
                                                onClick={() =>
                                                  handlePdfView(row.Id)
                                                }
                                                data-testid={"pdf-button"}
                                              >
                                                <Image
                                                  src={pdfIcon}
                                                  width={17}
                                                  height={18}
                                                  alt={"PDF"}
                                                />
                                              </IconButton>
                                            </Tooltip>
                                          )}
                                      </div>
                                    </TableCell>
                                  )}
                              </TableRow>
                            );
                          })
                        : null}
                      {isLoading && claimsData && claimsData?.length === 0 ? (
                        <TableRow
                          sx={{
                            "&:last-child td, &:last-child th": { border: 0 },
                          }}
                        >
                          <TableCell colSpan={6}>{LOADING_TEXT}</TableCell>
                        </TableRow>
                      ) : null}
                      {!isLoading && claimsData && claimsData?.length === 0 ? (
                        <TableRow
                          sx={{
                            "&:last-child td, &:last-child th": { border: 0 },
                          }}
                        >
                          <TableCell colSpan={6}>
                            {loading ? LOADING_TEXT : "No Record Found"}
                          </TableCell>
                        </TableRow>
                      ) : null}
                    </TableBody>
                  </Table>
                </TableContainer>
              </div>
              <CustomTablePagination
                dataCount={claimsDataRowCount}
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

export default function ClaimsRoot() {
  return <Claims />;
}
