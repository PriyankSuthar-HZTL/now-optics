import dynamic from "next/dynamic";
import { useReactToPrint } from "react-to-print";
import React, { FunctionComponent, useEffect, useState } from "react";
// import { Document, Page, pdfjs } from "react-pdf";
import { useForm, Controller } from "react-hook-form";

import Select, { SelectChangeEvent } from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { AlertColor } from "@mui/material";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { PAPER_CAPTURE_ERROR_MESSAGE } from "@/constants/patientPaperCapture.constants";
// ES2015 module syntax
import { PDFViewer } from "@progress/kendo-react-pdf-viewer";
import {
  GetAllActivePaperCaptureSubCategory,
  GetAllMasterLookUpByLookupType,
} from "@/service/insurance.service";
import {
  getPaperCaptureDetails,
  updatePaperCapture,
} from "@/service/paperCapture.service";
import {
  PaperCaptureFormDTO,
  PaperCaptureModalDTO,
  PapercaptureDetailsType,
  UpdatePaperCaptureType,
} from "@/types/paperCapture.types";
import {
  Box,
  Button,
  Divider,
  TextField,
  Typography,
  FormHelperText,
} from "@mui/material";

import style from "./paperCaptureModal.module.scss";
import { useAppSelector } from "@root/host/src/store/useStore";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import Image from "next/image";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const PaperCaptureModal = (props: PaperCaptureModalDTO) => {
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const [paperCapture, setPaperCapture] =
    React.useState<PapercaptureDetailsType | null>(null);
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const [isPdfFile, setIsPdfFile] = React.useState<boolean>(false);
  const [pdfSrc, setPdfSrc] = React.useState<any>(null);
  const [paperCaptureCateogryOptions, setPaperCaptureCategoryOptions] =
    React.useState([]);
  const [paperCaptureSubCateogryOptions, setPaperCaptureSubCategoryOptions] =
    React.useState([]);
  const [numPages, setNumPages] = React.useState<number | null>(null);
  let componentRef = React.useRef<any>(null);
  const [show, setShow] = useState(false);
  const { showSnackBar } = useSnackBar();
  const [subCate, setSubCate] = useState<string>("");

  const {
    handleSubmit,
    formState: { errors },
    register,
    control,
    reset,
    getValues,
    setValue,
    watch,
  } = useForm<PaperCaptureFormDTO>();

  useEffect(() => {
    reset({
      category: paperCapture?.CategoryId,
      subCategory: paperCapture?.SubCategoryId,
      remark: paperCapture?.Remark,
    });
  }, [paperCapture]);

  useEffect(() => {
    setSubCate(props.subCategory);
  }, []);
  watch(["category", "subCategory"]);

  const [imageLoad, setImageLoad] = useState(true);
  const getPaperCapture = async () => {
    getPaperCaptureDetails(parseInt(props?.patientId), props?.id)
      .then((response) => {
        const data = response?.data?.Result;
        const octetStream = data?.BlobFile?.FileContents;
        setPaperCapture(data);
        if (data?.BlobFile?.FileDownloadName.includes(".pdf")) {
          setIsPdfFile(true);
        } else {
          setIsPdfFile(false);
        }
        const buffer = Buffer.from(octetStream, "base64");
        const blob = new Blob([Buffer.from(octetStream, "base64")], {
          type: "application/pdf",
        });
        const url = URL.createObjectURL(blob);
        setPdfSrc(url);
        setImageLoad(false);
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setImageLoad(false);
      });
  };

  const getPaperCaptureCategoryOptions = async () => {
    await GetAllMasterLookUpByLookupType("PaperCaptureCategory")
      .then((res) => {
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

  useEffect(() => {
    getPaperCapture();
    getPaperCaptureCategoryOptions();
    setShow(true);
  }, []);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
  };

  const getPaperCaptureSubCategoryOptions = async (categoryId: string) => {
    await GetAllActivePaperCaptureSubCategory(categoryId)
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

  const values = getValues();

  useEffect(() => {
    if (values.category) {
      getPaperCaptureSubCategoryOptions(values.category.toString());
    }
  }, [values.category]);

  const onEdit = () => {
    if (!props?.isEditible) {
      props?.setIsEditible(true);
    }
  };

  const handleClose = () => {
    props?.setModalOpen({ id: null });
  };

  const handlePrint = useReactToPrint({
    content: () => {
      if (isPdfFile) {
        const printElement = document.querySelector(".k-pdf-viewer-pages");
        const extraElement = document.querySelectorAll(".k-text-layer");
        const pageElement1 = document.querySelectorAll(".k-page");

        extraElement?.forEach((ele) => {
          (ele as HTMLElement).style.display = "none";
        });
        return printElement ? printElement : componentRef.current.children[0];
      } else {
        componentRef.current.children[0].style.width = "100%";
        componentRef.current.children[0].style.maxWidth = "100%";
        componentRef.current.children[0].style.height = "100%";
        componentRef.current.children[0].style.maxHeight = "100vh";
        return componentRef.current;
      }
    },
  });

  const onSubmit = async (data: UpdatePaperCaptureType) => {
    if (!props.patientId) return;
    const payload = {
      Id: props?.id,
      Category: data?.category,
      SubCategory: data?.subCategory,
      Remark: data?.remark,
    };
    const token = await fetchRecaptchaToken("update_papercapture");
    updatePaperCapture(parseInt(props?.patientId), payload, token as string)
      .then((response) => {
        if (response?.status === 200) {
          handleClose();
          props?.getPapers && props?.getPapers();
          showSnackBar(
            response?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        }
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    var css = "@page { size: A4 portrait; }",
      head = document.head || document.getElementsByTagName("head")[0],
      style = document.createElement("style");
    style.type = "text/css";
    style.media = "print";
    style.id = "newPaperCapture";
    style.appendChild(document.createTextNode(css));
    head.appendChild(style);
    return () => {
      const style = document.getElementById("newPaperCapture");
      style?.remove();
    };
  }, []);
  const [isLoading, setIsLoading] = useState(true);

  const handleLoad = () => {
    setIsLoading(false);
  };

  return (
    <Box className={style.modalWrapper}>
      <div className={style.modalHeader}>
        <div className={style.headingText}>{props?.title}</div>
        <div
          className={style.closeIconWrapper}
          onClick={() =>
            props?.setModalOpen({
              id: null,
            })
          }
        >
          <IconSVG
            width="12"
            height="12"
            viewBox="0 0 15 15"
            fill="#4d4d4d"
            name="modal_cross"
          />
        </div>
      </div>
      <Divider className={style.lineColor} />
      <div
        className={style.paperModalContainer}
        style={{ flexDirection: "column" }}
      >
        {!props?.isEditible && (
          <div className={`${style.viewButtonWrapper} rightAlignedActionBtn`}>
            <Button onClick={handlePrint} className={style.printButton}>
              Print
            </Button>
            {!isCDC && props.editShow && (
              <Button className={style.editButton} onClick={onEdit}>
                Edit
              </Button>
            )}
          </div>
        )}
        <div ref={componentRef} className={style.modalImage}>
          {isPdfFile ? (
            show &&
            pdfSrc && (
              <>
                {(imageLoad || isLoading) && <p>Loading PDF...</p>}
                <PDFViewer url={pdfSrc} tools={[]} onLoad={handleLoad} />
              </>
            )
          ) : (
            <>
              {!isPdfFile && imageLoad && <p>Loading....</p>}
              {show && pdfSrc && (
                <Image
                  src={pdfSrc}
                  alt="pdf"
                  width={800}
                  height={800}
                  className={style.image}
                  layout="responsive"
                />
              )}
            </>
          )}
        </div>
        {!props?.isOCC ? (
          <div
            className={style.formInputPaperCapture}
            style={{
              marginTop: "18px",
              marginLeft: "0",
            }}
          >
            <div className={style.formInputCategory}>
              <Box className={style.fieldWrapper}>
                <Typography className={style.label}>{"Category *"}</Typography>
                <Controller
                  control={control}
                  name="category"
                  rules={{ required: true }}
                  render={({ field: { value } }) => (
                    <Select
                      className={`${style.formInputGridItem} ${
                        style.dropdownField
                      } ${!props?.isEditible ? style.disabled : ""}`}
                      fullWidth
                      disabled={!props?.isEditible}
                      value={value as any}
                      error={errors?.category?.type === "required"}
                      displayEmpty={true}
                      renderValue={(category) => {
                        const option: any = paperCaptureCateogryOptions.find(
                          ({ Id }) => Id === value
                        );
                        return value && option?.Description
                          ? option?.Description
                          : props.category
                          ? props.category
                          : "Select Category";
                      }}
                      {...register("category", {
                        required: PAPER_CAPTURE_ERROR_MESSAGE.CATEGORY_REQUIRED,
                      })}
                      onChange={(event: SelectChangeEvent) => {
                        setValue("category", event?.target?.value as any);
                        setValue("subCategory", null as any);
                        setSubCate("");
                      }}
                      onBlur={() => setValue("category", values?.category)}
                    >
                      {paperCaptureCateogryOptions.map(
                        ({ Id, Description }, index) => {
                          return (
                            <MenuItem key={index} value={Id}>
                              {Description}
                            </MenuItem>
                          );
                        }
                      )}
                    </Select>
                  )}
                />
                {errors?.category && (
                  <FormHelperText error={!!errors?.category}>
                    {errors?.category?.message?.toString()}
                  </FormHelperText>
                )}
              </Box>
              <Box className={`${style.fieldWrapper} ${style.marginLeft}`}>
                <Typography className={style.label}>
                  {"Sub-Category *"}
                </Typography>
                <Controller
                  control={control}
                  name="subCategory"
                  rules={{ required: props?.isEditible }}
                  render={({ field: { value } }) => (
                    <Select
                      className={`${style.formInputGridItem} ${
                        style.dropdownField
                      } ${
                        !props?.isEditible ||
                        paperCaptureSubCateogryOptions?.length === 0
                          ? style.disabled
                          : ""
                      }`}
                      fullWidth
                      disabled={
                        !props?.isEditible ||
                        paperCaptureSubCateogryOptions?.length === 0
                      }
                      value={value as any}
                      error={errors?.subCategory?.type === "required"}
                      displayEmpty={true}
                      renderValue={(subCategoryValue) => {
                        const option: any = paperCaptureSubCateogryOptions.find(
                          ({ Id }) => Id === value
                        );
                        return value && option?.Description
                          ? option?.Description
                          : subCate !== ""
                          ? subCate
                          : "Select a Sub-Category";
                      }}
                      {...register("subCategory", {
                        required:
                          PAPER_CAPTURE_ERROR_MESSAGE.SUB_CATEGORY_REQUIRED,
                      })}
                      onChange={(event: SelectChangeEvent) => {
                        setValue("subCategory", event?.target?.value as any);
                      }}
                      onBlur={() =>
                        setValue("subCategory", values?.subCategory)
                      }
                    >
                      {paperCaptureSubCateogryOptions.map(
                        ({ Id, Description }, index) => {
                          return (
                            <MenuItem key={index} value={Id}>
                              {Description}
                            </MenuItem>
                          );
                        }
                      )}
                    </Select>
                  )}
                />
                {errors?.subCategory && (
                  <FormHelperText error={!!errors?.subCategory}>
                    {errors?.subCategory?.message?.toString()}
                  </FormHelperText>
                )}
              </Box>
            </div>
            <Box className={`${style.fieldWrapper} ${style.marginTop}`}>
              <Typography className={style.label}>{"Remark"}</Typography>
              <TextField
                className={style.textField}
                fullWidth
                InputProps={{
                  classes: {
                    root: `${style.formInputGridItem} ${
                      !props?.isEditible ? style.disabled : ""
                    }`,
                  },
                }}
                disabled={!props?.isEditible}
                placeholder="Enter Remark"
                inputProps={{ maxLength: 100 }}
                {...register("remark")}
              />
              {errors?.remark && (
                <FormHelperText error={!!errors?.remark}>
                  {errors?.remark?.message?.toString()}
                </FormHelperText>
              )}
            </Box>
            <Box className={style.editButtonWrapper}>
              {props?.isEditible && (
                <Button
                  className={`rightAlignedActionBtn ${style.submitButton}`}
                  onClick={handleSubmit(onSubmit)}
                >
                  Submit
                </Button>
              )}
            </Box>
          </div>
        ) : null}
      </div>
    </Box>
  );
};

export default PaperCaptureModal;
