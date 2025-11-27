import * as React from "react";
import style from "./AddNewRxPrescriptionModal.module.scss";
import {
  Button,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Popover,
  Box,
  SelectChangeEvent,
  AlertColor,
  Skeleton,
  Tooltip,
} from "@mui/material";
import dynamic from "next/dynamic";
import Image from "next/image";
import questionIcon from "../../../../../assets/Images/icons/questionmark.svg";
import crossIcon from "../../../../../assets/Images/icons/crossIcon.svg";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { UploadFileDTO } from "@root/host/src/types/UploadFile.types";
import Input from "@/components/common/input";
import SelectInput from "@/components/common/selectinput";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import DateInput from "@/components/common/dateinput";
import {
  AddNewRxFormValuesDTO,
  AddNewRxPrescriptionFormDTO,
  AddNewRxPrescriptionModalPropsDTO,
  DiagnosisCodesDTO,
  EyeFormValuesDTO,
  descriptionFormValuesDTO,
} from "@/types/Patient.types";
import dayjs, { Dayjs } from "dayjs";
import MultiColumnDropdown from "@/components/common/dropdown/dropdown";
import {
  AddRxPaperCapture,
  saveGuestRxPaperCapture,
} from "@/service/myAccountProfile.service";
import {
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { DATE_TIME_FORMAT_WITHOUT_TIMEZONE } from "@/constants/patientDemographics.constants";
import {
  AddPatientRxPaperCapture,
} from "@/service/rx.servics";
import { useAppSelector } from "@root/host/src/store/useStore";
import AddGTMEvent from "@root/host/src/utils/gtmEvent";
import { GA_TAG_EVENTS } from "@root/host/src/constants/google-analytics.constants";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import PdfImagePreview from "@/components/common/pdfImagePreview";
import EditIcon from "@root/assets/Images/icons/editIcon.svg";
import {
  getMaxDateForRxExpiry,
  getMinDateForRxExpiry,
  isValidRxExpiryDate,
  getBase64FromFile,
  isRxFileValid,
} from "@/utils/rx.utils";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { getAllConfigurations } from "@root/host/src/service/common.service";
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

const AddNewRxPrescriptionModal = (
  props: AddNewRxPrescriptionModalPropsDTO
) => {
  const isAgent = useAppSelector((state) => state.cdcView.data.isAgent);
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const { showSnackBar = props?.showSnackBar } = useSnackBar();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const [isFileUploaded, setIsFileUploaded] = React.useState<boolean>(
    props.pdfSrc ? true : false
  );
  const [expiryDateLimit, setExpiryDateLimit] = React.useState<number>(0);
  const loading = useAxiosLoader();
  const [guestPaperCaptureId, setGuestPaperCaptureId] =
    React.useState<string>(props.guestPaperCaptureId || "");
  const [fileSrcUrl, setFileSrcUrl] = React.useState<string>(
    props.pdfSrc || ""
  );
  const [isRxPaperCaptureRequired, setIsRxPaperCaptureRequired] =
    React.useState<boolean>(true);
  const [type, setType] = React.useState<string>(
    props.type ? props.type : "eyeglass"
  );
  const [file, setFile] = React.useState<File | null>(null);
  const [rxFileType, setRxFileType] = React.useState<string>(
    props.isPdfFile ? "pdf" : "image"
  );
  const [anchorEl, setAnchorEl] = React.useState<HTMLDivElement | null>(null);
  const [PrismInOutRight, setPrismInOutRight] = React.useState<string>(
    props.formValues?.rightEye?.PrismInOut?.In &&
      props.formValues?.rightEye?.PrismInOut?.In !== "0.00"
      ? "In"
      : props.formValues?.rightEye?.PrismInOut?.Out &&
        props.formValues?.rightEye?.PrismInOut?.Out !== "0.00"
      ? "Out"
      : ""
  );
  const [PrismInOutLeft, setPrismInOutLeft] = React.useState<string>(
    props.formValues?.leftEye?.PrismInOut?.In &&
      props.formValues?.leftEye?.PrismInOut?.In !== "0.00"
      ? "In"
      : props.formValues?.leftEye?.PrismInOut?.Out &&
        props.formValues?.leftEye?.PrismInOut?.Out !== "0.00"
      ? "Out"
      : ""
  );
  const [PrismUpDownRight, setPrismUpDownRight] = React.useState<string>(
    props.formValues?.rightEye?.PrismUpDown?.Up &&
      props.formValues?.rightEye?.PrismUpDown?.Up !== "0.00"
      ? "Up"
      : props.formValues?.rightEye?.PrismUpDown?.Down &&
        props.formValues?.rightEye?.PrismUpDown?.Down !== "0.00"
      ? "Down"
      : ""
  );
  const [PrismUpDownLeft, setPrismUpDownLeft] = React.useState<string>(
    props.formValues?.leftEye?.PrismUpDown?.Up &&
      props.formValues?.leftEye?.PrismUpDown?.Up !== "0.00"
      ? "Up"
      : props.formValues?.leftEye?.PrismUpDown?.Down &&
        props.formValues?.leftEye?.PrismUpDown?.Down !== "0.00"
      ? "Down"
      : ""
  );
  const [popoverData, setPopoverData] = React.useState<string>("");
  const [popoverName, setPopoverName] = React.useState<string>("");
  const [paperCaptureId, setPaperCaptureId] = React.useState<string>(
    !props.patientPaperCaptureId ? "" : props.patientPaperCaptureId?.toString()
  );
  const [errorText, setErrorText] = React.useState<string>("");
  const [openOneEyeRxConfirmationModal, setOpenOneEyeRxConfirmationModal] =
    React.useState(false);
  const [expirationDate, setExpirationDate] = React.useState<{
    value: Dayjs | string;
    error: boolean;
    errorText: string;
  }>({
    value: props.formValues?.description
      ? dayjs(props.formValues?.description?.expiryDate)
      : "",
    error: false,
    errorText: "",
  });
  const [prescriptionHeaders, setPrescriptionHeaders] = React.useState(
    props.prescriptionHeaders
  );

  const leftEyeFormValues = prescriptionHeaders?.reduce((acc, header) => {
    if (header.name === "PrismInOut") {
      return {
        ...acc,
        [header.name]: {
          value: props.formValues
            ? props.formValues.leftEye[header.name]?.In ||
              props.formValues.leftEye[header.name]?.Out
            : header?.default,
          error: false,
        },
      };
    } else if (header.name === "PrismUpDown") {
      return {
        ...acc,
        [header.name]: {
          value: props.formValues
            ? props.formValues.leftEye[header.name]?.Up ||
              props.formValues.leftEye[header.name]?.Down
            : header?.default,
          error: false,
        },
      };
    } else {
      return {
        ...acc,
        [header.name]: {
          value: props.formValues
            ? props.formValues.leftEye[header.name]
            : header?.default,
          error: false,
        },
      };
    }
  }, {});
  const rightEyeFormValues = prescriptionHeaders?.reduce((acc, header) => {
    if (header.name === "PrismInOut") {
      return {
        ...acc,
        [header.name]: {
          value: props.formValues
            ? props.formValues.rightEye[header.name]?.In ||
              props.formValues.rightEye[header.name]?.Out
            : header?.default,
          error: false,
        },
      };
    } else if (header.name === "PrismUpDown") {
      return {
        ...acc,
        [header.name]: {
          value: props.formValues
            ? props.formValues.rightEye[header.name]?.Up ||
              props.formValues.rightEye[header.name]?.Down
            : header?.default,
          error: false,
        },
      };
    } else {
      return {
        ...acc,
        [header.name]: {
          value: props.formValues
            ? props.formValues.rightEye[header.name]
            : header?.default,
          error: false,
        },
      };
    }
  }, {});

  const spectacleDescriptionFormValues = {
    source: {
      value: props.formValues?.description
        ? props.formValues?.description?.sourceType
        : "Outside",
      error: false,
    },
    expirationDate: {
      value: props.formValues?.description
        ? dayjs(props.formValues?.description?.expiryDate)
        : "",
      error: false,
    },
    diognosisCode: {
      value: props.formValues?.description
        ? props.formValues?.description?.diagnosisCode
        : [],
      error: false,
    },
    employee: {
      value: props.formValues?.description
        ? props.formValues?.description?.employeeName
        : (typeof window !== "undefined" &&
            JSON.parse(localStorage.getItem("empUserName") as string)) ||
          "",
      error: false,
    },
    doctorName: {
      value: props.formValues?.description
        ? props.formValues?.description?.doctorName
        : "",
      error: false,
    },
  };
  React.useEffect(() => {
    if (paperCaptureId != "") {
      setErrorText("");
    }
  }, [paperCaptureId]);
  const getPlaceholder = (name: string, eye: string) => {
    let placeholder = "Select";
    if (props.formValues) {
      placeholder =
        props.formValues[eye][name] && props.formValues[eye][name].value
          ? "Select"
          : "Select";
    }
    return placeholder;
  };

  const [formValues, setFormValues] =
    React.useState<AddNewRxPrescriptionFormDTO>({
      description: { ...spectacleDescriptionFormValues },
      leftEye: { ...leftEyeFormValues },
      rightEye: { ...rightEyeFormValues },
    });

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

  const handleMoreInfoClose = () => {
    setAnchorEl(null);
  };

  async function handlePrescriptionFile(file: File) {
    setIsFileUploaded(false);
    setPaperCaptureId("");
    setFileSrcUrl("");
    setGuestPaperCaptureId("");
    if (file) {
      const isValid = isRxFileValid(file, props.userType);
      const base64String = await getBase64FromFile(file);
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
        storeId: string | number | null;
        eventId?: number;
      } = {
        patientId: props.patientId,
        storeId: props.storeId || getDefaultStoreIdFromLocalStorage(),
      };
      if (props.eventId) {
        data["eventId"] = props.eventId;
      }
      formData.append("file", file as File);
      formData.append("data", JSON.stringify(data));
      if (props.userType === USER_TYPE.PATIENT && props.patientId) {
        const token = props.fetchRecaptchaToken
          ? await props.fetchRecaptchaToken("Add_rx_file")
          : await fetchRecaptchaToken("Add_rx_file");
        AddRxPaperCapture(formData, token as string)
          .then((res) => {
            const result = res?.data?.Result;
            setPaperCaptureId(result);
            setIsFileUploaded(true);
            if (file.name.split(".").pop()?.toLowerCase() === "pdf") {
              setRxFileType("pdf");
              setFileSrcUrl(base64String);
            } else {
              setRxFileType("image");
              setFileSrcUrl(base64String);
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

  const setErrorForAddPower = () => {
    if (props.isAddPresFromCart) {
      if (
        Object.values(formValues.leftEye).every(
          (key: AddNewRxFormValuesDTO) => key.value === "" || key.value === null
        ) &&
        Object.values(formValues.rightEye).every(
          (key: AddNewRxFormValuesDTO) => key.value === "" || key.value === null
        )
      ) {
        return false;
      } else if (
        formValues.rightEye.Add.value !== "" ||
        formValues.leftEye.Add.value !== ""
      ) {
        return false;
      } else {
        return true;
      }
    } else {
      return false;
    }
  };

  function setError<T extends Record<string, AddNewRxFormValuesDTO>>(
    formValues: T
  ): T {
    const formFields = Object.keys(formValues);
    let newFormValueFields = { ...formValues };
    for (let index = 0; index < formFields.length; index++) {
      const currentField = formFields[index];
      const currentValue =
        formValues[currentField as keyof typeof formValues].value;
      if (!currentValue) {
        if (
          currentField === "Axis" &&
          (formValues["Cylinder"].value === "0.00" ||
            !formValues["Cylinder"].value)
        ) {
          newFormValueFields = {
            ...newFormValueFields,
            [currentField]: {
              ...newFormValueFields[currentField as keyof typeof formValues],
              error: false,
            },
          };
          continue;
        }
        if (
          currentField === "Cylinder" ||
          (currentField === "Add" && !setErrorForAddPower()) ||
          currentField === "MonoPd" ||
          currentField === "Sphere" ||
          currentField === "PrismInOut" ||
          currentField === "PrismUpDown"
        ) {
          newFormValueFields = {
            ...newFormValueFields,
            [currentField]: {
              ...newFormValueFields[currentField as keyof typeof formValues],
              error: false,
            },
          };
          continue;
        }
        newFormValueFields = {
          ...newFormValueFields,
          [currentField]: {
            ...newFormValueFields[currentField as keyof typeof formValues],
            error: true,
          },
        };
      } else {
        newFormValueFields = {
          ...newFormValueFields,
          [currentField]: {
            ...newFormValueFields[currentField as keyof typeof formValues],
            error: false,
          },
        };
      }
    }
    return newFormValueFields;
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

  const getPayloadForAddPrescription = () => {
    return {
      Id: props.selectedId,
      IsSpectacleRx:
        type === "eyeglass" || type === "patientEyeglass" ? true : false,
      PatientId: props.patientId,
      PatientPaperCaptureId: paperCaptureId ? paperCaptureId : null,
      CreatedAtStoreId: props?.storeId,
      CartPrescriptionPaperCaptureId: guestPaperCaptureId,
      ExpirationDate: props.showDescription
        ? dayjs(formValues?.description?.expirationDate.value).format(
            DATE_TIME_FORMAT_WITHOUT_TIMEZONE
          )
        : dayjs(expirationDate?.value).format(
            DATE_TIME_FORMAT_WITHOUT_TIMEZONE
          ),
      RightEyeEntity: {
        Sphere: formValues.rightEye["Sphere"].value,
        Cylinder: formValues.rightEye["Cylinder"].value,
        Axis: formValues.rightEye["Axis"].value
          ? formValues.rightEye["Axis"].value
          : "0",
        Add: formValues.rightEye["Add"].value,
        PDown:
          PrismUpDownRight === "Down"
            ? formValues.rightEye["PrismUpDown"]?.value
            : null,
        Pout:
          PrismInOutRight === "Out"
            ? formValues.rightEye["PrismInOut"]?.value
            : null,
        MonoPd: formValues.rightEye["MonoPd"]?.value
          ? formValues.rightEye["MonoPd"].value
          : null,
        Pup:
          PrismUpDownRight === "Up"
            ? formValues.rightEye["PrismUpDown"]?.value
            : null,
        Pin:
          PrismInOutRight === "In"
            ? formValues.rightEye["PrismInOut"]?.value
            : null,
        BrandId: null,
        BaseCurve: null,
        Diameter: null,
      },
      LeftEyeEntity: {
        Sphere: formValues.leftEye["Sphere"].value,
        Cylinder: formValues.leftEye["Cylinder"].value,
        Axis: formValues.leftEye["Axis"].value
          ? formValues.leftEye["Axis"].value
          : "0",
        Add: formValues.leftEye["Add"].value,
        Pup:
          PrismUpDownLeft === "Up"
            ? formValues.leftEye["PrismUpDown"]?.value
            : null,
        Pin:
          PrismInOutLeft === "In"
            ? formValues.leftEye["PrismInOut"]?.value
            : null,
        PDown:
          PrismUpDownLeft === "Down"
            ? formValues.leftEye["PrismUpDown"]?.value
            : null,
        Pout:
          PrismInOutLeft === "Out"
            ? formValues.leftEye["PrismInOut"]?.value
            : null,
        MonoPd: formValues.leftEye["MonoPd"]?.value
          ? formValues.leftEye["MonoPd"].value
          : null,
        BrandId: null,
        BaseCurve: null,
        Diameter: null,
      },
    };
  };

  const handleSubmit = () => {
    const payload = getPayloadForAddPrescription();
    AddGTMEvent({
      event: GA_TAG_EVENTS.ADD_PRESCRIPTION_STEP,
    });
    props.addPrescription && props.addPrescription(payload);
  };

  function handleUploadClick(
    event: React.MouseEvent<HTMLImageElement, MouseEvent>
  ) {
    const fileInputUpload = document.getElementById(
      "fileInputUploadEdit"
    ) as HTMLInputElement;
    fileInputUpload.click();
  }

  function handleInputFileChange(
    event: React.ChangeEvent<HTMLInputElement>
  ): void {
    const { files } = event.target;
    if (files && files?.length > 0) {
      handlePrescriptionFile(files[0]);
    }
    event.target.value = "";
  }
  const handleSubmitClick = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newLeftEyeFormValues = setError<EyeFormValuesDTO>(formValues.leftEye);
    const newRightEyeFormValues = setError<EyeFormValuesDTO>(
      formValues.rightEye
    );
    const newDescriptionFormValues = setError<descriptionFormValuesDTO>(
      formValues.description
    );
    const newFormValues = {
      description: { ...newDescriptionFormValues },
      leftEye: { ...newLeftEyeFormValues },
      rightEye: { ...newRightEyeFormValues },
    };
    setFormValues({ ...newFormValues });

    const emptyLeftEyePrescription = Object.values(newFormValues.leftEye).every(
      (key: AddNewRxFormValuesDTO) => key.value === "" || key.value === null
    );
    const emptyRightEyePrescription = Object.values(
      newFormValues.rightEye
    ).every(
      (key: AddNewRxFormValuesDTO) => key.value === "" || key.value === null
    );
    const oneEyePrescription =
      (emptyLeftEyePrescription && !emptyRightEyePrescription) ||
      (!emptyLeftEyePrescription && emptyRightEyePrescription);

    if (
      (paperCaptureId === "" && isRxPaperCaptureRequired) ||
      (!props.userType && !guestPaperCaptureId)
    ) {
      setErrorText("Please Upload File");
    }
    if (
      expirationDate &&
      !isValidRxExpiryDate(
        expirationDate.value as Dayjs | string,
        props.isRxRenewalFlow,
        expiryDateLimit
      )
    ) {
      setExpirationDate({
        ...expirationDate,
        error: true,
        errorText: "Invalid Date",
      });
    }
    if (
      newFormValues &&
      !isValidRxExpiryDate(
        newFormValues.description.expirationDate.value as Dayjs | string,
        props.isRxRenewalFlow,
        expiryDateLimit
      )
    ) {
      newFormValues.description.expirationDate.error = true;
      setFormValues({
        ...newFormValues,
        description: {
          ...newFormValues.description,
          expirationDate: {
            ...newFormValues.description.expirationDate,
            error: true,
          },
        },
      });
    }

    const expirationDateError = !isValidRxExpiryDate(
      expirationDate.value as Dayjs | string,
      props.isRxRenewalFlow,
      expiryDateLimit
    )
      ? true
      : false;

    let addPowerError = false;
    const emptySphereAddAxisMonoCylinderPrismError =
      Object.values(newFormValues.leftEye).every(
        (key: AddNewRxFormValuesDTO) => key.value === "" || key.value === null
      ) &&
      Object.values(newFormValues.rightEye).every(
        (key: AddNewRxFormValuesDTO) => key.value === "" || key.value === null
      );

    const cylinderAxisConditionalError =
      (newFormValues.leftEye.Cylinder.value &&
        newFormValues.leftEye.Cylinder.value !== "0.00" &&
        !newFormValues.leftEye.Axis.value) ||
      (newFormValues.rightEye.Cylinder.value &&
        newFormValues.rightEye.Cylinder.value !== "0.00" &&
        !newFormValues.rightEye.Axis.value)
        ? true
        : false;
    const PrismInOutConditionalError =
      !(
        type === "contact" ||
        type === "patientContactRx" ||
        type === "eyeglass"
      ) &&
      ((newFormValues.leftEye?.PrismInOut?.value &&
        newFormValues.leftEye?.PrismInOut?.value !== "0.00" &&
        !PrismInOutLeft) ||
        (newFormValues.leftEye?.PrismUpDown?.value &&
          newFormValues.leftEye.PrismUpDown?.value !== "0.00" &&
          !PrismUpDownLeft) ||
        (newFormValues.rightEye?.PrismInOut?.value &&
          newFormValues.rightEye?.PrismInOut?.value !== "0.00" &&
          !PrismInOutRight) ||
        (newFormValues.rightEye?.PrismUpDown?.value &&
          newFormValues.rightEye?.PrismUpDown?.value !== "0.00" &&
          !PrismUpDownRight))
        ? true
        : false;

    const expiryDateError =
      (!props.showDescription && expirationDateError && props.userType) ||
      (props.showDescription && newFormValues.description.expirationDate.error);

    const error =
      emptySphereAddAxisMonoCylinderPrismError ||
      cylinderAxisConditionalError ||
      PrismInOutConditionalError ||
      expiryDateError ||
      (!props.userType && !guestPaperCaptureId) ||
      (props.userType &&
        props.uploadImage &&
        paperCaptureId === "" &&
        isRxPaperCaptureRequired) ||
      addPowerError;
    if (emptySphereAddAxisMonoCylinderPrismError) {
      showSnackBar &&
        showSnackBar(
          "Please enter atleast one value in the prescription",
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
    } else if (
      props.isAddPresFromCart &&
      newFormValues.rightEye.Add.value === "" &&
      newFormValues.leftEye.Add.value === ""
    ) {
      addPowerError = true;
      showSnackBar &&
        showSnackBar(
          "AddPower is required for at least one eye. Please ensure that AddPower is provided for either the left or right eye before saving the prescription.",
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
    } else if (
      oneEyePrescription &&
      !error &&
      (!(paperCaptureId && isRxPaperCaptureRequired) ||
        !(!props.userType && guestPaperCaptureId))
    ) {
      setOpenOneEyeRxConfirmationModal(true);
      return;
    }
    
    if (!error && props.addPrescription) {
      const payload = getPayloadForAddPrescription();
      AddGTMEvent({
        event: GA_TAG_EVENTS.ADD_PRESCRIPTION_STEP,
      });
      props.addPrescription(payload);
    }
  };

  function handleChange(
    e:
      | React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
      | SelectChangeEvent<string | number>,
    name: string,
    eye: string
  ): void {
    const { value } = e.target;
    if (name === "PrismInOut" && eye === "leftEye" && value === "0.00") {
      setPrismInOutLeft("");
    }
    if (name === "PrismInOut" && eye === "rightEye" && value === "0.00") {
      setPrismInOutRight("");
    }
    if (name === "PrismUpDown" && eye === "leftEye" && value === "0.00") {
      setPrismUpDownLeft("");
    }
    if (name === "PrismUpDown" && eye === "rightEye" && value === "0.00") {
      setPrismUpDownRight("");
    }

    if (props.isAddPresFromCart && name === "Add") {
      if (eye === "leftEye") {
        setFormValues((prevState: AddNewRxPrescriptionFormDTO) => ({
          ...prevState,
          rightEye: {
            ...prevState["rightEye"],
            ["Add"]: {
              ...prevState["rightEye"]["Add"],
              error: false,
            },
          },
        }));
      } else if (eye === "rightEye") {
        setFormValues((prevState: AddNewRxPrescriptionFormDTO) => ({
          ...prevState,
          leftEye: {
            ...prevState["leftEye"],
            ["Add"]: {
              ...prevState["leftEye"]["Add"],
              error: false,
            },
          },
        }));
      }
    }
    setFormValues((prevState: AddNewRxPrescriptionFormDTO) => ({
      ...prevState,
      [eye]: {
        ...prevState[eye as keyof typeof prevState],
        [name]: {
          value: value,
          error: false,
        },
      },
    }));
  }

  function handleMultiColumnSelectChange(
    e: string | number,
    name: string,
    eye: string
  ): void {
    const value = e;
    if (name === "Cylinder" && value === "0.00") {
      setFormValues((prevState: AddNewRxPrescriptionFormDTO) => ({
        ...prevState,
        [eye]: {
          ...prevState[eye as keyof typeof prevState],
          ["Axis"]: {
            value: "",
            error: false,
          },
        },
      }));
    }

    setFormValues((prevState: AddNewRxPrescriptionFormDTO) => ({
      ...prevState,
      [eye]: {
        ...prevState[eye as keyof typeof prevState],
        [name]: {
          value: value,
          error: false,
        },
      },
    }));
    if (name === "Cylinder" && value === "") {
      setFormValues((prevState: AddNewRxPrescriptionFormDTO) => ({
        ...prevState,
        [eye]: {
          ...prevState[eye as keyof typeof prevState],
          ["Axis"]: {
            value: "",
            error: false,
          },
        },
      }));
    }
  }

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
    <div className={style.rxModalWrapper} data-testid="main">
      <BackdropLoader openLoader={loading} />
      {popoverData && popoverName && anchorEl && (
        <Popover
          open={Boolean(anchorEl)}
          anchorEl={anchorEl}
          onClose={handleMoreInfoClose}
          className={style.moreInfoPopoverContainer}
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
        <div className={style.rxModalHeader}>
          <Typography className={style.headingTitle}>
            {props.headingTitle && props.headingTitle}
          </Typography>
          {!props.backBtnShow && (
            <div
              onClick={() => props.setModalOpen(false)}
              className={style.closeIcon}
            >
              {" "}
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
      <Box
        className={style.rxModalBody}
        component="form"
        onSubmit={handleSubmitClick}
        noValidate
        data-testid="form"
      >
        {props.showDropdown && (
          <div>
            <div
              className={`${style.headFormWrapper}`}
              data-testid="add-new-rx-prescription-modal"
            >
              <Input
                label="Source"
                labelClassName={style.labelColor}
                placeholder="Source"
                className={style.descriptionInput}
                value={formValues.description?.source?.value || "Outside"}
                disableStyle={true}
                disabled={true}
              />
              <DateInput
                minDate={getMinDateForRxExpiry(
                  props.isRxRenewalFlow,
                  expiryDateLimit
                )}
                maxDate={getMaxDateForRxExpiry(
                  props.isRxRenewalFlow,
                  expiryDateLimit
                )}
                label="Expiration Date *"
                disabled={props.viewWithPdf || props.viewMode}
                helperText="Please enter valid date"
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
                      errorText: "Please Enter Valid Date",
                    });
                  } else {
                    setExpirationDate({
                      value: newValue,
                      error: false,
                      errorText: "",
                    });
                  }
                }}
                value={
                  props.formValues?.description
                    ? dayjs(props.formValues?.description?.expiryDate)
                    : expirationDate?.value
                }
                error={expirationDate?.error}
              />
            </div>
          </div>
        )}
        {props.showDescription && (
          <div className={style.rxDescription}>
            {!props.showOnlyExpiryDate && (
              <Input
                label="Source"
                labelClassName={style.labelColor}
                disabled={true}
                disableStyle={true}
                placeholder="Source"
                className={style.descriptionInput}
                onChange={(e) => handleChange(e, "source", "description")}
                value={formValues.description?.source?.value || "Outside"}
              />
            )}
            <DateInput
              label="Expiration Date *"
              minDate={getMinDateForRxExpiry(
                props.isRxRenewalFlow,
                expiryDateLimit
              )}
              maxDate={getMaxDateForRxExpiry(
                props.isRxRenewalFlow,
                expiryDateLimit
              )}
              helperText="Please Enter Valid Date"
              labelClassName={style.labelColor}
              disabled={
                props.viewWithPdf ||
                props.disableAllInputs ||
                (props.type === "patientEyeglass" &&
                  formValues.description?.source?.value === "EHR")
              }
              value={formValues.description?.expirationDate?.value}
              onChange={(newValue) => {
                setFormValues((prevState: AddNewRxPrescriptionFormDTO) => ({
                  ...prevState,
                  description: {
                    ...prevState.description,
                    expirationDate: {
                      value: newValue,
                      error: false,
                    },
                  },
                }));
              }}
              error={!!formValues.description?.expirationDate?.error}
            />

            {!props.showOnlyExpiryDate &&
              props.userType === USER_TYPE.ASSOCIATE &&
              !props.noEmployeeName && (
                <Input
                  label="Employee"
                  placeholder="Enter Name"
                  labelClassName={style.labelColor}
                  className={style.descriptionInput}
                  disabled={true}
                  onChange={(e) => handleChange(e, "employee", "description")}
                  value={formValues.description?.employee?.value}
                  disableStyle={true}
                />
              )}
            {!props.showOnlyExpiryDate &&
              props.userType === USER_TYPE.ASSOCIATE &&
              !props.noDoctorName && (
                <Input
                  label="Doctor Name"
                  placeholder="Enter Doctor Name"
                  className={style.descriptionInput}
                  labelClassName={style.labelColor}
                  disabled={true}
                  onChange={(e) => handleChange(e, "doctorName", "description")}
                  value={formValues.description?.doctorName?.value}
                  disableStyle={true}
                />
              )}
            {!props.showOnlyExpiryDate &&
              props.userType === USER_TYPE.ASSOCIATE &&
              !props.noDiagnosisCode && (
                <Input
                  label="Diagnosis Code"
                  placeholder="Enter Code"
                  className={`${style.descriptionInput} ${style.diagnosisCodeInput}`}
                  labelClassName={style.labelColor}
                  disabled={true}
                  value={showCommaSeparatedDiagnosisCodes(
                    formValues.description?.diognosisCode?.value
                  )}
                  disableStyle={true}
                  multiline={true}
                />
              )}
          </div>
        )}{" "}
        {(isFileUploaded || paperCaptureId) && !props.disableAllInputs && (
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
          className={`${style.prescriptionWrapper} ${
            !props.uploadImage && style.uploadImage
          }`}
        >
          <div className={style.prescriptionContainer}>
            <Table style={{ height: "100%" }}>
              <TableHead className={style.prescriptionTableHead}>
                {prescriptionHeaders && (
                  <TableRow className={style.prescriptionTableRow}>
                    <TableCell className={`${style.tableWidth}`}></TableCell>

                    {prescriptionHeaders.map((item, index) => {
                      if (
                        (type === "contact" || type === "patientContactRx") &&
                        item.name === "MonoPd"
                      ) {
                        return;
                      }
                      return (
                        <TableCell
                          key={index}
                          className={`${style.tableWidth} ${style.rowHeading}`}
                        >
                          <div className={style.tableHeading}>
                            <p className={style.headingTitle}>
                              {item.displayName}
                              {item.name !== "MonoPd" && "*"}
                            </p>
                            <Image
                              src={questionIcon}
                              alt="info"
                              width={16}
                              height={16}
                              onMouseEnter={(event) =>
                                handleMoreInfoClick(
                                  event,
                                  item?.helpText,
                                  item?.displayName
                                )
                              }
                              onMouseLeave={closeMoreInfo}
                              className={style.qMark}
                              addprescription-popover-data="sphere"
                              data-testid={`popover-${item.name}`}
                            />
                          </div>{" "}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                )}
              </TableHead>
              <TableBody>
                {/* RIGHT EYE */}
                <TableRow
                  sx={{
                    "&:last-child td, &:last-child th, td, th": { border: 0 },
                    verticalAlign: "top",
                  }}
                  className={style.prescriptionTableRow}
                >
                  <TableCell
                    className={`${style.tableWidth} ${style.rowHeading}`}
                  >
                    OD (Right Eye)
                  </TableCell>
                  {prescriptionHeaders?.map((item, index) => {
                    if (
                      (type === "contact" || type === "patientContactRx") &&
                      item.name === "MonoPd"
                    ) {
                      return;
                    }
                    return (
                      <TableCell
                        key={index + item.name}
                        className={`${style.tableWidth} ${style.rowHeading}`}
                      >
                        <div>
                          {" "}
                          <div className={style.mobileHeading}>
                            <p className={style.headingTitle}>
                              {item.displayName}
                              {item.name !== "MonoPd" && "*"}
                            </p>
                            <Image
                              src={questionIcon}
                              alt="info"
                              width={16}
                              height={16}
                              onMouseEnter={(event) =>
                                handleMoreInfoClick(
                                  event,
                                  item?.helpText,
                                  item?.displayName
                                )
                              }
                              onMouseLeave={closeMoreInfo}
                              className={style.qMark}
                              addprescription-popover-data="sphere"
                              data-testid={`popover-${item.name}`}
                            />
                          </div>{" "}
                          {item.inputType === "select" && (
                            <SelectInput
                              className={style.selectInput}
                              value={formValues.rightEye[item.name]?.value}
                              options={
                                item?.rightOptions
                                  ? item?.rightOptions?.map((option) => {
                                      return {
                                        label: option,
                                        value: option,
                                      };
                                    })
                                  : []
                              }
                              placeholder={getPlaceholder(
                                item.name,
                                "rightEye"
                              )}
                              disabled={
                                props.viewWithPdf ||
                                props.disableAllInputs ||
                                (props.type === "patientEyeglass" &&
                                  item.name !== "MonoPd" &&
                                  formValues.description?.source?.value ===
                                    "EHR")
                                  ? true
                                  : item.name === "Axis"
                                  ? !formValues.rightEye["Cylinder"].value ||
                                    formValues.rightEye["Cylinder"].value ===
                                      "0.00"
                                    ? true
                                    : false
                                  : false
                              }
                              onChange={(e) =>
                                handleChange(e, item.name, "rightEye")
                              }
                              error={!!formValues.rightEye[item.name]?.error}
                            />
                          )}
                          {item.inputType === "multiColumnSelect" && (
                            <MultiColumnDropdown
                              disabled={
                                props.viewWithPdf ||
                                props.disableAllInputs ||
                                (props.type === "patientEyeglass" &&
                                  item.name !== "MonoPd" &&
                                  formValues.description?.source?.value ===
                                    "EHR")
                                  ? true
                                  : false
                              }
                              value={formValues.rightEye[item.name]?.value}
                              containsZero={true}
                              error={!!formValues.rightEye[item.name]?.error}
                              leftOptions={
                                item?.options
                                  ? item?.options
                                      .filter(
                                        (option, i) => Number(option) < 0.0
                                      )
                                      .reverse()
                                  : []
                              }
                              rightOptions={
                                item?.options
                                  ? item?.options.filter(
                                      (option, i) => Number(option) > 0.0
                                    )
                                  : []
                              }
                              onChange={(option: string | number) =>
                                handleMultiColumnSelectChange(
                                  option,
                                  item.name,
                                  "rightEye"
                                )
                              }
                            />
                          )}
                          {item.inputType === "selectPrismInOut" && (
                            <div className={style.Prism}>
                              <SelectInput
                                className={style.selectInput}
                                value={formValues.rightEye[item.name]?.value}
                                options={
                                  item?.rightOptions
                                    ? item?.rightOptions?.map((option) => {
                                        return {
                                          label: option,
                                          value: option,
                                        };
                                      })
                                    : []
                                }
                                placeholder={getPlaceholder(
                                  item.name,
                                  "rightEye"
                                )}
                                disabled={
                                  props.viewWithPdf ||
                                  props.disableAllInputs ||
                                  (props.type === "patientEyeglass" &&
                                    item.name !== "MonoPd" &&
                                    formValues.description?.source?.value ===
                                      "EHR")
                                }
                                onChange={(e) =>
                                  handleChange(e, item.name, "rightEye")
                                }
                                error={!!formValues.rightEye[item.name]?.error}
                              />
                              {formValues.rightEye.PrismInOut?.value &&
                                formValues.rightEye.PrismInOut?.value !==
                                  "0.00" && (
                                  <SelectInput
                                    className={style.selectInput}
                                    value={PrismInOutRight}
                                    options={[
                                      {
                                        label: "In",
                                        value: "In",
                                      },
                                      {
                                        label: "Out",
                                        value: "Out",
                                      },
                                    ]}
                                    placeholder={getPlaceholder(
                                      item.name,
                                      "rightEye"
                                    )}
                                    error={
                                      formValues.rightEye.PrismInOut?.value &&
                                      !PrismInOutRight
                                        ? true
                                        : false
                                    }
                                    disabled={
                                      props.viewWithPdf ||
                                      props.disableAllInputs
                                    }
                                    onChange={(e) =>
                                      setPrismInOutRight(
                                        e.target.value as string
                                      )
                                    }
                                    sx={{ marginTop: "10px" }}
                                  />
                                )}
                            </div>
                          )}
                          {item.inputType === "selectPrismUpDown" && (
                            <div className={style.Prism}>
                              <SelectInput
                                className={style.selectInput}
                                value={formValues.rightEye[item.name]?.value}
                                options={
                                  item?.rightOptions
                                    ? item?.rightOptions?.map((option) => {
                                        return {
                                          label: option,
                                          value: option,
                                        };
                                      })
                                    : []
                                }
                                placeholder={getPlaceholder(
                                  item.name,
                                  "rightEye"
                                )}
                                disabled={
                                  props.viewWithPdf ||
                                  props.disableAllInputs ||
                                  (props.type === "patientEyeglass" &&
                                    item.name !== "MonoPd" &&
                                    formValues.description?.source?.value ===
                                      "EHR")
                                }
                                onChange={(e) =>
                                  handleChange(e, item.name, "rightEye")
                                }
                                error={!!formValues.rightEye[item.name]?.error}
                              />
                              {formValues.rightEye.PrismUpDown?.value &&
                                formValues.rightEye.PrismUpDown?.value !==
                                  "0.00" && (
                                  <SelectInput
                                    className={style.selectInput}
                                    value={PrismUpDownRight}
                                    options={[
                                      {
                                        label: "Up",
                                        value: "Up",
                                      },
                                      {
                                        label: "Down",
                                        value: "Down",
                                      },
                                    ]}
                                    placeholder="Select"
                                    disabled={
                                      props.viewWithPdf ||
                                      props.disableAllInputs
                                    }
                                    onChange={(e) =>
                                      setPrismUpDownRight(
                                        e.target.value as string
                                      )
                                    }
                                    sx={{ marginTop: "10px" }}
                                    error={
                                      formValues.rightEye.PrismUpDown?.value &&
                                      !PrismUpDownRight
                                        ? true
                                        : false
                                    }
                                  />
                                )}
                            </div>
                          )}
                        </div>
                      </TableCell>
                    );
                  })}
                </TableRow>
                {/* LEFT EYE */}
                <TableRow
                  sx={{
                    "&:last-child td, &:last-child th, td, th": { border: 0 },
                    verticalAlign: "top",
                  }}
                  className={style.prescriptionTableRow}
                >
                  <TableCell
                    className={`${style.tableWidth} ${style.rowHeading}`}
                  >
                    OS (Left Eye)
                  </TableCell>
                  {prescriptionHeaders?.map((item, index) => {
                    if (
                      (type === "contact" || type === "patientContactRx") &&
                      item.name === "MonoPd"
                    ) {
                      return;
                    }
                    return (
                      <TableCell
                        key={index}
                        className={`${style.tableWidth} ${style.rowHeading}`}
                      >
                        <div>
                          <div className={style.mobileHeading}>
                            <p className={style.headingTitle}>
                              {item.displayName}
                              {item.name !== "MonoPd" && "*"}
                            </p>
                            <Image
                              src={questionIcon}
                              alt="info"
                              width={16}
                              height={16}
                              onMouseEnter={(event) =>
                                handleMoreInfoClick(
                                  event,
                                  item?.helpText,
                                  item?.displayName
                                )
                              }
                              onMouseLeave={closeMoreInfo}
                              className={style.qMark}
                              addprescription-popover-data="sphere"
                              data-testid={`popover-${item.name}`}
                            />
                          </div>{" "}
                          {item.inputType === "select" && (
                            <SelectInput
                              className={style.selectInput}
                              value={formValues.leftEye[item.name]?.value}
                              options={
                                item?.leftOptions
                                  ? item?.leftOptions.map((option) => {
                                      return {
                                        label: option,
                                        value: option,
                                      };
                                    })
                                  : []
                              }
                              placeholder={getPlaceholder(item.name, "leftEye")}
                              disabled={
                                props.viewWithPdf ||
                                props.disableAllInputs ||
                                (props.type === "patientEyeglass" &&
                                  item.name !== "MonoPd" &&
                                  formValues.description?.source?.value ===
                                    "EHR")
                                  ? true
                                  : item.name === "Axis"
                                  ? !formValues.leftEye["Cylinder"].value ||
                                    formValues.leftEye["Cylinder"].value ===
                                      "0.00"
                                    ? true
                                    : false
                                  : false
                              }
                              disableStyle={true}
                              data-testid={`select`}
                              onChange={(e) =>
                                handleChange(e, item.name, "leftEye")
                              }
                              error={!!formValues.leftEye[item.name]?.error}
                            />
                          )}
                          {item.inputType === "multiColumnSelect" && (
                            <MultiColumnDropdown
                              disabled={
                                props.viewWithPdf ||
                                props.disableAllInputs ||
                                (props.type === "patientEyeglass" &&
                                  item.name !== "MonoPd" &&
                                  formValues.description?.source?.value ===
                                    "EHR")
                                  ? true
                                  : false
                              }
                              error={!!formValues.leftEye[item.name]?.error}
                              value={formValues.leftEye[item.name]?.value}
                              containsZero={true}
                              leftOptions={
                                item?.options
                                  ? item?.options
                                      .filter(
                                        (option, i) => Number(option) < 0.0
                                      )
                                      .reverse()
                                  : []
                              }
                              rightOptions={
                                item?.options
                                  ? item?.options.filter(
                                      (option, i) => Number(option) > 0.0
                                    )
                                  : []
                              }
                              onChange={(option: string | number) =>
                                handleMultiColumnSelectChange(
                                  option,
                                  item.name,
                                  "leftEye"
                                )
                              }
                            />
                          )}
                          {item.inputType === "selectPrismInOut" && (
                            <div className={style.Prism}>
                              <SelectInput
                                className={style.selectInput}
                                value={formValues.leftEye[item.name]?.value}
                                options={
                                  item?.rightOptions
                                    ? item?.rightOptions?.map((option) => {
                                        return {
                                          label: option,
                                          value: option,
                                        };
                                      })
                                    : []
                                }
                                error={!!formValues.leftEye[item.name]?.error}
                                placeholder={getPlaceholder(
                                  item.name,
                                  "leftEye"
                                )}
                                disabled={
                                  props.viewMode ||
                                  props.disableAllInputs ||
                                  (props.type === "patientEyeglass" &&
                                    item.name !== "MonoPd" &&
                                    formValues.description?.source?.value ===
                                      "EHR")
                                }
                                onChange={(e) =>
                                  handleChange(e, item.name, "leftEye")
                                }
                              />
                              {formValues.leftEye.PrismInOut?.value &&
                                formValues.leftEye.PrismInOut?.value !==
                                  "0.00" && (
                                  <SelectInput
                                    className={style.selectInput}
                                    value={PrismInOutLeft}
                                    options={[
                                      {
                                        label: "In",
                                        value: "In",
                                      },
                                      {
                                        label: "Out",
                                        value: "Out",
                                      },
                                    ]}
                                    placeholder="Select"
                                    disabled={props.viewMode}
                                    onChange={(e) =>
                                      setPrismInOutLeft(
                                        e.target.value as string
                                      )
                                    }
                                    sx={{ marginTop: "10px" }}
                                    error={
                                      formValues.leftEye.PrismInOut?.value &&
                                      !PrismInOutLeft
                                        ? true
                                        : false
                                    }
                                  />
                                )}
                            </div>
                          )}
                          {item.inputType === "selectPrismUpDown" && (
                            <div className={style.Prism}>
                              <SelectInput
                                className={style.selectInput}
                                value={formValues.leftEye[item.name]?.value}
                                options={
                                  item?.rightOptions
                                    ? item?.rightOptions?.map((option) => {
                                        return {
                                          label: option,
                                          value: option,
                                        };
                                      })
                                    : []
                                }
                                placeholder={getPlaceholder(
                                  item.name,
                                  "leftEye"
                                )}
                                disabled={
                                  props.viewMode ||
                                  props.disableAllInputs ||
                                  (props.type === "patientEyeglass" &&
                                    item.name !== "MonoPd" &&
                                    formValues.description?.source?.value ===
                                      "EHR")
                                }
                                onChange={(e) =>
                                  handleChange(e, item.name, "leftEye")
                                }
                                error={!!formValues.leftEye[item.name]?.error}
                              />
                              {formValues.leftEye.PrismUpDown?.value &&
                                formValues.leftEye.PrismUpDown?.value !==
                                  "0.00" && (
                                  <SelectInput
                                    className={style.selectInput}
                                    value={PrismUpDownLeft}
                                    options={[
                                      {
                                        label: "Up",
                                        value: "Up",
                                      },
                                      {
                                        label: "Down",
                                        value: "Down",
                                      },
                                    ]}
                                    placeholder="Select"
                                    disabled={props.viewMode}
                                    disableStyle={true}
                                    onChange={(e) =>
                                      setPrismUpDownLeft(
                                        e.target.value as string
                                      )
                                    }
                                    sx={{ marginTop: "10px" }}
                                    error={
                                      formValues.leftEye.PrismUpDown?.value &&
                                      !PrismUpDownLeft
                                        ? true
                                        : false
                                    }
                                  />
                                )}
                            </div>
                          )}
                        </div>
                      </TableCell>
                    );
                  })}
                </TableRow>
              </TableBody>
            </Table>
          </div>
          {props.uploadImage && (
            <div className={style.previewContainer}>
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
            </div>
          )}
        </div>
        {!props.viewWithPdf &&
          !props.disableAllInputs &&
          (props.userType !== USER_TYPE.ASSOCIATE ||
            (props.userType === USER_TYPE.ASSOCIATE &&
              (!isCDC || isAgent))) && (
            <>
              <div className={style.buttonWrapper}>
                {props.backBtnShow && (
                  <Button
                    className={style.backButton}
                    onClick={props.backBtnFunction}
                  >
                    Back
                  </Button>
                )}
                <span className={style.saveBtnContainer}>
                  <Button className={style.saveButton} type="submit">
                    {props.selectedId
                      ? "Update"
                      : props.buttonText
                      ? props.buttonText
                      : "Save"}
                  </Button>
                </span>
              </div>
            </>
          )}
      </Box>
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

export default AddNewRxPrescriptionModal;
