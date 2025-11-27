import { FunctionComponent, useEffect, useState } from "react";
import style from "./EasyReorderSidePanel.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { clrxListDTO, PrescriptionBoxDTO } from "@/types/easyReorder.types";
import dayjs from "dayjs";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import {
  AddPrescriptionDTO,
  MyAccountPrescriptionType,
  Order,
} from "@/types/MyAccount.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { EasyReorderClRxHeaders } from "@/constants/easyReorder.constants";
import useDebounceFunction from "@root/host/src/hooks/useDebounceFunction";
import {
  DATE_FORMAT,
  DEBOUNCE_TIME_FOR_FUNCTION,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  AlertColor,
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Tooltip,
  Typography,
} from "@mui/material";
import { ERROR_MESSAGE } from "@/constants/patientInsurance.constants";
import {
  addMyAccountPrescription,
  getMyAccountPrescriptions,
  getPrescriptionByIdCustomer,
  viewMyAccountPrescription,
} from "@/service/myAccountProfile.service";
import {
  addPatientPrescription,
  getAllPrescriptions,
  getPrescriptionById,
  getRxRangeBasedOnBrandIdItemNumber,
} from "@/service/rx.servics";
import Image from "next/image";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import PrintIcon from "@root/assets/Images/icons/printIcon.svg";
import {
  convertToPrescriptionDataAssociatePatientContact,
  setHelpRxTexts,
} from "@root/host/src/utils/commonRxUtils";
import {
  helpingTextsDTO,
  rxHeadersBasedOnBrandDTO,
} from "@/types/Patient.types";
import { rxRangeConfigDTO } from "@root/host/src/types/commonRx.types";
import { rxSpClConstants } from "@/constants/patientRx.constants";
import ContactRxPrescription from "@/components/patientRx/addNewRxPrescriptionModal/ContactRxPrescriptionModal";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { getPaperCaptureDetails } from "@/service/paperCapture.service";
import {
  updateEasyReorderRxAssociate,
  updateEasyReorderRxCustomer,
} from "@/service/easyReorder.service";
import { getDefaultStoreIdFromLocalStorage } from "@root/host/src/utils/common.utils";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;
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

const PrescriptionBox = (props: PrescriptionBoxDTO) => {
  const {
    patientId,
    prescriptionExpirationDate,
    selectedPrescription,
    userType,
    leftEyeSubBrandId,
    rightEyeSubBrandId,
    subscriptionId,
  } = props;
    const [showPrescriptions, setShowPrescriptions] = useState(false);
  const [prescriptionExpirationDateState, setPrescriptionExpirationDateState] =
    useState<string>(prescriptionExpirationDate);
  const [expiredText, setRxExpiredTextState] = useState<string>("");
  const [prescriptions, setPrescriptions] = useState<clrxListDTO[]>([]);
  const { showSnackBar } = useSnackBar();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const [viewPrescriptionModal, setViewPrescriptionModal] =
    useState<boolean>(false);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = useState<Order>("desc");
  const [orderBy, setOrderBy] = useState<string>("Id");
  const [filters, setFilter] = useState("");
  const [prescriptionCount, setPrescriptionCount] = useState<number>(0);
  const [selectedPrescriptionId, setSelectedPrescriptionId] =
    useState<number>(selectedPrescription);
  const [selectedPrescriptionData, setSelectedPrescriptionData] =
    useState<any>(null);
  const [rxHelpingTexts, setRxHelpingTexts] = useState<helpingTextsDTO>({
    sphereHelpText: "",
    cylinderHelpText: "",
    addHelpText: "",
    axisHelpText: "",
    baseCurveHelpText: "",
    diameterHelpText: "",
    brandHelpText: "",
  });
  const [rxHeadersBasedOnBrand, setRxHeadersBasedOnBrand] =
    useState<rxHeadersBasedOnBrandDTO>({
      leftBrand: null,
      rightBrand: null,
    });
  const [contactValues, setContactValues] = useState<any>(null);
  const [pdfSrc, setPdfSrc] = useState<any>("");
  const [PatientPaperCaptureId, setPatientPaperCaptureId] = useState(0);
  const [isPdfFile, setIsPdfFile] = useState<boolean>(false);
  const [openContactAddRxModal, setOpenContactAddRxModal] =
    useState<boolean>(false);

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(EasyReorderClRxHeaders, (filters) => {
      setPage(0);
      setFilter(filters);
    });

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
  function handleToggle(): void {
    setShowPrescriptions((prevState) => !prevState);
  }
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

  const getPrescriptionsList = () => {
    const params: any = {
      pageNumber: page + 1,
      pageSize: rowsPerPage,
    };

    if (orderBy) {
      const sortDescending = order === "desc";
      params.sortField = orderBy;
      params.sortDescending = sortDescending;
    } else {
      delete params.sortField;
      delete params.sortDescending;
    }

    let updatedFilters = `RxType:contain:${"Contact"} Rx,${filters}`;

    if (userType === USER_TYPE.PATIENT) {
      params.showOnlyValid = true;
      return getMyAccountPrescriptions(patientId, params, updatedFilters)
        .then((response) => {
          const data = response?.data?.Result;
          setPrescriptions(data?.Results);
          setPage(data?.CurrentPage - 1);
          setPrescriptionCount(data?.RowCount);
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
    if (patientId)
      getAllPrescriptions(patientId, false, true, params)
        .then((response) => {
          const data = response?.data?.Result;
          setPrescriptions(data?.Results);
          setPage(data?.CurrentPage - 1);
          setPrescriptionCount(data?.RowCount);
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

  const getRxListDebounced = useDebounceFunction(() => {
    if (patientId) {
      getPrescriptionsList();
    }
  }, DEBOUNCE_TIME_FOR_FUNCTION);

  useEffect(() => {
    getRxListDebounced();
  }, [page, rowsPerPage, order, orderBy, patientId, filters, userType]);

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
      }
      if (edit) {
        setOpenContactAddRxModal(true);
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
      }
      if (edit) {
        setOpenContactAddRxModal(true);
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
      }
      if (edit) {
        setOpenContactAddRxModal(true);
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
    if (row.PatientPaperCaptureId > 0) {
      setPdfSrc(null);
      if (userType === USER_TYPE.PATIENT) {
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
      } else if (userType === USER_TYPE.ASSOCIATE) {
        getPaperCaptureDetails(+patientId, row.PatientPaperCaptureId)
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
      }
    } else {
      getContactFormValues(id, view, edit);
    }
  };

  const getContactFormValues = (id: number, view: boolean, edit: boolean) => {
    if (userType === USER_TYPE.PATIENT) {
      getPrescriptionByIdCustomer(id)
        .then((res) => {
          const result = res?.data?.Result;
          const values =
            convertToPrescriptionDataAssociatePatientContact(result);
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
    } else if (userType === USER_TYPE.ASSOCIATE) {
      getPrescriptionById(id)
        .then((res) => {
          const result = res?.data?.Result;
          const values =
            convertToPrescriptionDataAssociatePatientContact(result);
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
    }
  };

  // TODO: Need to check the logic for filter based on product SUBBRANDId
  const filterRxBasedonProduct = () => {
    const filteredData = prescriptions?.filter((item) => {
      return leftEyeSubBrandId === null || leftEyeSubBrandId === undefined
        ? item?.LeftSubBrandId === null || item?.LeftSubBrandId === undefined
        : (item?.LeftSubBrandId === Number(leftEyeSubBrandId) &&
            rightEyeSubBrandId === null) ||
          rightEyeSubBrandId === undefined
        ? item?.RightSubBrandId === null || item?.RightSubBrandId === undefined
        : item?.RightSubBrandId === Number(rightEyeSubBrandId);
    });
    return filteredData;
  };

  const addNewCustomerRx = async (payload: AddPrescriptionDTO) => {
    const token = await fetchRecaptchaToken("My_Account_Add_Prescription");
    addMyAccountPrescription(payload, token)
      .then((res) => {
        const rxId = res?.data?.Result?.Id;
        const ExpirationDate = res?.data?.Result?.ExpirationDate;
        getRxListDebounced();
        setOpenContactAddRxModal(false);
        setSelectedPrescriptionId(rxId);
        setPrescriptionExpirationDateState(ExpirationDate);
        showSnackBar(
          res.data.SuccessMessage
            ? res.data.SuccessMessage
            : "Prescription added successfully",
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
  };

  const addNewAssociateRx = async (payload: AddPrescriptionDTO) => {
    const token = await fetchRecaptchaToken("My_Account_Add_Prescription");
    addPatientPrescription(payload)
      .then((res) => {
        const rxId = res?.data?.Result?.Id;
        getRxListDebounced();
        setOpenContactAddRxModal(false);
        setSelectedPrescriptionId(rxId);
        setPrescriptionExpirationDateState(res?.data?.Result?.ExpirationDate);
        showSnackBar(
          res.data.SuccessMessage
            ? res.data.SuccessMessage
            : "Prescription added successfully",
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
  };

  async function handleSave() {
    if(!selectedPrescriptionId) {
      showSnackBar(
        "Please select a prescription",
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      return;
    }
    if (userType === USER_TYPE.PATIENT) {
      const payload = {
        SubscriptionId: subscriptionId,
        PrescriptionId: selectedPrescriptionId,
      };
      const token = await fetchRecaptchaToken(
        "EasyReorder_Update_Prescription"
      );
      updateEasyReorderRxCustomer(payload, token)
        .then((res) => {
          setExpirationDate();
          showSnackBar(
            res.data.SuccessMessage
              ? res.data.SuccessMessage
              : "Prescription updated successfully",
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
    } else if (userType === USER_TYPE.ASSOCIATE) {
      const payload = {
        SubscriptionId: subscriptionId,
        PrescriptionId: selectedPrescriptionId,
      };
      updateEasyReorderRxAssociate(payload)
        .then((res) => {
          setExpirationDate();
          showSnackBar(
            res.data.SuccessMessage
              ? res.data.SuccessMessage
              : "Prescription updated successfully",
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
  }

  const saveRx = (payload: AddPrescriptionDTO) => {
    if (userType === USER_TYPE.PATIENT) {
      addNewCustomerRx(payload);
    } else if (userType === USER_TYPE.ASSOCIATE) {
      addNewAssociateRx(payload);
    }
  };

  const setExpirationDate = () => {  
    const expirationDate = prescriptions?.find(
      (item) => item.Id === selectedPrescriptionId
    )?.ExpirationDate;
    if (expirationDate) {
      setPrescriptionExpirationDateState(expirationDate);
    }
  }

  const checkIfExpired = () => {
  if (prescriptionExpirationDateState) {
    const utcDate = dayjs(prescriptionExpirationDateState);
    const isExpired = utcDate.isBefore(dayjs().startOf("day"));
    return isExpired;
  }
  return false;
};


  const setExpiredText = () => {
    const expiredText = prescriptions?.find(
      (item) => item.Id === selectedPrescriptionId
    )?.IsExpired;
    if (expiredText) {
      setRxExpiredTextState("expired on");
    } 
    else if (checkIfExpired()) {
      setRxExpiredTextState("expired on");
    }
    else {
      setRxExpiredTextState("expires on");
    }
  } 

  useEffect(() => {
    setExpiredText();
  }, [selectedPrescriptionId, prescriptions]);

  return (
    <div className={style.accordionWrapper}>
      <div className={style.accordionHeader}>
        <p className={style.headerText}>
          {"Prescription "}
          <span className={style.headerValue}>{`${expiredText} ${dayjs(
            prescriptionExpirationDateState
          ).format("MM/DD/YYYY")}`}</span>
        </p>
        <div
          onClick={() => handleToggle()}
          className={`${style.collapseArrow} ${
            showPrescriptions ? style.rotate : ""
          }`}
        >
          <IconSVG
            width="11"
            height="12"
            viewBox="0 0 15 12"
            fill="#4d4d4d"
            name="arrow_down"
            className={style.arrowIcon}
          />
        </div>
      </div>
      {showPrescriptions && (
        <div className={style.accordionBox}>
          <div className="iris_table" style={{ width: "100%" }}>
            <TableContainer
              className={style.prescriptionTable}
              sx={{ overflow: "auto" }}
            >
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow>
                    {EasyReorderClRxHeaders.map((header, index) => (
                      <TableCell
                        key={header.id + index}
                        className="tableHeadContent"
                      >
                        <div className="textIconWrapper">
                          {header.isSort ? (
                            <div
                              className="tableHeadIcons"
                              data-testid={`sort-click-${header.id}`}
                              onClick={(e) => handleRequestSort(e, header.id)}
                            >
                              <TableSortLabel
                                active={orderBy === header.id}
                                direction={
                                  orderBy === header.id ? order : "asc"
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
                              onClick={(e) =>
                                methods?.handleFilterClick(e, header, index)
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
                  {prescriptions?.length > 0 ? (
                    prescriptions?.map((row, index) => {
                      return (
                        <TableRow key={index} className={`${style.borderLeft}`}>
                          <TableCell className="tableRowContent">
                            <Checkbox
                              color="primary"
                              checked={
                                Number(selectedPrescriptionId) === row.Id
                              }
                              disabled={
                                userType === USER_TYPE.PATIENT
                                  ? row.IsExpired
                                  : false
                              }
                              onChange={(e) => {
                                const isChecked = e.target.checked;
                                if (isChecked) {
                                  setSelectedPrescriptionId(row.Id);
                                  setSelectedPrescriptionData(row);
                                  
                                } 
                              }}
                            />
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {dayjs(row?.Date).format(DATE_FORMAT)}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {dayjs(row?.ExpirationDate).format(DATE_FORMAT)}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.RxType}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.SourceType}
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
                                  handleContactViewPrescription(
                                    row.Id,
                                    row,
                                    true,
                                    false
                                  );
                                }}
                                className={style.view}
                              />
                            </Tooltip>
                          </TableCell>
                        </TableRow>
                      );
                    })
                  ) : (
                    <Typography>{NO_RECORD_FOUND}</Typography>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
            <CustomTablePagination
              dataCount={prescriptionCount}
              page={page}
              setPage={setPage}
              setRowsPerPage={rowsPerPageChange}
              rowsPerPage={rowsPerPage}
            />
            {anchorEl ? (
              <TableFilter
                open={filterOpen}
                anchorEl={anchorEl}
                handleClose={methods?.handleFilterClose}
                options={filterOptions}
                filterStateValues={activeFilter}
                setFilterStateValues={methods.setFilterStateValue}
                handleFilterClear={methods.handleFilterClear}
              />
            ) : null}
          </div>
          {viewPrescriptionModal && (
            <PrimaryModal
              modalOpen={viewPrescriptionModal}
              increaseZIndex={true}
              modalInner={
                <ContactRxPrescription
                  addPrescription={() => {}}
                  setModalOpen={setViewPrescriptionModal}
                  helpingTexts={rxHelpingTexts}
                  userType={userType}
                  patientId={patientId}
                  headingTitle="View Contact Prescription"
                  isOrderFlow={true}
                  uploadImage={true}
                  showSnackBar={showSnackBar}
                  noDiagnosisCode={true}
                  noDoctorName={true}
                  noEmployeeName={true}
                  disableAllInputs={true}
                  pdfSrc={pdfSrc}
                  isPdfFile={isPdfFile}
                  patientPaperCaptureId={PatientPaperCaptureId}
                  fetchRecaptchaToken={fetchRecaptchaToken}
                  storeId={getDefaultStoreIdFromLocalStorage() ? getDefaultStoreIdFromLocalStorage() : ""}
                  formvalues={contactValues}
                  rxHeadersBasedOnBrand={rxHeadersBasedOnBrand}
                />
              }
              cstmStyle={"patientAddNewPrescriptionModal"}
            />
          )}
          {openContactAddRxModal && (
            <PrimaryModal
              modalOpen={openContactAddRxModal}
              increaseZIndex={true}
              modalInner={
                <ContactRxPrescription
                  addPrescription={saveRx}
                  setModalOpen={setOpenContactAddRxModal}
                  helpingTexts={rxHelpingTexts}
                  userType={userType}
                  storeId={getDefaultStoreIdFromLocalStorage() ? getDefaultStoreIdFromLocalStorage() : ""}
                  patientId={patientId}
                  headingTitle="Add Contact Prescription"
                  isOrderFlow={true}
                  uploadImage={true}
                  showSnackBar={showSnackBar}
                  noDiagnosisCode={true}
                  noDoctorName={true}
                  noEmployeeName={true}
                  rxHeadersBasedOnBrand={rxHeadersBasedOnBrand}
                />
              }
              cstmStyle={"patientAddNewPrescriptionModal"}
            />
          )}
          <div className={style.rxButtons}>
            <button
              className={style.addNewButton}
              onClick={() =>
                getRightLeftBrandData(
                  leftEyeSubBrandId ? +leftEyeSubBrandId : 0,
                  rightEyeSubBrandId ? +rightEyeSubBrandId : 0,
                  false,
                  true
                )
              }
            >
              Add new
            </button>
            <button className={style.saveButton} onClick={() => handleSave()}>
              {" "}
              Save{" "}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PrescriptionBox;
