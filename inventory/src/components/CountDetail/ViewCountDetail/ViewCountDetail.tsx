import {
  Alert,
  AlertColor,
  AlertTitle,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import style from "./ViewCountDetail.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import {
  GetCycleCountStoreDetailGrid,
  GetCycleCountStoreDetails,
  UpdateCycleCountComplete,
  UpdateCycleCountDetailsWithScan,
  updateFrameCount,
  updateLensOTCCount,
} from "@/service/getCountDetail.service";
import {
  AlertDTO,
  CountDetailHeaderDTO,
  EditFrameCountPayload,
  FrameScanDTO,
  ProductDetailsDTO,
  ScanDTO,
  StoreDetailDTO,
} from "@/types/countDetail.types";
import Image from "next/image";
import exportExcelIcon from "@root/assets/Images/icons/exportExcelIcon.svg";
import {
  CommonConstants,
  CountDetail,
  CycleCountStoreDetailTableHeader,
  CycleCountStoreGridExcelExportConstants,
  ScanProductTableHeader,
  StoreDetailDCTableHeaderForOTC,
  StoreDetailTableHeaderForLens,
} from "@/constants/countDetail.constant";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { STORE_ERROR_MESSAGE } from "@root/host/src/constants/store.constants";
import {
  SNACKBAR_COLOR_TYPE,
  LOADING_TEXT,
  NO_RECORD_FOUND,
} from "@root/host/src/constants/common.constants";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { useAppSelector } from "@root/host/src/store/useStore";
import Permissions from "@/constants/inventory-permission.constant";
import FrameScanForm from "../FrameScanForm/FrameScanForm";
import FrameGrid from "../DetailsGrid/FrameGrid";
import LensGrid from "../DetailsGrid/LensGrid";
import OTCGrid from "../DetailsGrid/OTCGrid";
import EditIcon from "@root/assets/Images/icons/editIcon.svg";
import CheckIcon from "@root/assets/Images/icons/checkMarkFilled(complete).svg";
import CancelIcon from "@root/assets/Images/icons/cancelledStop.svg";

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
import ExcelJS from "exceljs";

const EDIT_FIELDS = {
  board: "TotalScannedBoard",
  backStock: "TotalScannedBackStock",
};

function ViewCountDetail(props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  cycleCountStoreId: number;
  getCountDetailStoreGrid: () => void;
}) {
  const [cycleCountStoreDetails, setCycleCountStoreDetails] =
    useState<StoreDetailDTO>({} as StoreDetailDTO);
  const [cycleCountStoreDetailGrid, setCycleCountStoreDetailGrid] = useState(
    []
  );
  const [page, setPage] = useState<number>(0);
  const [filters, setFilter] = React.useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(CycleCountStoreDetailTableHeader, (filters) => {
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
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [scanInput, setScanInput] = useState<string>("");
  const { showSnackBar } = useSnackBar();
  const [scanData, setScanData] = useState<ScanDTO[]>([]);
  const [completeConfirmModalOpen, setCompleteConfirmModalOpen] =
    useState<boolean>(false);
  const [isLoading, setIsLoading] = useState(true);
  const [scanCloseConfirmModalOpen, setScanCloseConfirmModalOpen] =
    useState<boolean>(false);
  const [isFrame, setIsFrame] = useState(true);
  const [frameScanData, setFrameScanData] = useState<FrameScanDTO[]>([]);
  const [editField, setEditField] = useState<string>("");
  const [editId, setEditId] = useState<number>(0);
  const [editBoardValue, setEditBoardValue] = useState<number>(0);
  const [editBackstockValue, setEditBackstockValue] = useState<number>(0);
  const [editScanCountValue, setEditScanCountValue] = useState<number>(0);
  const [alerts, setAlerts] = useState<AlertDTO[]>([]);

  const [
    isInventoryCountStoreScanPermission,
    isInventoryCountStoreCompletePermission,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [
        Permissions.INVENTORY_COUNT_STORE.SCAN,
        Permissions.INVENTORY_COUNT_STORE.COMPLETE,
      ],
    })
  ) as boolean[];

  const ref = useRef<HTMLInputElement | null>(null);

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleScanSubmit = () => {
    if (isFrame)
      frameScanData.forEach(
        (item) =>
          (item.scanCount = item.totalScannedBackStock + item.totalScannedBoard)
      );
    const data: ScanDTO[] | FrameScanDTO[] = isFrame ? frameScanData : scanData;
    UpdateCycleCountDetailsWithScan(props.cycleCountStoreId, data)
      .then((res) => {
        let notScannedMsg = "";
        if (res.data.Result && Array.isArray(res.data.Result))
          notScannedMsg = `Invalid codes cannot be scanned: ${res.data.Result.join(
            ", "
          )}`;
        showSnackBar(
          `${res.data.SuccessMessage} ${notScannedMsg}`,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        if (
          res?.data?.Result?.InvalidProductVariantResponses &&
          Array.isArray(res?.data?.Result?.InvalidProductVariantResponses)
        )
          setAlerts(res.data.Result.InvalidProductVariantResponses);
        setIsScan(false);
        setScanData([]);
        setFrameScanData([]);
        setIsEdit(false);
        getCycleCountDetails();
        getCycleCountStoreDetailGrid();
        props.getCountDetailStoreGrid();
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

  const handleBarScanClick = () => {
    if (ref?.current) {
      ref.current.focus();
    }
    handleSubmit();
  };

  const handleSubmit = () => {
    if (scanInput === "") return;
    setScanData((prevArray) => {
      const indexToUpdate = prevArray.findIndex(
        (item) => item.productVariantNumber === scanInput
      );
      if (indexToUpdate !== -1) {
        // If the object exists, update it
        const updatedArray = [...prevArray];
        updatedArray[indexToUpdate] = {
          productVariantNumber: scanInput,
          scanCount: updatedArray[indexToUpdate].scanCount + 1,
        };
        return updatedArray;
      } else {
        // If the object doesn't exist, add it to the array
        return [
          ...prevArray,
          { productVariantNumber: scanInput, scanCount: 1 },
        ];
      }
    });
    scanInput && setScanInput("");
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleCompleteClick = () => {
    setCompleteConfirmModalOpen(true);
  };

  const handleCompleteYesClick = () => {
    UpdateCycleCountComplete(props.cycleCountStoreId)
      .then((res) => {
        showSnackBar(
          res.data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setCompleteConfirmModalOpen(false);
        getCycleCountDetails();
        props.getCountDetailStoreGrid();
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
                  Price: row.Retail,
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
        setIsFrame(res.data.Result.Type === "Frame");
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

  const handleModalClose = () => {
    if (scanData.length <= 0 && isFrame && frameScanData.length === 0) {
      setIsScan(false);
      setIsEdit(false);
    } else {
      setScanCloseConfirmModalOpen(true);
    }
  };

  const handleConfirmYes = () => {
    setIsScan(false);
    setIsEdit(false);
    setScanData([]);
    setFrameScanData([]);
    setScanCloseConfirmModalOpen(false);
  };

  const getCycleCountStoreDetailGrid = () => {
    setIsLoading(true);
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
      })
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    getCycleCountDetails();
  }, []);

  useEffect(() => {
    getCycleCountStoreDetailGrid();
  }, [page, rowsPerPage, order, orderBy, filters]);

  const handleInputChange = (
    productVariantNumber: string,
    newValue: number
  ) => {
    setScanData((prevData) => {
      return prevData.map((item) => {
        if (item.productVariantNumber === productVariantNumber) {
          return { ...item, scanCount: Number(newValue) };
        }
        return item;
      });
    });
  };

  const getHeaders = (type: string, addStoreNumber: boolean) => {
    const storeHeader: CountDetailHeaderDTO = {
      name: "Store Number",
      isSort: false,
      isFilter: false,
      id: "StoreNumber",
      type: "string",
    };
    let header: CountDetailHeaderDTO[] | null = null;
    if (type === CountDetail.Label.LENS) header = StoreDetailTableHeaderForLens;
    if (type === CountDetail.Label.OTC) header = StoreDetailDCTableHeaderForOTC;
    if (type === CountDetail.Label.FRAME)
      header = CycleCountStoreDetailTableHeader;
    return addStoreNumber && header ? [storeHeader, ...header] : header;
  };

  const handleEdit = (id: number, field: string, row: ProductDetailsDTO) => {
    setEditId(id);
    setEditField(field);
    setEditBoardValue(row.TotalScannedBoard);
    setEditBackstockValue(row.TotalScannedBackStock);
  };

  const handleCancelEdit = () => {
    setEditId(0);
    setEditField("");
    setEditBoardValue(0);
    setEditBackstockValue(0);
  };

  const handleLensOTCEditSubmit = () => {
    const payload = {
      CycleCountStoreDetailId: editId,
      ScanCount: editScanCountValue,
    };
    updateLensOTCCount(payload)
      .then((data: any) => {
        showSnackBar(
          data?.data?.SuccessMessage || "Count Updated Successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setCycleCountStoreDetailGrid([]);
        getCycleCountStoreDetailGrid();
        handleCancelEdit();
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

  const handleFrameEditSubmit = () => {
    const payload: EditFrameCountPayload = {
      CycleCountStoreDetailId: editId,
      TotalScannedBoard: editBoardValue,
      TotalScannedBackStock: editBackstockValue,
      ScanCount: editBackstockValue + editBoardValue,
    };
    updateFrameCount(payload)
      .then((data: any) => {
        showSnackBar(
          data?.data?.SuccessMessage || "Count Updated Successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setCycleCountStoreDetailGrid([]);
        getCycleCountStoreDetailGrid();
        handleCancelEdit();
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

  return (
    <Box className={style.modalWrapper}>
      <ConfirmationModal
        open={scanCloseConfirmModalOpen}
        handleClose={() => setScanCloseConfirmModalOpen(false)}
        performAction={() => handleConfirmYes()}
        content={CountDetail.ConfirmationMessages.SCAN_CLOSE}
        Id={0}
        btnOneText={"Yes"}
        btnTwoText={"No"}
        reverseBtns={true}
      />
      <Box className={style.modalHeader}>
        <Box className={style.modalTitle}>
          Inventory Count - {props.cycleCountStoreId}
        </Box>
        <Box className={style.modalCloseIcon}>
          <Button
            onClick={() =>
              isScan ? handleModalClose() : props.setModalOpen(false)
            }
          >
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
          {cycleCountStoreDetails.Status === CommonConstants.IN_PROGRESS &&
            (!isScan ? (
              <>
                {isInventoryCountStoreCompletePermission && (
                  <Button
                    variant="contained"
                    className={style.primaryButton}
                    onClick={() => handleCompleteClick()}
                  >
                    Complete
                  </Button>
                )}
                <PrimaryModal
                  cstmStyle={"inventoryConfirmationModal"}
                  modalOpen={completeConfirmModalOpen}
                  setModalOpen={setCompleteConfirmModalOpen}
                  modalInner={
                    <Box className={style.confirmModalWrapper}>
                      <Box className={style.confirmModalHeader}>
                        <Button
                          onClick={() => setCompleteConfirmModalOpen(false)}
                        >
                          <IconSVG
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="var(--black)"
                            name="modal_cross"
                          />
                        </Button>
                      </Box>
                      <Typography
                        variant="h6"
                        component="p"
                        className={style.confirmContent}
                      >
                        Are you sure you want to complete the Inventory Count?
                        <br />
                        No additional edits can be made once completed.
                      </Typography>
                      <Box className={style.confirmModalButtons}>
                        <Button
                          variant="contained"
                          className={style.noButton}
                          onClick={() => setCompleteConfirmModalOpen(false)}
                        >
                          Cancel
                        </Button>
                        <Button
                          variant="contained"
                          className={style.yesButton}
                          onClick={() => handleCompleteYesClick()}
                        >
                          Complete
                        </Button>
                      </Box>
                    </Box>
                  }
                />
                {isInventoryCountStoreScanPermission && (
                  <Button
                    variant="contained"
                    className={style.secondaryButton}
                    onClick={() => setIsScan(true)}
                  >
                    Scan
                  </Button>
                )}
              </>
            ) : (
              <>
                <Button
                  variant="contained"
                  className={style.primaryButton}
                  onClick={handleScanSubmit}
                >
                  Save
                </Button>
              </>
            ))}
          {cycleCountStoreDetails.Status === CommonConstants.NEW &&
            (!isScan ? (
              <Button
                variant="contained"
                className={style.primaryButton}
                onClick={() => setIsScan(true)}
              >
                Scan
              </Button>
            ) : (
              <>
                <Button
                  variant="contained"
                  className={style.secondaryButton}
                  onClick={handleScanSubmit}
                >
                  Save
                </Button>
              </>
            ))}
        </Box>
        {!isScan && (
          <Box className={style.modalTableSection}>
            {alerts.length > 0 && (
              <Alert
                severity="warning"
                onClose={() => setAlerts([])}
                className={style.alertsContainer}
              >
                <AlertTitle>Alert</AlertTitle>
                {alerts.map((alert) => (
                  <Typography
                    key={alert.ProductVariantCode}
                    className={style.alert}
                  >
                    {alert.Message}
                  </Typography>
                ))}
              </Alert>
            )}
            <Box className={`iris_table`}>
              <TableContainer sx={{ overflow: "auto" }}>
                <Table sx={{ minWidth: 500 }}>
                  <TableHead>
                    <TableRow>
                      {getHeaders(cycleCountStoreDetails?.Type, false)?.map(
                        (header: CountDetailHeaderDTO, index: number) => (
                          <TableCell
                            key={index}
                            className="tableHeadContent"
                            sx={{ width: `${header.width}px` }}
                          >
                            <div className={`textIconWrapper`}>
                              <span className="tableHeadText">
                                {header.name}
                              </span>
                              <div className={`tableHeadIcons`}>
                                {header.isFilter ? (
                                  <Box
                                    onClick={(e) =>
                                      methods?.handleFilterClick(
                                        e,
                                        header,
                                        index
                                      )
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
                                {editId !== row.Id ? (
                                  <TableCell className="tableRowContent">
                                    <Box className={style.editableCell}>
                                      {row.ScanCount}{" "}
                                      {(cycleCountStoreDetails.Status ===
                                        CommonConstants.NEW ||
                                        cycleCountStoreDetails.Status ===
                                          CommonConstants.IN_PROGRESS) && (
                                        <Tooltip
                                          title="Edit"
                                          style={{ paddingLeft: "0px" }}
                                          arrow
                                        >
                                          <IconButton
                                            onClick={() => {
                                              setEditId(row.Id);
                                              setEditScanCountValue(
                                                row.ScanCount
                                              );
                                            }}
                                          >
                                            <Image
                                              src={EditIcon}
                                              alt="Edit-icon"
                                              height={20}
                                              width={20}
                                            />
                                          </IconButton>
                                        </Tooltip>
                                      )}
                                    </Box>
                                  </TableCell>
                                ) : (
                                  <TableCell className={`tableRowContent`}>
                                    <Box className={style.editableCell}>
                                      <TextField
                                        margin="normal"
                                        fullWidth
                                        id="scanCountEdit"
                                        name="scanCountEdit"
                                        type="text"
                                        className={`${style.textInput} ${style.editBoardBackstockInput}`}
                                        value={editScanCountValue}
                                        onChange={(e) => {
                                          if (
                                            parseInt(e.target.value) < 0 ||
                                            parseInt(e.target.value) > 99999
                                          )
                                            return;
                                          e.target.value !== ""
                                            ? setEditScanCountValue(
                                                parseInt(e.target.value)
                                              )
                                            : setEditScanCountValue(0);
                                        }}
                                      />
                                      <Box className={style.editIcons}>
                                        <Tooltip
                                          title="Confirm"
                                          style={{ paddingLeft: "0px" }}
                                          arrow
                                        >
                                          <IconButton
                                            onClick={handleLensOTCEditSubmit}
                                          >
                                            <Image
                                              src={CheckIcon}
                                              alt="Check-icon"
                                              height={20}
                                              width={20}
                                            />
                                          </IconButton>
                                        </Tooltip>
                                        <Tooltip
                                          title="Cancel"
                                          style={{ paddingLeft: "0px" }}
                                          arrow
                                        >
                                          <IconButton
                                            onClick={() => {
                                              setEditId(0);
                                              setEditScanCountValue(0);
                                            }}
                                          >
                                            <Image
                                              src={CancelIcon}
                                              alt="Cancel-icon"
                                              height={20}
                                              width={20}
                                            />
                                          </IconButton>
                                        </Tooltip>
                                      </Box>
                                    </Box>
                                  </TableCell>
                                )}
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
                                {editField === EDIT_FIELDS.board &&
                                editId === row.Id ? (
                                  <TableCell className={`tableRowContent`}>
                                    <Box className={style.editableCell}>
                                      <TextField
                                        margin="normal"
                                        fullWidth
                                        id="boardEdit"
                                        name="board"
                                        type="text"
                                        inputProps={{
                                          pattern: "[0-9]*",
                                        }}
                                        className={`${style.textInput} ${style.editBoardBackstockInput}`}
                                        value={editBoardValue}
                                        onChange={(e) => {
                                          if (
                                            parseInt(e.target.value) < 0 ||
                                            parseInt(e.target.value) > 99999
                                          )
                                            return;
                                          e.target.value !== ""
                                            ? setEditBoardValue(
                                                parseInt(e.target.value)
                                              )
                                            : setEditBoardValue(0);
                                        }}
                                      />
                                      <Box className={style.editIcons}>
                                        <Tooltip
                                          title="Confirm"
                                          style={{ paddingLeft: "0px" }}
                                          arrow
                                        >
                                          <IconButton
                                            onClick={handleFrameEditSubmit}
                                          >
                                            <Image
                                              src={CheckIcon}
                                              alt="Check-icon"
                                              height={20}
                                              width={20}
                                            />
                                          </IconButton>
                                        </Tooltip>
                                        <Tooltip
                                          title="Cancel"
                                          style={{ paddingLeft: "0px" }}
                                          arrow
                                        >
                                          <IconButton
                                            onClick={() => {
                                              handleCancelEdit();
                                            }}
                                          >
                                            <Image
                                              src={CancelIcon}
                                              alt="Cancel-icon"
                                              height={20}
                                              width={20}
                                            />
                                          </IconButton>
                                        </Tooltip>
                                      </Box>
                                    </Box>
                                  </TableCell>
                                ) : (
                                  <TableCell className={`tableRowContent`}>
                                    {row.TotalScannedBoard !== null && (
                                      <Box className={style.editableCell}>
                                        {row.TotalScannedBoard}{" "}
                                        {(cycleCountStoreDetails.Status ===
                                          CommonConstants.NEW ||
                                          cycleCountStoreDetails.Status ===
                                            CommonConstants.IN_PROGRESS) && (
                                          <Tooltip
                                            title="Edit"
                                            style={{ paddingLeft: "0px" }}
                                            arrow
                                          >
                                            <IconButton
                                              onClick={() => {
                                                handleEdit(
                                                  row.Id,
                                                  EDIT_FIELDS.board,
                                                  row
                                                );
                                              }}
                                            >
                                              <Image
                                                src={EditIcon}
                                                alt="Edit-icon"
                                                height={20}
                                                width={20}
                                              />
                                            </IconButton>
                                          </Tooltip>
                                        )}
                                      </Box>
                                    )}
                                  </TableCell>
                                )}
                                {editField === EDIT_FIELDS.backStock &&
                                editId === row.Id ? (
                                  <TableCell className={`tableRowContent`}>
                                    <Box className={style.editableCell}>
                                      <TextField
                                        margin="normal"
                                        fullWidth
                                        id="backStockEdit"
                                        name="backStock"
                                        type="text"
                                        inputProps={{
                                          pattern: "[0-9]*",
                                        }}
                                        className={`${style.textInput} ${style.editBoardBackstockInput}`}
                                        value={editBackstockValue}
                                        onChange={(e) => {
                                          if (
                                            parseInt(e.target.value) < 0 ||
                                            parseInt(e.target.value) > 99999
                                          )
                                            return;
                                          e.target.value !== ""
                                            ? setEditBackstockValue(
                                                parseInt(e.target.value)
                                              )
                                            : setEditBackstockValue(0);
                                        }}
                                      />
                                      <Box className={style.editIcons}>
                                        <Tooltip
                                          title="Confirm"
                                          style={{ paddingLeft: "0px" }}
                                          arrow
                                        >
                                          <IconButton
                                            onClick={handleFrameEditSubmit}
                                          >
                                            <Image
                                              src={CheckIcon}
                                              alt="Check-icon"
                                              height={20}
                                              width={20}
                                            />
                                          </IconButton>
                                        </Tooltip>
                                        <Tooltip
                                          title="Cancel"
                                          style={{ paddingLeft: "0px" }}
                                          arrow
                                        >
                                          <IconButton
                                            onClick={() => {
                                              handleCancelEdit();
                                            }}
                                          >
                                            <Image
                                              src={CancelIcon}
                                              alt="Cancel-icon"
                                              height={20}
                                              width={20}
                                            />
                                          </IconButton>
                                        </Tooltip>
                                      </Box>
                                    </Box>
                                  </TableCell>
                                ) : (
                                  <TableCell className={`tableRowContent`}>
                                    {row.TotalScannedBackStock !== null && (
                                      <Box className={style.editableCell}>
                                        {row.TotalScannedBackStock}{" "}
                                        {(cycleCountStoreDetails.Status ===
                                          CommonConstants.NEW ||
                                          cycleCountStoreDetails.Status ===
                                            CommonConstants.IN_PROGRESS) && (
                                          <Tooltip
                                            title="Edit"
                                            style={{ paddingLeft: "0px" }}
                                            arrow
                                          >
                                            <IconButton
                                              onClick={() => {
                                                handleEdit(
                                                  row.Id,
                                                  EDIT_FIELDS.backStock,
                                                  row
                                                );
                                              }}
                                            >
                                              <Image
                                                src={EditIcon}
                                                alt="Edit-icon"
                                                height={20}
                                                width={20}
                                              />
                                            </IconButton>
                                          </Tooltip>
                                        )}
                                      </Box>
                                    )}
                                  </TableCell>
                                )}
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
                                {editId !== row.Id ? (
                                  <TableCell className="tableRowContent">
                                    <Box className={style.editableCell}>
                                      {row.ScanCount}{" "}
                                      {(cycleCountStoreDetails.Status ===
                                        CommonConstants.NEW ||
                                        cycleCountStoreDetails.Status ===
                                          CommonConstants.IN_PROGRESS) && (
                                        <Tooltip
                                          title="Edit"
                                          style={{ paddingLeft: "0px" }}
                                          arrow
                                        >
                                          <IconButton
                                            onClick={() => {
                                              setEditId(row.Id);
                                              setEditScanCountValue(
                                                row.ScanCount
                                              );
                                            }}
                                          >
                                            <Image
                                              src={EditIcon}
                                              alt="Edit-icon"
                                              height={20}
                                              width={20}
                                            />
                                          </IconButton>
                                        </Tooltip>
                                      )}
                                    </Box>
                                  </TableCell>
                                ) : (
                                  <TableCell className={`tableRowContent`}>
                                    <Box className={style.editableCell}>
                                      <TextField
                                        margin="normal"
                                        fullWidth
                                        id="scanCountEdit"
                                        name="scanCountEdit"
                                        type="text"
                                        className={`${style.textInput} ${style.editBoardBackstockInput}`}
                                        value={editScanCountValue}
                                        onChange={(e) => {
                                          if (
                                            parseInt(e.target.value) < 0 ||
                                            parseInt(e.target.value) > 99999
                                          )
                                            return;
                                          e.target.value !== ""
                                            ? setEditScanCountValue(
                                                parseInt(e.target.value)
                                              )
                                            : setEditScanCountValue(0);
                                        }}
                                      />
                                      <Box className={style.editIcons}>
                                        <Tooltip
                                          title="Confirm"
                                          style={{ paddingLeft: "0px" }}
                                          arrow
                                        >
                                          <IconButton
                                            onClick={handleLensOTCEditSubmit}
                                          >
                                            <Image
                                              src={CheckIcon}
                                              alt="Check-icon"
                                              height={20}
                                              width={20}
                                            />
                                          </IconButton>
                                        </Tooltip>
                                        <Tooltip
                                          title="Cancel"
                                          style={{ paddingLeft: "0px" }}
                                          arrow
                                        >
                                          <IconButton
                                            onClick={() => {
                                              setEditId(0);
                                              setEditScanCountValue(0);
                                            }}
                                          >
                                            <Image
                                              src={CancelIcon}
                                              alt="Cancel-icon"
                                              height={20}
                                              width={20}
                                            />
                                          </IconButton>
                                        </Tooltip>
                                      </Box>
                                    </Box>
                                  </TableCell>
                                )}
                                <TableCell className="tableRowContent">
                                  {row.Category}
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
                    {isLoading && cycleCountStoreDetailGrid.length === 0 && (
                      <TableRow>
                        <Typography
                          className={style.noDataFoundText}
                          variant="body1"
                          component="p"
                        >
                          {LOADING_TEXT}
                        </Typography>
                      </TableRow>
                    )}
                    {!isLoading && cycleCountStoreDetailGrid.length === 0 && (
                      <TableRow>
                        <Typography
                          className={style.noDataFoundText}
                          variant="body1"
                          component="p"
                        >
                          {NO_RECORD_FOUND}
                        </Typography>
                      </TableRow>
                    )}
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
        )}
        {isScan && !isFrame && (
          <Box className={style.modalTableSection}>
            <Box>
              <FormControlLabel
                className={style.checkboxLabel}
                control={
                  <Checkbox
                    value={isEdit}
                    onChange={() => setIsEdit(!isEdit)}
                    name="edit"
                  />
                }
                label={
                  <Typography className={style.label}>
                    {CountDetail.Label.EDIT}
                  </Typography>
                }
              />
              <Box>
                <TextField
                  disabled={!isEdit}
                  className={style.textInput}
                  variant="outlined"
                  value={scanInput}
                  onChange={(e) => setScanInput(e.target.value)}
                  placeholder={CountDetail.Label.SCAN}
                  inputRef={ref}
                  onKeyDown={(e) => handleInputKeyDown(e)}
                />

                <Button
                  className={style.barcodeScanButton}
                  disabled={!isEdit}
                  onClick={handleBarScanClick}
                >
                  <IconSVG
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="#000"
                    name="barcode_scan_icon"
                  />
                  Scan
                </Button>
              </Box>
            </Box>
            <Box className={`${style.modalTable} iris_table`}>
              <TableContainer sx={{ overflow: "auto" }}>
                <Table sx={{ minWidth: 500 }}>
                  <TableHead>
                    <TableRow>
                      {ScanProductTableHeader?.map(
                        (header: CountDetailHeaderDTO, index: number) => (
                          <TableCell key={index} className="tableHeadContent">
                            <div className={` textIconWrapper`}>
                              <span className="tableHeadText">
                                {header.name}
                              </span>
                            </div>
                          </TableCell>
                        )
                      )}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {scanData?.map((row: ScanDTO, index: number) => {
                      return (
                        <TableRow key={index}>
                          <TableCell className="tableRowContent">
                            {row.productVariantNumber}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            <TextField
                              className={style.textInput}
                              type="text"
                              value={row.scanCount}
                              inputProps={{
                                pattern: "[0-9]*",
                              }}
                              onInput={(
                                e: React.ChangeEvent<HTMLInputElement>
                              ) => {
                                e.target.value = e.target.value.replace(
                                  /\D/g,
                                  ""
                                );
                              }}
                              onChange={(e) =>
                                handleInputChange(
                                  row.productVariantNumber,
                                  e.target.value as unknown as number
                                )
                              }
                            />
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          </Box>
        )}
        {isScan && isFrame && (
          <FrameScanForm
            frameScanData={frameScanData}
            setFrameScanData={setFrameScanData}
          />
        )}
      </Box>
    </Box>
  );
}

export default ViewCountDetail;
