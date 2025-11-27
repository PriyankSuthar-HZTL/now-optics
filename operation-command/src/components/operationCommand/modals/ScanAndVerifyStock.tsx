import {
  OperationProcessTableHeader,
  StoresTableHeader,
} from "@/constants/Operation_Process.constants";
import {
  GetProximityStore,
  LensScan,
  TransferProximityStore,
} from "@/service/getDataForOperationCommandCenter";
import {
  LensAndFrameDataDTO,
  ModalStoresDTO,
  OperationProcessType,
  SelectedStoreDTO,
} from "@/types/operationProcess.types";
import {
  AlertColor,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Radio,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
} from "@mui/material";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import React, { FunctionComponent, useEffect, useRef } from "react";
import style from "./modal.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/OperationComandCenter-permission.constants";
import { useSnackBar } from "@/context/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as FunctionComponent<TableFilterDTO>;

const ScanAndVerifyStock = ({
  handleReload,
  handleOpen,
  handleProximity,
  handleLoading,
  selectedOrder,
  lensAndFrameData,
}: {
  handleReload: () => void;
  handleOpen: () => void;
  handleLoading: (loading: boolean) => void;
  selectedOrder: OperationProcessType | null;
  lensAndFrameData: LensAndFrameDataDTO | null;
  handleProximity: () => void;
}) => {
  const { showSnackBar } = useSnackBar();
  const ref = useRef<HTMLInputElement | null>(null);

  const [isLensSave, isTransfer, isAdjust] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.OPERATION_COMMAND_CENTER.SCAN_VERIFY_MODAL,
    })
  ) as boolean[];
  const [stores, setSetStores] = React.useState<ModalStoresDTO[]>([]);
  const [isProximityClicked, setIsProximityClicked] =
    React.useState<boolean>(false);
  const store: SelectedStoreDTO = JSON.parse(
    localStorage.getItem("selectedStore") as string
  );
  const [selectedValue, setSelectedValue] = React.useState("");
  const [isLeftLensScanned, setIsLeftLensScanned] = React.useState(false);
  const [isRightLensScanned, setIsRightLensScanned] = React.useState(false);
  const [isLeftLensCreateSpecialOrder, setIsLeftLensCreateSpecialOrder] =
    React.useState(false);
  const [isRightLensCreateSpecialOrder, setIsRightLensCreateSpecialOrder] =
    React.useState(false);
  const [scanInput, setScanInput] = React.useState<string>("");
  const [loading, setLoading] = React.useState<boolean>(false);
  const [disabledLeftCSO, setDisabledLeftCSO] = React.useState<boolean>(false);
  const [disabledRightCSO, setDisabledRightCSO] =
    React.useState<boolean>(false);
  const [disabledProximity, setDisabledProximity] =
    React.useState<boolean>(true);
  const [isSaveClicked, setIsSaveClicked] = React.useState<boolean>(false);

  React.useEffect(() => {
    setIsLeftLensScanned(Boolean(lensAndFrameData?.IsLeftLenScanned));
    setIsRightLensScanned(Boolean(lensAndFrameData?.IsRightLenScanned));
  }, [lensAndFrameData]);

  React.useEffect(() => {
    if (lensAndFrameData?.LeftOpcCode !== lensAndFrameData?.RightOpcCode) {
      if (
        lensAndFrameData?.LeftLensQuantity &&
        lensAndFrameData?.LeftLensQuantity > 0
      ) {
        setDisabledLeftCSO(true);
      } else {
        setDisabledLeftCSO(false);
      }
      if (
        lensAndFrameData?.RightLensQuantity &&
        lensAndFrameData?.RightLensQuantity > 0
      ) {
        setDisabledRightCSO(true);
      } else {
        setDisabledRightCSO(false);
      }
    } else {
      if (lensAndFrameData?.LeftOpcCode === lensAndFrameData?.RightOpcCode) {
        if (
          lensAndFrameData?.LeftLensQuantity &&
          lensAndFrameData?.LeftLensQuantity > 1
        ) {
          setDisabledLeftCSO(true);
          setDisabledRightCSO(true);
        } else {
          setDisabledLeftCSO(false);
          setDisabledRightCSO(false);
        }
      }
    }
    if (lensAndFrameData?.LeftOpcCode !== lensAndFrameData?.RightOpcCode) {
      if (
        Number(lensAndFrameData?.LeftLensQuantity) < 1 ||
        Number(lensAndFrameData?.RightLensQuantity) < 1
      ) {
        setDisabledProximity(false);
      } else {
        setDisabledProximity(true);
      }
    } else if (Number(lensAndFrameData?.LeftLensQuantity) < 2) {
      setDisabledProximity(false);
    } else {
      setDisabledProximity(true);
    }
  }, [lensAndFrameData]);

  const showScan =
    lensAndFrameData?.LeftLensQuantity || lensAndFrameData?.RightLensQuantity;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedValue(event.target.value);
  };
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(OperationProcessTableHeader, (filterText) => {});
  const handleTransfer = () => {
    handleLoading(true);
    const store: SelectedStoreDTO = JSON.parse(
      localStorage.getItem("selectedStore") as string
    );

    const payload = {
      storeId: store ? Number(store?.Id) : 0,
      orderId: Number(selectedOrder?.Id),
      proximityStoreId: Number(selectedValue),
    };

    TransferProximityStore(payload)
      .then((res) => {
        showSnackBar(
          res.data?.SuccessMessage
            ? res.data?.SuccessMessage
            : "Transfer Successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        handleOpen();
        handleReload();
      })
      .catch((err) => {
        showSnackBar(
          err.response.data.Error.Message
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      })
      .finally(() => {
        handleLoading(false);
      });
  };
  const handleSave = () => {
    if (
      isLeftLensScanned ||
      isRightLensScanned ||
      isLeftLensCreateSpecialOrder ||
      isRightLensCreateSpecialOrder
    ) {
      const leftLensActions = isLeftLensScanned || isLeftLensCreateSpecialOrder;
      const rightLensActions =
        isRightLensScanned || isRightLensCreateSpecialOrder;

      if (leftLensActions && rightLensActions) {
        handleLoading(true);
        const store: SelectedStoreDTO = JSON.parse(
          localStorage.getItem("selectedStore") as string
        );

        const payload = {
          storeId: store ? Number(store?.Id) : 0,
          orderId: Number(selectedOrder?.Id),
          RightOpcOrderLineItemId: Number(
            lensAndFrameData?.RightOpcOrderLineItemId
          ),
          LeftOpcOrderLineItemId: Number(
            lensAndFrameData?.LeftOpcOrderLineItemId
          ),
          RightOpcProductVariantId: Number(
            lensAndFrameData?.RightOpcProductVariantId
          ),
          LeftOpcProductVariantId: Number(
            lensAndFrameData?.LeftOpcProductVariantId
          ),
          isLeftLensScanned: isLeftLensScanned,
          isLeftLensCreateSpecialOrder: isLeftLensCreateSpecialOrder,
          isRightLensScanned: isRightLensScanned,
          isRightLensCreateSpecialOrder: isRightLensCreateSpecialOrder,
        };

        LensScan(payload)
          .then((res) => {
            showSnackBar(
              res.data?.SuccessMessage
                ? res.data?.SuccessMessage
                : "Lens Scanned Successfully",
              SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
            );
            handleOpen();
            handleReload();
          })
          .catch((err) => {
            showSnackBar(
              err.response.data.Error.Message
                ? err.response.data.Error.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
          })
          .finally(() => {
            handleLoading(false);
          });
      } else {
        if (leftLensActions) {
          showSnackBar(
            "Please select at least one available option for right lens",
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        } else {
          showSnackBar(
            "Please select at least one available option for left lens",
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        }
      }
    } else {
      showSnackBar(
        "Please scan lens or create special order for lens",
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const getProximityStore = (orderId: string) => {
    handleLoading(true);
    setLoading(true);
    GetProximityStore(store.Id.toString(), orderId)
      .then((res) => {
        const data = res?.data?.Result;
        setSetStores(data);
      })
      .catch((err) => {
        showSnackBar(
          err.response.data.Error.Message
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      })
      .finally(() => {
        handleLoading(false);
        setLoading(false);
      });
  };
  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSubmit();
    }
  };
  const handleBarScanClick = () => {
    if (ref?.current) {
      ref.current.focus();
    }
    handleSubmit();
  };
  useEffect(() => {
    handleBarScanClick();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showScan]);

  const handleSubmit = () => {
    if (scanInput === "") return;
    if (scanInput === lensAndFrameData?.RightOpcCode && !isRightLensScanned) {
      setIsRightLensScanned(true);
      setIsRightLensCreateSpecialOrder(false);
    } else if (
      scanInput === lensAndFrameData?.LeftOpcCode &&
      !isLeftLensScanned
    ) {
      setIsLeftLensScanned(true);
      setIsLeftLensCreateSpecialOrder(false);
    }

    scanInput && setScanInput("");
  };

  const checkSave = () => {
    handleLoading(true);
    setIsSaveClicked(true);
    if (lensAndFrameData?.LeftOpcCode === lensAndFrameData?.RightOpcCode) {
      if (
        isLeftLensScanned &&
        isRightLensScanned &&
        !(
          Boolean(lensAndFrameData?.IsLeftLenScanned) ||
          Boolean(lensAndFrameData?.IsRightLenScanned)
        ) &&
        Number(lensAndFrameData?.LeftLensQuantity) < 2
      ) {
        showSnackBar(
          ERROR_MESSAGE.OCC_BOTH_SCAN_LENS_INSUFFICIENT_QTY,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      } else if (
        isLeftLensScanned &&
        !Boolean(lensAndFrameData?.IsLeftLenScanned) &&
        Number(lensAndFrameData?.LeftLensQuantity) < 1
      ) {
        showSnackBar(
          ERROR_MESSAGE.OCC_LEFT_SCAN_LENS_INSUFFICIENT_QTY,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      } else if (
        isRightLensScanned &&
        !Boolean(lensAndFrameData?.IsRightLenScanned) &&
        Number(lensAndFrameData?.RightLensQuantity) < 1
      ) {
        showSnackBar(
          ERROR_MESSAGE.OCC_RIGHT_SCAN_LENS_INSUFFICIENT_QTY,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      } else {
        handleSave();
      }
    } else if (
      lensAndFrameData?.LeftOpcCode !== lensAndFrameData?.RightOpcCode
    ) {
      if (
        isLeftLensScanned &&
        Number(lensAndFrameData?.LeftLensQuantity) < 1 &&
        isRightLensScanned &&
        Number(lensAndFrameData?.RightLensQuantity) < 1 &&
        !(
          Boolean(lensAndFrameData?.IsLeftLenScanned) ||
          Boolean(lensAndFrameData?.IsRightLenScanned)
        )
      ) {
        showSnackBar(
          ERROR_MESSAGE.OCC_BOTH_SCAN_LENS_INSUFFICIENT_QTY,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      } else if (
        isLeftLensScanned &&
        !Boolean(lensAndFrameData?.IsLeftLenScanned) &&
        Number(lensAndFrameData?.LeftLensQuantity) < 1
      ) {
        showSnackBar(
          ERROR_MESSAGE.OCC_LEFT_SCAN_LENS_INSUFFICIENT_QTY,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      } else if (
        isRightLensScanned &&
        !Boolean(lensAndFrameData?.IsRightLenScanned) &&
        Number(lensAndFrameData?.RightLensQuantity) < 1
      ) {
        showSnackBar(
          ERROR_MESSAGE.OCC_RIGHT_SCAN_LENS_INSUFFICIENT_QTY,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      } else {
        handleSave();
      }
    } else {
      handleSave();
    }
    handleLoading(true);
  };

  return (
    <div className={style.skuModalMainBox}>
      <Box className={style.skuModalHeaderWrapper}>
        <Box className={style.skuModalHeader}>
          Scan the SKU and Verify the Stock
        </Box>
        <Button className={style.crossBtn} onClick={handleOpen}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box className={style.skuModalWrapper}>
        <Box className={style.skuContentWrapper}>
          <Box className={style.skuModalTitleWrapper}>
            <Box component="h1" className={style.skuModalTitle}>
              Order Number
            </Box>
          </Box>
          <Box className={style.skuModalDetailsWrapper}>
            <Box component="h1" className={style.skuModalDetails}>
              {selectedOrder?.OrderNumber}
            </Box>
          </Box>
        </Box>
        {showScan ? (
          <Box className={style.modalTableSection}>
            <Box className={style.skuContentWrapper}>
              <Box className={style.skuModalTitleWrapper}>
                <Box component="h1" className={style.skuModalTitle}>
                  Scan
                </Box>
              </Box>
              <Box className={style.skuModalDetailsWrapper}>
                <TextField
                  className={style.textInput}
                  variant="outlined"
                  value={scanInput}
                  onChange={(e) => setScanInput(e.target.value)}
                  placeholder="Scan Lens Barcode"
                  inputRef={ref}
                  onKeyDown={(e) => handleInputKeyDown(e)}
                />

                <Button
                  className={style.barcodeScanButton}
                  onClick={handleBarScanClick}
                  startIcon={
                    <IconSVG
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="#000"
                      name="barcode_scan_icon"
                    />
                  }
                >
                  Scan
                </Button>
              </Box>
            </Box>
          </Box>
        ) : null}
        <Box className={style.skuContentWrapper}>
          <Box className={style.skuModalTitleWrapper}>
            <Box component="h1" className={style.skuModalTitle}>
              Frame
            </Box>
          </Box>
          <Box className={style.skuModalDetailsWrapper}>
            <Box component="h1" className={style.skuModalDetails}>
              {lensAndFrameData?.FrameDetails ? (
                <>
                  {lensAndFrameData.FrameDetails.VariantNumber}(
                  {lensAndFrameData?.FrameDetails?.ItemNumber}/
                  {lensAndFrameData?.FrameDetails?.FrameCategory}/
                  {lensAndFrameData?.FrameDetails?.FrameMaterial}
                  {`${
                    lensAndFrameData?.FrameDetails?.Color
                      ? `/${lensAndFrameData?.FrameDetails?.Color}`
                      : ""
                  }`}
                  )
                </>
              ) : null}
            </Box>
          </Box>
        </Box>
        <Box className={style.skuContentWrapper}>
          <Box className={style.skuModalTitleWrapper}>
            <Box component="h1" className={style.skuModalTitle}>
              Lens
            </Box>
          </Box>
          <Box className={style.skuModalDetailsWrapper}>
            <Box component="h1" className={style.skuModalDetails}>
              {lensAndFrameData?.SpectacleLensDetails ? (
                <>
                  {lensAndFrameData?.SpectacleLensDetails?.LensType}(
                  {lensAndFrameData?.SpectacleLensDetails?.ItemNumber}/
                  {lensAndFrameData?.SpectacleLensDetails?.LensMaterial}
                  {`${
                    lensAndFrameData?.SpectacleLensDetails?.IsFinishedLens
                      ? "Finished"
                      : ""
                  }`}
                  )
                </>
              ) : null}
            </Box>
          </Box>
        </Box>
        <Box className={style.skuContentWrapper}>
          <Box className={style.skuModalTitleWrapper}>
            <Box component="h1" className={style.skuModalTitle}>
              Right OPC Code
            </Box>
          </Box>
          <Box className={style.skuModalDetailsWrapper}>
            <Box className={style.checkboxWrapper}>
              <Box sx={{ width: "100%" }}>
                <FormGroup
                  row
                  sx={{ margin: 0 }}
                  className={style.skuModalDetails}
                >
                  <FormControlLabel
                    control={
                      <Checkbox
                        disabled={Boolean(lensAndFrameData?.IsRightLenScanned)}
                        checked={isRightLensScanned}
                        onChange={(e) => {
                          setIsRightLensScanned(e.target.checked);
                          if (e.target.checked) {
                            setIsRightLensCreateSpecialOrder(false);
                          }
                        }}
                      />
                    }
                    labelPlacement="start"
                    label={`${lensAndFrameData?.RightOpcCode || ""} (${Number(
                      lensAndFrameData?.RightLensQuantity || 0
                    )})`}
                  />
                </FormGroup>
              </Box>
              <Box className={style.checkboxWrapper}>
                <Box sx={{ width: "100%" }}>
                  <FormGroup
                    row
                    sx={{ margin: 0 }}
                    className={style.skuModalTitle}
                  >
                    <FormControlLabel
                      control={
                        <Checkbox
                          disabled={
                            disabledRightCSO ||
                            Boolean(lensAndFrameData?.IsRightLenScanned)
                          }
                          checked={isRightLensCreateSpecialOrder}
                          onChange={(e) => {
                            setIsRightLensCreateSpecialOrder(e.target.checked);
                            if (e.target.checked) {
                              setIsRightLensScanned(false);
                            }
                            if (
                              lensAndFrameData?.LeftOpcCode ===
                                lensAndFrameData?.RightOpcCode &&
                              lensAndFrameData?.LeftLensQuantity === 1 &&
                              e.target.checked
                            ) {
                              setIsLeftLensCreateSpecialOrder(false);
                            }
                          }}
                        />
                      }
                      labelPlacement="start"
                      label="Create Special Order"
                    />
                  </FormGroup>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
        <Box className={style.skuContentWrapper}>
          <Box className={style.skuModalTitleWrapper}>
            <Box component="h1" className={style.skuModalTitle}>
              Left OPC Code
            </Box>
          </Box>
          <Box className={style.skuModalDetailsWrapper}>
            <Box className={style.checkboxWrapper}>
              <Box sx={{ width: "100%" }}>
                <FormGroup
                  row
                  sx={{ margin: 0 }}
                  className={style.skuModalDetails}
                >
                  <FormControlLabel
                    control={
                      <Checkbox
                        disabled={Boolean(lensAndFrameData?.IsLeftLenScanned)}
                        checked={isLeftLensScanned}
                        onChange={(e) => {
                          setIsLeftLensScanned(e.target.checked);

                          if (e.target.checked) {
                            setIsLeftLensCreateSpecialOrder(false);
                          }
                        }}
                      />
                    }
                    labelPlacement="start"
                    label={`${lensAndFrameData?.LeftOpcCode || ""} (${Number(
                      lensAndFrameData?.LeftLensQuantity || 0
                    )})`}
                  />
                </FormGroup>
              </Box>
              <Box className={style.checkboxWrapper}>
                <Box sx={{ width: "100%" }}>
                  <FormGroup
                    row
                    sx={{ margin: 0 }}
                    className={style.skuModalTitle}
                  >
                    <FormControlLabel
                      control={
                        <Checkbox
                          disabled={
                            disabledLeftCSO ||
                            Boolean(lensAndFrameData?.IsLeftLenScanned)
                          }
                          checked={isLeftLensCreateSpecialOrder}
                          onChange={(e) => {
                            setIsLeftLensCreateSpecialOrder(e.target.checked);
                            if (e.target.checked) {
                              setIsLeftLensScanned(false);
                            }
                            if (
                              lensAndFrameData?.LeftOpcCode ===
                                lensAndFrameData?.RightOpcCode &&
                              lensAndFrameData?.LeftLensQuantity === 1 &&
                              e.target.checked
                            ) {
                              setIsRightLensCreateSpecialOrder(false);
                            }
                          }}
                        />
                      }
                      labelPlacement="start"
                      label="Create Special Order"
                    />
                  </FormGroup>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
        <Box className={style.skuContentWrapper}>
          <Box className={style.skuModalTitleWrapper}></Box>
          <Box
            className={style.skuModalDetailsWrapper}
            display="flex"
            justifyContent="flex-end"
          >
            {isTransfer && (
              <Button
                className={style.skuActionBTN}
                onClick={() => {
                  if (!disabledProximity) {
                    setIsProximityClicked(!isProximityClicked);
                    getProximityStore(selectedOrder?.Id.toString() || "");
                  } else {
                    showSnackBar(
                      ERROR_MESSAGE.OCC_PROXIMITY_STORE_TRANSFER,
                      SNACKBAR_COLOR_TYPE.ERROR as AlertColor
                    );
                  }
                }}
              >
                Proximity Store
              </Button>
            )}
            {isAdjust && (
              <Button
                onClick={handleProximity}
                className={style.skuSecondaryActionBTN}
              >
                Adjust Inventory
              </Button>
            )}
          </Box>
        </Box>
      </Box>

      {isProximityClicked ? (
        <Box sx={{ maxWidth: 600, overflow: "hidden" }}>
          <div className="iris_table">
            <TableContainer sx={{ overflow: "auto" }}>
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow>
                    {StoresTableHeader.map((header, index) => {
                      return (
                        <TableCell
                          sx={{ width: header.width }}
                          key={index}
                          className="tableHeadContent"
                          style={{ padding: "4px" }}
                        >
                          <div
                            className="textIconWrapper"
                            style={{ alignItems: "center" }}
                          >
                            <div className="tableHeadText">{header.name}</div>
                          </div>
                        </TableCell>
                      );
                    })}
                  </TableRow>
                </TableHead>

                {stores && stores.length ? (
                  <TableBody>
                    {stores.map((row, index) => {
                      return (
                        <TableRow key={index}>
                          <TableCell className="tableRowContent">
                            <FormControlLabel
                              value={row.Id}
                              control={
                                <Radio
                                  checked={selectedValue === row.Id.toString()}
                                  onChange={handleChange}
                                />
                              }
                              label={row.Id}
                              className={style.skuModalDetails}
                            />
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row.StoreName}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {Number(row.FrameQuantity)}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            <Box className={style.patientNameField}>
                              {Number(row.RightLensQuantity)}
                            </Box>
                          </TableCell>
                          <TableCell className="tableRowContent">
                            <Box className={style.patientNameField}>
                              {Number(row.LeftLensQuantity)}
                            </Box>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                ) : (
                  <TableBody>
                    {" "}
                    <TableRow
                      sx={{
                        "&:last-child td, &:last-child th": { border: 0 },
                      }}
                    >
                      <TableCell colSpan={6}>
                        {loading ? "Loading..." : "No record found"}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                )}
              </Table>
            </TableContainer>

            {anchorEl ? (
              <TableFilter
                open={filterOpen}
                anchorEl={anchorEl}
                handleClose={methods.handleFilterClose}
                options={filterOptions}
                filterStateValues={activeFilter}
                setFilterStateValues={methods.setFilterStateValue}
                handleFilterClear={methods.handleFilterClear}
              />
            ) : null}
            <div className={style.transferBtnWrapper} style={{ margin: "0" }}>
              <Button
                className={style.transferBtn}
                onClick={handleTransfer}
                disabled={!Boolean(selectedValue)}
              >
                Transfer
              </Button>
            </div>
          </div>
        </Box>
      ) : null}

      <Box
        mt={!isProximityClicked ? 10 : 0}
        display="flex"
        justifyContent="flex-end"
      >
        {isLensSave && (
          <Button
            className={style.occActionBtn}
            onClick={checkSave}
            disabled={isSaveClicked}
          >
            Save
          </Button>
        )}
        <Button
          className={style.resetBtn}
          onClick={() => {
            setSelectedValue("");
            setIsLeftLensCreateSpecialOrder(false);
            setIsLeftLensScanned(false);
            setIsRightLensCreateSpecialOrder(false);
            setIsRightLensScanned(false);
          }}
        >
          Reset
        </Button>
      </Box>
    </div>
  );
};

export default ScanAndVerifyStock;
