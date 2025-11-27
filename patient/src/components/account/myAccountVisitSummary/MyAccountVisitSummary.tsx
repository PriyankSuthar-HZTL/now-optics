import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
import { AlertColor, Box, Tooltip } from "@mui/material";
import style from "./MyAccountVisitSummary.module.scss";
import FormDownloadIcon from "@root/assets/Images/icons/form-download.svg";
import PrintIcon from "../../../../../assets/Images/icons/printIcon.svg";
import Image from "next/image";

import {
  afterVisitSummaryHeader,
} from "../../../constants/account.constants";
import {
  MyAccountContextDTO,
  MyAccountVisitSummary,
  Order,
} from "../../../types/MyAccount.types";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import {
  getMyAccountExaminationSummary,
  getMyAccountExaminationSummaryPDF,
} from "@/service/myAccountProfile.service";
import { useMyAccount } from "@/contexts/MyAccount/MyAccountContext";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
  NO_RECORD_FOUND,
  LOADING,
} from "@root/host/src/constants/common.constants";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import dayjs from "dayjs";
import { PrescriptionPdfModal } from "../myAccountPrescription/PrescriptionPdfModal";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;
const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

export default function MyAccountVisitSummaryTable() {
  const [visitSummaryCount, setVisitSummaryCount] = React.useState<
    number | null
  >(null);
  const [visitSummaryData, setVisitSummaryData] = React.useState<
    MyAccountVisitSummary[]
  >([]);
  const [patientId, setPatientId] = React.useState<string>("");

  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [order, setOrder] = React.useState<Order | null>("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("Id");
  const [viewPdf, setViewPdf] = React.useState<boolean>(false);
  const [pdfSrc, setPdfSrc] = React.useState<any>("");
  const userData: MyAccountContextDTO | undefined = useMyAccount();
  const { showSnackBar } = useSnackBar();
  const loading = useAxiosLoader();

  const getVisitSummaryData = (patientId: string) => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getMyAccountExaminationSummary(patientId, params)
      .then((res) => {
        const data = res?.data?.Result;
        setVisitSummaryData(data?.Results);
        setVisitSummaryCount(data?.RowCount);
      })
      .catch((err) => {
        setVisitSummaryCount(0);
        setVisitSummaryData([]);
        if (err.response?.status !== 404) {
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        }
      });
  };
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

  const getFile = (paperCaptureId: string) => {
    getMyAccountExaminationSummaryPDF(paperCaptureId)
      .then((response) => {
        const result = response?.data?.Result;
        saveByteArray(result?.FileContents, result?.FileDownloadName);
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };
  const handleDownload = (id: string) => {
    getFile(id);
  };
  const handleViewPdf = (id: string) => {
    getMyAccountExaminationSummaryPDF(id)
      .then((response) => {
        const result = response?.data?.Result;
        const octetStream = result?.FileContents;
        const blob = new Blob([Buffer.from(octetStream, "base64")], {
            type: "application/pdf",
          }),
          url = URL.createObjectURL(blob);
        setPdfSrc(url);
        setViewPdf(true);
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };
  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };
  React.useEffect(() => {
    if (patientId) {
      getVisitSummaryData(patientId);
    }
  }, [page, rowsPerPage, order, orderBy, patientId]);

  React.useEffect(() => {
    if (userData?.patientId) {
      setPatientId(userData.patientId);
    }
  }, [userData]);

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string
  ) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  return (
    <Box
      className={`cardSection ${style.myAccountVisitSummaryWrapper}`}
      data-testid="visit-summary"
    >
      <div className={style.visitSummaryInnerWrapper}>
        <h2 className="iris_table_heading">After Visit Summary</h2>
        <TableContainer
          sx={{ overflow: "auto" }}
          className={`iris_table ${style.visitSummaryTable}`}
        >
          <Table aria-label="visit summary" className={style.table}>
            <TableHead>
              <TableRow>
                {afterVisitSummaryHeader.map((header, index) => (
                  <TableCell className="tableHeadContent" key={index}>
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <div
                          onClick={(e) => handleRequestSort(e, header.id)}
                          data-testid={`sort-icon-${header.id}`}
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
                    </div>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {visitSummaryData.length > 0 &&
                visitSummaryData.map((row: any, index: number) => (
                  <TableRow key={index}>
                    <TableCell className="tableRowContent">
                      {dayjs(row.Date).format(DATE_FORMAT)}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      <div className={style.actions}>
                        <Tooltip title="View" arrow>
                          <Image
                            src={PrintIcon}
                            alt="Print"
                            height={24}
                            width={23}
                            className={style.actionItem}
                            onClick={() => handleViewPdf(row.Id)}
                          />
                        </Tooltip>
                        <Tooltip title="Download" arrow>
                          <Image
                            alt="download"
                            src={FormDownloadIcon}
                            height={24}
                            width={24}
                            className={style.actionItem}
                            onClick={() => handleDownload(row.Id)}
                          />
                        </Tooltip>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              {visitSummaryData.length === 0 && loading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!loading && visitSummaryData.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
          {visitSummaryData.length > 0 && (
            <CustomTablePagination
              dataCount={visitSummaryCount as number}
              page={page}
              setPage={setPage}
              setRowsPerPage={rowsPerPageChange}
              rowsPerPage={rowsPerPage}
            />
          )}
        </TableContainer>
      </div>
      {viewPdf && pdfSrc && (
        <PrimaryModal
          modalOpen={viewPdf}
          modalInner={
            <PrescriptionPdfModal
              pdfSrc={pdfSrc}
              setViewPrescriptionModal={setViewPdf}
            />
          }
          cstmStyle={"prescriptionPdfModal"}
        />
      )}
    </Box>
  );
}
