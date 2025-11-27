import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import style from "./ImportModal.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { UploadFileDTO } from "@root/host/src/types/UploadFile.types";
import Checkbox from "@mui/material/Checkbox";
import {
  AlertColor,
  Autocomplete,
  Button,
  FormControlLabel,
  FormGroup,
  Skeleton,
  TextField,
  Typography,
} from "@mui/material";
import {
  DOWNLOAD_IMPORT_FILE_CONSTANT,
  DOWNLOAD_LAYOUT_FILE_PLACEHOLDER,
  UPLOAD_TYPE_CONSTANT,
} from "@/constants/import.constants";
import {
  downloadlayoutFile,
  getAllLayoutFileDropdown,
} from "@/service/importSetup.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { saveByteArray } from "@/utils/downloadFile";
const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const UploadFile = dynamic(() => import("Host/UploadFile"), {
  ssr: false,
  loading: () => (
    <Skeleton
      variant="rectangular"
      animation="wave"
      className={style.uploadFileSkeleton}
    />
  ),
}) as React.FunctionComponent<UploadFileDTO>;

const ImportModal = ({
  uploadFile,
  setModalOpen,
  modalComp,
}: {
  uploadFile: Function;
  setModalOpen: Function;
  modalComp: string;
}) => {
  const [processNow, setProcessNow] = useState(false);
  const [downloadLayoutFileQueryParam, setDownloadLayoutFileQueryParam] =
    useState("");
  const { showSnackBar } = useSnackBar();
  const [layoutDropdownOptions, setLayoutDropdonwOptions] = useState<
    string[] | []
  >([]);
  const [importFile, setImportFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<boolean>(false);
  const [downloadFileError, setDownloadFileError] = useState<boolean>(false);
  function handleImportfile(file: File): void {
    if (file) setImportFile(file);
  }

  function handleUploadFile(): void {
    const formData = new FormData();
    formData.append("file", importFile as File);
    formData.append("ProcessNow", processNow.toString());
    if (!importFile) {
      setFileError(true);
    } else {
      uploadFile(formData);
      setFileError(false);
    }
  }

  function handleDownloadLayoutFiles(): void {
    if (!downloadLayoutFileQueryParam) {
      setDownloadFileError(true);
      return;
    } else {
      setDownloadFileError(false);
      const params = {
        sheetNames: downloadLayoutFileQueryParam,
      };
      downloadlayoutFile(params)
        .then((res) => {
          const result = res?.data?.Result;
          saveByteArray(result?.File, result?.FileName);
          setModalOpen(false);
        })
        .catch((error) => {
          showSnackBar(
            error.response
              ? error.response.data.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  }

  useEffect(() => {
    if (modalComp === DOWNLOAD_IMPORT_FILE_CONSTANT) {
      getAllLayoutFileDropdown()
        .then((res) => {
          const result = res?.data?.Result;
          setLayoutDropdonwOptions(result?.Formats);
        })
        .catch((error) => {
          showSnackBar(
            error.response
              ? error.response.data.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  }, []);

  function handleAutocompleteChange(e: any, value: readonly string[]): void {
    const queryParam = value.join();
    setDownloadLayoutFileQueryParam(queryParam);
  }

  return (
    <div className={style.importModalWrapper}>
      <div className={style.header}>
        {modalComp === UPLOAD_TYPE_CONSTANT && (
          <Typography className={style.heading}>Import File</Typography>
        )}
        {modalComp === DOWNLOAD_IMPORT_FILE_CONSTANT && (
          <Typography className={style.heading}>
            Download Layout File
          </Typography>
        )}
        <div onClick={() => setModalOpen(false)} className={style.modalCross}>
          <IconSVG
            width="12"
            height="12"
            viewBox="0 0 15 15"
            fill="#4d4d4d"
            name="modal_cross"
          />
        </div>
      </div>
      <hr className={style.divider}></hr>
      {modalComp === UPLOAD_TYPE_CONSTANT && (
        <div className={style.importFileWrapper}>
          <UploadFile
            acceptFiles=".xlsx , .xls"
            maxFileSize="2Mb"
            dragNDropText="File"
            handleFile={handleImportfile}
            isFileUploaded={true}
          />
          {fileError && (
            <p className={style.importFileError}>Please Select File</p>
          )}
          <div>
            <FormGroup>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={processNow}
                    onChange={(e) => setProcessNow(e.target.checked)}
                  />
                }
                label="Process Now"
              />{" "}
            </FormGroup>
            <Button
              className={`${style.importButton} rightAlignedActionBtn`}
              onClick={() => handleUploadFile()}
            >
              Import
            </Button>
          </div>
        </div>
      )}
      {modalComp === DOWNLOAD_IMPORT_FILE_CONSTANT && (
        <div className={style.downloadLayoutFileWrapper}>
          <Autocomplete
            className={style.multipleSelectInput}
            options={layoutDropdownOptions}
            multiple
            onChange={(e, value) => handleAutocompleteChange(e, value)}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder={DOWNLOAD_LAYOUT_FILE_PLACEHOLDER}
              />
            )}
          />
          {downloadFileError && (
            <p className={style.importFileError}>Please Select Files</p>
          )}
          <Button
            className={`${style.downloadButton} rightAlignedActionBtn`}
            onClick={() => handleDownloadLayoutFiles()}
          >
            Download
          </Button>
        </div>
      )}
    </div>
  );
};
export default ImportModal;
