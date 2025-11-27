import {
  AlertColor,
  Box,
  Button,
  Divider,
  FormControl,
  FormHelperText,
  Grid,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
  Tooltip,
} from "@mui/material";
import style from "./PaperCaptureUploadModal.module.scss";
import dynamic from "next/dynamic";
import { FunctionComponent, useEffect, useState } from "react";
import EditIcon from "@root/assets/Images/icons/editIcon.svg";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PaperCaptureUploadModalProps } from "@/types/common.types";
import { UploadFileDTO } from "@root/host/src/types/UploadFile.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import ScanIcon from "@root/assets/Images/icons/scan.svg";
import {
  AddPaperCapture,
  GetAllActivePaperCaptureSubCategory,
  GetAllMasterLookUpByLookupType,
} from "@/service/insurance.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import PaperCaptureScanModal from "../paperCaptureScanModal/PaperCaptureScanModal";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { ACCEPTED_PAPER_CAPTURE_FORMATS } from "@/constants/patientInsurance.constants";
import { PaperCaptureUploadModalFormDTO } from "@/types/paperCapture.types";
import ImageCaptureModal from "@/components/PatientPaperCapture/ImageCaptureModal";
import Image from "next/image";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const UploadFile = dynamic(() => import("host/UploadFile"), {
  ssr: false,
}) as React.FunctionComponent<UploadFileDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const PaperCaptureUploadModal = (props: PaperCaptureUploadModalProps) => {
  const {
    getPapers = () => {},
    isPaperCaptureFromPromotionsModal,
    paperCaptureCategoryResponse,
    addPromotionInCart = () => {},
    cartId,
    isFromOrder: boolean,
  } = props;
  const INITIAL_VALUE = {
    category: {
      value: "",
      error: false,
      errorMessage: ERROR_MESSAGE.CATEGORY_SELECT_ERROR,
    },
    subCategory: {
      value: "",
      error: false,
      errorMessage: ERROR_MESSAGE.SUBCATEGORY_SELECT_ERROR,
    },
    remark: {
      value: "",
      error: false,
    },
  };

  const { showSnackBar } = useSnackBar();
  const [imageCaptureModalOpen, setImageCaptureModalOpen] = useState(false);
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [selectedValue, setSelectedValue] = useState("");
  const [cameraStarted, setCameraStarted] = useState(true);
  const [uploadfile, setUploadFile] = useState<File | null>(null);
  const [uploadFileError, setUploadFileError] = useState("");
  const [isFileUploaded, setIsFileUploaded] = useState<boolean>(false);
  const [paperCaptureCateogryOptions, setPaperCaptureCategoryOptions] =
    useState([]);
  const [paperCaptureSubCateogryOptions, setPaperCaptureSubCategoryOptions] =
    useState([]);
  const [formValues, setFormValues] =
    useState<PaperCaptureUploadModalFormDTO>(INITIAL_VALUE);
  const [openScanModal, setOpenScanModal] = useState(false);
  const [storeId, setStoreId] = useState<string | null>(null);
  const [smbFile, setSmbFile] = useState<string>("");

  const handleClose = () => {
    props.setOpenPaperCaptureUploadModal(false);
    setFormValues(INITIAL_VALUE);
  };
  useEffect(() => {
    setFormValues(INITIAL_VALUE);
  }, []);

  useEffect(() => {
    if (
      isPaperCaptureFromPromotionsModal &&
      paperCaptureCategoryResponse?.PaperCaptureCategoryId
    ) {
      setFormValues({
        ...formValues,
        category: {
          value: paperCaptureCategoryResponse?.PaperCaptureCategoryId,
          error: false,
          errorMessage: ERROR_MESSAGE.CATEGORY_SELECT_ERROR,
        },
      });
    }
  }, [isPaperCaptureFromPromotionsModal, paperCaptureCateogryOptions]);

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

  useEffect(() => {
    if (smbFile) {
      setUploadFile(null);
      setImageFile(null);
    }
    setUploadFileError("");
  }, [smbFile]);

  function handleFile(file: File) {
    if (file) {
      const maxSizeBytes = 5 * 1024 * 1024;
      if (
        !ACCEPTED_PAPER_CAPTURE_FORMATS.includes(
          "." + file.name.split(".").pop()?.toLowerCase()
        )
      ) {
        setIsFileUploaded(false);
        setUploadFileError("Please upload a valid jpeg/png/pdf file");
        return;
      } else if (file.size > maxSizeBytes) {
        setUploadFileError("Please upload a file of size less than 5MB");
        setIsFileUploaded(false);
      } else {
        setUploadFile(file);
        setSmbFile("");
        setImageFile(null);
        setUploadFileError("");
        setIsFileUploaded(true);
      }
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target as HTMLInputElement;
    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value: value,
        error: false,
      },
    });
  };

  const handleSelectChange = (e: SelectChangeEvent<number | string>) => {
    const { name, value } = e.target;
    if (name === "category") {
      setFormValues({
        ...formValues,
        [name]: {
          ...formValues[name as keyof typeof formValues],
          value: value as string,
          error: false,
          errorMessage: "",
        },
        subCategory: {
          value: "",
          error: false,
          errorMessage: ERROR_MESSAGE.SUBCATEGORY_SELECT_ERROR,
        },
      });
    } else {
      setFormValues({
        ...formValues,
        [name]: {
          ...formValues[name as keyof typeof formValues],
          value,
          error: false,
        },
      });
    }
  };

  const getPaperCaptureCategoryOptions = async () => {
    await GetAllMasterLookUpByLookupType("PaperCaptureCategory")
      .then((res) => {
        if (props.isFromOrder || props.insuranceFlow) {
          const insuranceObject = res.data?.Result.find(
            (item: any) => item.Description === "Insurance"
          );
          setFormValues({
            ...formValues,
            category: {
              value: insuranceObject.Id,
              error: false,
              errorMessage: ERROR_MESSAGE.CATEGORY_SELECT_ERROR,
            },
          });
        }
        setPaperCaptureCategoryOptions(res.data?.Result);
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

  const getPaperCaptureSubCategoryOptions = async (categoryId: string) => {
    await GetAllActivePaperCaptureSubCategory(categoryId, props.isFromOrder)
      .then((res) => {
        setPaperCaptureSubCategoryOptions(res.data?.Result);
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

  const addPaperCaptureDetails = async (patientId: string) => {
    const payload = {
      data: {
        SubCategory: formValues.subCategory.value,
        Remark: formValues.remark.value ? formValues.remark.value : "",
        SmbFile: smbFile ? smbFile : "",
        StoreId: Number(storeId),
        CartId: cartId ? cartId : null,
      },
    };

    const formData = new FormData();
    if (uploadfile) {
      formData.append("file", uploadfile as File);
    }
    if (imageFile) {
      formData.append("file", imageFile as File);
    }
    formData.append("data", JSON.stringify(payload.data));
    const token = props.fetchRecaptchaToken
      ? await props.fetchRecaptchaToken("add_insurance")
      : await fetchRecaptchaToken("add_insurance");
    await AddPaperCapture(patientId, formData, token as string)
      .then((res) => {
        if (res?.status === 201 || props?.setPaperCaptureUploadModalID === undefined) {
          getPapers();
        }

        if (props?.setPaperCaptureUploadModalID !== undefined)
          props.setPaperCaptureUploadModalID(
            res.data?.Result !== undefined ? res.data?.Result : 0
          );

        props.setOpenPaperCaptureUploadModal(false);
        if (isPaperCaptureFromPromotionsModal) {
          addPromotionInCart(
            paperCaptureCategoryResponse?.PromoCodeApplied as string
          );
        }
        if (props.isFromOrder && props.setSnackbar) {
          props.setSnackbar(
            res.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        } else {
          props.setSnackbar &&
            props.setSnackbar(
              res.data?.SuccessMessage,
              SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
            );
        }

        setFormValues(INITIAL_VALUE);
      })
      .catch((err) => {
        if (props.isFromOrder && props.setSnackbar) {
          props.setSnackbar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        } else {
          props.setSnackbar &&
            props.setSnackbar(
              err.response
                ? err.response.data?.Error?.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
        }
      });
  };

  useEffect(() => {
    getPaperCaptureCategoryOptions();
  }, []);

  const handleCamOpenClick = () => {
    setImageCaptureModalOpen(true);
  };
  const [shownImage, setShownImage] = useState("");
  useEffect(() => {
    if (imageFile != null) {
      setUploadFile(null);
      setSmbFile("");
      setShownImage(URL.createObjectURL(imageFile));
      setUploadFileError("");
    }
  }, [imageFile]);
  useEffect(() => {
    if (formValues.category.value !== "")
      getPaperCaptureSubCategoryOptions(formValues.category.value.toString());
  }, [formValues.category.value]);

  const handleAddDetails = (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.preventDefault();
    const formFields = Object.keys(formValues);
    let newFormValues = { ...formValues };
    for (let index = 0; index < formFields.length; index++) {
      const currentField = formFields[index];
      const currentValue =
        formValues[currentField as keyof typeof formValues].value;
      if (currentField === "category" && !currentValue) {
        newFormValues.category.error = true;
      } else if (currentField === "subCategory" && !currentValue) {
        newFormValues.subCategory.error = true;
      } else {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof formValues],
            error: false,
          },
        };
      }
    }
    setFormValues(newFormValues);
    if (uploadfile && props.patientId) {
      if (!newFormValues.category.error && !newFormValues.subCategory.error) {
        addPaperCaptureDetails(props.patientId);
      }
    } else if (smbFile && props.patientId) {
      if (!newFormValues.category.error && !newFormValues.subCategory.error) {
        addPaperCaptureDetails(props.patientId);
      }
    } else if (imageFile && props.patientId) {
      if (!newFormValues.category.error && !newFormValues.subCategory.error) {
        addPaperCaptureDetails(props.patientId);
      }
    } else if (!uploadfile && !smbFile && !imageFile) {
      setUploadFileError("Please upload/scan/capture a file");
    }
  };

  const handleScanClick = () => {
    setOpenScanModal(true);
  };

  return (
    <div className={style.modalContainer}>
      <div className={style.headingwrapper}>
        <div className={style.headingText}>{props.headingText}</div>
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
      <div className={style.modalContent}>
        <div className={style.descriptionSection}>
          <span className={style.descriptionText}>
            {props?.descriptionText}
          </span>
        </div>
        <div className={style.mainSectionContainer}>
          <h2 className={style.sectionHeading}>{props?.sectionHeading}</h2>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Box className={style.uploadSection}>
                <UploadFile
                  maxFileSize="5Mb"
                  acceptFiles=".jpg, .png, .pdf"
                  dragNDropText={props?.dragNDropText}
                  handleFile={handleFile}
                  unSelectFile={smbFile || imageFile ? true : false}
                  isFileUploaded={isFileUploaded}
                />
              </Box>
            </Grid>
            <Grid item xs={3}>
              <Box className={style.scanSection}>
                <div onClick={handleScanClick} style={{ cursor: "pointer" }}>
                  <Image
                    src={ScanIcon}
                    alt="scan-icon"
                    height={48}
                    width={48}
                  />
                </div>
                <span className={style.scanText}>Scan Picture</span>
                {smbFile && <span className={style.scanText}>{smbFile}</span>}
              </Box>
            </Grid>
            <Grid
              item
              xs={3}
              onClick={handleCamOpenClick}
              style={{ position: "relative", cursor: "pointer" }}
            >
              <Box className={style.scanSection}>
                {!imageFile ? (
                  <>
                    {" "}
                    <div>
                      <IconSVG
                        width="56"
                        height="56"
                        viewBox="0 0 56 56"
                        fill="#7B7E7B"
                        name="scan_icon"
                      />
                    </div>
                    <span className={style.scanText}>Take Picture</span>
                  </>
                ) : (
                  <Image src={shownImage} alt="img" width={140} height={140} />
                )}
              </Box>
              {imageFile && (
                <div className={style.iconStyle}>
                  <Tooltip title="Edit">
                    <Image src={EditIcon} alt="edit" height={22} width={22} />
                  </Tooltip>
                </div>
              )}
            </Grid>
            {uploadFileError && (
              <Grid item xs={12}>
                <span className={style.errorText}>{uploadFileError}</span>
              </Grid>
            )}
            <Grid item xs={6} className={style.selectSection}>
              <label className={style.label}>Category *</label>
              <FormControl fullWidth error={formValues.category.error}>
                <Select
                  labelId="category-label"
                  id="category"
                  name="category"
                  data-testid="category"
                  displayEmpty
                  className={`${style.selectCategorySection} ${
                    style.dropdownField
                  } ${props.isFromOrder ? style.disabled : ""}`}
                  value={formValues.category.value}
                  onChange={handleSelectChange}
                  renderValue={(value) => {
                    const option: any = paperCaptureCateogryOptions?.find(
                      ({ Id }) => Id === value
                    );
                    return value ? option?.Description : "Select a Category";
                  }}
                  disabled={
                    isPaperCaptureFromPromotionsModal || props.isFromOrder
                      ? true
                      : false
                  }
                >
                  {paperCaptureCateogryOptions?.map((item: any, index) => {
                    return (
                      <MenuItem key={index} value={item.Id}>
                        {item.Description}
                      </MenuItem>
                    );
                  })}
                </Select>
                <FormHelperText className={style.errorText}>
                  {formValues.category.error &&
                    formValues.category.errorMessage}
                </FormHelperText>
              </FormControl>
            </Grid>
            <Grid item xs={6} className={style.selectSection}>
              <label className={style.label}>Sub-Category *</label>
              <FormControl fullWidth error={formValues.subCategory.error}>
                <Select
                  labelId="subCategory-label"
                  id="subCategory"
                  name="subCategory"
                  data-testid="subCategory"
                  displayEmpty
                  disabled={paperCaptureSubCateogryOptions?.length === 0}
                  className={`${style.selectCategorySection} ${
                    style.dropdownField
                  } ${
                    paperCaptureSubCateogryOptions?.length === 0
                      ? style.disabled
                      : ""
                  }`}
                  value={formValues.subCategory.value}
                  onChange={handleSelectChange}
                  renderValue={(value) => {
                    const option: any = paperCaptureSubCateogryOptions?.find(
                      ({ Id }) => Id === value
                    );
                    return value
                      ? option?.Description
                      : "Select a Sub-Category";
                  }}
                >
                  {paperCaptureSubCateogryOptions?.map((item: any, index) => {
                    return (
                      <MenuItem key={index} value={item.Id}>
                        {item.Description}
                      </MenuItem>
                    );
                  })}
                </Select>
                <FormHelperText className={style.genderErrorText}>
                  {formValues.subCategory.error &&
                    formValues.subCategory.errorMessage}
                </FormHelperText>
              </FormControl>
            </Grid>
            <Grid item xs={12} className={style.remarkSection}>
              <label className={style.label}>Remark</label>
              <TextField
                multiline
                rows={4}
                name="remark"
                id="remark"
                placeholder="Enter Remark"
                onChange={handleChange}
                value={formValues.remark.value}
                className={`${style.remarkTextarea} ${style.textField}`}
              />
            </Grid>
          </Grid>
        </div>
      </div>
      <Button className={style.btnSection} onClick={(e) => handleAddDetails(e)}>
        ADD
      </Button>
      {openScanModal && (
        <PrimaryModal
          modalOpen={openScanModal}
          setModalOpen={setOpenScanModal}
          modalInner={
            <PaperCaptureScanModal
              openScanModal={openScanModal}
              setOpenScanModal={setOpenScanModal}
              setSmbFile={setSmbFile}
            />
          }
          cstmStyle={"patientPaperCaptureUploadModal"}
        />
      )}
      <PrimaryModal
        cstmStyle="operationCommandImageCaptureModal"
        modalOpen={imageCaptureModalOpen}
        setModalOpen={setImageCaptureModalOpen}
        preventBackdropClick={true}
        modalInner={
          <ImageCaptureModal
            imageFile={imageFile}
            setImageFile={setImageFile}
            handleOpen={setImageCaptureModalOpen}
            handleClose={() => setSelectedValue("")}
            cameraStarted={cameraStarted}
            setCameraStarted={setCameraStarted}
          />
        }
      />
    </div>
  );
};

export default PaperCaptureUploadModal;
