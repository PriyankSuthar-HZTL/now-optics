import {
  AllImportFileDataDTO,
  GetAllSheetHistoryDataDTO,
} from "@/types/importSetup.types";
import dayjs from "dayjs";
import {
  AlertColor,
  Collapse,
  IconButton,
  TableCell,
  TableRow,
  Tooltip,
} from "@mui/material";
import style from "./import.module.scss";
import { Fragment, FunctionComponent, useState } from "react";
import FormDownloadIcon from "@root/assets/Images/icons/form-download.svg";
import ImportSetupNestedTable from "./importSetupNestedTable/ImportSetupNestedTable";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import {
  DownloadImportFile,
  GetAllSheetHistory,
} from "@/service/importSetup.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  DATE_TIME_FORMAT,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import Image from "next/image";
import {
  FILE_CATEGORY_CONSTANT,
  IMPORT_STATUS_IN_PROGRESS,
  IMPORT_STATUS_PENDING,
} from "@/constants/import.constants";
import { IconDTO } from "../../../../host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;
const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const ImportTableRow = ({
  data,
  handleCancel,
  canDownLoadFile,
  canViewSheetHistory,
}: {
  data: AllImportFileDataDTO;
  handleCancel: Function;
  canViewSheetHistory: boolean;
  canDownLoadFile: boolean;
}) => {
  const [open, setOpen] = useState(false);
  const { showSnackBar } = useSnackBar();
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [allSheetHistoryData, setAllSheetHistoryData] = useState<
    GetAllSheetHistoryDataDTO[] | null
  >(null);

  function handleRowSelection(Id: number): void {
    if (selectedId === Id) {
      setSelectedId(null);
      setOpen(false);
    } else {
      setSelectedId(Id);
      GetAllSheetHistory(Id.toString())
        .then((response) => {
          const result = response.data?.Result?.Results;
          setAllSheetHistoryData(result);
          setOpen(true);
        })
        .catch((error) => {
          showSnackBar(
            error.response
              ? error.response.data.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
          setOpen(false);
        });
    }
  }
  function saveByteArray(data: string, downloadName: string) {
    if (typeof window === "undefined" || data.length === 0) return;
    const a = document.createElement("a");
    document.body.appendChild(a);
    a.style.display = "none";

    const bufferData = Buffer.from(data, "base64");
    const blob = new Blob([bufferData], { type: "application/octet-stream" }),
      url = window.URL.createObjectURL(blob);

    a.href = url;
    a.download = downloadName;
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  }
  function handleDownloadImportFile(Id: number): void {
    DownloadImportFile(Id.toString())
      .then((response) => {
        const result = response.data?.Result;
        saveByteArray(result?.FileData, result?.FileName);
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

  return (
    <Fragment>
      <TableRow>
        <TableCell className="tableRowContent">
          <div style={{ display: "flex" }}>
            {canViewSheetHistory && (
              <div
                className={
                  data?.ImportFileCategory === FILE_CATEGORY_CONSTANT
                    ? style.expandIcon
                    : `${style.visiblityHidden} ${style.expandIcon}`
                }
              >
                <IconButton
                  aria-label="expand row"
                  size="small"
                  onClick={() => handleRowSelection(data.Id)}
                >
                  {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                </IconButton>
              </div>
            )}
            <div>{data.FileName}</div>
          </div>
        </TableCell>
        <TableCell className="tableRowContent">
          {data?.ImportFileCategory}
        </TableCell>
        <TableCell className="tableRowContent">
          {dayjs(data?.CreatedOn).format(DATE_TIME_FORMAT)}
        </TableCell>
        <TableCell className="tableRowContent">{data?.ImportType}</TableCell>
        <TableCell className="tableRowContent">{data?.ImportStatus}</TableCell>
        <TableCell className="tableRowContent">{data?.Message}</TableCell>
        <TableCell className="tableRowContent">{data?.CreatedBy}</TableCell>
        {canDownLoadFile && (
          <TableCell className="tableRowContent" sx={{ textAlign: "center" }}>
            {canDownLoadFile &&
              data?.ImportStatus !== IMPORT_STATUS_PENDING &&
              data?.ImportStatus !== IMPORT_STATUS_IN_PROGRESS && (
                <Tooltip title="Download" arrow>
                  <Image
                    alt="download"
                    src={FormDownloadIcon}
                    height={24}
                    width={24}
                    className={style.downloadIcon}
                    onClick={() => handleDownloadImportFile(data?.Id)}
                  />
                </Tooltip>
              )}
            {data?.ImportStatus === IMPORT_STATUS_PENDING && (
              <Tooltip title="Cancel" arrow>
                <div
                  onClick={() => handleCancel(data?.Id)}
                  className={style.cancelIcon}
                >
                  <IconSVG
                    width="24"
                    height="24"
                    viewBox="0 0 16 13"
                    fill="#7B7E7B"
                    name="cross_small"
                  />
                </div>
              </Tooltip>
            )}
          </TableCell>
        )}
      </TableRow>
      <TableRow className="tableRowContent">
        <TableCell
          colSpan={8}
          style={
            !open
              ? { paddingBottom: "0px", paddingTop: "0px" }
              : { padding: "10px" }
          }
        >
          <Collapse in={open} timeout="auto" unmountOnExit>
            <ImportSetupNestedTable
              data={allSheetHistoryData ? allSheetHistoryData : null}
            />
          </Collapse>
        </TableCell>
      </TableRow>
    </Fragment>
  );
};

export default ImportTableRow;
