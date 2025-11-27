import dayjs from "dayjs";
import React, { FunctionComponent, useEffect, useState } from "react";
import { useRouter } from "next/router";
import styles from "./PrescriptionLoadingView.module.scss";
import Image from "next/image";
import crossIcon from "../../../../../../assets/Images/icons/crossIcon.svg";
import {
  AlertColor,
  Button,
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
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import { setHelpRxTexts } from "@root/host/src/utils/commonRxUtils";
import {
  CommonTableSkeletonProps,
  EyeGlassType,
  Order,
  PrescriptionLoadingViewPropsType,
} from "@/types/ProductDetail.types";
import {
  getAllPrescriptions,
  getContactLensPrescription,
  getPrescriptionById,
  getPrescriptionByIdCustomer,
  getRxSelectConfig,
} from "@root/order/src/service/order.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import {
  DATE_FORMAT,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import PrintIcon from "@root/assets/Images/icons/printIcon.svg";
import {
  ADD_HELP_TEXT_CONFIG_CODE,
  ADD_MAX_CONFIG_CODE,
  ADD_MIN_CONFIG_CODE,
  AXIS_HELP_TEXT_CONFIG_CODE,
  AXIS_MAX_CONFIG_CODE,
  AXIS_MIN_CONFIG_CODE,
  BASE_CURVE_HELP_TEXT_CONFIG_CODE,
  BRAND_HELP_TEXT_CONFIG_CODE,
  CYLINDER_HELP_TEXT_CONFIG_CODE,
  CYLINDER_MAX_CONFIG_CODE,
  CYLINDER_MIN_CONFIG_CODE,
  DIAMETER_HELP_TEXT_CONFIG_CODE,
  MONO_PD_HELP_TEXT_CONFIG_CODE,
  MONO_PD_MAX_CONFIG_CODE,
  MONO_PD_MIN_CONFIG_CODE,
  PRISM_HELP_TEXT_CONFIG_CODE,
  PRISM_MAX_CONFIG_CODE,
  PRISM_MIN_CONFIG_CODE,
  SPHERE_HELP_TEXT_CONFIG_CODE,
  SPHERE_MAX_CONFIG_CODE,
  SPHERE_MIN_CONFIG_CODE,
} from "@root/patient/src/constants/account.constants";
import { getRxRangeBasedOnBrandIdItemNumber } from "@root/patient/src/service/rx.servics";

import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import dynamic from "next/dynamic";
import {
  EyeGlassRxHeader,
  productTypeCode,
} from "@/constants/productDetail.constants";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import rightArrow from "@root/assets/Images/icons/arrow.svg";
import { getLoyaltyClubDetails } from "@/service/cart.service";
import { LoyaltyClubDTO } from "@/types/Cart.types";
import { removeVooToolData } from "@/utils/cart.utils";
import { setValidateFalseToStorage } from "@/utils/common.utils";
import {
  convertToPrescriptionDataAssociatePatient,
  convertToPrescriptionDataAssociatePatientContact,
} from "@/utils/rx.utils";
import { getPrescriptionOptionsArray } from "@root/host/src/utils/getPrescriptionOptions";
import { getPatientEyeGlassHeaders } from "@root/patient/src/utils/getRxHeaders";
import {
  updateCustomerRxData,
  updateAssociateRx,
  viewAssociateRxPaperCapture,
  viewCustomerRxPaperCapture,
} from "@/service/rx.service";
import {
  AddNewRxPrescriptionModalPropsDTO,
  ContactRxPrescriptionDTO,
} from "@root/patient/src/types/Patient.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { AddPrescriptionDTO } from "@root/host/src/types/MyAccount.types";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { getDefaultStoreIdFromLocalStorage } from "@root/host/src/utils/common.utils";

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

const AddNewRxPrescriptionModal = dynamic(
  () => import("patient/AddNewPrescriptionModal"),
  {
    ssr: false,
    loading: () => (
      <div style={{ minHeight: window.innerWidth > 900 ? "380px" : "500px" }}>
        <CommonTableSkeleton
          rows={window.innerWidth > 900 ? 5 : 10}
          columns={window.innerWidth > 600 ? 5 : 1}
          headSkeletonHeight={20}
          bodySkeletonHeight={50}
        />
      </div>
    ),
  }
) as React.FunctionComponent<AddNewRxPrescriptionModalPropsDTO>;
const CommonTableSkeleton = dynamic(
  () => import("host/CommonTableSkeleton"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CommonTableSkeletonProps>;

const ContactRxPrescriptionModal = dynamic(
  () => import("patient/ContactRxPrescriptionModal"),
  {
    ssr: false,
    loading: () => (
      <div style={{ minHeight: window.innerWidth > 900 ? "500px" : "600px" }}>
        <CommonTableSkeleton
          rows={window.innerWidth > 900 ? 8 : 10}
          columns={window.innerWidth > 600 ? 5 : 1}
          headSkeletonHeight={20}
          bodySkeletonHeight={50}
        />
      </div>
    ),
  }
) as React.FunctionComponent<ContactRxPrescriptionDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;
const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const PrescriptionLoadingView = ({
  toggle,
  selectedPatient,
  handleLoadingScreenContinue,
  userType,
  setShowPrescriptionLoading,
  productType,
  setShowPrescriptionNotFound,
  handleShowPrescription,
  handleAddNewPrescriptionClick,
  patientId,
  setSelectedPrescriptionData,
  storeId,
  setSelectedPrescriptionId,
  setSelectedPrescriptionInfo,
  isOrderFlow,
}: PrescriptionLoadingViewPropsType) => {
  const [page, setPage] = React.useState<number>(0);
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const loading = useAxiosLoader();
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [prescriptions, setPrescriptions] = React.useState<EyeGlassType[]>([]);
  const [prescriptionCount, setPrescriptionCount] = React.useState<number>(0);
  const [order, setOrder] = React.useState<Order>("desc");
  const [orderBy, setOrderBy] = React.useState<string>("Date");
  const [patientPaperCaptureId, setPatientPaperCaptureId] = useState<number>(0);
  const [selectedPrescription, setSelectedPrescription] =
    React.useState<string>("");
  const { showSnackBar } = useSnackBar();
  const [filters, setFilter] = React.useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(EyeGlassRxHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [pdfSrc, setPdfSrc] = useState<string | null>(null);
  const [disableAllInputs, setDisableAllInputs] = useState<boolean>(false);
  const [isPdfFile, setIsPdfFile] = useState<boolean>(false);
  const [selectedPrescritionId, setSelectedPrescritionId] = useState<number>(0);
  const [prescriptionValues, setPrescriptionValues] = useState<any>(null);
  const [brandHelpText, setBrandHelpText] = useState<string>("");
  const [baseCurveHelpText, setBaseCurveHelpText] = useState<string>("");
  const [diameterHelpText, setDiameterHelpText] = useState<string>("");
  const [accountEyeGlassRxHeaders, setAccountEyeGlassRxHeaders] = useState<any>(
    []
  );
  const [viewPrescriptionModal, setViewPrescriptionModal] =
    useState<boolean>(false);
  const [editEyeglassModalOpen, setEditEyeglassModalOpen] =
    useState<boolean>(false);
  const [addPrescriptionModal, setAddPrescriptionModal] =
    useState<boolean>(false);
  const [rxHeadersBasedOnBrand, setRxHeadersBasedOnBrand] = useState<any>({
    leftBrand: null,
    rightBrand: null,
  });
  const [rxHelpingTexts, setRxHelpingTexts] = useState<any>(null);
  const [contactValues, setContactValues] = useState<any>(null);
  const [editContactModalOpen, setEditContactModalOpen] =
    useState<boolean>(false);

  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [loyaltyClubDetails, setLoyaltyClubDetails] =
    useState<LoyaltyClubDTO | null>(null);
  const [patientNameFromLocalStorage, setPatientNameFromLocalStorage] =
    useState("");

  const router = useRouter();

  useEffect(() => {
    if (patientId) getPrescriptionsList();
  }, [page, rowsPerPage, order, orderBy, filters, patientId]);

  const getLoyaltyClub = async () => {
    if (patientId && !isNaN(parseInt(patientId))) {
      getLoyaltyClubDetails(parseInt(patientId))
        .then((response) => {
          setLoyaltyClubDetails(response?.data?.Result);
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

  useEffect(() => {
    if (userType === USER_TYPE.ASSOCIATE) {
      getLoyaltyClub();
    }
  }, [patientId]);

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

    if (userType === USER_TYPE.PATIENT) {
      if (filters) {
        params.filters = `RxType:contain:${
          productType === productTypeCode.CONTACT ? "Contact" : "Eyeglass"
        } Rx,${filters}`;
      } else {
        delete params.filters;
        params.filters = `RxType:contain:${
          productType === productTypeCode.CONTACT ? "Contact" : "Eyeglass"
        } Rx`;
      }
      if (isOrderFlow) params.isFromOrderFlow = true;
      return getContactLensPrescription(
        selectedPatient?.Id?.toString() || "",
        params
      )
        .then((response) => {
          setIsLoading(false);
          const data = response?.data?.Result;
          if (data?.Results?.length <= 0 && !filters) {
            setShowPrescriptionNotFound && setShowPrescriptionNotFound(true);
            setShowPrescriptionLoading && setShowPrescriptionLoading(false);
            return;
          }
          if (data?.Results?.length > 0 && !filters) {
            setIsLoaded(true);
          }
          setPrescriptions(data?.Results);
          setPage(data?.CurrentPage - 1);
          setPrescriptionCount(data?.RowCount);
        })
        .catch((err) => {
          setShowPrescriptionNotFound && setShowPrescriptionNotFound(true);
          setIsLoading(false);
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
    if (patientId)
      getAllPrescriptions(
        patientId,
        productType === productTypeCode.CONTACT ? false : true,
        true,
        params,
        filters
      )
        .then((response) => {
          setIsLoading(false);
          const data = response?.data?.Result;
          if (data?.Results?.length > 0 && !filters) {
            setIsLoaded(true);
          }
          setPrescriptions(data?.Results);
          setPage(data?.CurrentPage - 1);
          setPrescriptionCount(data?.RowCount);
        })
        .catch((err) => {
          setIsLoading(false);
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
  };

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

  useEffect(() => {
    typeof window !== "undefined" &&
      localStorage.getItem("CurrentSelectedPatientName") &&
      setPatientNameFromLocalStorage(
        localStorage.getItem("CurrentSelectedPatientName") as string
      );
  }, [
    typeof window !== "undefined" &&
      localStorage.getItem("CurrentSelectedPatientName"),
  ]);

  useEffect(() => {
    localStorage.removeItem("selectedPrescriptionGridItem"); //in case of back form any step to selecting prescription page.
    localStorage.removeItem("addNewPrescriptionData"); //in case of back form any step to selecting prescription page.
    removeVooToolData();
    localStorage.removeItem("VoPatientPaperCaptureIDs");
  }, []);

  const handleViewPrescriptionEyeglass = (
    id: number,
    row: EyeGlassType,
    view: boolean,
    edit: boolean
  ) => {
    setPdfSrc(null);
    setSelectedPrescritionId(id);
    if (row.PatientPaperCaptureId > 0 && patientId) {
      setPdfSrc(null);
      if (userType === USER_TYPE.PATIENT) {
        viewCustomerRxPaperCapture(row.PatientPaperCaptureId)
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
        viewAssociateRxPaperCapture(row.PatientPaperCaptureId, patientId)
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
      }
    } else {
      getPrescriptionFormValuesEyeglass(id, view, edit);
    }
  };

  const getPrescriptionFormValuesEyeglass = (
    id: number,
    view: boolean,
    edit: boolean
  ) => {
    if (userType === USER_TYPE.PATIENT) {
      getPrescriptionByIdCustomer(id)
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
    } else {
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
    }
  };

  const handleAddRxPrescriptionEyeglass = (view: boolean, edit: boolean) => {
    getRxSelectConfig()
      .then((res) => {
        const result = res?.data?.Result;

        const brandHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === BRAND_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        setBrandHelpText(brandHelpText);
        const baseCurveHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === BASE_CURVE_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        setBaseCurveHelpText(baseCurveHelpText);
        const diameterHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === DIAMETER_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        setDiameterHelpText(diameterHelpText);
        // SPHERE
        const sphereMin = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === SPHERE_MIN_CONFIG_CODE
        )[0].ConfigValue;
        const sphereMax = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === SPHERE_MAX_CONFIG_CODE
        )[0].ConfigValue;
        const sphereHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === SPHERE_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        const sphereOptions = getPrescriptionOptionsArray(
          Number(sphereMin),
          Number(sphereMax),
          0.25,
          2
        );
        // CYLINDER
        const cylinderMin = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === CYLINDER_MIN_CONFIG_CODE
        )[0].ConfigValue;
        const cylinderMax = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === CYLINDER_MAX_CONFIG_CODE
        )[0].ConfigValue;
        const cylinderHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === CYLINDER_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        const cylinderOptions = getPrescriptionOptionsArray(
          Number(cylinderMin),
          Number(cylinderMax),
          0.25,
          2
        );

        // ADD
        const addMin = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === ADD_MIN_CONFIG_CODE
        )[0].ConfigValue;
        const addMax = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === ADD_MAX_CONFIG_CODE
        )[0]?.ConfigValue;
        const addHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === ADD_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        const addOptions = getPrescriptionOptionsArray(
          Number(addMin),
          Number(addMax),
          0.25,
          2
        );

        // AXIS
        const axisMin = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === AXIS_MIN_CONFIG_CODE
        )[0].ConfigValue;
        const axisMax = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === AXIS_MAX_CONFIG_CODE
        )[0].ConfigValue;
        const axisHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === AXIS_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        const axisOptions = getPrescriptionOptionsArray(
          Number(axisMin),
          Number(axisMax),
          1,
          0
        );

        // MONO PD
        const monoPdMin = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === MONO_PD_MIN_CONFIG_CODE
        )[0].ConfigValue;
        const monoPdMax = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === MONO_PD_MAX_CONFIG_CODE
        )[0].ConfigValue;
        const monoPdHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === MONO_PD_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        const monoPdOptions = getPrescriptionOptionsArray(
          Number(monoPdMin),
          Number(monoPdMax),
          0.5,
          2
        );
        // PRISM
        const prismMin = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === PRISM_MIN_CONFIG_CODE
        )[0].ConfigValue;
        const prismMax = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === PRISM_MAX_CONFIG_CODE
        )[0].ConfigValue;
        const prismHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === PRISM_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        const prismOptions = getPrescriptionOptionsArray(
          Number(prismMin),
          Number(prismMax),
          0.5,
          2
        );

        const headers = getPatientEyeGlassHeaders(
          sphereOptions,
          axisOptions,
          cylinderOptions,
          addOptions,
          monoPdOptions,
          prismOptions,
          sphereHelpText,
          cylinderHelpText,
          axisHelpText,
          addHelpText,
          monoPdHelpText,
          prismHelpText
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

  const updateCustomerRx = async (payload: AddPrescriptionDTO) => {
    const token = await fetchRecaptchaToken("update_rx");
    updateCustomerRxData(payload, token)
      .then((res) => {
        if (patientId) getPrescriptionsList();
        setEditContactModalOpen(false);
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
  const updateAssociateRxData = (payload: AddPrescriptionDTO) => {
    updateAssociateRx(payload)
      .then((res) => {
        if (patientId) getPrescriptionsList();
        setEditContactModalOpen(false);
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
    if (userType === USER_TYPE.PATIENT) {
      updateCustomerRx(payload);
    } else {
      updateAssociateRxData(payload);
    }
  };

  const handleContactViewPrescription = (
    id: number,
    row: EyeGlassType,
    view: boolean,
    edit: boolean
  ) => {
    setPdfSrc(null);
    setSelectedPrescritionId(id);
    if (row.PatientPaperCaptureId > 0 && patientId) {
      setPdfSrc(null);
      if (userType === USER_TYPE.PATIENT) {
        viewCustomerRxPaperCapture(row.PatientPaperCaptureId)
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
        getContactFormValues(id, view, edit);
        viewAssociateRxPaperCapture(row.PatientPaperCaptureId, patientId)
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
  const getRightLeftBrandData = async (
    leftBrandId: number,
    rightBrandId: number,
    view: boolean,
    edit: boolean
  ) => {
    if (leftBrandId && rightBrandId) {
      const [leftBrand, rightBrand] = await Promise.all([
        getRxRangeBasedOnBrandIdItemNumber("", 0, "cl", leftBrandId),
        getRxRangeBasedOnBrandIdItemNumber("", 0, "cl", rightBrandId),
      ]);
      const leftBrandData = leftBrand?.data?.Result;
      const rightBrandData = rightBrand?.data?.Result;
      setRxHeadersBasedOnBrand({
        leftBrand: leftBrandData,
        rightBrand: rightBrandData,
      });
      const helpingTexts = setHelpRxTexts(leftBrandData?.RxHelpingTexts);
      setRxHelpingTexts(helpingTexts);
      if (view) {
        setViewPrescriptionModal(true);
      } else if (edit) {
        setEditContactModalOpen(true);
      }
    } else if (leftBrandId && !rightBrandId) {
      const [leftBrand] = await Promise.all([
        getRxRangeBasedOnBrandIdItemNumber("", 0, "cl", leftBrandId),
      ]);
      const leftBrandData = leftBrand?.data?.Result;
      setRxHeadersBasedOnBrand({
        leftBrand: leftBrandData,
        rightBrand: null,
      });
      const helpingTexts = leftBrandData?.RxHelpingTexts;
      setRxHelpingTexts(helpingTexts);

      if (view) {
        setViewPrescriptionModal(true);
      } else if (edit) {
        setEditContactModalOpen(true);
      }
    } else if (rightBrandId && !leftBrandId) {
      const [rightBrand] = await Promise.all([
        getRxRangeBasedOnBrandIdItemNumber("", 0, "cl", rightBrandId),
      ]);
      const rightBrandData = rightBrand?.data?.Result;
      setRxHeadersBasedOnBrand({
        leftBrand: null,
        rightBrand: rightBrandData,
      });
      const helpingTexts = setHelpRxTexts(rightBrandData?.RxHelpingTexts);
      setRxHelpingTexts(helpingTexts);
      if (view) {
        setViewPrescriptionModal(true);
      } else if (edit) {
        setEditContactModalOpen(true);
      }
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

  return (
    <div className={styles.selectPatientModalContainer}>
      <BackdropLoader openLoader={loading} />
      <Image
        src={crossIcon}
        alt="cross-icon"
        height={12}
        width={12}
        className={styles.crossIcon}
        onClick={toggle}
        data-testid="prescriptionLoadingView-cross"
      />
      <span className={styles.heading}>
        Welcome{" "}
        {selectedPatient?.FirstName
          ? `${selectedPatient?.FirstName} ${selectedPatient?.LastName}`
          : patientNameFromLocalStorage}{" "}
        !
      </span>
      {productType === productTypeCode.FRAME &&
        userType === USER_TYPE.ASSOCIATE &&
        loyaltyClubDetails &&
        loyaltyClubDetails?.FrameClubDetails !== null && (
          <span className={styles.clubMember}>Frame Club Member</span>
        )}
      {productType === productTypeCode.CONTACT &&
        userType === USER_TYPE.ASSOCIATE &&
        loyaltyClubDetails &&
        loyaltyClubDetails?.ContactsClubDetails !== null && (
          <span className={styles.clubMember}>CONTACT Club Member</span>
        )}
      {isLoaded && !isLoading ? (
        <div className="iris_table">
          <TableContainer
            className={styles.prescriptionTable}
            sx={{ overflow: "auto" }}
          >
            <Table sx={{ minWidth: 500 }}>
              <TableHead>
                <TableRow>
                  {EyeGlassRxHeader.map((header, index) => (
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
                              direction={orderBy === header.id ? order : "asc"}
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
                      <TableRow
                        key={index}
                        className={
                          userType === USER_TYPE.PATIENT && row.IsExpired
                            ? styles.greyOut
                            : ""
                        }
                      >
                        <TableCell className="tableRowContent">
                          <Checkbox
                            color="primary"
                            checked={Number(selectedPrescription) === row.Id}
                            disabled={
                              userType === USER_TYPE.PATIENT
                                ? row.IsExpired
                                : false
                            }
                            onChange={() => {
                              if (Number(selectedPrescription) === row.Id) {
                                if (setSelectedPrescriptionData) {
                                  setSelectedPrescriptionData(null);
                                }
                                return setSelectedPrescription("");
                              }
                              setSelectedPrescription(row.Id.toString());
                              if (setSelectedPrescriptionData) {
                                setSelectedPrescriptionData(row);
                              }
                              if (setSelectedPrescriptionId)
                                setSelectedPrescriptionId(row.Id);
                              if (setSelectedPrescriptionInfo)
                                setSelectedPrescriptionInfo(row);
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
                                setDisableAllInputs(
                                  !row.CanBeEdited || row.SourceType === "EHR"
                                );
                                if (!row.IsSpectacleRx) {
                                  handleContactViewPrescription(
                                    row.Id,
                                    row,
                                    false,
                                    true
                                  );
                                } else {
                                  handleViewPrescriptionEyeglass(
                                    row.Id,
                                    row,
                                    false,
                                    true
                                  );
                                }
                              }}
                              className={styles.view}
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
      ) : (
        <>
          {isLoading ? (
            <div>
              <span
                className={styles.searchTitle}
                data-testid="prescriptionLoadingView-search-title"
              >
                Searching for your prescription
              </span>
              <span className={styles.clubMember}>
                This will just take a few minutes...
              </span>
            </div>
          ) : (
            <div>
              <span className={styles.searchTitle}>No prescription found</span>
              <br />
            </div>
          )}
        </>
      )}
      <div className={!(prescriptions.length > 0) ? styles.alignButtons : ""}>
        <div className={styles.modalButtons}>
          <Button
            className={styles.addPresButton}
            data-testid="prescriptionNotFoundView-button-two"
            onClick={handleAddNewPrescriptionClick}
          >
            Add New Prescription
          </Button>
          {router?.query?.Ordercategory === "E" &&
            router?.query?.PrescriptionId && (
              <Button
                className={styles.addPresButton}
                onClick={() => {
                  if (!isLoading) {
                    if (setSelectedPrescriptionId)
                      setSelectedPrescriptionId(
                        Number(router?.query?.PrescriptionId)
                      );
                    handleLoadingScreenContinue(
                      Number(router?.query?.PrescriptionId)
                    );
                  }
                }}
              >
                Continue Original Rx
              </Button>
            )}
          {prescriptions.length > 0 && (
            <div
              className={
                selectedPrescription ? "" : styles.loadingCloseButtonDisabled
              }
            >
              <Button
                className={styles.loadingCloseButton}
                onClick={() => {
                  if (selectedPrescription || !isLoading) {
                    if (productType !== productTypeCode.CONTACT) {
                      const seltedGridItem = prescriptions.find(
                        (item) => item.Id === Number(selectedPrescription)
                      );
                      localStorage.setItem(
                        "selectedPrescriptionGridItem",
                        JSON.stringify(seltedGridItem)
                      ); //For VO measurement modal
                    }

                    handleLoadingScreenContinue(Number(selectedPrescription));
                  }
                }}
                data-testid="prescriptionLoadingView-continue"
                disabled={!selectedPrescription}
              >
                CONTINUE
              </Button>
            </div>
          )}
        </div>
        {handleShowPrescription ? (
          <div
            className={styles.bottomButton}
            data-testid="prescriptionNotFoundView-continue"
            onClick={() => {
              handleShowPrescription();
              setValidateFalseToStorage("ValidateRx");
            }}
          >
            Continue without Prescription
            <Image src={rightArrow} alt="arrow" height={12} width={8} />
          </div>
        ) : (
          <></>
        )}
      </div>
      {editEyeglassModalOpen && (
        <PrimaryModal
          modalOpen={editEyeglassModalOpen}
          modalInner={
            <AddNewRxPrescriptionModal
              showDescription={false}
              uploadImage={true}
              showDropdown={true}
              disableAllInputs={disableAllInputs}
              viewMode={false}
              headingTitle="Edit Spectacle Prescription"
              setModalOpen={setEditEyeglassModalOpen}
              prescriptionHeaders={accountEyeGlassRxHeaders}
              addPrescription={updatePrescription}
              brandHelpText={brandHelpText}
              baseCurveHelpText={baseCurveHelpText}
              patientId={patientId || ""}
              storeId={storeId || (getDefaultStoreIdFromLocalStorage().toString())}
              diameterHelpText={diameterHelpText}
              userType={
                userType === USER_TYPE.PATIENT
                  ? USER_TYPE.PATIENT
                  : USER_TYPE.ASSOCIATE
              }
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
      {editContactModalOpen && (
        <PrimaryModal
          modalOpen={editContactModalOpen}
          modalInner={
            <ContactRxPrescriptionModal
              uploadImage={true}
              headingTitle="Edit Prescription Details"
              isOrderFlow={true}
              disableAllInputs={disableAllInputs}
              setModalOpen={setEditContactModalOpen}
              formvalues={contactValues}
              userType={
                userType === USER_TYPE.PATIENT
                  ? USER_TYPE.PATIENT
                  : USER_TYPE.ASSOCIATE
              }
              storeId={storeId || (getDefaultStoreIdFromLocalStorage().toString())}
              patientId={patientId || ""}
              helpingTexts={rxHelpingTexts}
              addPrescription={updatePrescription}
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

export default PrescriptionLoadingView;
