import { FC, FunctionComponent, useEffect, useState } from "react";
import style from "./PendingWebOrder.module.scss";
import {
  AlertColor,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from "@mui/material";
import Checkbox from "@mui/material/Checkbox";
import { PENDING_WEB_ORDER_TABLE_HEADER } from "@/constants/pendingWebOrder.constants";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { Order } from "@/types/ProductDetail.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { getPendingWebOrders } from "@/service/pendingWebOrder.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  DATE_TIME_FORMAT,
  DEBOUNCE_TIME_FOR_FUNCTION,
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { PendingWebOrderGridDataDTO } from "@/types/PendingWebOrder.types";
import PrintIcon from "../../../../assets/Images/icons/printIcon.svg";

import Image from "next/image";
import { useAppSelector } from "@root/host/src/store/useStore";
import dayjs from "dayjs";
import RxApprovalRejectPopup from "./RxApprovalRejectPopup";
import { getPrescriptionById } from "@/service/order.service";
import { convertToPrescriptionDataAssociatePatient } from "@/utils/rx.utils";
import { viewAssociateRxPaperCapture } from "@/service/rx.service";
import { rxRangeConfigDTO } from "@root/host/src/types/commonRx.types";
import { setHelpRxTexts } from "@root/host/src/utils/commonRxUtils";
import { getRxRangeBasedOnBrandIdItemNumber } from "@root/patient/src/service/rx.servics";
import { rxSpClConstants } from "@root/patient/src/constants/patientRx.constants";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import usePermission from "@root/host/src/hooks/usePermission";
import { Permission } from "@/constants/order-permission.constant";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import useDebounceFunction from "@root/host/src/hooks/useDebounceFunction";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;
const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;
const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;
const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;
const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;
const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FC<PrimaryModalDTO>;

const PendingWebOrder = () => {
  const loading = useAxiosLoader();
  usePermission({
    TABS: [],
    PAGE: Permission.PENDING_WEB_ORDER.PAGE,
  });
  const [order, setOrder] = useState<Order>("desc");
  const [orderBy, setOrderBy] = useState<string>("Id");
  const [page, setPage] = useState<number>(0);
  const [storeId, setStoreId] = useState<string>("");
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [filters, setFilter] = useState("");
  const [rejectedOnly, setRejectedOnly] = useState<boolean>(false);
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const [pendingWebOrderData, setPendingWebOrderData] = useState<
    PendingWebOrderGridDataDTO[]
  >([]);
  const [pendingWebOrderCount, setPendingWebOrderCount] = useState<
    number | null
  >(null);
  const [selectedOrder, setSelectedOrder] =
    useState<PendingWebOrderGridDataDTO>({} as PendingWebOrderGridDataDTO);
  const [openRxApprovalRejectPopup, setOpenRxApprovalRejectPopup] =
    useState(false);
  const [rxHelpingTexts, setRxHelpingTexts] = useState<any>(null);
  const [rxHeadersBasedOnBrand, setRxHeadersBasedOnBrand] = useState<any>(null);
  const [pdfSrc, setPdfSrc] = useState("");
  const [isPdfFile, setIsPdfFile] = useState(false);
  const [contactFormValues, setContactFormValues] = useState<any>(null);
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(PENDING_WEB_ORDER_TABLE_HEADER, (filters) => {
      setPage(0);
      setFilter(filters);
    });
  const { showSnackBar } = useSnackBar();
  const handleTableSort = (orderBy: string) => {
    const isAsc = orderBy === orderBy && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(orderBy);
  };
  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const [can_approve_reject_order] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [Permission.PENDING_WEB_ORDER.APPROVE_REJECT_ORDER],
    })
  ) as boolean[];

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreId(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      );
    }
  }, [typeof window !== "undefined" && localStorage?.getItem("selectedStore")]);

  const getPendingWebOrdersGridData = () => {
    const tableParams = tableQueryParams(page, rowsPerPage, order, orderBy);
    const params: any = {
      ...tableParams,
    };
    if (filters) {
      params["filters"] = filters;
    }
    if (rejectedOnly) {
      params["showRejectedOnly"] = rejectedOnly;
    }
    if (!isCDC && storeId) {
      params["storeId"] = storeId;
    }
    getPendingWebOrders(params)
      .then((response) => {
        const result = response.data?.Result?.Results;
        setPendingWebOrderData(result);
        setPendingWebOrderCount(response.data?.Result?.RowCount);
      })
      .catch((error) => {
        setPendingWebOrderCount(0);
        setPendingWebOrderData([]);
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getPendingWebOrdersGridDataDebounced = useDebounceFunction(() => {
    if (isCDC || storeId) getPendingWebOrdersGridData();
  }, DEBOUNCE_TIME_FOR_FUNCTION);

  useEffect(() => {
    getPendingWebOrdersGridDataDebounced();
  }, [isCDC, rejectedOnly, page, rowsPerPage, storeId, filters]);

  // This function is used to get the help texts for the Rx fields on hover
  const getRxHelpTexts = (result: rxRangeConfigDTO[]) => {
    const rxHelpTexts = setHelpRxTexts(result);
    setRxHelpingTexts({
      sphereHelpText: rxHelpTexts.sphereHelpText,
      cylinderHelpText: rxHelpTexts.cylinderHelpText,
      addHelpText: rxHelpTexts.addHelpText,
      axisHelpText: rxHelpTexts.axisHelpText,
      baseCurveHelpText: rxHelpTexts.baseCurveHelpText,
      diameterHelpText: rxHelpTexts.diameterHelpText,
      brandHelpText: rxHelpTexts.brandHelpText,
    });
  };

  // This function is used to get the Rx headers based on the brand like help texts and dropdown options
  const getRightLeftBrandData = async (
    leftBrandId: number,
    rightBrandId: number
  ) => {
    if (leftBrandId && rightBrandId) {
      const [leftBrand, rightBrand] = await Promise.all([
        getRxRangeBasedOnBrandIdItemNumber(
          "",
          0,
          rxSpClConstants.CL,
          leftBrandId
        ),
        getRxRangeBasedOnBrandIdItemNumber(
          "",
          0,
          rxSpClConstants.CL,
          rightBrandId
        ),
      ]);
      const leftBrandData = leftBrand?.data?.Result;
      const rightBrandData = rightBrand?.data?.Result;
      setRxHeadersBasedOnBrand({
        leftBrand: leftBrandData,
        rightBrand: rightBrandData,
      });
      getRxHelpTexts(leftBrandData?.RxHelpingTexts);
      setOpenRxApprovalRejectPopup(true);
    } else if (leftBrandId && !rightBrandId) {
      const [leftBrand] = await Promise.all([
        getRxRangeBasedOnBrandIdItemNumber(
          "",
          0,
          rxSpClConstants.CL,
          leftBrandId
        ),
      ]);
      const leftBrandData = leftBrand?.data?.Result;
      setRxHeadersBasedOnBrand({
        leftBrand: leftBrandData,
        rightBrand: null,
      });
      getRxHelpTexts(leftBrandData?.RxHelpingTexts);
      setOpenRxApprovalRejectPopup(true);
    } else if (rightBrandId && !leftBrandId) {
      const [rightBrand] = await Promise.all([
        getRxRangeBasedOnBrandIdItemNumber(
          "",
          0,
          rxSpClConstants.CL,
          rightBrandId
        ),
      ]);
      const rightBrandData = rightBrand?.data?.Result;
      setRxHeadersBasedOnBrand({
        leftBrand: null,
        rightBrand: rightBrandData,
      });
      getRxHelpTexts(rightBrandData?.RxHelpingTexts);
      setOpenRxApprovalRejectPopup(true);
    }
  };

  // This function is used to get the paper capture details for the patient
  const getPaperCapture = (
    row: PendingWebOrderGridDataDTO,
    paperCaptureId: number,
    leftEyeBrandId: number,
    rightEyeBrandId: number
  ) => {
    viewAssociateRxPaperCapture(paperCaptureId, row.PatientId.toString())
      .then((res) => {
        const response = res?.data?.Result?.BlobFile;
        const octetStream = response?.FileContents;
        if (response.FileDownloadName.includes(".pdf")) {
          setIsPdfFile(true);
        } else {
          setIsPdfFile(false);
        }
        const blob = new Blob([Buffer.from(octetStream, "base64")], {
            type: "application/pdf",
          }),
          url = URL.createObjectURL(blob);
        setPdfSrc(url);
        getRightLeftBrandData(
          // get Rx headers based on the brand
          leftEyeBrandId,
          rightEyeBrandId
        );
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

  // This function is used to get the prescription details for the patient
  const getClPrescriptionDetails = (row: PendingWebOrderGridDataDTO) => {
    if (row.PatientId) {
      getPrescriptionById(row.PrescriptionId)
        .then((res) => {
          const result = res?.data?.Result;
          const values = convertToPrescriptionDataAssociatePatient(result);
          setContactFormValues(values);
          if (result?.PatientPaperCaptureId) {
            getPaperCapture(
              row,
              result?.PatientPaperCaptureId,
              result?.LeftEyeEntity?.BrandId,
              result?.RightEyeEntity?.BrandId
            ); // get paper capture details
          } else {
            getRightLeftBrandData(
              // get Rx headers based on the brand
              result?.LeftEyeEntity?.BrandId,
              result?.RightEyeEntity?.BrandId
            );
          }
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  // This function is used to handle the click event of the view icon
  function handlePendingWebOrderItemClick(
    row: PendingWebOrderGridDataDTO
  ): void {
    setSelectedOrder(row);
    getClPrescriptionDetails(row);
  }

  const headers = () =>
    PENDING_WEB_ORDER_TABLE_HEADER.filter(
      (header) =>
        header.id !== "Action" ||
        (header.id === "Action" && can_approve_reject_order)
    );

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
      getPendingWebOrdersGridDataDebounced();
    }
  };

  return (
    <div className={`cardSection ${style.pendingWebOrderContainerWrapper}`}>
      <BackdropLoader openLoader={loading} />
      <div className={style.pendingWebOrderHeader}>
        <h2 className={`iris_table_heading`}>
          Pending Web Order{" "}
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
        </h2>
        <div className={style.rejectedOnlyCheckBox}>
          <Checkbox
            checked={rejectedOnly}
            onChange={(e) => setRejectedOnly(e.target.checked)}
            inputProps={{ "aria-label": "primary checkbox" }}
          />
          <span className={style.rejectedOnlyText}>View Rejected Orders</span>
        </div>
      </div>
      <div className="iris_table">
        <TableContainer sx={{ overflow: "auto" }}>
          <Table>
            <TableHead>
              <TableRow>
                {headers().map((header, index) => (
                  <TableCell key={header.id} className="tableHeadContent">
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <div
                          className="tableHeadIcons"
                          data-testid={`sort-click`}
                          onClick={(e) => handleTableSort(header.id)}
                        >
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={orderBy === header.id ? order : "asc"}
                          >
                            <span className="tableHeadText">{header.name}</span>
                          </TableSortLabel>
                        </div>
                      ) : (
                        <span className="tableHeadText">{header.name}</span>
                      )}
                      {header.isFilter ? (
                        <div
                          className="tableHeadIcons"
                          data-testid="filter-click"
                          onClick={(e) =>
                            methods.handleFilterClick(e, header, index)
                          }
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
              {pendingWebOrderData &&
                pendingWebOrderData.length > 0 &&
                pendingWebOrderData.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell
                      className={`tableRowContent ${style.borderLeft}`}
                      onClick={() => {
                        const newWindow = window.open(
                          `/patient/${row.PatientId}?tabPanelSelectedIndex=5`,
                          "_blank"
                        );

                        if (newWindow) {
                          newWindow.opener = null;
                        }
                      }}
                    >
                      <div
                        className={style.linkStyle}
                        style={{ cursor: "pointer" }}
                      >
                        {row.OrderNumber}
                      </div>
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.PatientId}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      onClick={() => {
                        const newWindow = window.open(
                          `/patient/${row.PatientId}?tabPanelSelectedIndex=0`,
                          "_blank"
                        );

                        if (newWindow) {
                          newWindow.opener = null;
                        }
                      }}
                    >
                      <div
                        className={style.linkStyle}
                        style={{ cursor: "pointer" }}
                      >
                        {row.PatientName}
                      </div>
                    </TableCell>
                    <TableCell className="tableRowContent">
                      ${row.TotalAmountPaid}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {dayjs(row.CreatedOn).format(DATE_TIME_FORMAT)}
                    </TableCell>
                    {can_approve_reject_order && (
                      <TableCell className="tableRowContent">
                        <Image
                          src={PrintIcon}
                          alt="Print"
                          height={24}
                          width={23}
                          onClick={() => handlePendingWebOrderItemClick(row)}
                          style={{ cursor: "pointer" }}
                        />
                      </TableCell>
                    )}
                  </TableRow>
                ))}
              {pendingWebOrderData.length === 0 && loading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!loading && pendingWebOrderData.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
        {pendingWebOrderCount ? (
          <CustomTablePagination
            dataCount={pendingWebOrderCount}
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
            handleClose={methods.handleFilterClose}
            options={filterOptions}
            filterStateValues={activeFilter}
            setFilterStateValues={methods.setFilterStateValue}
            handleFilterClear={methods.handleFilterClear}
            data-testid="table-filter"
          />
        ) : null}
      </div>
      {openRxApprovalRejectPopup && (
        <PrimaryModal
          modalOpen={openRxApprovalRejectPopup}
          setModalOpen={setOpenRxApprovalRejectPopup}
          modalInner={
            <RxApprovalRejectPopup
              setModalOpen={setOpenRxApprovalRejectPopup}
              selectedOrder={selectedOrder}
              contactFormValues={contactFormValues}
              contactHelpTexts={rxHelpingTexts}
              isPdfFile={isPdfFile}
              pdfSrc={pdfSrc}
              rxHeadersBasedOnBrand={rxHeadersBasedOnBrand}
              storeId={storeId}
              getPendingWebOrdersGridData={getPendingWebOrdersGridData}
              page={page}
              setPage={setPage}
              pendingWebOrderDataLength={pendingWebOrderData.length}
            />
          }
          cstmStyle="RxRejectApproveModal"
        />
      )}
    </div>
  );
};

export default PendingWebOrder;
