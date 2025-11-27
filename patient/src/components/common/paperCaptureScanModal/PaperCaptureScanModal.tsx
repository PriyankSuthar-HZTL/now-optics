import { PaperCaptureScanModalProps } from "@/types/Patient.types";
import style from "./PaperCaptureScanModal.module.scss";
import {
  AlertColor,
  Box,
  Button,
  Divider,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
} from "@mui/material";
import dynamic from "next/dynamic";
import { FunctionComponent, useEffect, useState } from "react";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { GetScannedFiles } from "@/service/insurance.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const PaperCaptureScanModal = (props: PaperCaptureScanModalProps) => {
  const [scannedFiles, setScannedFiles] = useState<[] | null>(null);
  const { showSnackBar } = useSnackBar();
  const handleClose = () => props.setOpenScanModal(false);
  const [storeId, setStoreId] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<string>("");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedFile(event.target.value);
  };

  const handleSelectedFile = () => {
    props.setSmbFile(selectedFile);
    props.setOpenScanModal(false);
  };

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreId(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      );
    }
  }, [typeof window !== "undefined" && localStorage]);

  const getAllScannedFilesByStoreId = async (storeId: string) => {
    await GetScannedFiles(storeId)
      .then((res) => {
        setScannedFiles(res.data.Result);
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

  useEffect(() => {
    if (storeId) {
      getAllScannedFilesByStoreId(storeId);
    }
  }, [storeId]);

  return (
    <div className={style.modalContainer}>
      <div className={style.headingwrapper}>
        <h1 className={style.headingText}>Select File</h1>
        <div
          className={style.closeIconWrapper}
          onClick={handleClose}
          data-testid="close-icon"
        >
          <IconSVG
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="#4d4d4d"
            name="modal_cross"
          />
        </div>
      </div>
      <Divider className={style.lineColor} />
      {scannedFiles && scannedFiles?.length > 0 && (
        <Box className={style.scanModalContent}>
          <FormControl className={style.paperCaptureFormControl}>
            <RadioGroup
              aria-labelledby="scanned-files-group-label"
              name="scannedFiles"
              value={selectedFile}
              onChange={handleChange}
            >
              {scannedFiles &&
                scannedFiles?.map((file: any, index: number) => (
                  <FormControlLabel
                    key={index}
                    value={file}
                    control={<Radio />}
                    label={file}
                    className={style.radioLabel}
                  />
                ))}
            </RadioGroup>
          </FormControl>
          <Button className={style.btnSection} onClick={handleSelectedFile}>
            Select
          </Button>
        </Box>
      )}
      {scannedFiles && scannedFiles.length === 0 && (
        <span className={style.noRecordText}>No Records Found</span>
      )}
    </div>
  );
};

export default PaperCaptureScanModal;
