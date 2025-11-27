import dynamic from "next/dynamic";
import style from "./ContactRxPrescription.module.scss";
import * as React from "react";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import {
  AlertColor,
  Autocomplete,
  Skeleton,
  TextField,
  TableContainer,
  TableRow,
  Table,
  TableCell,
  TableBody,
  Button,
  Popover,
  SelectChangeEvent,
  Tooltip,
} from "@mui/material";
import EditIcon from "@root/assets/Images/icons/editIcon.svg";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs, { Dayjs } from "dayjs";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import { UploadFileDTO } from "@root/host/src/types/UploadFile.types";
import {
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import questionIcon from "../../../../../assets/Images/icons/questionmark.svg";
import crossIcon from "../../../../../assets/Images/icons/crossIcon.svg";
import {
  AddRxPaperCapture,
  saveGuestRxPaperCapture,
} from "@/service/myAccountProfile.service";
import {
  AddPatientRxPaperCapture,
  getAllBrandList,
  getRxRangeBasedOnBrandIdItemNumber,
} from "@/service/rx.servics";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  ContactRxPrescriptionDTO,
  DiagnosisCodesDTO,
} from "@/types/Patient.types";
import MultiColumnDropdown from "@/components/common/dropdown/dropdown";
import SelectInput from "@/components/common/selectinput";
import { brandListItemDTO, contactRxFormValuesDTO } from "@/types/rx.types";
import { useAppSelector } from "@root/host/src/store/useStore";
import { sortRxOptions } from "@root/order/src/utils/rx.utils";
import Image from "next/image";
import {
  rxEyeConstants,
  rxHeadingNameConstants,
  rxInputTypeConstants,
  rxSpClConstants,
} from "@/constants/patientRx.constants";
import { DATE_TIME_FORMAT_WITHOUT_TIMEZONE } from "@/constants/patientDemographics.constants";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import PdfImagePreview from "@/components/common/pdfImagePreview";
import {
  getMaxDateForRxExpiry,
  getMinDateForRxExpiry,
  isValidRxExpiryDate,
  isRxFileValid,
  getBase64FromFile,
} from "@/utils/rx.utils";
import { getAllConfigurations } from "@root/host/src/service/common.service";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { getDefaultStoreIdFromLocalStorage } from "@root/host/src/utils/common.utils";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;
const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as React.FunctionComponent<{ openLoader: boolean }>;

const UploadFile = dynamic(() => import("host/UploadFile"), {
  ssr: false,
  loading: () => (
    <Skeleton
      variant="rectangular"
      sx={{
        width: "100%",
        height: "100%",
      }}
    />
  ),
}) as React.FunctionComponent<UploadFileDTO>;
const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const ContactRxPrescription = (props: ContactRxPrescriptionDTO) => {
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const loading = useAxiosLoader();
  const [isRxPaperCaptureRequired, setIsRxPaperCaptureRequired] =
    React.useState<boolean>(true);
  const [guestPaperCaptureId, setGuestPaperCaptureId] =
    React.useState<string>(props.guestPaperCaptureId || "");
  const [expiryDateLimit, setExpiryDateLimit] = React.useState<number>(0);
  const [leftPrescriptionHeadings, setLeftPrescriptionHeadings] =
    React.useState([
      {
        name: "Sphere",
        id: rxHeadingNameConstants.SPHERE,
        helpingText: props.helpingTexts?.sphereHelpText,
        inputType: rxInputTypeConstants.MULTI_COLUMN_SELECT_INPUT,
        options: props.rxHeadersBasedOnBrand?.leftBrand
          ? sortRxOptions(props.rxHeadersBasedOnBrand?.leftBrand?.Sphere)
          : [],
        default: "",
        required: false,
      },
      {
        name: "Cylinder",
        id: rxHeadingNameConstants.CYLINDER,
        helpingText: props.helpingTexts?.cylinderHelpText,
        inputType: rxInputTypeConstants.MULTI_COLUMN_SELECT_INPUT,
        options: props.rxHeadersBasedOnBrand?.leftBrand
          ? sortRxOptions(props.rxHeadersBasedOnBrand?.leftBrand?.Cylinder)
          : [],
        default: "",
        required: false,
      },
      {
        name: "Axis",
        id: rxHeadingNameConstants.AXIS,
        helpingText: props.helpingTexts?.axisHelpText,
        inputType: rxInputTypeConstants.SELECT_INPUT,
        options: props.rxHeadersBasedOnBrand?.leftBrand
          ? sortRxOptions(props.rxHeadersBasedOnBrand?.leftBrand?.Axis)
          : [],
        default: "",
        required: false,
      },
      {
        name: "Add",
        id: rxHeadingNameConstants.ADD,
        helpingText: props.helpingTexts?.addHelpText,
        inputType: rxInputTypeConstants.SELECT_INPUT,
        options: props.rxHeadersBasedOnBrand?.leftBrand
          ? sortRxOptions(props.rxHeadersBasedOnBrand?.leftBrand?.AddPower)
          : [],
        default: "",
        required: false,
      },
      {
        name: "Base Curve",
        id: rxHeadingNameConstants.BASE_CURVE,
        helpingText: props.helpingTexts?.baseCurveHelpText,
        inputType: rxInputTypeConstants.SELECT_INPUT,
        options: props.rxHeadersBasedOnBrand?.leftBrand
          ? sortRxOptions(props.rxHeadersBasedOnBrand?.leftBrand?.BaseCurve)
          : [],
        default: "",
        required: false,
      },
      {
        name: "Diameter",
        id: rxHeadingNameConstants.DIAMETER,
        helpingText: props.helpingTexts?.diameterHelpText,
        inputType: rxInputTypeConstants.SELECT_INPUT,
        options: props.rxHeadersBasedOnBrand?.leftBrand
          ? sortRxOptions(props.rxHeadersBasedOnBrand?.leftBrand?.Diameter)
          : [],
        default: "",
        required: false,
      },
      {
        name: "N/D",
        id: rxHeadingNameConstants.monoVision,
        helpingText: "",
        inputType: rxInputTypeConstants.SELECT_INPUT,
        options: props.rxHeadersBasedOnBrand?.leftBrand
          ? sortRxOptions(
              props.rxHeadersBasedOnBrand?.leftBrand?.MonoVisionTypes
            )
          : [],
        default: "",
      },
    ]);
  const [rightPrescriptionHeadings, setRightPrescriptionHeadings] =
    React.useState([
      {
        name: "Sphere",
        id: rxHeadingNameConstants.SPHERE,
        helpingText: props.helpingTexts?.sphereHelpText,
        inputType: rxInputTypeConstants.MULTI_COLUMN_SELECT_INPUT,
        options: props.rxHeadersBasedOnBrand?.rightBrand
          ? sortRxOptions(props.rxHeadersBasedOnBrand?.rightBrand?.Sphere)
          : [],
        default: "",
      },
      {
        name: "Cylinder",
        id: rxHeadingNameConstants.CYLINDER,
        helpingText: props.helpingTexts?.cylinderHelpText,
        inputType: rxInputTypeConstants.MULTI_COLUMN_SELECT_INPUT,
        options: props.rxHeadersBasedOnBrand?.rightBrand
          ? sortRxOptions(props.rxHeadersBasedOnBrand?.rightBrand?.Cylinder)
          : [],
        default: "",
      },
      {
        name: "Axis",
        id: rxHeadingNameConstants.AXIS,
        helpingText: props.helpingTexts?.axisHelpText,
        inputType: rxInputTypeConstants.SELECT_INPUT,
        options: props.rxHeadersBasedOnBrand?.rightBrand
          ? sortRxOptions(props.rxHeadersBasedOnBrand?.rightBrand?.Axis)
          : [],
        default: "",
      },
      {
        name: "Add",
        id: rxHeadingNameConstants.ADD,
        helpingText: props.helpingTexts?.addHelpText,
        inputType: rxInputTypeConstants.SELECT_INPUT,
        options: props.rxHeadersBasedOnBrand?.rightBrand
          ? sortRxOptions(props.rxHeadersBasedOnBrand?.rightBrand?.AddPower)
          : [],
        default: "",
      },
      {
        name: "Base Curve",
        id: rxHeadingNameConstants.BASE_CURVE,
        helpingText: props.helpingTexts?.baseCurveHelpText,
        inputType: rxInputTypeConstants.SELECT_INPUT,
        options: props.rxHeadersBasedOnBrand?.rightBrand
          ? sortRxOptions(props.rxHeadersBasedOnBrand?.rightBrand?.BaseCurve)
          : [],
        default: "",
      },
      {
        name: "Diameter",
        id: rxHeadingNameConstants.DIAMETER,
        helpingText: props.helpingTexts?.diameterHelpText,
        inputType: rxInputTypeConstants.SELECT_INPUT,
        options: props.rxHeadersBasedOnBrand?.rightBrand
          ? sortRxOptions(props.rxHeadersBasedOnBrand?.rightBrand?.Diameter)
          : [],
        default: "",
      },
      {
        name: "N/D",
        id: rxHeadingNameConstants.monoVision,
        helpingText: "",
        inputType: rxInputTypeConstants.SELECT_INPUT,
        options: props.rxHeadersBasedOnBrand?.rightBrand
          ? sortRxOptions(
              props.rxHeadersBasedOnBrand?.rightBrand?.MonoVisionTypes
            )
          : [],
        default: "",
      },
    ]);
  const [openOneEyeRxConfirmationModal, setOpenOneEyeRxConfirmationModal] =
    React.useState(false);
  const [errorText, setErrorText] = React.useState<string>("");
  const { showSnackBar = props?.showSnackBar } = useSnackBar();
  const [imgSrc, setImgSrc] = React.useState({
    leftEye: props.rxHeadersBasedOnBrand?.leftBrand
      ? props.rxHeadersBasedOnBrand?.leftBrand?.ImageUrl
      : "",
    rightEye: props.rxHeadersBasedOnBrand?.rightBrand
      ? props.rxHeadersBasedOnBrand?.rightBrand?.ImageUrl
      : "",
  });

  const [brandList, setBrandList] = React.useState<brandListItemDTO[]>([]);
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const [leftEyeBrandvalue, setLeftEyeBrandValue] =
    React.useState<brandListItemDTO>({
      Id: props.rxHeadersBasedOnBrand?.leftBrand?.BrandId || 0,
      Description: "",
      Code: "",
      error: false,
    });
  const [LeftEyeBrandinputValue, setLeftEyeBrandInputValue] =
    React.useState("");
  const [rightEyeBrandvalue, setRightEyeBrandValue] =
    React.useState<brandListItemDTO>({
      Id: props.rxHeadersBasedOnBrand?.rightBrand?.BrandId || 0,
      Description: "",
      Code: "",
      error: false,
    });
  const [RightEyeBrandinputValue, setRightEyeBrandInputValue] =
    React.useState("");
  const [isFileUploaded, setIsFileUploaded] = React.useState(
    props.pdfSrc ? true : false
  );
  const [paperCaptureId, setPaperCaptureId] = React.useState(
    !props.patientPaperCaptureId ? "" : props.patientPaperCaptureId.toString()
  );
  const [file, setFile] = React.useState<File | null>(null);
  const [rxFileType, setRxFileType] = React.useState<string>(
    props.isPdfFile ? "pdf" : "image"
  );
  const [fileSrcUrl, setFileSrcUrl] = React.useState<string>(
    props.pdfSrc || ""
  );

  const [topSectionItems, setTopSectionItems] = React.useState({
    source: props.formvalues?.description?.sourceType || "Outside",
    employee:
      props.formvalues?.description?.employeeName ||
      (typeof window !== "undefined" &&
        JSON.parse(localStorage.getItem("empUserName") as string)) ||
      "",
    diagnosisCode: props.formvalues?.description?.diagnosisCode || [],
    doctorName: props.formvalues?.description?.doctorName || "",
  });
  const [anchorEl, setAnchorEl] = React.useState<HTMLDivElement | null>(null);
  const [popoverData, setPopoverData] = React.useState("");
  const [popoverName, setPopoverName] = React.useState("");
  const isAgent = useAppSelector((state) => state.cdcView.data.isAgent);

  const [leftEyeFormValues, setLeftEyeFormValues] =
    React.useState<contactRxFormValuesDTO>({
      Sphere: {
        value: props.formvalues?.leftEye
          ? props.formvalues?.leftEye?.Sphere
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.leftBrand?.Sphere?.length === 1
          ? props.rxHeadersBasedOnBrand?.leftBrand?.Sphere[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.leftBrand
          ? props.rxHeadersBasedOnBrand?.leftBrand?.Sphere?.length > 0
          : false,
      },
      Cylinder: {
        value: props.formvalues?.leftEye
          ? props.formvalues?.leftEye?.Cylinder
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.leftBrand?.Cylinder?.length === 1
          ? props.rxHeadersBasedOnBrand?.leftBrand?.Cylinder[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.leftBrand
          ? props.rxHeadersBasedOnBrand?.leftBrand?.Cylinder?.length > 0
          : false,
      },
      Axis: {
        value: props.formvalues?.leftEye
          ? props.formvalues?.leftEye?.Axis
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.leftBrand?.Axis?.length === 1
          ? props.rxHeadersBasedOnBrand?.leftBrand?.Axis[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.leftBrand
          ? props.rxHeadersBasedOnBrand?.leftBrand?.Axis?.length > 0
          : false,
      },
      AddPower: {
        value: props.formvalues?.leftEye
          ? props.formvalues?.leftEye?.Add
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.leftBrand?.AddPower?.length === 1
          ? props.rxHeadersBasedOnBrand?.leftBrand?.AddPower[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.leftBrand
          ? props.rxHeadersBasedOnBrand?.leftBrand?.AddPower?.length > 0
          : false,
      },
      BaseCurve: {
        value: props.formvalues?.leftEye
          ? props.formvalues?.leftEye?.BaseCurve
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.leftBrand?.BaseCurve?.length === 1
          ? props.rxHeadersBasedOnBrand?.leftBrand?.BaseCurve[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.leftBrand
          ? props.rxHeadersBasedOnBrand?.leftBrand?.BaseCurve?.length > 0
          : false,
      },
      Diameter: {
        value: props.formvalues?.leftEye
          ? props.formvalues?.leftEye?.Diameter
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.leftBrand?.Diameter?.length === 1
          ? props.rxHeadersBasedOnBrand?.leftBrand?.Diameter[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.leftBrand
          ? props.rxHeadersBasedOnBrand?.leftBrand?.Diameter?.length > 0
          : false,
      },
      MonoVisionTypes: {
        value: props.formvalues?.leftEye
          ? props.formvalues?.leftEye?.MonoVisionType
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.leftBrand?.MonoVisionTypes?.length ===
              1
          ? props.rxHeadersBasedOnBrand?.leftBrand?.MonoVisionTypes[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.leftBrand
          ? props.rxHeadersBasedOnBrand?.leftBrand?.MonoVisionTypes?.length > 0
          : false,
      },
    });
  const [rightEyeFormValues, setRightEyeFormValues] =
    React.useState<contactRxFormValuesDTO>({
      Sphere: {
        value: props.formvalues?.rightEye
          ? props.formvalues?.rightEye?.Sphere
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.rightBrand?.Sphere?.length === 1
          ? props.rxHeadersBasedOnBrand?.rightBrand?.Sphere[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.rightBrand
          ? props.rxHeadersBasedOnBrand?.rightBrand?.Sphere?.length > 0
          : false,
      },
      Cylinder: {
        value: props.formvalues?.rightEye
          ? props.formvalues?.rightEye?.Cylinder
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.rightBrand?.Cylinder?.length === 1
          ? props.rxHeadersBasedOnBrand?.rightBrand?.Cylinder[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.rightBrand
          ? props.rxHeadersBasedOnBrand?.rightBrand?.Cylinder?.length > 0
          : false,
      },
      Axis: {
        value: props.formvalues?.rightEye
          ? props.formvalues?.rightEye?.Axis
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.rightBrand?.Axis?.length === 1
          ? props.rxHeadersBasedOnBrand?.rightBrand?.Axis[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.rightBrand
          ? props.rxHeadersBasedOnBrand?.rightBrand?.Axis?.length > 0
          : false,
      },
      AddPower: {
        value: props.formvalues?.rightEye
          ? props.formvalues?.rightEye?.Add
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.rightBrand?.AddPower?.length === 1
          ? props.rxHeadersBasedOnBrand?.rightBrand?.AddPower[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.rightBrand
          ? props.rxHeadersBasedOnBrand?.rightBrand?.AddPower?.length > 0
          : false,
      },
      BaseCurve: {
        value: props.formvalues?.rightEye
          ? props.formvalues?.rightEye?.BaseCurve
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.rightBrand?.BaseCurve?.length === 1
          ? props.rxHeadersBasedOnBrand?.rightBrand?.BaseCurve[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.rightBrand
          ? props.rxHeadersBasedOnBrand?.rightBrand?.BaseCurve?.length > 0
          : false,
      },
      Diameter: {
        value: props.formvalues?.rightEye
          ? props.formvalues?.rightEye?.Diameter
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.rightBrand?.Diameter?.length === 1
          ? props.rxHeadersBasedOnBrand?.rightBrand?.Diameter[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.rightBrand
          ? props.rxHeadersBasedOnBrand?.rightBrand?.Diameter?.length > 0
          : false,
      },
      MonoVisionTypes: {
        value: props.formvalues?.rightEye
          ? props.formvalues?.rightEye?.MonoVisionType
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.rightBrand?.MonoVisionTypes?.length ===
              1
          ? props.rxHeadersBasedOnBrand?.rightBrand?.MonoVisionTypes[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.rightBrand
          ? props.rxHeadersBasedOnBrand?.rightBrand?.MonoVisionTypes?.length > 0
          : false,
      },
    });
  const [expirationDate, setExpirationDate] = React.useState<{
    value: Dayjs | string | null;
    error: boolean;
    errorText: string;
  }>({
    value: props.formvalues
      ? dayjs(props.formvalues?.description?.expiryDate)
      : "",
    error: false,
    errorText: "",
  });
  React.useEffect(() => {
    if (paperCaptureId != "" && isRxPaperCaptureRequired) {
      setErrorText("");
    }
  }, [paperCaptureId]);
  const headingMappings: {
    [key: string]: string;
  } = {
    Sphere: "Sphere",
    Cylinder: "Cylinder",
    Axis: "Axis",
    AddPower: "AddPower",
    BaseCurve: "BaseCurve",
    Diameter: "Diameter",
    MonoVisionTypes: "MonoVisionTypes",
  };

  React.useEffect(() => {
    if (!props.isOrderFlow) {
      getAllBrandList()
        .then((res) => {
          const result = res?.data?.Result;
          setBrandList(result);
        })
        .catch((err) => {
          showSnackBar &&
            showSnackBar(
              err.response
                ? err.response.data.Error?.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
        });
    }
  }, []);

  const showCommaSeparatedDiagnosisCodes = (
    diagnosisCodes: DiagnosisCodesDTO[]
  ) => {
    if (diagnosisCodes.length === 0) {
      return "";
    }
    diagnosisCodes.sort((a, b) => a.SequenceNumber - b.SequenceNumber);
    const diagnosisCodeString = diagnosisCodes
      .map((diagnosisCode) => diagnosisCode.Code)
      .join(", ");

    return diagnosisCodeString;
  };

  async function handlePrescriptionFile(file: File) {
    setIsFileUploaded(false);
    setFileSrcUrl("");
    setGuestPaperCaptureId("");
    setPaperCaptureId("");
    if (file) {
      const isValid = isRxFileValid(file, props.userType);
      if (isValid.error) {
        showSnackBar &&
          showSnackBar(
            isValid.message,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        return;
      }
      const formData = new FormData();
      const data: {
        patientId: string;
        storeId: number | string | null;
        eventId?: number;
      } = {
        patientId: props.patientId,
        storeId: props.storeId || getDefaultStoreIdFromLocalStorage(),
      };
      if (props.eventId) data["eventId"] = props.eventId;
      formData.append("file", file as File);
      formData.append("data", JSON.stringify(data));
      const base64String = await getBase64FromFile(file);
      if (props.userType === USER_TYPE.PATIENT && props.patientId) {
        const token = props.fetchRecaptchaToken
          ? await props.fetchRecaptchaToken("Add_Contact_Rx_Paper_Capture")
          : await fetchRecaptchaToken("Add_Contact_Rx_Paper_Capture");
        AddRxPaperCapture(formData, token as string)
          .then((res) => {
            const result = res?.data?.Result;
            setPaperCaptureId(result);
            setIsFileUploaded(true);
            setFileSrcUrl(URL.createObjectURL(file));
            if (file.name.split(".").pop()?.toLowerCase() === "pdf") {
              setRxFileType("pdf");
              setFileSrcUrl(base64String);
            } else {
              setRxFileType("image");
            }
            showSnackBar &&
              showSnackBar(
                res?.data?.SuccessMessage,
                SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
              );
          })
          .catch((error) => {
            showSnackBar &&
              showSnackBar(
                error.response
                  ? error.response.data.Error?.Message
                  : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
                SNACKBAR_COLOR_TYPE.ERROR as AlertColor
              );
          });
      } else if (props.userType === USER_TYPE.ASSOCIATE && props.patientId) {
        AddPatientRxPaperCapture(formData, props.patientId)
          .then((res) => {
            const result = res?.data?.Result;
            setPaperCaptureId(result);
            setIsFileUploaded(true);
            setFileSrcUrl(URL.createObjectURL(file));
            setFile(file);
            if (file.name.split(".").pop()?.toLowerCase() === "pdf") {
              setRxFileType("pdf");
              setFileSrcUrl(base64String);
            } else {
              setRxFileType("image");
            }
            showSnackBar &&
              showSnackBar(
                res?.data?.SuccessMessage,
                SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
              );
          })
          .catch((error) => {
            showSnackBar &&
              showSnackBar(
                error.response
                  ? error.response.data.Error?.Message
                  : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
                SNACKBAR_COLOR_TYPE.ERROR as AlertColor
              );
          });
      } else {
        const captchaToken = props.fetchRecaptchaToken
          ? await props.fetchRecaptchaToken("Add_rx_file")
          : await fetchRecaptchaToken("Add_rx_file");
        saveGuestRxPaperCapture(formData, captchaToken as string)
          .then((res) => {
            const result = res?.data?.Result?.Id;
            setGuestPaperCaptureId(result);
            setIsFileUploaded(true);
            setFileSrcUrl(URL.createObjectURL(file));
            setFile(file);
            if (file.name.split(".").pop()?.toLowerCase() === "pdf") {
              setRxFileType("pdf");
              setFileSrcUrl(base64String);
            } else {
              setRxFileType("image");
            }
            showSnackBar &&
              showSnackBar(
                res?.data?.SuccessMessage,
                SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
              );
          })
          .catch((error) => {
            showSnackBar &&
              showSnackBar(
                error.response
                  ? error.response.data.Error?.Message
                  : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
                SNACKBAR_COLOR_TYPE.ERROR as AlertColor
              );
          });
      }
    }
  }

  const getAddPowerValue = (
    value: string | number,
    options: (string | number)[]
  ) => {
    if (typeof options[0] === "string" && typeof value !== "string") {
      return value.toFixed(2);
    } else if (typeof options[0] === "number" && typeof value !== "number") {
      return +value;
    } else return value;
  };

  const resetFormValues = (eye: string) => {
    const formValues = {
      Sphere: {
        value: "",
        error: false,
        errorText: "",
        required: false,
      },
      Cylinder: {
        value: "",
        error: false,
        errorText: "",
        required: false,
      },
      Axis: {
        value: "",
        error: false,
        errorText: "",
        required: false,
      },
      AddPower: {
        value: "",
        error: false,
        errorText: "",
        required: false,
      },
      BaseCurve: {
        value: "",
        error: false,
        errorText: "",
        required: false,
      },
      Diameter: {
        value: "",
        error: false,
        errorText: "",
        required: false,
      },
      MonoVisionTypes: {
        value: "",
        error: false,
        errorText: "",
        required: false,
      },
    };
    if (eye === rxEyeConstants.LEFT_EYE) {
      setLeftEyeFormValues(formValues);
    } else if (eye === rxEyeConstants.RIGHT_EYE) {
      setRightEyeFormValues(formValues);
    }
  };

  const discardRxApprovalRejectPopupChanges = () => {
    const rightEyeFormValues = {
      Sphere: {
        value: props.formvalues?.rightEye
          ? props.formvalues?.rightEye?.Sphere
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.rightBrand?.Sphere?.length === 1
          ? props.rxHeadersBasedOnBrand?.rightBrand?.Sphere[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.rightBrand
          ? props.rxHeadersBasedOnBrand?.rightBrand?.Sphere?.length > 0
          : false,
      },
      Cylinder: {
        value: props.formvalues?.rightEye
          ? props.formvalues?.rightEye?.Cylinder
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.rightBrand?.Cylinder?.length === 1
          ? props.rxHeadersBasedOnBrand?.rightBrand?.Cylinder[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.rightBrand
          ? props.rxHeadersBasedOnBrand?.rightBrand?.Cylinder?.length > 0
          : false,
      },
      Axis: {
        value: props.formvalues?.rightEye
          ? props.formvalues?.rightEye?.Axis
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.rightBrand?.Axis?.length === 1
          ? props.rxHeadersBasedOnBrand?.rightBrand?.Axis[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.rightBrand
          ? props.rxHeadersBasedOnBrand?.rightBrand?.Axis?.length > 0
          : false,
      },
      AddPower: {
        value: props.formvalues?.rightEye
          ? props.formvalues?.rightEye?.Add
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.rightBrand?.AddPower?.length === 1
          ? props.rxHeadersBasedOnBrand?.rightBrand?.AddPower[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.rightBrand
          ? props.rxHeadersBasedOnBrand?.rightBrand?.AddPower?.length > 0
          : false,
      },
      BaseCurve: {
        value: props.formvalues?.rightEye
          ? props.formvalues?.rightEye?.BaseCurve
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.rightBrand?.BaseCurve?.length === 1
          ? props.rxHeadersBasedOnBrand?.rightBrand?.BaseCurve[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.rightBrand
          ? props.rxHeadersBasedOnBrand?.rightBrand?.BaseCurve?.length > 0
          : false,
      },
      Diameter: {
        value: props.formvalues?.rightEye
          ? props.formvalues?.rightEye?.Diameter
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.rightBrand?.Diameter?.length === 1
          ? props.rxHeadersBasedOnBrand?.rightBrand?.Diameter[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.rightBrand
          ? props.rxHeadersBasedOnBrand?.rightBrand?.Diameter?.length > 0
          : false,
      },
      MonoVisionTypes: {
        value: props.formvalues?.rightEye
          ? props.formvalues?.rightEye?.MonoVisionType
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.rightBrand?.MonoVisionTypes?.length ===
              1
          ? props.rxHeadersBasedOnBrand?.rightBrand?.MonoVisionTypes[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.rightBrand
          ? props.rxHeadersBasedOnBrand?.rightBrand?.MonoVisionTypes?.length > 0
          : false,
      },
    };
    setRightEyeFormValues(rightEyeFormValues);
    const leftEyeFormValues = {
      Sphere: {
        value: props.formvalues?.leftEye
          ? props.formvalues?.leftEye?.Sphere
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.leftBrand?.Sphere?.length === 1
          ? props.rxHeadersBasedOnBrand?.leftBrand?.Sphere[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.leftBrand
          ? props.rxHeadersBasedOnBrand?.leftBrand?.Sphere?.length > 0
          : false,
      },
      Cylinder: {
        value: props.formvalues?.leftEye
          ? props.formvalues?.leftEye?.Cylinder
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.leftBrand?.Cylinder?.length === 1
          ? props.rxHeadersBasedOnBrand?.leftBrand?.Cylinder[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.leftBrand
          ? props.rxHeadersBasedOnBrand?.leftBrand?.Cylinder?.length > 0
          : false,
      },
      Axis: {
        value: props.formvalues?.leftEye
          ? props.formvalues?.leftEye?.Axis
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.leftBrand?.Axis?.length === 1
          ? props.rxHeadersBasedOnBrand?.leftBrand?.Axis[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.leftBrand
          ? props.rxHeadersBasedOnBrand?.leftBrand?.Axis?.length > 0
          : false,
      },
      AddPower: {
        value: props.formvalues?.leftEye
          ? props.formvalues?.leftEye?.Add
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.leftBrand?.AddPower?.length === 1
          ? props.rxHeadersBasedOnBrand?.leftBrand?.AddPower[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.leftBrand
          ? props.rxHeadersBasedOnBrand?.leftBrand?.AddPower?.length > 0
          : false,
      },
      BaseCurve: {
        value: props.formvalues?.leftEye
          ? props.formvalues?.leftEye?.BaseCurve
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.leftBrand?.BaseCurve?.length === 1
          ? props.rxHeadersBasedOnBrand?.leftBrand?.BaseCurve[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.leftBrand
          ? props.rxHeadersBasedOnBrand?.leftBrand?.BaseCurve?.length > 0
          : false,
      },
      Diameter: {
        value: props.formvalues?.leftEye
          ? props.formvalues?.leftEye?.Diameter
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.leftBrand?.Diameter?.length === 1
          ? props.rxHeadersBasedOnBrand?.leftBrand?.Diameter[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.leftBrand
          ? props.rxHeadersBasedOnBrand?.leftBrand?.Diameter?.length > 0
          : false,
      },
      MonoVisionTypes: {
        value: props.formvalues?.leftEye
          ? props.formvalues?.leftEye?.MonoVisionType
          : props.rxHeadersBasedOnBrand &&
            props.rxHeadersBasedOnBrand?.leftBrand?.MonoVisionTypes?.length ===
              1
          ? props.rxHeadersBasedOnBrand?.leftBrand?.MonoVisionTypes[0]
          : "",
        error: false,
        errorText: "",
        required: props.rxHeadersBasedOnBrand?.leftBrand
          ? props.rxHeadersBasedOnBrand?.leftBrand?.MonoVisionTypes?.length > 0
          : false,
      },
    };
    setLeftEyeFormValues(leftEyeFormValues);
    setExpirationDate({
      value: props.formvalues
        ? dayjs(props.formvalues?.description?.expiryDate)
        : "",
      error: false,
      errorText: "",
    });
  };

  React.useEffect(() => {
    window.addEventListener("saveAndApproveRx", handleSubmit);
    window.addEventListener(
      "discardRxApprovalRejectPopupChanges",
      discardRxApprovalRejectPopupChanges
    );
    return () => {
      window.removeEventListener(
        "discardRxApprovalRejectPopupChanges",
        discardRxApprovalRejectPopupChanges
      );
      window.removeEventListener("saveAndApproveRx", handleSubmit);
    };
  }, [leftEyeFormValues, rightEyeFormValues, expirationDate, expiryDateLimit]);

  const resetPrescriptionHeadings = (eye: string) => {
    if (eye === rxEyeConstants.LEFT_EYE) {
      setLeftPrescriptionHeadings((prevPrescriptionHeadings) => {
        prevPrescriptionHeadings.forEach((heading) => {
          heading.options = [];
        });
        return prevPrescriptionHeadings;
      });
    } else if (eye === rxEyeConstants.RIGHT_EYE) {
      setRightPrescriptionHeadings((prevPrescriptionHeadings) => {
        prevPrescriptionHeadings.forEach((heading) => {
          heading.options = [];
        });
        return prevPrescriptionHeadings;
      });
    }
  };

  const handleMoreInfoClick = (
    event: React.MouseEvent<HTMLDivElement>,
    helpText: string,
    displayName: string
  ) => {
    setAnchorEl(event.currentTarget);
    setPopoverData(helpText);
    setPopoverName(displayName);
  };
  const closeMoreInfo = () => {
    setAnchorEl(null);
  };
  React.useEffect(() => {
    if (brandList.length > 0) {
      if (props.formvalues?.leftEye?.BrandId) {
        const leftBrandValue = brandList.filter(
          (item) => item.Id === props.formvalues?.leftEye?.BrandId
        );
        setLeftEyeBrandValue({
          ...leftBrandValue[0],
          error: false,
        });
      }
      if (props.formvalues?.rightEye?.BrandId) {
        const rightBrandValue = brandList.filter(
          (item) => item.Id === props.formvalues?.rightEye?.BrandId
        );
        setRightEyeBrandValue({
          ...rightBrandValue[0],
          error: false,
        });
      }
    }
  }, [
    props.formvalues?.leftEye?.BrandId,
    props.formvalues?.rightEye?.BrandId,
    brandList,
  ]);

  const handleMoreInfoClose = () => {
    setAnchorEl(null);
  };

  const handleBrandChange = (eye: string, value: brandListItemDTO) => {
    getRxRangeBasedOnBrandIdItemNumber("", 0, rxSpClConstants.CL, value?.Id)
      .then((res) => {
        const result = res?.data?.Result;
        if (eye === rxEyeConstants.LEFT_EYE) {
          setRightEyeBrandValue({
            ...rightEyeBrandvalue,
            error: false,
          });
          setLeftEyeBrandValue({
            Code: value.Code,
            Id: value.Id,
            Description: value.Description,
            error: false,
          });
          setImgSrc({
            ...imgSrc,
            leftEye: result?.ImageUrl,
          });
          let newFormValues = { ...leftEyeFormValues };
          setLeftPrescriptionHeadings((prevPrescriptionHeadings) => {
            prevPrescriptionHeadings.forEach((heading) => {
              const propertyName = headingMappings[heading.id];
              heading.options = sortRxOptions(result?.[propertyName]);
              newFormValues = {
                ...newFormValues,
                [propertyName]: {
                  value:
                    heading.options?.length === 1 ? heading.options[0] : "",
                  error: false,
                  errorText: "",
                  required: result?.[propertyName]?.length > 0,
                },
              };
            });
            setLeftEyeFormValues(newFormValues);
            return prevPrescriptionHeadings;
          });
        } else if (eye === rxEyeConstants.RIGHT_EYE) {
          setLeftEyeBrandValue({
            ...leftEyeBrandvalue,
            error: false,
          });
          setImgSrc({
            ...imgSrc,
            rightEye: result?.ImageUrl,
          });
          setRightEyeBrandValue({
            Code: value.Code,
            Id: value.Id,
            Description: value.Description,
            error: false,
          });
          let newFormValues = { ...rightEyeFormValues };
          setRightPrescriptionHeadings((prevPrescriptionHeadings) => {
            prevPrescriptionHeadings.forEach((heading) => {
              const propertyName = headingMappings[heading.id];
              heading.options = sortRxOptions(result?.[propertyName]);
              newFormValues[propertyName] = {
                value: heading.options?.length === 1 ? heading.options[0] : "",
                error: false,
                errorText: "",
                required: result?.[propertyName]?.length > 0,
              };
            });

            return prevPrescriptionHeadings;
          });
          setRightEyeFormValues(newFormValues);
        }
      })
      .catch((err) => {
        showSnackBar &&
          showSnackBar(
            err.response
              ? err.response.data.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
      });
  };

  const handleSelectInputChange = (
    eye: string,
    event: SelectChangeEvent<string | number>,
    itemName: string
  ) => {
    if (eye === rxEyeConstants.LEFT_EYE) {
      setLeftEyeFormValues({
        ...leftEyeFormValues,
        [itemName]: {
          ...leftEyeFormValues[itemName],
          value: event.target.value as string,
          error: false,
          errorText: "",
        },
      });
    } else if (eye === rxEyeConstants.RIGHT_EYE) {
      setRightEyeFormValues({
        ...rightEyeFormValues,
        [itemName]: {
          ...rightEyeFormValues[itemName],
          value: event.target.value as string,
          error: false,
          errorText: "",
        },
      });
    }
  };

  const handleMultiColumnSelectChange = (
    eye: string,
    value: string | number,
    itemName: string
  ) => {
    if (eye === rxEyeConstants.LEFT_EYE) {
      setLeftEyeFormValues({
        ...leftEyeFormValues,
        [itemName]: {
          ...leftEyeFormValues[itemName],
          value: value,
          error: false,
          errorText: "",
        },
      });
    } else if (eye === rxEyeConstants.RIGHT_EYE) {
      setRightEyeFormValues({
        ...rightEyeFormValues,
        [itemName]: {
          ...rightEyeFormValues[itemName],
          value: value,
          error: false,
          errorText: "",
        },
      });
    }
  };
  function handleUploadClick(
    event: React.MouseEvent<HTMLImageElement, MouseEvent>
  ) {
    const fileInputUpload = document.getElementById(
      "fileInputUploadEdit"
    ) as HTMLInputElement;
    fileInputUpload.click();
  }

  const getPatientList = async () => {
    if (props.userType !== USER_TYPE.ASSOCIATE) {
      setIsRxPaperCaptureRequired(true);
      return;
    } else if (props.userType === USER_TYPE.ASSOCIATE) {
      setIsRxPaperCaptureRequired(false);
    }
  };

  React.useEffect(() => {
    getPatientList();
  }, []);

  function handleInputFileChange(
    event: React.ChangeEvent<HTMLInputElement>
  ): void {
    const { files } = event.target;
    if (files && files?.length > 0) {
      handlePrescriptionFile(files[0]);
    }
    event.target.value = "";
  }
  const handleSubmitClick = () => {
    let leftEyeBrandError = false;
    let rightEyeBrandError = false;
    let expirationDateError = false;
    if (!leftEyeBrandvalue?.Id) {
      leftEyeBrandError = true;
    }
    if (!rightEyeBrandvalue?.Id) {
      rightEyeBrandError = true;
    }
    if (!leftEyeBrandvalue?.Id && !rightEyeBrandvalue?.Id) {
      leftEyeBrandError = true;
      rightEyeBrandError = true;
      setLeftEyeBrandValue({
        ...leftEyeBrandvalue,
        error: true,
      });
      setRightEyeBrandValue({
        ...rightEyeBrandvalue,
        error: true,
      });
    }
    if (
      !isValidRxExpiryDate(
        expirationDate.value,
        props.isRxRenewalFlow,
        expiryDateLimit
      )
    ) {
      expirationDateError = true;
      setExpirationDate({
        ...expirationDate,
        error: true,
        errorText: "Please enter valid date",
      });
    }
    const leftEyeFormValuesCopy = { ...leftEyeFormValues };
    const rightEyeFormValuesCopy = { ...rightEyeFormValues };
    let isLeftEyeFormValid = true;
    let isRightEyeFormValid = true;
    Object.keys(leftEyeFormValuesCopy).forEach((key) => {
      if (
        leftEyeFormValuesCopy[key].required &&
        !leftEyeFormValuesCopy[key].value
      ) {
        leftEyeFormValuesCopy[key].error = true;
        leftEyeFormValuesCopy[key].errorText = "Required";
        isLeftEyeFormValid = false;
      }
    });
    Object.keys(rightEyeFormValuesCopy).forEach((key) => {
      if (
        rightEyeFormValuesCopy[key].required &&
        !rightEyeFormValuesCopy[key].value
      ) {
        rightEyeFormValuesCopy[key].error = true;
        rightEyeFormValuesCopy[key].errorText = "Required";
        isRightEyeFormValid = false;
      }
    });
    if (
      (props.uploadImage &&
        paperCaptureId === "" &&
        props.userType &&
        isRxPaperCaptureRequired) ||
      (!props.userType && !guestPaperCaptureId)
    ) {
      setErrorText("Please Upload File");
      return;
    }
    if (
      (!leftEyeBrandError &&
        rightEyeBrandError &&
        isLeftEyeFormValid &&
        !expirationDateError &&
        !props.isOrderFlow) ||
      (!rightEyeBrandError &&
        leftEyeBrandError &&
        isRightEyeFormValid &&
        !expirationDateError &&
        !props.isOrderFlow)
    ) {
      setOpenOneEyeRxConfirmationModal(true);
      if (!leftEyeBrandError && rightEyeBrandError)
        setRightEyeBrandValue({
          ...rightEyeBrandvalue,
          error: false,
        });
      if (!rightEyeBrandError && leftEyeBrandError)
        setLeftEyeBrandValue({
          ...leftEyeBrandvalue,
          error: false,
        });
      return;
    }
    handleSubmit();
  };

  const handleSubmit = () => {
    const leftEyeFormValuesCopy = { ...leftEyeFormValues };
    const rightEyeFormValuesCopy = { ...rightEyeFormValues };
    let expirationDateError = false;
    let leftEyeBrandError = false;
    let rightEyeBrandError = false;
    if (!leftEyeBrandvalue?.Id && rightEyeBrandvalue?.Id) {
      leftEyeBrandError = true;
    }
    if (!rightEyeBrandvalue?.Id && leftEyeBrandvalue?.Id) {
      rightEyeBrandError = true;
    }
    if (!leftEyeBrandvalue?.Id && !rightEyeBrandvalue?.Id) {
      leftEyeBrandError = true;
      rightEyeBrandError = true;
      setLeftEyeBrandValue({
        ...leftEyeBrandvalue,
        error: true,
      });
      setRightEyeBrandValue({
        ...rightEyeBrandvalue,
        error: true,
      });
    }
    if (
      !isValidRxExpiryDate(
        expirationDate.value,
        props.isRxRenewalFlow,
        expiryDateLimit
      )
    ) {
      expirationDateError = true;
      setExpirationDate({
        ...expirationDate,
        error: true,
        errorText: "Please enter valid date",
      });
    }
    let isLeftEyeFormValid = true;
    let isRightEyeFormValid = true;
    Object.keys(leftEyeFormValuesCopy).forEach((key) => {
      if (
        leftEyeFormValuesCopy[key].required &&
        (leftEyeFormValuesCopy[key].value === "" ||
          leftEyeFormValuesCopy[key].value === null)
      ) {
        leftEyeFormValuesCopy[key].error = true;
        leftEyeFormValuesCopy[key].errorText = "Required";
        isLeftEyeFormValid = false;
      }
    });
    Object.keys(rightEyeFormValuesCopy).forEach((key) => {
      if (
        rightEyeFormValuesCopy[key].required &&
        (rightEyeFormValuesCopy[key].value === "" ||
          rightEyeFormValues[key].value === null)
      ) {
        rightEyeFormValuesCopy[key].error = true;
        rightEyeFormValuesCopy[key].errorText = "Required";
        isRightEyeFormValid = false;
      }
    });
    if (!isLeftEyeFormValid || !isRightEyeFormValid) {
      setLeftEyeFormValues(leftEyeFormValuesCopy);
      setRightEyeFormValues(rightEyeFormValuesCopy);
      return;
    }
    const leftEyeFormValuesCopy1 = { ...leftEyeFormValues };
    const rightEyeFormValuesCopy1 = { ...rightEyeFormValues };
    Object.keys(leftEyeFormValuesCopy1).forEach((key) => {
      if (!leftEyeFormValuesCopy1[key].value) {
        delete leftEyeFormValuesCopy1[key];
      }
    });
    Object.keys(rightEyeFormValuesCopy1).forEach((key) => {
      if (!rightEyeFormValuesCopy1[key].value) {
        delete rightEyeFormValuesCopy1[key];
      }
    });
    let payload = {
      Id: props.selectedId,
      IsSpectacleRx: false,
      PatientId: props.patientId,
      PatientPaperCaptureId: paperCaptureId ? paperCaptureId : null,
      CartPrescriptionPaperCaptureId: guestPaperCaptureId,
      CreatedAtStoreId: props?.storeId,
      ExpirationDate: dayjs(expirationDate.value).format(
        DATE_TIME_FORMAT_WITHOUT_TIMEZONE
      ),
      RightEyeEntity: {
        Sphere: rightEyeFormValues.Sphere.value
          ? rightEyeFormValues.Sphere.value
          : null,
        Cylinder: rightEyeFormValues.Cylinder.value
          ? rightEyeFormValues.Cylinder.value
          : null,
        Axis: rightEyeFormValues.Axis.value
          ? rightEyeFormValues.Axis.value
          : null,
        Add:
          rightEyeFormValues.AddPower.value &&
          isNaN(Number(rightEyeFormValues.AddPower.value))
            ? null
            : rightEyeFormValues.AddPower.value,
        AddPowerText:
          rightEyeFormValues.AddPower.value &&
          isNaN(Number(rightEyeFormValues.AddPower.value))
            ? rightEyeFormValues.AddPower.value
            : null,
        MonoVisionType: rightEyeFormValues.MonoVisionTypes.value
          ? rightEyeFormValues.MonoVisionTypes.value
          : null,
        PDown: null,
        Pout: null,
        MonoPd: null,
        Pup: null,
        Pin: null,
        BrandId:
          rightEyeBrandvalue?.Id && rightEyeBrandvalue?.Id !== 0
            ? rightEyeBrandvalue?.Id
            : null,
        BaseCurve: rightEyeFormValues.BaseCurve.value
          ? rightEyeFormValues?.BaseCurve?.value
          : null,
        Diameter: rightEyeFormValues?.Diameter?.value
          ? rightEyeFormValues?.Diameter?.value
          : null,
      },
      LeftEyeEntity: {
        Sphere: leftEyeFormValues.Sphere.value
          ? leftEyeFormValues.Sphere.value
          : null,
        Cylinder: leftEyeFormValues.Cylinder.value
          ? leftEyeFormValues.Cylinder.value
          : null,
        Axis: leftEyeFormValues.Axis.value
          ? leftEyeFormValues.Axis.value
          : null,
        Add:
          leftEyeFormValues.AddPower.value &&
          isNaN(Number(leftEyeFormValues.AddPower.value))
            ? null
            : leftEyeFormValues.AddPower.value,
        AddPowerText:
          leftEyeFormValues.AddPower.value &&
          isNaN(Number(leftEyeFormValues.AddPower.value))
            ? leftEyeFormValues.AddPower.value
            : null,
        MonoVisionType: leftEyeFormValues.MonoVisionTypes.value
          ? leftEyeFormValues.MonoVisionTypes.value
          : null,
        PDown: null,
        Pout: null,
        MonoPd: null,
        Pup: null,
        Pin: null,
        BrandId:
          leftEyeBrandvalue?.Id && leftEyeBrandvalue?.Id !== 0
            ? leftEyeBrandvalue?.Id
            : null,
        BaseCurve: leftEyeFormValues.BaseCurve.value
          ? leftEyeFormValues.BaseCurve.value
          : null,
        Diameter: leftEyeFormValues.Diameter.value
          ? leftEyeFormValues.Diameter.value
          : null,
      },
    };
    if (
      !expirationDateError &&
      !(!props.isOrderFlow && leftEyeBrandError && rightEyeBrandError) &&
      isLeftEyeFormValid &&
      isRightEyeFormValid
    ) {
      props.addPrescription(payload);
    }
  };


  const handleBack = () => {
    if (props.showBoth) {
      props.handleRenewBothBack && props.handleRenewBothBack();
    } else {
      props.backBtnFunction && props.backBtnFunction();
    }
  };
  React.useEffect(() => {
    const code = props.isRxRenewalFlow
      ? "PastExpirationDateLimit"
      : "ExpirationDateLimit";
    getAllConfigurations(code)
      .then((res) => {
        const result = res?.data?.Result;
        setExpiryDateLimit(result);
      })
      .catch((error) => {
        showSnackBar &&
          showSnackBar(
            error.response
              ? error.response.data.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
      });
  }, []);

  return (
    <div className={style.contactRxAddPrescription}>
      <BackdropLoader openLoader={loading} />

      {popoverData && popoverName && anchorEl && (
        <Popover
          open={Boolean(anchorEl)}
          anchorEl={anchorEl}
          onClose={handleMoreInfoClose}
          className={style.moreInfoPopoverContainerContactRx}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "center",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "center",
          }}
          sx={{
            pointerEvents: "none",
          }}
          disableRestoreFocus
        >
          <div className={style.moreInfoPopover} data-testid="popover">
            <div className={style.topTriangle} />
            <div className={style.infoHeader}>
              <Image
                src={crossIcon}
                alt="cross-icon"
                onClick={handleMoreInfoClose}
                width={15}
                height={15}
                style={{ cursor: "pointer" }}
              />
              <p className={style.popoverTitle}>{popoverName}</p>
            </div>
            <span className={style.popoverDescription}>{popoverData}</span>
          </div>
        </Popover>
      )}
      {!props.viewWithPdf && (
        <div className={style.contactAddHeader}>
          <p className={style.headingTitle}>
            {props.headingTitle && props.headingTitle}
          </p>
          {!props.backBtnShow && (
            <div
              onClick={() => props.setModalOpen && props.setModalOpen(false)}
              className={style.closeIcon}
            >
              <IconSVG
                width="12"
                height="12"
                viewBox="0 0 15 15"
                fill="#4d4d4d"
                name="modal_cross"
              />
            </div>
          )}
        </div>
      )}
      {props.backBtnShow ? (
        <div className={style.gap}></div>
      ) : (
        <hr className={style.divider}></hr>
      )}
      <div
        className={style.rxWrapper}
        style={props.backBtnShow ? { maxHeight: "fit-content" } : {}}
      >
        <div className={style.rxTopSection}>
          {
            <div className={style.rxTopSectionItem}>
              <p className={style.rxTopSectionLabel}>Source</p>
              <TextField
                placeholder="Source"
                name="source"
                disabled={true}
                value={topSectionItems.source}
                InputProps={{
                  classes: {
                    root: `${style.inputField} ${style.disabled}`,
                  },
                }}
              />
            </div>
          }
          <div className={style.rxTopSectionItem}>
            <p className={style.rxTopSectionLabel}>Expiration Date *</p>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DesktopDatePicker
                minDate={getMinDateForRxExpiry(
                  props.isRxRenewalFlow,
                  expiryDateLimit
                )}
                
                maxDate={getMaxDateForRxExpiry(
                  props.isRxRenewalFlow,
                  expiryDateLimit
                )}
                value={expirationDate.value}
                onChange={(newValue) => {
                  if (
                    newValue &&
                    !isValidRxExpiryDate(
                      newValue,
                      props.isRxRenewalFlow,
                      expiryDateLimit
                    )
                  ) {
                    setExpirationDate({
                      value: newValue,
                      error: true,
                      errorText: "Please enter valid date",
                    });
                  } else {
                    setExpirationDate({
                      value: newValue,
                      error: false,
                      errorText: "",
                    });
                  }
                }}
                disabled={props.disableAllInputs}
                slotProps={{
                  textField: {
                    fullWidth: true,
                    InputProps: {
                      classes: {
                        root: `${style.inputField} ${
                          props.disableAllInputs ? style.disabled : ""
                        }`,
                        error: expirationDate.error ? style.inputError : "",
                      },
                    },
                    error: !!expirationDate.error,
                    helperText:
                      expirationDate.error && expirationDate.errorText,
                  },
                  popper: {
                    sx: {
                      zIndex: 2003,
                    },
                  },
                }}
              />
            </LocalizationProvider>
          </div>
          {props.userType === USER_TYPE.ASSOCIATE && !props.noEmployeeName && (
            <div className={style.rxTopSectionItem}>
              <p className={style.rxTopSectionLabel}>Employee</p>
              <TextField
                placeholder="Employee"
                name="employee"
                disabled={true}
                value={topSectionItems.employee}
                InputProps={{
                  classes: {
                    root: `${style.inputField} ${style.disabled}`,
                  },
                }}
              />
            </div>
          )}

          {props.userType === USER_TYPE.ASSOCIATE && !props.noDoctorName && (
            <div className={style.rxTopSectionItem}>
              <p className={style.rxTopSectionLabel}>Doctor Name</p>
              <TextField
                placeholder="Doctor Name"
                name="doctorName"
                value={topSectionItems.doctorName}
                disabled={true}
                InputProps={{
                  classes: {
                    root: `${style.inputField} ${style.disabled}`,
                  },
                }}
              />
            </div>
          )}
          {props.userType === USER_TYPE.ASSOCIATE && !props.noDiagnosisCode && (
            <div className={style.rxTopSectionItem}>
              <p className={style.rxTopSectionLabel}>Diagnosis Code</p>
              <TextField
                placeholder="Diagnosis Code"
                name="diagnosisCode"
                className={style.diagnosisCodeTextField}
                disabled={true}
                value={showCommaSeparatedDiagnosisCodes(
                  topSectionItems.diagnosisCode
                )}
                multiline
                InputProps={{
                  classes: {
                    root: `${style.inputField} ${style.disabled}`,
                  },
                }}
              />
            </div>
          )}
        </div>
        {(isFileUploaded || paperCaptureId) &&
          !props.disableAllInputs &&
          !props.viewWithPdf && (
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <input
                type="file"
                id="fileInputUploadEdit"
                style={{ display: "none" }}
                onChange={handleInputFileChange}
                accept=".jpg, .png, .pdf"
              />
              <Tooltip title="Edit File">
                <Image
                  src={EditIcon}
                  alt="edit"
                  onClick={(e) => handleUploadClick(e)}
                  height={26}
                  width={28}
                  style={{ cursor: "pointer" }}
                />
              </Tooltip>
            </div>
          )}
        <div
          className={`${style.contactAddBody} ${
            !props.uploadImage ? style.fullWidth : ""
          }`}
        >
          <div className={style.rxLeftRightEyeSection}>
            <div className={style.rightEyeSection}>
              <div className={style.imageBrandContainer}>
                {imgSrc.rightEye && (
                  <div className={style.imageContainer}>
                    <Image
                      src={imgSrc.rightEye ? imgSrc.rightEye : ""}
                      alt="image"
                      width={100}
                      height={100}
                      style={{ width: "100%", height: "100%" }}
                    />
                  </div>
                )}
                {!imgSrc.rightEye && (
                  <div className={style.imageContainer}>
                    <IconSVG
                      width="100"
                      height="100"
                      viewBox="0 0 136 60"
                      fill="#F9FAFC"
                      name="mountain_medium_icon"
                    />
                  </div>
                )}
                <p className={style.mobileRxEye}>Right Eye (OD)</p>
                <div className={style.brandContainer}>
                  {props.isOrderFlow && (
                    <p className={style.brandName}>
                      {props.rxHeadersBasedOnBrand?.rightBrand?.BrandName}
                    </p>
                  )}
                  {!props.isOrderFlow && (
                    <Autocomplete
                      options={brandList}
                      classes={{
                        root: `${style.autocomplete} ${
                          rightEyeBrandvalue.error && style.autocompleteError
                        }`,
                      }}
                      onChange={(event, newValue) => {
                        if (newValue) {
                          handleBrandChange(rxEyeConstants.RIGHT_EYE, newValue);
                        }
                      }}
                      disabled={props.disableAllInputs || props.isOrderFlow}
                      slotProps={{
                        popper: {
                          sx: {
                            zIndex: 2003,
                          }
                        }
                      }}
                      onInputChange={(event, newInputValue) => {
                        if (!newInputValue) {
                          setRightEyeBrandValue({
                            ...rightEyeBrandvalue,
                            Code: "",
                            Id: 0,
                            Description: "",
                          });
                          resetFormValues(rxEyeConstants.RIGHT_EYE);
                          resetPrescriptionHeadings(rxEyeConstants.RIGHT_EYE);
                          setImgSrc({
                            ...imgSrc,
                            rightEye: "",
                          });
                        }
                        setRightEyeBrandInputValue(newInputValue);
                      }}
                      value={rightEyeBrandvalue ? rightEyeBrandvalue : null}
                      inputValue={RightEyeBrandinputValue}
                      fullWidth
                      renderInput={(params) => (
                        <TextField {...params} placeholder="Brand Name" />
                      )}
                      filterOptions={(options, RightEyeBrandinputValue) => {
                        const inputValue = RightEyeBrandinputValue.inputValue
                          .trim()
                          .toLowerCase();
                        return options.filter((option) =>
                          option?.Description.toLowerCase().includes(inputValue)
                        );
                      }}
                      getOptionLabel={(option: brandListItemDTO) => {
                        return `${option?.Description}`;
                      }}
                    />
                  )}
                </div>
              </div>
              <p className={style.rxEye} style={{ marginTop: "5px" }}>
                Right Eye (OD)
              </p>
              <div className={style.rxContainer}>
                <TableContainer
                  sx={{ overflow: "auto" }}
                  className={style.rxTableContainer}
                >
                  <Table>
                    <TableBody>
                      <TableRow className={style.contactRxTableRowHeading}>
                        {rightPrescriptionHeadings.map((heading, index) => (
                          <TableCell key={index} className={style.tableCell}>
                            <div className={style.tableHeading}>
                              <p className={style.headingTitle}>
                                {heading.name}*
                              </p>
                              <Image
                                src={questionIcon}
                                alt="info"
                                width={16}
                                height={16}
                                onMouseEnter={(e) =>
                                  handleMoreInfoClick(
                                    e,
                                    heading?.helpingText,
                                    heading?.name
                                  )
                                }
                                onMouseLeave={closeMoreInfo}
                                className={style.qMark}
                                addprescription-popover-data="sphere"
                                data-testid={`popover-${heading.name}`}
                              />
                            </div>
                          </TableCell>
                        ))}
                      </TableRow>
                      <TableRow
                        sx={{ border: "none" }}
                        className={style.contactRxTableRow}
                      >
                        {rightPrescriptionHeadings.map((heading, index) => (
                          <TableCell key={index} className={style.tableWidth}>
                            <div className={style.mobileHeading}>
                              <p className={style.headingTitle}>
                                {heading.name}*
                              </p>
                              <Image
                                src={questionIcon}
                                alt="info"
                                width={16}
                                height={16}
                                onMouseEnter={(e) =>
                                  handleMoreInfoClick(
                                    e,
                                    heading?.helpingText,
                                    heading?.name
                                  )
                                }
                                onMouseLeave={closeMoreInfo}
                                className={style.qMark}
                                addprescription-popover-data="sphere"
                                data-testid={`popover-${heading.name}`}
                              />
                            </div>
                            {heading.inputType ===
                              rxInputTypeConstants.SELECT_INPUT && (
                              <SelectInput
                                options={heading?.options.map((item: any) => {
                                  return {
                                    label:
                                      heading.id ===
                                        rxHeadingNameConstants.BASE_CURVE ||
                                      heading.id ===
                                        rxHeadingNameConstants.DIAMETER
                                        ? item?.toFixed(2)
                                        : item,
                                    value: item,
                                  };
                                })}
                                className={style.selectInput}
                                value={
                                  heading.id === "AddPower"
                                    ? getAddPowerValue(
                                        rightEyeFormValues[heading.id]?.value,
                                        heading.options
                                      )
                                    : rightEyeFormValues[heading.id]?.value
                                }
                                onChange={(value) => {
                                  handleSelectInputChange(
                                    rxEyeConstants.RIGHT_EYE,
                                    value,
                                    heading.id
                                  );
                                }}
                                error={!!rightEyeFormValues[heading.id]?.error}
                                placeholder="Select"
                                disabled={
                                  heading.options.length <= 1 ||
                                  props.disableAllInputs
                                }
                              />
                            )}
                            {heading.inputType ===
                              rxInputTypeConstants.MULTI_COLUMN_SELECT_INPUT && (
                              <MultiColumnDropdown
                                leftOptions={
                                  heading?.options
                                    ? heading?.options
                                        .filter(
                                          (option: any) => Number(option) < 0.0
                                        )
                                        .reverse()
                                    : []
                                }
                                rightOptions={
                                  heading?.options
                                    ? heading?.options.filter(
                                        (option: any) => Number(option) > 0.0
                                      )
                                    : []
                                }
                                containsZero={
                                  heading?.options?.includes(0) ? true : false
                                }
                                value={rightEyeFormValues[heading.id].value}
                                onChange={(value) => {
                                  handleMultiColumnSelectChange(
                                    rxEyeConstants.RIGHT_EYE,
                                    value,
                                    heading.id
                                  );
                                }}
                                error={!!rightEyeFormValues[heading.id].error}
                                disabled={
                                  heading.options.length <= 1 ||
                                  (props.disableAllInputs ? true : false)
                                }
                              />
                            )}
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
              </div>
            </div>
            <div className={style.leftEyeSection}>
              <div className={style.imageBrandContainer}>
                {imgSrc.leftEye && (
                  <div className={style.imageContainer}>
                    <Image
                      src={imgSrc.leftEye ? imgSrc.leftEye : ""}
                      alt="image"
                      width={100}
                      height={100}
                      style={{ width: "100%", height: "100%" }}
                    />
                  </div>
                )}
                {!imgSrc.leftEye && (
                  <div className={style.imageContainer}>
                    <IconSVG
                      width="100"
                      height="100"
                      viewBox="0 0 136 60"
                      fill="#F9FAFC"
                      name="mountain_medium_icon"
                    />
                  </div>
                )}
                <p className={style.mobileRxEye}>Left Eye (OS)</p>
                <div className={style.brandContainer}>
                  {props.isOrderFlow && (
                    <p className={style.brandName}>
                      {props.rxHeadersBasedOnBrand?.leftBrand?.BrandName}
                    </p>
                  )}
                  {!props.isOrderFlow && (
                    <Autocomplete
                      options={brandList}
                      classes={{
                        root: `${style.autocomplete} ${
                          leftEyeBrandvalue.error && style.autocompleteError
                        }`,
                      }}
                      fullWidth
                      value={leftEyeBrandvalue ? leftEyeBrandvalue : null}
                      renderInput={(params) => (
                        <TextField {...params} placeholder="Brand Name" />
                      )}
                      slotProps={{
                        popper: {
                          sx: {
                            zIndex: 2003,
                          }
                        }
                      }}
                      onChange={(event, newValue) => {
                        if (newValue) {
                          handleBrandChange(rxEyeConstants.LEFT_EYE, newValue);
                        }
                      }}
                      inputValue={LeftEyeBrandinputValue}
                      onInputChange={(event, newInputValue) => {
                        if (!newInputValue) {
                          setLeftEyeBrandValue({
                            ...leftEyeBrandvalue,
                            Code: "",
                            Id: 0,
                            Description: "",
                          });
                          resetFormValues(rxEyeConstants.LEFT_EYE);
                          resetPrescriptionHeadings(rxEyeConstants.LEFT_EYE);
                          setImgSrc({
                            ...imgSrc,
                            leftEye: "",
                          });
                        }
                        setLeftEyeBrandInputValue(newInputValue);
                      }}
                      filterOptions={(options, LeftEyeBrandinputValue) => {
                        const inputValue = LeftEyeBrandinputValue.inputValue
                          .trim()
                          .toLowerCase();
                        return options.filter((option) =>
                          option?.Description.toLowerCase().includes(inputValue)
                        );
                      }}
                      disabled={props.disableAllInputs || props.isOrderFlow}
                      getOptionLabel={(option: brandListItemDTO) => {
                        return `${option?.Description}`;
                      }}
                    />
                  )}
                </div>
              </div>
              <p className={style.rxEye} style={{ marginTop: "5px" }}>
                Left Eye (OS)
              </p>
              <div className={style.rxContainer}>
                <TableContainer
                  sx={{ overflow: "auto" }}
                  className={style.rxTableContainer}
                >
                  <Table>
                    <TableBody>
                      <TableRow className={style.contactRxTableRowHeading}>
                        {leftPrescriptionHeadings.map((heading, index) => (
                          <TableCell key={index} className={style.tableCell}>
                            <div className={style.tableHeading}>
                              <p className={style.headingTitle}>
                                {heading.name}*
                              </p>
                              <Image
                                src={questionIcon}
                                alt="info"
                                width={16}
                                height={16}
                                onMouseEnter={(e) =>
                                  handleMoreInfoClick(
                                    e,
                                    heading?.helpingText,
                                    heading?.name
                                  )
                                }
                                onMouseLeave={closeMoreInfo}
                                className={style.qMark}
                                addprescription-popover-data="sphere"
                                data-testid={`popover-${heading.name}`}
                              />
                            </div>
                          </TableCell>
                        ))}
                      </TableRow>
                      <TableRow
                        sx={{ border: "none" }}
                        className={style.contactRxTableRow}
                      >
                        {leftPrescriptionHeadings.map((heading, index) => (
                          <TableCell key={index} className={style.tableWidth}>
                            <div className={style.mobileHeading}>
                              <p className={style.headingTitle}>
                                {heading.name}*
                              </p>
                              <Image
                                src={questionIcon}
                                alt="info"
                                width={16}
                                height={16}
                                onMouseEnter={(e) =>
                                  handleMoreInfoClick(
                                    e,
                                    heading?.helpingText,
                                    heading?.name
                                  )
                                }
                                onMouseLeave={closeMoreInfo}
                                className={style.qMark}
                                addprescription-popover-data="sphere"
                                data-testid={`popover-${heading.name}`}
                              />
                            </div>
                            {heading.inputType ===
                              rxInputTypeConstants.SELECT_INPUT && (
                              <SelectInput
                                className={style.selectInput}
                                options={heading?.options.map((item: any) => {
                                  return {
                                    label:
                                      heading.id ===
                                        rxHeadingNameConstants.BASE_CURVE ||
                                      heading.id ===
                                        rxHeadingNameConstants.DIAMETER
                                        ? item?.toFixed(2)
                                        : item,
                                    value: item,
                                  };
                                })}
                                error={!!leftEyeFormValues[heading.id]?.error}
                                value={
                                  heading.id === "AddPower"
                                    ? getAddPowerValue(
                                        leftEyeFormValues[heading.id]?.value,
                                        heading.options
                                      )
                                    : leftEyeFormValues[heading.id]?.value
                                }
                                onChange={(value) => {
                                  handleSelectInputChange(
                                    rxEyeConstants.LEFT_EYE,
                                    value,
                                    heading.id
                                  );
                                }}
                                placeholder="Select"
                                disabled={
                                  heading.options.length <= 1 ||
                                  props.disableAllInputs
                                }
                              />
                            )}
                            {heading.inputType ===
                              rxInputTypeConstants.MULTI_COLUMN_SELECT_INPUT && (
                              <MultiColumnDropdown
                                leftOptions={
                                  heading?.options
                                    ? heading?.options
                                        .filter(
                                          (option: any) => Number(option) < 0.0
                                        )
                                        .reverse()
                                    : []
                                }
                                rightOptions={
                                  heading?.options
                                    ? heading?.options.filter(
                                        (option: any) => Number(option) > 0.0
                                      )
                                    : []
                                }
                                containsZero={
                                  heading?.options?.includes(0) ? true : false
                                }
                                value={leftEyeFormValues[heading.id].value}
                                error={!!leftEyeFormValues[heading.id].error}
                                onChange={(value) => {
                                  handleMultiColumnSelectChange(
                                    rxEyeConstants.LEFT_EYE,
                                    value,
                                    heading.id
                                  );
                                }}
                                disabled={
                                  heading.options.length <= 1 ||
                                  props.disableAllInputs
                                    ? true
                                    : false
                                }
                              />
                            )}
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
              </div>
            </div>
          </div>
          {props.uploadImage && (
            <div className={style.rxUploadSection}>
              {!isFileUploaded && !paperCaptureId && (
                <UploadFile
                  maxFileSize={props.userType ? "5Mb" : "1Mb"}
                  acceptFiles=".jpg, .png, .pdf"
                  dragNDropText="prescription"
                  handleFile={handlePrescriptionFile}
                  isFileUploaded={isFileUploaded}
                  errorProp={errorText}
                />
              )}
              {(isFileUploaded || paperCaptureId) && (
                <PdfImagePreview
                  srcUrl={fileSrcUrl}
                  isPdf={rxFileType === "pdf"}
                  isImage={rxFileType === "image"}
                />
              )}
              {!props.disableAllInputs &&
                (props.userType !== USER_TYPE.ASSOCIATE ||
                  (props.userType === USER_TYPE.ASSOCIATE &&
                    (!isCDC || isAgent))) &&
                (props.backBtnShow ? (
                  <div className={style.btnContainer}>
                    <div>
                      <Button className={style.backButton} onClick={handleBack}>
                        Back
                      </Button>
                    </div>
                    <span className={style.saveBtnContainer}>
                      <Button
                        className={style.saveButton}
                        onClick={() => handleSubmitClick()}
                      >
                        {props.buttonText ? props.buttonText : "Save"}
                      </Button>
                    </span>
                  </div>
                ) : (
                  <Button
                    className={style.saveButton}
                    onClick={() => handleSubmitClick()}
                  >
                    {props.buttonText ? props.buttonText : "Save"}
                  </Button>
                ))}
            </div>
          )}
        </div>
        {!props.uploadImage &&
          !props.disableAllInputs &&
          (props.userType !== USER_TYPE.ASSOCIATE ||
            (props.userType === USER_TYPE.ASSOCIATE &&
              (!isCDC || isAgent))) && (
            <div className={`${style.rxUploadSection}`}>
              {props.backBtnShow && (
                <Button className={style.backButton} onClick={handleBack}>
                  Back
                </Button>
              )}
              {!props.doNotShowButton && <span className={style.saveBtnContainer}>
                {" "}
                <Button
                  className={style.updateButton}
                  onClick={() => handleSubmit()}
                >
                  {props.formvalues
                    ? "Update"
                    : props.buttonText
                    ? props.buttonText
                    : "Save"}
                </Button>
              </span>}
            </div>
          )}
      </div>
      {openOneEyeRxConfirmationModal && (
        <ConfirmationModal
          content="You have only entered prescription for one eye, would you like to continue?"
          open={openOneEyeRxConfirmationModal}
          handleClose={() => {
            setOpenOneEyeRxConfirmationModal(false);
          }}
          performAction={handleSubmit}
          Id={0}
          btnOneText="NO"
          btnTwoText="YES"
        />
      )}
    </div>
  );
};

export default ContactRxPrescription;
