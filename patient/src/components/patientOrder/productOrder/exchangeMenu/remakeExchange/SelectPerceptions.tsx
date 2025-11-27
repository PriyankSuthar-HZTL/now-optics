import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import {
  Checkbox,
  AlertColor,
  Table,
  TableContainer,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Tooltip,
  TableSortLabel,
} from "@mui/material";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import {
  RemakeExchangeStep3TableHeader,
} from "@/constants/exchangeMenu.constants";
import {
  RemakeExchangeStep3TableDataResultDTO,
  PrecriptionDataDTO,
  remakeExchangeDTO,
} from "@/types/exchangeMenu.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { AddPrescriptionDTO, Order } from "@/types/MyAccount.types";
import {
  getPrescriptionApi,
  viewAssociateRxPaperCapture,
} from "@/service/exchangeMenu.service";
import {
  useSnackBar,
} from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@/constants/patientInsurance.constants";
import {
  DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import dayjs from "dayjs";
import Image from "next/image";
import PrintIcon from "@root/assets/Images/icons/printIcon.svg";

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

import { useRouter } from "next/router";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { warrantyOrderDTO } from "@/types/warrantyOrder.types";
import {
  getPrescriptionById,
  updatePatientPrescription,
} from "@/service/rx.servics";
import { convertToPrescriptionDataAssociatePatient } from "@root/order/src/utils/rx.utils";
import { getRxSelectConfig } from "@/service/myAccountProfile.service";
import {
  getRxRangeFromResponse,
  setHelpRxTexts,
} from "@root/host/src/utils/commonRxUtils";
import {
  helpingTextsDTO,
  rxRangeConfigDTO,
} from "@root/host/src/types/commonRx.types";
import { getAccountEyeGlassHeaders } from "@/utils/getRxHeaders";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import AddNewRxPrescriptionModal from "@/components/patientRx/addNewRxPrescriptionModal/AddNewRxPrescriptionModal";
import { getDefaultStoreIdFromLocalStorage } from "@root/host/src/utils/common.utils";
const SelectPerceptions = (props: {
  formData: remakeExchangeDTO | warrantyOrderDTO;
  setFormData:
    | React.Dispatch<React.SetStateAction<remakeExchangeDTO>>
    | React.Dispatch<React.SetStateAction<warrantyOrderDTO>>;
  handleNext: () => void;
}) => {
  const router = useRouter();
  const query = router.query;
  const [filters, setFilter] = useState("");
  const [isReload, setIsReload] = useState(false);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [orderBy, setOrderBy] = React.useState<string | null>("Date");
  const [order, setOrder] = React.useState<Order>("desc");
  const [loading, setLoading] = useState<boolean>(false);
  const [tableData, setTableData] = useState<PrecriptionDataDTO[]>([]);
  const [dataRowCount, setDataDataRowCount] = useState<number>(0);
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(RemakeExchangeStep3TableHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });
  const [disableAllInputs, setDisableAllInputs] = useState<boolean>(false);
  const [pdfSrc, setPdfSrc] = useState<string | null>(null);
  const [selectedPrescritionId, setSelectedPrescritionId] = useState<number>(0);
  const [isPdfFile, setIsPdfFile] = useState<boolean>(false);
  const [prescriptionValues, setPrescriptionValues] = useState<any>(null);
  const [patientPaperCaptureId, setPatientPaperCaptureId] = useState<number>(0);
  const [rxHelpingTexts, setRxHelpingTexts] = React.useState<helpingTextsDTO>({
    sphereHelpText: "",
    cylinderHelpText: "",
    addHelpText: "",
    axisHelpText: "",
    baseCurveHelpText: "",
    diameterHelpText: "",
    brandHelpText: "",
  });
  const [accountEyeGlassRxHeaders, setAccountEyeGlassRxHeaders] =
    React.useState<any>([]);
  const [editEyeglassModalOpen, setEditEyeglassModalOpen] =
    React.useState<boolean>(false);
  const [viewPrescriptionModal, setViewPrescriptionModal] =
    React.useState(false);
  const [addPrescriptionModal, setAddPrescriptionModal] =
    useState<boolean>(false);
  const [brandHelpText, setBrandHelpText] = useState<string>("");
  const [baseCurveHelpText, setBaseCurveHelpText] = useState<string>("");
  const [diameterHelpText, setDiameterHelpText] = useState<string>("");

  const handleSort = (
    fieldKey: keyof RemakeExchangeStep3TableDataResultDTO
  ) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };
  const { showSnackBar } = useSnackBar();
  const getPrecriptionData = () => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);

    getPrescriptionApi(
      query?.patientId?.toString() || "0",
      query?.OrderType?.toString() || "false",
      "true",
      params,
      filters || ""
    )
      .then((res: any) => {
        if (res?.data?.Result !== null) {
          setTableData(res.data.Result.Results);
          setDataDataRowCount(res.data.Result.RowCount);
        }
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };
  useEffect(() => {
    if (query?.patientId !== undefined && query?.OrderType !== undefined)
      getPrecriptionData();
  }, [query?.patientId, query?.OrderType]);

  useEffect(() => {
    if (query?.patientId !== undefined && query?.OrderType !== undefined)
      getPrecriptionData();
  }, [filters, page, rowsPerPage, orderBy, order, isReload]);
  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };
  const headers = () => {
    return RemakeExchangeStep3TableHeader.filter((header: any) => {
      return header;
    });
  };
  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    row: PrecriptionDataDTO
  ) => {
    localStorage.setItem(
      "addNewPrescriptionData",
      JSON.stringify({
        rxId: row.Id,
      })
    );
    props.setFormData((prev: any) => {
      return {
        ...prev,
        selectPerceptions: {
          value: event.target.checked,
          error: false,
          errorMessage: "",
          valueObject: row,
        },
      };
    });
  };

  const updateAssociateRxData = (payload: AddPrescriptionDTO) => {
    updatePatientPrescription(payload)
      .then((res) => {
        if (query.patientId) getPrecriptionData();
        setEditEyeglassModalOpen(false);
        showSnackBar(
          "Prescription updated successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setEditEyeglassModalOpen(false);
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

  const updatePrescription = (payload: any) => {
    updateAssociateRxData(payload);
  };

  const handleViewPrescriptionEyeglass = (
    id: number,
    row: PrecriptionDataDTO,
    view: boolean,
    edit: boolean
  ) => {
    setPdfSrc(null);
    setSelectedPrescritionId(id);
    if (row.PatientPaperCaptureId > 0 && query.patientId) {
      setPdfSrc(null);
      viewAssociateRxPaperCapture(
        row.PatientPaperCaptureId,
        query.patientId as string
      )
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
          getPrescriptionFormValuesEyeglass(id, view, edit);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else {
      getPrescriptionFormValuesEyeglass(id, view, edit);
    }
  };

  const getPrescriptionFormValuesEyeglass = (
    id: number,
    view: boolean,
    edit: boolean
  ) => {
    getPrescriptionById(id)
      .then((res) => {
        const result = res?.data?.Result;
        const values = convertToPrescriptionDataAssociatePatient(result);
        setPrescriptionValues(values);
        handleAddRxPrescriptionEyeglass(view, edit);
        setPatientPaperCaptureId(result.PatientPaperCaptureId);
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

  const handleAddRxPrescriptionEyeglass = (view: boolean, edit: boolean) => {
    getRxSelectConfig()
      .then((res) => {
        const result = res?.data?.Result;
        const rxHelpTexts = setHelpRxTexts(result);
        getRxHelpTexts(result);
        const rxRangeOptions = getRxRangeFromResponse(result);
        const headers = getAccountEyeGlassHeaders(
          rxRangeOptions.sphereOptions,
          rxRangeOptions.axisOptions,
          rxRangeOptions.cylinderOptions,
          rxRangeOptions.addOptions,
          rxRangeOptions.monoPdOptions,
          rxHelpTexts.sphereHelpText,
          rxHelpTexts.cylinderHelpText,
          rxHelpTexts.addHelpText,
          rxHelpTexts.axisHelpText,
          rxHelpTexts.MonoPdHelpText
        );
        setAccountEyeGlassRxHeaders(headers);
        if (view) {
          setViewPrescriptionModal(true);
        } else if (edit) {
          setEditEyeglassModalOpen(true);
        } else {
          setAddPrescriptionModal(true);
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
  };

  return (
    <div>
      <div className="iris_table">
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {headers().map((header, index) => (
                  <TableCell key={index} className="tableHeadContent">
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <div
                          className="tableHeadIcons"
                          data-testid={`sort-button-${header.id}`}
                          onClick={() =>
                            handleSort(
                              header.id as keyof RemakeExchangeStep3TableDataResultDTO
                            )
                          }
                        >
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={orderBy === header.id ? order! : "asc"}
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
              {tableData.length > 0 ? (
                tableData.map((row: PrecriptionDataDTO, index: number) => {
                  return (
                    <TableRow
                      key={index}
                      data-testid="user-setup-user-table-rows"
                    >
                      <TableCell
                        className="tableRowContent"
                        data-testid={`table-cell-first-name`}
                      >
                        <Checkbox
                          name="prescription"
                          data-testid="HoldPOF-checkbox"
                          size="small"
                          onChange={(e) => handleChange(e, row)}
                          checked={
                            props?.formData?.selectPerceptions?.valueObject
                              ?.Id === row?.Id
                              ? true
                              : false
                          }
                        />
                        {dayjs(row["Date"]).format(DATE_FORMAT)}
                      </TableCell>
                      <TableCell
                        className="tableRowContent"
                        data-testid={`table-cell-last-name`}
                      >
                        {dayjs(row["ExpirationDate"]).format(DATE_FORMAT)}
                      </TableCell>
                      <TableCell
                        className="tableRowContent"
                        data-testid={`table-cell-email`}
                      >
                        {row["RxType"]}
                      </TableCell>
                      <TableCell
                        className="tableRowContent"
                        data-testid={`table-cell-email`}
                      >
                        {row["SourceType"]}
                      </TableCell>
                      <TableCell>
                        <Tooltip title="View" arrow>
                          <Image
                            src={PrintIcon}
                            alt="Print"
                            height={24}
                            width={23}
                            style={{ cursor: "pointer" }}
                            onClick={() => {
                              setDisableAllInputs(
                                !row.CanBeEdited || row.SourceType === "EHR"
                              );
                              handleViewPrescriptionEyeglass(
                                row.Id,
                                row,
                                false,
                                true
                              );
                            }}
                          />
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow
                  sx={{
                    "&:last-child td, &:last-child th": { border: 0 },
                  }}
                >
                  <TableCell colSpan={3}>No Record Found</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
      <CustomTablePagination
        dataCount={dataRowCount}
        page={page}
        setPage={setPage}
        setRowsPerPage={rowsPerPageChange}
        rowsPerPage={rowsPerPage}
      />
      {editEyeglassModalOpen && (
        <PrimaryModal
          modalOpen={editEyeglassModalOpen}
          modalInner={
            <AddNewRxPrescriptionModal
              showDescription={false}
              uploadImage={!disableAllInputs}
              showDropdown={true}
              disableAllInputs={disableAllInputs}
              viewMode={disableAllInputs}
              headingTitle="Edit Spectacle Prescription"
              setModalOpen={setEditEyeglassModalOpen}
              prescriptionHeaders={accountEyeGlassRxHeaders}
              addPrescription={updatePrescription}
              brandHelpText={brandHelpText}
              baseCurveHelpText={baseCurveHelpText}
              patientId={(query.patientId as string) || ""}
              storeId={
                (query.storeId as string) || (getDefaultStoreIdFromLocalStorage().toString())
              }
              diameterHelpText={diameterHelpText}
              userType={"Associate"}
              noDiagnosisCode={
                prescriptionValues?.description?.sourceType === "EHR"
                  ? false
                  : true
              }
              noDoctorName={
                prescriptionValues?.description?.sourceType === "EHR"
                  ? false
                  : true
              }
              noEmployeeName={
                prescriptionValues?.description?.sourceType === "EHR"
                  ? false
                  : true
              }
              formValues={prescriptionValues}
              selectedId={selectedPrescritionId}
              pdfSrc={pdfSrc || ""}
              isPdfFile={isPdfFile}
              patientPaperCaptureId={patientPaperCaptureId}
            />
          }
          cstmStyle={"patientAddNewPrescriptionModal"}
        />
      )}
    </div>
  );
};

export default SelectPerceptions;
