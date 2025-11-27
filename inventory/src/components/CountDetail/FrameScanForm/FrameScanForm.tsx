import { CommonConstants, ScanFrameProductTableHeader } from "@/constants/countDetail.constant";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { getAdjustmentStock } from "@/service/adjustments.service";
import { CountDetailHeaderDTO, FrameScanDTO } from "@/types/countDetail.types";
import { Button } from "@mui/base";
import {
  AlertColor,
  Checkbox,
  FormControlLabel,
  Radio,
  RadioGroup,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { Box } from "@mui/system";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { STORE_ERROR_MESSAGE } from "@root/host/src/constants/store.constants";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
import style from "./FrameScanForm.module.scss";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

interface FrameScanFormProps {
  frameScanData: FrameScanDTO[];
  setFrameScanData: React.Dispatch<React.SetStateAction<FrameScanDTO[]>>;
}

const FrameScanForm: React.FC<FrameScanFormProps> = ({ frameScanData, setFrameScanData }) => {
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [scanInput, setScanInput] = useState<string>("");
  const [isFrameBoardSelected, setIsFrameBoardSelected] = useState(true);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [itemsCount, setItemsCount] = useState(0);
  const { showSnackBar } = useSnackBar();

  useEffect(() => {
    setItemsCount(0);
  }, [isFrameBoardSelected]);

  const handleScanInputKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleScanItemSubmit();
    }
  };

  const handleScanItemSubmit = async () => {
    if (itemsCount === 75) {
      setShowConfirmation(true);
      setItemsCount((prev) => prev + 1);
      return;
    }
    if (scanInput === "") return;
    const location = isFrameBoardSelected ? CommonConstants.FRAME_BOARD : CommonConstants.BACKSTOCK;
    const idx = frameScanData.findIndex((item) => item.productVariantNumber === scanInput);
    if (idx !== -1) {
      location === CommonConstants.FRAME_BOARD
        ? (frameScanData[idx].totalScannedBoard += 1)
        : (frameScanData[idx].totalScannedBackStock += 1);
      setItemsCount((prev) => prev + 1);
    } else
      try {
        const storeId = JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id;
        const stockQty = (await getAdjustmentStock(scanInput, storeId)).data.Result.Quantity;
        const newData: FrameScanDTO = {
          productVariantNumber: scanInput,
          scanCount: stockQty,
          totalScannedBackStock: location === CommonConstants.FRAME_BOARD ? 0 : 1,
          totalScannedBoard: location === CommonConstants.FRAME_BOARD ? 1 : 0,
        };
        setFrameScanData((prev) => [...prev, newData]);
        setItemsCount((prev) => prev + 1);
      } catch (err: any) {
        showSnackBar(
          err.response ? err.response.data?.Error?.Message : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      }
    setScanInput("");
  };

  const handleRowInputChange = (productVariantNumber: string, location: string, value: number) => {
    const newScanData = [...frameScanData];
    const idx = newScanData.findIndex((item) => item.productVariantNumber === productVariantNumber);
    location === CommonConstants.FRAME_BOARD
      ? (newScanData[idx].totalScannedBoard = value)
      : (newScanData[idx].totalScannedBackStock = value);
    setFrameScanData(newScanData);
  };

  return (
    <div className={style.wrapper}>
      <Box className={style.modalTableSection}>
        <Box>
          <Box className={style.radioCheckBox}>
            <FormControlLabel
              className={style.checkboxLabel}
              control={<Checkbox value={isEdit} onChange={() => setIsEdit(!isEdit)} name="edit" />}
              label={<Typography className={style.label}>Edit</Typography>}
            />
            Location -
            <RadioGroup
              row
              aria-labelledby="demo-radio-buttons-group-label"
              defaultValue="location"
              className={style.radioInput}
              value={isFrameBoardSelected}
              onChange={(e) => {
                setIsFrameBoardSelected(e.target.value === "true");
              }}
            >
              <FormControlLabel value={true} control={<Radio />} label={CommonConstants.FRAME_BOARD} />
              <FormControlLabel value={false} control={<Radio />} label={CommonConstants.BACKSTOCK} />
            </RadioGroup>
          </Box>
          <Box className={style.textInputBox}>
            <TextField
              disabled={!isEdit}
              className={style.textInput}
              variant="outlined"
              value={scanInput}
              onChange={(e) => setScanInput(e.target.value)}
              placeholder="Scan"
              // inputRef={ref}
              onKeyDown={(e) => handleScanInputKeyDown(e)}
            />

            <Button className={style.barcodeScanButton} disabled={!isEdit} onClick={handleScanItemSubmit}>
              <IconSVG width="16" height="16" viewBox="0 0 16 16" fill="#000" name="barcode_scan_icon" />
              Scan
            </Button>
          </Box>
        </Box>
        <Box className={`${style.modalTable} iris_table`}>
          <TableContainer sx={{ overflow: "auto" }}>
            <Table sx={{ minWidth: 500 }}>
              <TableHead>
                <TableRow>
                  {ScanFrameProductTableHeader.map((header: CountDetailHeaderDTO, index: number) => (
                    <TableCell key={index} className="tableHeadContent">
                      <div className={` textIconWrapper`}>
                        <span className="tableHeadText">{header.name}</span>
                      </div>
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {frameScanData?.map((row, index) => {
                  return (
                    <TableRow key={index}>
                      <TableCell className="tableRowContent">{row.productVariantNumber}</TableCell>
                      <TableCell className="tableRowContent">{row.scanCount}</TableCell>
                      <TableCell className="tableRowContent">
                        <TextField
                          className={style.textInput}
                          type="text"
                          value={row.totalScannedBoard}
                          inputProps={{
                            pattern: "[0-9]*",
                          }}
                          onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                            e.target.value = e.target.value.replace(/\D/g, "");
                          }}
                          onChange={(e) =>
                            handleRowInputChange(
                              row.productVariantNumber,
                              CommonConstants.FRAME_BOARD,
                              parseInt(e.target.value as unknown as string)
                            )
                          }
                        />
                      </TableCell>
                      <TableCell className="tableRowContent">
                        <TextField
                          className={style.textInput}
                          type="text"
                          value={row.totalScannedBackStock}
                          inputProps={{
                            pattern: "[0-9]*",
                          }}
                          onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                            e.target.value = e.target.value.replace(/\D/g, "");
                          }}
                          onChange={(e) =>
                            handleRowInputChange(
                              row.productVariantNumber,
                              CommonConstants.BACKSTOCK,
                              parseInt(e.target.value as unknown as string)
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
      <ConfirmationModal
        open={showConfirmation}
        handleClose={() => setShowConfirmation(false)}
        performAction={() => setShowConfirmation(false)}
        content={CommonConstants.QTY_EXCEED_ERROR}
        Id={0}
        btnOneText={"OK"}
        btnTwoText={"Cancel"}
        reverseBtns={true}
      />
    </div>
  );
};

export default FrameScanForm;
