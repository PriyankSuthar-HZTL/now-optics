import {
  AlertColor,
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import style from "./ViewCountDetailDC.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import {
  GetCycleCountStoreDetailGrid,
  GetCycleCountStoreDetails,
  UpdateCycleCountCancel,
  UpdateCycleCountIgnore,
  UpdateCycleCountOverride,
} from "@/service/getCountDetail.service";
import {
  CountDetailHeaderDTO,
  ProductDetailsDTO,
  StoreDetailDTO,
} from "@/types/countDetail.types";
import Image from "next/image";
import exportExcelIcon from "@root/assets/Images/icons/exportExcelIcon.svg";
import {
  CommonConstants,
  CountDetail,
  CycleCountStoreDetailDCTableHeader,
  CycleCountStoreGridExcelExportConstants,
  DCDetailTableHeaderForLens,
  StoreDetailTableHeaderForOTC,
} from "@/constants/countDetail.constant";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { STORE_ERROR_MESSAGE } from "@root/host/src/constants/store.constants";
import {
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import RescheduleModal from "../RescheduleModal/RescheduleModal";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { useAppSelector } from "@root/host/src/store/useStore";
import Permissions from "@/constants/inventory-permission.constant";
import FrameGrid from "../DetailsGrid/FrameGrid";
import LensGrid from "../DetailsGrid/LensGrid";
import OTCGrid from "../DetailsGrid/OTCGrid";
import ExcelJS from "exceljs";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

function ViewCountDetailDC(props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  cycleCountStoreId: number;
  getCountDetailDCGrid: () => void;
}) {
  const [cycleCountStoreDetails, setCycleCountStoreDetails] =
    useState<StoreDetailDTO>({} as StoreDetailDTO);
  const [cycleCountStoreDetailGrid, setCycleCountStoreDetailGrid] = useState(
    []
  );
  const [page, setPage] = useState<number>(0);
  const [filters, setFilter] = React.useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(CycleCountStoreDetailDCTableHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [countDetailGridRowCount, setCountDetailGridRowCount] =
    useState<number>(0);
  const [order, setOrder] = useState<"asc" | "desc" | null>("desc");
  const [orderBy, setOrderBy] = useState<string | null>("Id");
  const [noDataTrigger, setNoDataTrigger] = useState<boolean>(false);
  const [isScan, setIsScan] = useState<boolean>(false);
  const { showSnackBar } = useSnackBar();
  const [rescheduleConfirmModalOpen, setRescheduleConfirmModalOpen] =
    useState<boolean>(false);
  const [cancelConfirmModalOpen, setCancelConfirmModalOpen] =
    useState<boolean>(false);
  const [overrideConfirmModalOpen, setOverrideConfirmModalOpen] =
    useState<boolean>(false);
  const [rescheduleModalOpen, setRescheduleModalOpen] =
    useState<boolean>(false);
  const [ignoreCornfirmModalOpen, setIgnoreCornfirmModalOpen] =
    useState<boolean>(false);

  const [
    isInventoryCountDCReschedulePermission,
    isInventoryCountDCOverridePermission,
    isInventoryCountDCIgnorePermission,
    isInventoryCountDCCancelPermission,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [
        Permissions.INVENTORY_COUNT_DC.RESCHEDULE,
        Permissions.INVENTORY_COUNT_DC.OVERRIDE,
        Permissions.INVENTORY_COUNT_DC.IGNORE,
        Permissions.INVENTORY_COUNT_DC.CANCEL,
      ],
    })
  ) as boolean[];

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleRescheduleClick = () => {
    setRescheduleConfirmModalOpen(true);
  };

  const handleRescheduleYesClick = () => {
    setRescheduleModalOpen(true);
    setRescheduleConfirmModalOpen(false);
  };

  const handleCancelClick = () => {
    setCancelConfirmModalOpen(true);
  };

  const handleOverrideClick = () => {
    setOverrideConfirmModalOpen(true);
  };

  const handleIgnoreClick = () => {
    setIgnoreCornfirmModalOpen(true);
  };

  const getColumnWidth = (column: string) => {
    if (column === "VariantNumber") {
      return 20;
    } else if (column === "ProductName") {
      return 30;
    } else if (column === "Color") {
      return 20;
    } else if (column === "Gender") {
      return 15;
    } else if (column === "Category") {
      return 20;
    } else if (column === "Brand") {
      return 20;
    } else {
      return column.length + 1;
    }
  };

  const dataToExcel = (rows: any[]) => {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Sheet 1");
    worksheet.columns = [
      ...getHeaders(cycleCountStoreDetails?.Type, true)!.map((column) => {
        return {
          header: column.name,
          key: column.id,
          width: getColumnWidth(column.name),
        };
      }),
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
      a.download = CycleCountStoreGridExcelExportConstants.FILE_NAME;
      a.click();
      URL.revokeObjectURL(url);
    });
    // const worksheet = utils.json_to_sheet(rows);
    // const workbook = utils.book_new();
    // utils.book_append_sheet(workbook, worksheet, CycleCountStoreGridExcelExportConstants.SHEET_NAME);
    // utils.sheet_add_aoa(
    //   worksheet,
    //   [
    //     getHeaders(cycleCountStoreDetails?.Type)!.map((header: CountDetailHeaderDTO) => {
    //       if (header.id) {
    //         return header.name;
    //       }
    //     }),
    //   ],
    //   {
    //     origin: "A1",
    //   }
    // );
    // const max_width = rows.reduce((w: number, r: ProductDetailsDTO) => Math.max(w, r.VariantNumber.length), 10);
    // worksheet["!cols"] = [{ wch: max_width }];
    // writeFile(workbook, CycleCountStoreGridExcelExportConstants.FILE_NAME, {
    //   compression: true,
    // });
    showSnackBar(
      CycleCountStoreGridExcelExportConstants.SUCCESS.EXPORT_SUCCESS,
      SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
    );
  };

  const exportToExcel = async () => {
    const rows: any[] = [];

    Promise.all(
      [
        ...new Array(
          Math.ceil(
            countDetailGridRowCount /
              CycleCountStoreGridExcelExportConstants.BATCH_SIZE
          )
        ),
      ].map((_, idx) => {
        const params = tableQueryParams(
          idx,
          CycleCountStoreGridExcelExportConstants.BATCH_SIZE,
          order,
          orderBy
        );
        return GetCycleCountStoreDetailGrid(
          props.cycleCountStoreId,
          params,
          filters
        );
      })
    )
      .then((res) => {
        res.forEach((d) => {
          const fetchedRows = d?.data?.Result?.Results?.map(
            (row: ProductDetailsDTO) => {
              if (cycleCountStoreDetails.Type === CountDetail.Label.LENS) {
                return {
                  StoreNumber: row.StoreNumber,
                  VariantNumber: row.VariantNumber,
                  ProductName: row.ProductName,
                  StockQuantity: row.StockQuantity,
                  ScanCount: row.ScanCount,
                  Cost: row.Cost,
                };
              } else {
                return {
                  StoreNumber: row.StoreNumber,
                  VariantNumber: row.VariantNumber,
                  ProductName: row.ProductName,
                  Color: row.Color,
                  StockQuantity: row.StockQuantity,
                  ScanCount: row.ScanCount,
                  ...(cycleCountStoreDetails.Type ===
                    CountDetail.Label.FRAME && {
                    TotalScannedBoard: row.TotalScannedBoard,
                    TotalScannedBackStock: row.TotalScannedBackStock,
                  }),
                  Category: row.Category,
                  Brand: row.Brand,
                  Gender: row.Gender,
                  Cost: row.Cost,
                  Retail: row.Retail,
                };
              }
            }
          );
          rows.push(...fetchedRows);
        });
        dataToExcel(rows);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getCycleCountDetails = () => {
    GetCycleCountStoreDetails(props.cycleCountStoreId)
      .then((res) => {
        setCycleCountStoreDetails(res.data.Result);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleCancelYesClick = () => {
    UpdateCycleCountCancel(props.cycleCountStoreId)
      .then((res) => {
        showSnackBar(
          res.data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setCancelConfirmModalOpen(false);
        getCycleCountDetails();
        props.getCountDetailDCGrid();
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };
  const handleOverrideYesClick = () => {
    UpdateCycleCountOverride(props.cycleCountStoreId)
      .then((res) => {
        showSnackBar(
          res.data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setOverrideConfirmModalOpen(false);
        getCycleCountDetails();
        props.getCountDetailDCGrid();
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleIgnoreYesClick = () => {
    UpdateCycleCountIgnore(props.cycleCountStoreId)
      .then((res) => {
        showSnackBar(
          res.data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setIgnoreCornfirmModalOpen(false);
        getCycleCountDetails();
        props.getCountDetailDCGrid();
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    getCycleCountDetails();
  }, []);

  useEffect(() => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetCycleCountStoreDetailGrid(props.cycleCountStoreId, params, filters)
      .then((res) => {
        setCycleCountStoreDetailGrid(res.data.Result.Results);
        setCountDetailGridRowCount(res.data.Result.RowCount);
        setNoDataTrigger(true);
      })
      .catch((err) => {
        setNoDataTrigger(true);
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  }, [page, rowsPerPage, order, orderBy, filters]);

  const getHeaders = (type: string, addStoreNumber: boolean) => {
    const storeHeader: CountDetailHeaderDTO = {
      name: "Store Number",
      isSort: false,
      isFilter: false,
      id: "StoreNumber",
      type: "string",
    };
    let header: CountDetailHeaderDTO[] | null = null;
    if (type === CountDetail.Label.LENS) header = DCDetailTableHeaderForLens;
    if (type === CountDetail.Label.OTC) header = StoreDetailTableHeaderForOTC;
    if (type === CountDetail.Label.FRAME)
      header = CycleCountStoreDetailDCTableHeader;
    return addStoreNumber && header ? [storeHeader, ...header] : header;
  };

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Box className={style.modalTitle}>
          Inventory Count - {cycleCountStoreDetails.Id}
        </Box>
        <Box className={style.modalCloseIcon}>
          <Button onClick={() => props.setModalOpen(false)}>
            <IconSVG
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="var(--black)"
              name="modal_cross"
            />
          </Button>
        </Box>
      </Box>
      <Box className={style.modalBody}>
        {cycleCountStoreDetails.Type === CountDetail.Label.FRAME && (
          <FrameGrid cycleCountStoreDetails={cycleCountStoreDetails} />
        )}
        {cycleCountStoreDetails.Type === CountDetail.Label.LENS && (
          <LensGrid cycleCountStoreDetails={cycleCountStoreDetails} />
        )}
        {cycleCountStoreDetails.Type === CountDetail.Label.OTC && (
          <OTCGrid cycleCountStoreDetails={cycleCountStoreDetails} />
        )}
        <Box className={style.modalButtons}>
          <ConfirmationModal
            content={CountDetail.ConfirmationMessages.RESCHEDULE}
            open={rescheduleConfirmModalOpen}
            handleClose={() => setRescheduleConfirmModalOpen(false)}
            performAction={handleRescheduleYesClick}
            Id={1}
            btnOneText="Yes"
            btnTwoText="No"
            reverseBtns={true}
          />
          <ConfirmationModal
            content={CountDetail.ConfirmationMessages.CANCEL}
            open={cancelConfirmModalOpen}
            handleClose={() => setCancelConfirmModalOpen(false)}
            performAction={handleCancelYesClick}
            Id={2}
            btnOneText="Yes"
            btnTwoText="No"
            reverseBtns={true}
          />
          <ConfirmationModal
            content={CountDetail.ConfirmationMessages.OVERRIDE}
            open={overrideConfirmModalOpen}
            handleClose={() => setOverrideConfirmModalOpen(false)}
            performAction={handleOverrideYesClick}
            Id={3}
            btnOneText="Yes"
            btnTwoText="No"
            reverseBtns={true}
          />
          <ConfirmationModal
            content={CountDetail.ConfirmationMessages.IGNORE}
            open={ignoreCornfirmModalOpen}
            handleClose={() => setIgnoreCornfirmModalOpen(false)}
            performAction={handleIgnoreYesClick}
            Id={4}
            btnOneText="Yes"
            btnTwoText="No"
            reverseBtns={true}
          />
          <PrimaryModal
            cstmStyle={"inventoryRescheduleModal"}
            modalOpen={rescheduleModalOpen}
            setModalOpen={setRescheduleModalOpen}
            modalInner={
              <RescheduleModal
                setRescheduleModalOpen={setRescheduleModalOpen}
                id={cycleCountStoreDetails.Id}
                storeNumber={cycleCountStoreDetails.StoreNumber}
                getCycleCountDetails={getCycleCountDetails}
              />
            }
          />
          {cycleCountStoreDetails.Status === CommonConstants.IN_PROGRESS && (
            <Box className={style.buttonWrapper}>
              {isInventoryCountDCReschedulePermission && (
                <Button
                  variant="contained"
                  className={style.primaryButton}
                  onClick={() => handleRescheduleClick()}
                >
                  Reschedule
                </Button>
              )}
              {isInventoryCountDCCancelPermission && (
                <Button
                  variant="contained"
                  className={style.secondaryButton}
                  onClick={() => handleCancelClick()}
                >
                  Cancel
                </Button>
              )}
            </Box>
          )}
          {cycleCountStoreDetails.Status === CommonConstants.NEW && (
            <Box className={style.buttonWrapper}>
              {isInventoryCountDCReschedulePermission && (
                <Button
                  variant="contained"
                  className={style.primaryButton}
                  onClick={() => handleRescheduleYesClick()}
                >
                  Reschedule
                </Button>
              )}
              {isInventoryCountDCCancelPermission && (
                <Button
                  variant="contained"
                  className={style.secondaryButton}
                  onClick={handleCancelClick}
                >
                  Cancel
                </Button>
              )}
            </Box>
          )}
          {cycleCountStoreDetails.Status === CommonConstants.COMPLETE && (
            <Box className={style.buttonWrapper}>
              {isInventoryCountDCOverridePermission && (
                <Button
                  variant="contained"
                  className={style.primaryButton}
                  onClick={() => handleOverrideClick()}
                >
                  Override
                </Button>
              )}
              {isInventoryCountDCIgnorePermission && (
                <Button
                  variant="contained"
                  className={style.secondaryButton}
                  onClick={() => handleIgnoreClick()}
                >
                  Ignore
                </Button>
              )}
            </Box>
          )}
        </Box>
        <Box className={style.modalTableSection}>
          <Box className={`${style.modalTable} iris_table`}>
            <TableContainer sx={{ overflow: "auto" }}>
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow>
                    {getHeaders(cycleCountStoreDetails?.Type, false)?.map(
                      (header: CountDetailHeaderDTO, index: number) => (
                        <TableCell key={index} className="tableHeadContent">
                          <div className={`textIconWrapper`}>
                            <span className="tableHeadText">{header.name}</span>
                            <div className={` tableHeadIcons`}>
                              {header.isFilter ? (
                                <Box
                                  onClick={(e) =>
                                    methods?.handleFilterClick(e, header, index)
                                  }
                                  className={`${style.filterIcon} tableHeadIcons`}
                                  aria-label="Filter icon"
                                >
                                  <IconSVG
                                    width="20"
                                    height="16"
                                    viewBox="0 0 20 16"
                                    fill="#7B7E7B"
                                    name="filter_solid_icon"
                                  />
                                </Box>
                              ) : null}
                            </div>
                          </div>
                        </TableCell>
                      )
                    )}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {cycleCountStoreDetailGrid?.map(
                    (row: ProductDetailsDTO, index: number) => {
                      return (
                        <TableRow key={index}>
                          {cycleCountStoreDetails.Type ===
                            CountDetail.Label.LENS && (
                            <>
                              <TableCell className="tableRowContent">
                                {row.VariantNumber}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                {row.ProductName}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                {row.StockQuantity}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                {row.ScanCount}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                ${row.Cost}
                              </TableCell>
                            </>
                          )}
                          {cycleCountStoreDetails.Type ===
                            CountDetail.Label.FRAME && (
                            <>
                              <TableCell className="tableRowContent">
                                {row.VariantNumber}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                {row.ProductName}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                {row.Color}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                {row.StockQuantity}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                {row.ScanCount}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                {row.TotalScannedBoard}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                {row.TotalScannedBackStock}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                {row.Category}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                {row.Brand}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                {row.Gender}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                ${row.Cost}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                ${row.Retail}
                              </TableCell>
                            </>
                          )}
                          {cycleCountStoreDetails.Type ===
                            CountDetail.Label.OTC && (
                            <>
                              <TableCell className="tableRowContent">
                                {row.VariantNumber}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                {row.ProductName}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                {row.Color}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                {row.StockQuantity}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                {row.ScanCount}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                {row.Category}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                ${row.Cost}
                              </TableCell>
                              <TableCell className="tableRowContent">
                                ${row.Retail}
                              </TableCell>
                            </>
                          )}
                        </TableRow>
                      );
                    }
                  )}
                  {noDataTrigger && countDetailGridRowCount === 0 ? (
                    <Box>
                      <Typography
                        className={style.noDataFoundText}
                        variant="body1"
                        component="p"
                      >
                        {NO_RECORD_FOUND}
                      </Typography>
                    </Box>
                  ) : null}
                </TableBody>
              </Table>
            </TableContainer>
            <CustomTablePagination
              dataCount={countDetailGridRowCount}
              page={page}
              setPage={setPage}
              setRowsPerPage={rowsPerPageChange}
              rowsPerPage={rowsPerPage}
            />
            {anchorEl ? (
              <TableFilter
                open={filterOpen}
                anchorEl={anchorEl}
                handleClose={methods.handleFilterClose}
                options={filterOptions}
                filterStateValues={activeFilter}
                setFilterStateValues={methods?.setFilterStateValue}
                handleFilterClear={methods.handleFilterClear}
              />
            ) : null}
          </Box>
          <Box className={style.excelButtonContainer}>
            {countDetailGridRowCount !== 0 && (
              <Tooltip
                title={CycleCountStoreGridExcelExportConstants.TOOL_TIP}
                arrow
              >
                <Button
                  variant="contained"
                  className={style.exportExcelButton}
                  onClick={exportToExcel}
                >
                  <Image
                    src={exportExcelIcon}
                    height={24}
                    width={24}
                    alt="close"
                  />
                </Button>
              </Tooltip>
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default ViewCountDetailDC;
