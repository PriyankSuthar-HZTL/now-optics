import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import TableSortLabel from "@mui/material/TableSortLabel";
import { Box, Button, Tooltip, Typography } from "@mui/material";
import style from "./MyAccountPrescription.module.scss";
import DeleteIcon from "../../../../../assets/Images/icons/deleteIcon.svg";
import PrintIcon from "../../../../../assets/Images/icons/printIcon.svg";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import Image from "next/image";
import {
  prescriptionTableHeader,
} from "../../../constants/account.constants";
import {
  AddPrescriptionDTO,
  MyAccountContextDTO,
  MyAccountPrescriptionType,
  Order,
} from "../../../types/MyAccount.types";
import dynamic from "next/dynamic";
import AddNewRxPrescriptionModal from "@/components/patientRx/addNewRxPrescriptionModal/AddNewRxPrescriptionModal";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import dayjs from "dayjs";
import {
  LOADING,
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
  NO_RECORD_FOUND,
  DATE_FORMAT,
  DEBOUNCE_TIME_FOR_FUNCTION,
} from "@root/host/src/constants/common.constants";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { useMyAccount } from "../../../contexts/MyAccount/MyAccountContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { AlertColor } from "@mui/material";
import {
  addMyAccountPrescription,
  deleteMyAccountPrescription,
  getMyAccountPrescriptions,
  getPrescriptionByIdCustomer,
  getRxSelectConfig,
  updateMyAccountPrescriptionData,
  viewMyAccountPrescription,
} from "@/service/myAccountProfile.service";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { PrescriptionPdfModal } from "./PrescriptionPdfModal";
import { ImagePdfModal } from "./PrescriptionImagePdfModal";
import { getAccountEyeGlassHeaders } from "@/utils/getRxHeaders";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { getRxRangeBasedOnBrandIdItemNumber } from "@/service/rx.servics";
import { useReactToPrint } from "react-to-print";
import EditIcon from "@root/assets/Images/icons/editIcon.svg";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import ContactRxPrescription from "@/components/patientRx/addNewRxPrescriptionModal/ContactRxPrescriptionModal";
import {
  helpingTextsDTO,
  rxHeadersBasedOnBrandDTO,
} from "@/types/Patient.types";
import { rxSpClConstants } from "@/constants/patientRx.constants";
import {
  convertToPrescriptionDataAssociatePatient,
  convertToPrescriptionDataAssociatePatientContact,
} from "@root/order/src/utils/rx.utils";
import {
  getRxRangeFromResponse,
  setHelpRxTexts,
} from "@root/host/src/utils/commonRxUtils";
import {
  rxRangeConfigDTO,
} from "@root/host/src/types/commonRx.types";
import useDebounceFunction from "@root/host/src/hooks/useDebounceFunction";

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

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

export default function MyAccountPrescriptionTable() {
  const [addPrescriptionModal, setAddPrescriptionModal] =
    React.useState<boolean>(false);
  const loading = useAxiosLoader();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [order, setOrder] = React.useState<Order | null>("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("Id");
  const [prescriptionData, setPrescriptionData] = React.useState([]);
  const [brandHelpText, setBrandHelpText] = React.useState<string>("");
  const [baseCurveHelpText, setBaseCurveHelpText] = React.useState<string>("");
  const [diameterHelpText, setDiameterHelpText] = React.useState<string>("");
  const [prescriptionCount, setPrescriptionCount] = React.useState<
    number | null
  >(null);
  const [rxHelpingTexts, setRxHelpingTexts] = React.useState<helpingTextsDTO>({
    sphereHelpText: "",
    cylinderHelpText: "",
    addHelpText: "",
    axisHelpText: "",
    baseCurveHelpText: "",
    diameterHelpText: "",
    brandHelpText: "",
  });
  const [rxHeadersBasedOnBrand, setRxHeadersBasedOnBrand] =
    React.useState<rxHeadersBasedOnBrandDTO>({
      leftBrand: null,
      rightBrand: null,
    });
  const [contactValues, setContactValues] = React.useState<any>(null);
  const [openContactAddRxModal, setOpenContactAddRxModal] =
    React.useState<boolean>(false);
  const [patientId, setPatientId] = React.useState<string>("");
  const [filters, setFilter] = React.useState("");
  const [prescriptionValues, setPrescriptionValues] = React.useState<any>({});
  const [pdfSrc, setPdfSrc] = React.useState<any>("");
  const [PatientPaperCaptureId, setPatientPaperCaptureId] = React.useState(0);
  const [isPdfFile, setIsPdfFile] = React.useState<boolean>(false);
  const [viewPrescriptionModal, setViewPrescriptionModal] =
    React.useState(false);
  const [selectedPrescritionId, setSelectedPrescritionId] =
    React.useState<number>(0);
  const [deletePrescriptionModal, setDeletePrescriptionModal] =
    React.useState<boolean>(false);
  const { showSnackBar } = useSnackBar();
  const Modalref = React.useRef(null);
  const [accountEyeGlassRxHeaders, setAccountEyeGlassRxHeaders] =
    React.useState<any>([]);
  const [editEyeglassModalOpen, setEditEyeglassModalOpen] =
    React.useState<boolean>(false);
  const [editContactModalOpen, setEditContactModalOpen] =
    React.useState<boolean>(false);
  const userData: MyAccountContextDTO | undefined = useMyAccount();
  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string
  ) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };
  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };
  const handlePrint = useReactToPrint({
    content: () => Modalref.current,
    pageStyle: `
      #prescriptionImage{
        width:100%;
        height:auto;
      }
      #printButton{
        display:none;
      }
      #ModalHeader{
        display:none;
      }
    `,
  });

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(prescriptionTableHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });
  const getPrescriptionsData = async (patientId: string) => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getMyAccountPrescriptions(patientId, params, filters)
      .then((res) => {
        const data = res?.data?.Result;
        setPrescriptionData(data?.Results);
        setPrescriptionCount(data?.RowCount);
      })
      .catch((err) => {
        setPrescriptionData([]);
        setPrescriptionCount(0);
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getPrescriptionsDataDebounced = useDebounceFunction(() => {
    if (patientId) {
      getPrescriptionsData(patientId);
    }
  }, DEBOUNCE_TIME_FOR_FUNCTION);

  React.useEffect(() => {
    getPrescriptionsDataDebounced();
  }, [page, rowsPerPage, order, orderBy, patientId, filters]);

  React.useEffect(() => {
    if (userData?.patientId) {
      setPatientId(userData.patientId);
    }
  }, [userData]);
  function handleDeletePrescription(Id: number): void {
    setSelectedPrescritionId(Id);
    setDeletePrescriptionModal(true);
  }

  const deletePrescription = async () => {
    const token = await fetchRecaptchaToken("My_Account_Delete_Prescription");
    if (selectedPrescritionId) {
      deleteMyAccountPrescription(selectedPrescritionId.toString(), token)
        .then((res) => {
          setDeletePrescriptionModal(false);
          if (page > 0 && prescriptionData.length === 1) {
            setPage(page - 1);
          } else {
            getPrescriptionsData(userData?.authData?.PatientId as string);
          }
          showSnackBar(
            res.data.SuccessMessage
              ? res.data.SuccessMessage
              : "Prescription deleted successfully",
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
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
    }
  };

  const handleAddRxPrescription = (view: boolean, edit: boolean) => {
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

  function handleContactAddNewRx(): void {
    getRxSelectConfig()
      .then((res) => {
        const result = res?.data?.Result;
        getRxHelpTexts(result);
        setOpenContactAddRxModal(true);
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

  const addMyAccountPrescriptionData = async (payload: AddPrescriptionDTO) => {
    const token = await fetchRecaptchaToken("My_Account_Add_Prescription");
    addMyAccountPrescription(payload, token)
      .then((res) => {
        setAddPrescriptionModal(false);
        setOpenContactAddRxModal(false);
        if (patientId) {
          getPrescriptionsData(patientId);
        }
        showSnackBar(
          res.data.SuccessMessage
            ? res.data.SuccessMessage
            : "Prescription added successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const updateMyAccountPrescription = async (payload: AddPrescriptionDTO) => {
    const token = await fetchRecaptchaToken("My_Account_Update_Prescription");
    updateMyAccountPrescriptionData(payload, token)
      .then((res) => {
        setEditEyeglassModalOpen(false);
        setEditContactModalOpen(false);
        if (patientId) {
          getPrescriptionsData(patientId);
        }
        showSnackBar(
          res.data.SuccessMessage
            ? res.data.SuccessMessage
            : "Prescription updated successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };
  const handleViewPrescription = (
    id: number,
    row: MyAccountPrescriptionType,
    view: boolean,
    edit: boolean
  ) => {
    setPdfSrc(null);
    setSelectedPrescritionId(id);
    if (row.PatientPaperCaptureId > 0) {
      setPdfSrc(null);
      viewMyAccountPrescription(row.PatientPaperCaptureId.toString())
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
          getPrescriptionFormValues(id, view, edit);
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
      getPrescriptionFormValues(id, view, edit);
    }
  };

  const getPrescriptionFormValues = (
    id: number,
    view: boolean,
    edit: boolean
  ) => {
    getPrescriptionByIdCustomer(id)
      .then((res) => {
        const result = res?.data?.Result;
        const values = convertToPrescriptionDataAssociatePatient(result);
        setPrescriptionValues(values);
        handleAddRxPrescription(view, edit);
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

  const getRightLeftBrandData = async (
    leftBrandId: number,
    rightBrandId: number,
    view: boolean,
    edit: boolean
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
      if (view) {
        setViewPrescriptionModal(true);
      } else if (edit) {
        setEditContactModalOpen(true);
      }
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
      if (view) {
        setViewPrescriptionModal(true);
      } else if (edit) {
        setEditContactModalOpen(true);
      }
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
      if (view) {
        setViewPrescriptionModal(true);
      } else if (edit) {
        setEditContactModalOpen(true);
      }
    }
  };

  const handleContactViewPrescription = (
    id: number,
    row: MyAccountPrescriptionType,
    view: boolean,
    edit: boolean
  ) => {
    setPdfSrc(null);
    setSelectedPrescritionId(id);
    if (row.PatientPaperCaptureId > 0) {
      // getPrescriptionPdf(row.PatientPaperCaptureId);
      setPdfSrc(null);
      viewMyAccountPrescription(row.PatientPaperCaptureId.toString())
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
          getContactFormValues(id, view, edit);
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
      getContactFormValues(id, view, edit);
    }
  };

  const getContactFormValues = (id: number, view: boolean, edit: boolean) => {
    getPrescriptionByIdCustomer(id)
      .then((res) => {
        const result = res?.data?.Result;
        const values = convertToPrescriptionDataAssociatePatientContact(result);
        getRightLeftBrandData(
          result?.LeftEyeEntity?.BrandId,
          result?.RightEyeEntity?.BrandId,
          view,
          edit
        );
        setContactValues(values);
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
      getPrescriptionsDataDebounced();
    }
  };

  return (
    <Box
      className={`cardSection ${style.myAccountPrescriptionWrapper}`}
      component={Paper}
      data-testid="my-account-prescriptions"
    >
      <div className={style.prescriptionInnerWrapper}>
        <h2 className="iris_table_heading">
          My Prescriptions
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
        <div className="iris_table">
          <TableContainer
            className={`${style.prescriptionTableHeader}`}
            sx={{ overflow: "auto" }}
          >
            <Table
              aria-label="simple table"
              className={style.table}
              sx={{ minWidth: "400px" }}
            >
              <TableHead>
                <TableRow>
                  {prescriptionTableHeader.map((header, index) => (
                    <TableCell className="tableHeadContent" key={index}>
                      <div className="textIconWrapper">
                        {header.isSort ? (
                          <div
                            onClick={(e) => handleRequestSort(e, header.id)}
                            data-testid={`sort-icon-${header.id}`}
                          >
                            <TableSortLabel
                              active={orderBy === header.id}
                              direction={
                                orderBy === header?.id ? order! : "asc"
                              }
                            >
                              <span className="tableHeadText">
                                {header.name}
                              </span>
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
                {prescriptionData.length > 0 &&
                  prescriptionData.map(
                    (row: MyAccountPrescriptionType, index: number) => (
                      <TableRow key={index}>
                        <TableCell
                          className={`tableRowContent ${
                            row.IsExpired ? style.isExpiredGreyOut : ""
                          }`}
                        >
                          {row.SourceType}
                        </TableCell>
                        <TableCell
                          className={`tableRowContent ${
                            row.IsExpired ? style.isExpiredGreyOut : ""
                          }`}
                        >
                          {dayjs(row.Date).format(DATE_FORMAT)}
                        </TableCell>
                        <TableCell
                          className={`tableRowContent ${
                            row.IsExpired ? style.isExpiredGreyOut : ""
                          }`}
                        >
                          {row.RxType}
                        </TableCell>
                        <TableCell
                          className={`tableRowContent ${
                            row.IsExpired ? style.isExpiredGreyOut : ""
                          }`}
                        >
                          {dayjs(row.ExpirationDate).format(DATE_FORMAT)}
                        </TableCell>
                        <TableCell
                          className={`tableRowContent ${
                            row.IsExpired ? style.isExpiredGreyOut : ""
                          }`}
                        >
                          <div className={style.actions}>
                            {
                              <Tooltip title="View" arrow>
                                <Image
                                  src={PrintIcon}
                                  alt="Print"
                                  height={24}
                                  width={23}
                                  onClick={() => {
                                    setContactValues(null);
                                    setSelectedPrescritionId(0);
                                    setPrescriptionValues({});
                                    if (!row.IsSpectacleRx)
                                      handleContactViewPrescription(
                                        row.Id,
                                        row,
                                        true,
                                        false
                                      );
                                    else {
                                      handleViewPrescription(
                                        row.Id,
                                        row,
                                        true,
                                        false
                                      );
                                    }
                                  }}
                                  className={style.view}
                                />
                              </Tooltip>
                            }
                            {row.CanBeEdited && (
                              <Tooltip title="Delete" arrow>
                                <Image
                                  data-testid={`edit-icon-${row.Id}`}
                                  src={DeleteIcon}
                                  alt="Delete"
                                  height={24}
                                  width={23}
                                  className={style.view}
                                  onClick={() =>
                                    handleDeletePrescription(row.Id)
                                  }
                                />
                              </Tooltip>
                            )}
                            {row.CanBeEdited && (
                              <Tooltip title="Edit" arrow>
                                <Image
                                  src={EditIcon}
                                  alt="Edit-icon"
                                  height={26}
                                  width={28}
                                  className={style.view}
                                  onClick={() => {
                                    if (!row.IsSpectacleRx)
                                      handleContactViewPrescription(
                                        row.Id,
                                        row,
                                        false,
                                        true
                                      );
                                    else {
                                      handleViewPrescription(
                                        row.Id,
                                        row,
                                        false,
                                        true
                                      );
                                    }
                                  }}
                                />
                              </Tooltip>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    )
                  )}
                {prescriptionData.length === 0 && loading && (
                  <LoadingScreen screenType={LOADING} />
                )}
                {!loading && prescriptionData.length === 0 ? (
                  <LoadingScreen screenType={NO_RECORD_FOUND} />
                ) : null}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
        {prescriptionData.length > 0 && (
          <CustomTablePagination
            dataCount={prescriptionCount as number}
            page={page}
            setPage={setPage}
            setRowsPerPage={rowsPerPageChange}
            rowsPerPage={rowsPerPage}
          />
        )}
        <Box>
          <div style={{ display: "flex", gap: "10px" }}>
            <Button
              className={style.addPrescriptionButton}
              onClick={() => handleAddRxPrescription(false, false)}
              data-testid="add-new-prescription"
            >
              Add Spectacle Prescription
            </Button>
            <Button
              className={style.addPrescriptionButtonContact}
              onClick={() => handleContactAddNewRx()}
              data-testid="add-new-prescription"
            >
              Add Contact Prescription
            </Button>
          </div>
          <Box>
            <Typography className={style.disclaimer}>
              * Add or delete your own Prescription
            </Typography>
          </Box>
        </Box>
      </div>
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
      {addPrescriptionModal && (
        <PrimaryModal
          modalOpen={addPrescriptionModal}
          modalInner={
            <AddNewRxPrescriptionModal
              showDescription={false}
              uploadImage={true}
              showDropdown={true}
              viewMode={false}
              headingTitle="Add New Spectacle Prescription"
              setModalOpen={setAddPrescriptionModal}
              prescriptionHeaders={accountEyeGlassRxHeaders}
              addPrescription={addMyAccountPrescriptionData}
              brandHelpText={brandHelpText}
              baseCurveHelpText={baseCurveHelpText}
              patientId={patientId}
              storeId={userData?.storeId as string}
              diameterHelpText={diameterHelpText}
              userType={USER_TYPE.PATIENT}
              noDiagnosisCode={true}
              noDoctorName={true}
              noEmployeeName={true}
            />
          }
          cstmStyle={"patientAddNewPrescriptionModal"}
        />
      )}
      {openContactAddRxModal && (
        <PrimaryModal
          modalOpen={openContactAddRxModal}
          modalInner={
            <ContactRxPrescription
              addPrescription={addMyAccountPrescriptionData}
              setModalOpen={setOpenContactAddRxModal}
              helpingTexts={rxHelpingTexts}
              userType={USER_TYPE.PATIENT}
              storeId={userData?.storeId as string}
              patientId={patientId}
              headingTitle="Add Contact Prescription"
              isOrderFlow={false}
              uploadImage={true}
              showSnackBar={showSnackBar}
              noDiagnosisCode={true}
              noDoctorName={true}
              noEmployeeName={true}
            />
          }
          cstmStyle={"patientAddNewPrescriptionModal"}
        />
      )}
      {viewPrescriptionModal && (
        <PrimaryModal
          modalOpen={viewPrescriptionModal}
          modalInner={
            isPdfFile ? (
              <div ref={Modalref}>
                {pdfSrc && (
                  <PrescriptionPdfModal
                    pdfSrc={pdfSrc}
                    setViewPrescriptionModal={setViewPrescriptionModal}
                    compRef={Modalref}
                  />
                )}
                {!pdfSrc && (
                  <div>
                    <div
                      className={style.closeIcon}
                      style={{
                        display: "flex",
                        justifyContent: "flex-end",
                        cursor: "pointer",
                      }}
                      onClick={() => setViewPrescriptionModal(false)}
                    >
                      <IconSVG
                        width="12"
                        height="12"
                        viewBox="0 0 15 15"
                        fill="#4d4d4d"
                        name="modal_cross"
                      />
                    </div>
                    <div className={style.btnWrapper} id="printButton">
                      <Button
                        onClick={handlePrint}
                        className={style.printButton}
                      >
                        Print
                      </Button>
                    </div>
                  </div>
                )}
                <div
                  className={`${style.prescription} ${style.myAccountDetailWrapper}`}
                  style={{ margin: "20px" }}
                >
                  <p className={style.heading}>Prescription Details</p>
                  {contactValues ? (
                    <ContactRxPrescription
                      uploadImage={false}
                      headingTitle="Prescription Details"
                      isOrderFlow={false}
                      setModalOpen={() => {}}
                      formvalues={contactValues}
                      disableAllInputs={true}
                      userType={USER_TYPE.PATIENT}
                      storeId={userData?.storeId as string}
                      patientId={patientId}
                      helpingTexts={rxHelpingTexts}
                      addPrescription={() => {}}
                      rxHeadersBasedOnBrand={rxHeadersBasedOnBrand}
                      viewWithPdf={true}
                      noDiagnosisCode={
                        contactValues?.description?.sourceType === "EHR"
                          ? false
                          : true
                      }
                      noDoctorName={
                        contactValues?.description?.sourceType === "EHR"
                          ? false
                          : true
                      }
                      noEmployeeName={
                        contactValues?.description?.sourceType === "EHR"
                          ? false
                          : true
                      }
                    />
                  ) : (
                    <AddNewRxPrescriptionModal
                      showDescription={false}
                      uploadImage={false}
                      headingTitle="Prescription Details"
                      prescriptionType="eyeglass"
                      setModalOpen={() => {}}
                      disableAllInputs={true}
                      prescriptionHeaders={accountEyeGlassRxHeaders}
                      brandHelpText={brandHelpText}
                      baseCurveHelpText={baseCurveHelpText}
                      diameterHelpText={diameterHelpText}
                      patientId={patientId}
                      formValues={prescriptionValues}
                      userType={USER_TYPE.PATIENT}
                      storeId={userData?.storeId as string}
                      viewWithPdf={true}
                      showDropdown={true}
                      type={"patientEyeglass"}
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
                    />
                  )}
                </div>
              </div>
            ) : (
              <div ref={Modalref}>
                {pdfSrc && (
                  <ImagePdfModal
                    pdfSrc={pdfSrc}
                    setViewPrescriptionModal={setViewPrescriptionModal}
                    compRef={Modalref}
                  />
                )}
                {!pdfSrc && (
                  <div>
                    <div
                      className={style.closeIcon}
                      style={{
                        display: "flex",
                        justifyContent: "flex-end",
                        cursor: "pointer",
                      }}
                      id="modalHeader"
                      onClick={() => setViewPrescriptionModal(false)}
                    >
                      <IconSVG
                        width="12"
                        height="12"
                        viewBox="0 0 15 15"
                        fill="#4d4d4d"
                        name="modal_cross"
                      />
                    </div>
                    <div className={style.btnWrapper} id="printButton">
                      <Button
                        onClick={handlePrint}
                        className={style.printButton}
                      >
                        Print
                      </Button>
                    </div>
                  </div>
                )}
                <div
                  style={{ margin: "20px" }}
                  className={style.myAccountDetailWrapper}
                >
                  <p className={style.heading}>Prescription Details</p>
                  {contactValues ? (
                    <ContactRxPrescription
                      uploadImage={false}
                      headingTitle="Prescription Details"
                      isOrderFlow={false}
                      setModalOpen={() => {}}
                      formvalues={contactValues}
                      disableAllInputs={true}
                      userType={USER_TYPE.PATIENT}
                      storeId={userData?.storeId as string}
                      patientId={patientId}
                      helpingTexts={rxHelpingTexts}
                      addPrescription={() => {}}
                      rxHeadersBasedOnBrand={rxHeadersBasedOnBrand}
                      viewWithPdf={true}
                      noDiagnosisCode={
                        contactValues?.description?.sourceType === "EHR"
                          ? false
                          : true
                      }
                      noDoctorName={
                        contactValues?.description?.sourceType === "EHR"
                          ? false
                          : true
                      }
                      noEmployeeName={
                        contactValues?.description?.sourceType === "EHR"
                          ? false
                          : true
                      }
                    />
                  ) : (
                    <AddNewRxPrescriptionModal
                      showDescription={false}
                      showDropdown={true}
                      disableAllInputs={true}
                      uploadImage={false}
                      headingTitle="Prescription Details"
                      prescriptionType="eyeglass"
                      setModalOpen={() => {}}
                      prescriptionHeaders={accountEyeGlassRxHeaders}
                      brandHelpText={brandHelpText}
                      baseCurveHelpText={baseCurveHelpText}
                      diameterHelpText={diameterHelpText}
                      patientId={patientId}
                      formValues={prescriptionValues}
                      userType={USER_TYPE.PATIENT}
                      storeId={userData?.storeId as string}
                      viewWithPdf={true}
                      type={"patientEyeglass"}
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
                    />
                  )}
                </div>
              </div>
            )
          }
          cstmStyle={"prescriptionPdfModal"}
        />
      )}
      {editEyeglassModalOpen && (
        <PrimaryModal
          modalOpen={editEyeglassModalOpen}
          modalInner={
            <AddNewRxPrescriptionModal
              showDescription={false}
              uploadImage={true}
              showDropdown={true}
              viewMode={false}
              headingTitle="Edit Spectacle Prescription"
              setModalOpen={setEditEyeglassModalOpen}
              prescriptionHeaders={accountEyeGlassRxHeaders}
              addPrescription={updateMyAccountPrescription}
              brandHelpText={brandHelpText}
              baseCurveHelpText={baseCurveHelpText}
              patientId={patientId}
              storeId={userData?.storeId as string}
              diameterHelpText={diameterHelpText}
              userType={USER_TYPE.PATIENT}
              noDiagnosisCode={true}
              noDoctorName={true}
              noEmployeeName={true}
              formValues={prescriptionValues}
              selectedId={selectedPrescritionId}
              pdfSrc={pdfSrc}
              isPdfFile={isPdfFile}
              patientPaperCaptureId={PatientPaperCaptureId}
            />
          }
          cstmStyle={"patientAddNewPrescriptionModal"}
        />
      )}
      {editContactModalOpen && (
        <PrimaryModal
          modalOpen={editContactModalOpen}
          modalInner={
            <ContactRxPrescription
              uploadImage={true}
              headingTitle="Edit Prescription Details"
              isOrderFlow={false}
              setModalOpen={setEditContactModalOpen}
              formvalues={contactValues}
              userType={USER_TYPE.PATIENT}
              storeId={userData?.storeId as string}
              patientId={patientId}
              helpingTexts={rxHelpingTexts}
              addPrescription={updateMyAccountPrescription}
              rxHeadersBasedOnBrand={rxHeadersBasedOnBrand}
              noDiagnosisCode={
                contactValues?.description?.sourceType === "EHR" ? false : true
              }
              selectedId={selectedPrescritionId}
              noDoctorName={
                contactValues?.description?.sourceType === "EHR" ? false : true
              }
              noEmployeeName={
                contactValues?.description?.sourceType === "EHR" ? false : true
              }
              pdfSrc={pdfSrc}
              isPdfFile={isPdfFile}
              patientPaperCaptureId={PatientPaperCaptureId}
            />
          }
          cstmStyle={"patientAddNewPrescriptionModal"}
        />
      )}
      {deletePrescriptionModal && (
        <ConfirmationModal
          content="Are you sure you want to delete this prescription?"
          open={deletePrescriptionModal}
          handleClose={() => {
            setDeletePrescriptionModal(false);
            setSelectedPrescritionId(0);
          }}
          performAction={deletePrescription}
          Id={selectedPrescritionId && (selectedPrescritionId as number)}
          btnOneText="CANCEL"
          btnTwoText="YES"
        />
      )}
    </Box>
  );
}
