import {
  AlertColor,
  Box,
  Button,
  FormHelperText,
  Grid,
  IconButton,
  Typography,
} from "@mui/material";
import React, { useState, useEffect, useCallback } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import CustomSelectInput from "../common/CustomSelectInput/CustomSelectInput";
import styles from "./VoOrderMeasurementModal.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import {
  PaperCapturePayload,
  ValidateMeasurementPayload,
  VerificationFormDTO,
  VerificationModalContentDTO,
} from "@/types/voOrderProcessing.type";
import { VoOrderProcessingConstant } from "@/constants/voOrderProcessing.constants";

import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import VoToolModal from "./VoToolModal";
import { CamIcon } from "./CamIcon";
import {
  AddPaperCapture,
  getPaperCaptureSubCategoryCode,
  validateMeasurementWindow,
} from "@/service/voOrderProcessing.service";
import { getAllConfigurations } from "@root/host/src/service/common.service";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import Image from "next/image";
import { useRouter } from "next/router";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const initialFormData: VerificationFormDTO = {
  RightSegHt: "",
  LeftSegHt: "",
  RightMonoPd: "",
  LeftMonoPd: "",
  RightOCHt: "",
  LeftOCHt: "",
};

const VoOrderMeasurementModal = (props: VerificationModalContentDTO) => {
  const {
    handleClose,
    modalHeading,
    patientId,
    handleNext,
    isSingleVision,
    ifFromCart,
    measurements,
    isContinueWithOriginalFrame,
    getAllMasterProductIds,
    handleDisplaySnackbar,
  } = props;
  const [segHtList, setSegHtList] = useState<string[]>(
    VoOrderProcessingConstant.SGHT_VALUES
  );
  const [monoPDList, setMonoPDList] = useState<string[]>(
    VoOrderProcessingConstant.PD_VALUES
  );
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const [showCamButton, setShowCamButton] = useState<boolean>(false);

  const [imagesList, setImageList] = useState<string[]>([]);
  const [voToolModal, setVoToolModal] = useState<boolean>(false);
  const [pdWarningRange, setPdWarningRange] = useState<null | number>(null);
  const [pdErrorRange, setPdErrorRange] = useState<null | number>(null);
  const [selectedPdValue, setSelectedPdValue] = useState<{
    leftPd: null | number;
    rightPd: null | number;
    difference: number;
  }>({
    leftPd: null,
    rightPd: null,
    difference: 0,
  });

  const [subCategoryCode, setSubCategoryCode] = useState<string>("");
  const { showSnackBar } = useSnackBar();
  const store = JSON.parse(localStorage.getItem("selectedStore") as string);
  const selectedPatient = localStorage.getItem("CurrentSelectedPatient");
  const router = useRouter();
  const query = router?.query;

  const { handleSubmit, control, watch, setValue } =
    useForm<VerificationFormDTO>({
      mode: "onChange",
      defaultValues: { ...initialFormData },
    });

  const getPaperCaptureSubCategory = () => {
    getPaperCaptureSubCategoryCode()
      .then((resp: any) => {
        const code = resp.data.Result as string;
        setSubCategoryCode(code);
      })
      .catch((err) => {
        showSnackBar(
          err.response.data.Error.Message
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getPdWarningAndErrorRange = () => {
    Promise.all([
      getAllConfigurations("PdWarningRange"),
      getAllConfigurations("PDLimitRange"),
    ])
      .then((resp) => {
        const pdWarningRange = resp[0].data.Result as number;
        const pdErrorRange = resp[1].data.Result as number;
        setPdWarningRange(pdWarningRange);
        setPdErrorRange(pdErrorRange);
      })
      .catch((err) => {
        showSnackBar(
          err.response.data.Error.Message
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const showPdWarning = useCallback(() => {
    if (pdWarningRange == null || pdErrorRange == null) return false;
    if (
      selectedPdValue.difference >= pdWarningRange &&
      selectedPdValue.difference <= pdErrorRange
    ) {
      return true;
    }
    return false;
  }, [pdWarningRange, pdErrorRange, selectedPdValue.difference]);

  const showPdError = useCallback(() => {
    if (pdErrorRange == null) return false;
    if (selectedPdValue.difference > pdErrorRange) {
      return true;
    }
    return false;
  }, [pdErrorRange, selectedPdValue.difference]);

  /**
   *  convert unit8array to octate stream
   * @param data
   * @param fileName
   * @param fileType
   * @returns
   */
  const uint8ArrayToFile = (
    data: Uint8Array,
    fileName: string,
    fileType: string
  ) => {
    const blob = new Blob([data], { type: fileType });
    return new File([blob], fileName, { type: fileType });
  };

  /**
   *  convert file data to unit8 array
   * @param blob
   * @returns
   */
  const blobToUnnit8Array = (blob: Blob) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsArrayBuffer(blob);
      reader.onload = function () {
        const unit8ArrayFile = new Uint8Array(reader.result as any);
        resolve(unit8ArrayFile);
      };
    });
  };

  useEffect(() => {
    getPaperCaptureSubCategory();
    getPdWarningAndErrorRange();
  }, []);

  useEffect(() => {
    if (localStorage?.getItem("selectedStore") !== undefined) {
      const store = JSON.parse(localStorage.getItem("selectedStore") as string);
      if (store?.IsVOMeasurementCamEnabled) {
        setShowCamButton(true);
      } else {
        setShowCamButton(false);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleBlobFile = (blobFile: string) => {
    return blobFile;
  };

  const getLocalStorageData = () => {
    const rightPd = localStorage.getItem("right_pd");
    const leftPd = localStorage.getItem("left_pd");
    const rightHt = localStorage.getItem("right_eye_progressive");
    const leftHt = localStorage.getItem("left_eye_progressive");
    const shimg = localStorage.getItem("shimg");
    const pdimg = localStorage.getItem("pdimg");

    const rightOcHt = localStorage.getItem("right_oc_ht");
    const leftOcHt = localStorage.getItem("left_oc_ht");

    leftOcHt &&
      setValue("LeftOCHt", Number(leftOcHt), {
        shouldValidate: true,
        shouldTouch: true,
      });
    rightOcHt &&
      setValue("RightOCHt", Number(rightOcHt), {
        shouldValidate: true,
        shouldTouch: true,
      });

    leftHt &&
      setValue("LeftSegHt", Number(leftHt), {
        shouldValidate: true,
        shouldTouch: true,
      });
    rightHt &&
      setValue("RightSegHt", Number(rightHt), {
        shouldValidate: true,
        shouldTouch: true,
      });
    leftPd &&
      setValue("LeftMonoPd", Number(leftPd), {
        shouldValidate: true,
        shouldTouch: true,
      });
    rightPd &&
      setValue("RightMonoPd", Number(rightPd), {
        shouldValidate: true,
        shouldTouch: true,
      });
    let imageList = [];

    if (pdimg) {
      imageList.push(handleBlobFile(pdimg));
    }
    if (shimg) {
      imageList.push(handleBlobFile(shimg));
    }
    setImageList(imageList);
  };

  //watch the pd values to be in sync with updated values;
  const leftPdValue = watch("LeftMonoPd");
  const rightPdValue = watch("RightMonoPd");

  const validatePdFromPrescription = useCallback(() => {
    setSelectedPdValue((prev) => ({
      ...prev,
      leftPd: !!Number(leftPdValue) ? Number(leftPdValue) : null,
      rightPd: !!Number(rightPdValue) ? Number(leftPdValue) : null,
      difference:
        leftPdValue && rightPdValue
          ? Math.abs((leftPdValue as number) - (rightPdValue as number))
          : 0,
    }));
  }, [leftPdValue, rightPdValue]);

  useEffect(() => {
    validatePdFromPrescription();
  }, [validatePdFromPrescription]);

  useEffect(() => {
    if (!ifFromCart) {
      //get monoPD and leftPd from selected prescription
      let newPrescriptionData = localStorage.getItem("addNewPrescriptionData");
      let selectednPrescriptionData = localStorage.getItem(
        "selectedPrescriptionGridItem"
      );
      let leftMonoPD = "";
      let rightMonoPD = "";

      if (selectednPrescriptionData) {
        let parsedData = JSON.parse(selectednPrescriptionData as string);
        leftMonoPD = parsedData?.LeftMonoPd ? parsedData?.LeftMonoPd : "";
        rightMonoPD = parsedData?.RightMonoPd ? parsedData?.RightMonoPd : "";
      } else if (newPrescriptionData) {
        let parsedData = JSON.parse(newPrescriptionData as string);
        leftMonoPD = parsedData?.LeftEyeEntity?.MonoPd
          ? parsedData?.LeftEyeEntity?.MonoPd
          : "";
        rightMonoPD = parsedData?.RightEyeEntity?.MonoPd
          ? parsedData?.RightEyeEntity?.MonoPd
          : "";
      }
      if (!!leftMonoPD) {
        setValue("LeftMonoPd", Number(leftMonoPD), {
          shouldValidate: true,
          shouldTouch: true,
        });
      }
      if (!!rightMonoPD) {
        setValue("RightMonoPd", Number(rightMonoPD), {
          shouldValidate: true,
          shouldTouch: true,
        });
      }
    } else {
      if (measurements) {
        setValue("LeftSegHt", Number(measurements?.LeftSegHt), {
          shouldValidate: true,
          shouldTouch: true,
        });
        setValue("RightSegHt", Number(measurements?.RightSegHt), {
          shouldValidate: true,
          shouldTouch: true,
        });
        setValue("LeftMonoPd", Number(measurements?.LeftMonoPD), {
          shouldValidate: true,
          shouldTouch: true,
        });
        setValue("RightMonoPd", Number(measurements?.RightMonoPD), {
          shouldValidate: true,
          shouldTouch: true,
        });
        setValue("LeftOCHt", Number(measurements?.LeftOcHt), {
          shouldValidate: true,
          shouldTouch: true,
        });
        setValue("RightOCHt", Number(measurements?.RightOcHt), {
          shouldValidate: true,
          shouldTouch: true,
        });
      }
    }
    getLocalStorageData(); //localstorge form values have highest priority it will overwrite previously set form values;
  }, []);

  const handleUpload = async (base64Image: string) => {
    const binaryData = Buffer.from(base64Image.split(",")[1], "base64");
    const blob = new Blob([binaryData], { type: "image/png" });
    if (blob) {
      const unit8ArrayFile = await blobToUnnit8Array(blob as Blob);
      const fileName = `${Date.now()}.png`;
      const file = uint8ArrayToFile(
        unit8ArrayFile as Uint8Array,
        fileName,
        "image/png"
      );
      const payload: PaperCapturePayload = {
        SubCategoryCode: subCategoryCode,
        Remark: "",
        SmbFile: "",
        StoreId: `${store?.Id}`,
        CartId: null,
        OrderId: null,
      };
      const patientId = JSON.parse(selectedPatient as string)?.Id;
      if (!patientId) return;
      const formData = new FormData();
      formData.append("file", file);
      formData.append("data", JSON.stringify(payload));
      const token = await fetchRecaptchaToken("add_paper_capture");
      // Make the POST request
      return await AddPaperCapture(patientId, formData, token)
        .then((resp) => {
          if (resp.data.SuccessMessage) {
            showSnackBar(
              resp.data.SuccessMessage,
              SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
            );
          }
          if (resp?.data?.Result) {
            return resp.data.Result;
          }
        })
        .catch((err) => {
          if(handleDisplaySnackbar){
            handleDisplaySnackbar(
              err.response.data.Error.Message
                ? err.response.data.Error.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
            return;
          }
          showSnackBar(
            err.response.data.Error.Message
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const validateMeasureMent = async (data: any) => {
    const frameDetail = JSON.parse(
      localStorage.getItem("viewProductData") || "{}"
    );
    // check is edit remake exchange order , we must have ParentOrderId in viewProductData
    const parentOrderId = query.orderId
      ? query.orderId
      : frameDetail?.ParentOrderId;
    const payload: ValidateMeasurementPayload = {
      leftSegHt: data?.LeftSegHt,
      rightSegHt: data?.RightSegHt,
      selectedMasterProductIdsCsv: getAllMasterProductIds ? getAllMasterProductIds().join(",") : "",
      selectedProductVariantIdsCsv: frameDetail?.FrameDetail?.VariantId? `${frameDetail?.FrameDetail?.VariantId}` : "",
      isContinueWithOriginalFrame: isContinueWithOriginalFrame ? true :  false,
      pofFrameVariantId:
        typeof window !== undefined && localStorage.getItem("POFFrameVariantId")
          ? localStorage.getItem("POFFrameVariantId")
          : null,
      pofVerticalLensHeight: typeof window !== undefined && localStorage.getItem("pofFrameData")
          ? JSON.parse(localStorage.getItem("pofFrameData") as string)
              ?.POFVerticalLensHeight
          : null,
      parentOrderId: parentOrderId ? Number(parentOrderId) : null,
    };
    const token = await fetchRecaptchaToken("validate_measurement");
    validateMeasurementWindow(payload, token)
      .then((res) => {
        handleNext();
        handleClose();
      })
      .catch((err) => {
        if(handleDisplaySnackbar){
          handleDisplaySnackbar(
            err.response.data.Error.Message
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
          return;
        }
        showSnackBar(
          err.response.data.Error.Message
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const onSubmit: SubmitHandler<VerificationFormDTO> = async (data) => {
    // re-write the values to localstorage to be sure we are saving the correct values presents on the screen
    localStorage.setItem("right_pd", JSON.stringify(data.RightMonoPd));
    localStorage.setItem("left_pd", JSON.stringify(data.LeftMonoPd));
    if (isSingleVision) {
      localStorage.setItem("right_oc_ht", JSON.stringify(data.RightOCHt));
      localStorage.setItem("left_oc_ht", JSON.stringify(data.LeftOCHt));
    } else {
      localStorage.setItem(
        "right_eye_progressive",
        JSON.stringify(data.RightSegHt)
      );
      localStorage.setItem(
        "left_eye_progressive",
        JSON.stringify(data.LeftSegHt)
      );
    }
    const paperCaptureIds = [];

    if (localStorage.getItem("pdimg")) {
      const pdimgData = localStorage.getItem("pdimg");
      const paperCaptureId1 = await handleUpload(pdimgData as string);
      if (!!paperCaptureId1) {
        paperCaptureIds.push(paperCaptureId1);
      }
    }
    if (localStorage.getItem("shimg")) {
      const shimgData = localStorage.getItem("shimg");
      const paperCaptureId2 = await handleUpload(shimgData as string);
      if (!!paperCaptureId2) {
        paperCaptureIds.push(paperCaptureId2);
      }
    }
    if (!!paperCaptureIds.length) {
      localStorage.setItem(
        "VoPatientPaperCaptureIDs",
        JSON.stringify(paperCaptureIds)
      );
    }
    validateMeasureMent(data);
  };

  const closeButtonHandler = () => {
    handleClose();
  };

  return (
    <Box className={styles.verificationContentWrapper}>
      <Box className={styles.closeIconWrapper}>
        <Box className={styles.verificationModalHeader}>{modalHeading}</Box>
        <IconButton onClick={closeButtonHandler}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </IconButton>
      </Box>
      <div className={styles.voForm}>
        <Grid container spacing={2}>
          {isSingleVision ? (
            <>
              <Grid item xs={6}>
                <Controller
                  control={control}
                  name="RightOCHt"
                  rules={{ required: false }}
                  render={({
                    field: { onChange, name, value, onBlur },
                    fieldState: { invalid, isDirty },
                    formState: { errors },
                  }) => (
                    <>
                      <CustomSelectInput
                        items={segHtList?.map((item: string) => {
                          return {
                            name: item,
                            value: Number(item),
                          };
                        })}
                        onOpen={onBlur}
                        value={value}
                        onChange={(newValue: string) => {
                          onChange(newValue ? newValue : "");
                        }}
                        label={VoOrderProcessingConstant?.LABEL?.RIGHT_OC_HT}
                        outerStyle={styles.outerStyle}
                        isError={errors?.RightOCHt}
                      />
                      {errors?.RightOCHt?.type == "required" ? (
                        <FormHelperText className={styles.error}>
                          Please select an option.
                        </FormHelperText>
                      ) : errors?.RightOCHt?.type == "validate" ? (
                        <FormHelperText className={styles.error}>
                          Please select an option.
                        </FormHelperText>
                      ) : (
                        ""
                      )}
                    </>
                  )}
                />
              </Grid>
              <Grid item xs={6}>
                <Controller
                  control={control}
                  name="LeftOCHt"
                  rules={{ required: false }}
                  render={({
                    field: { onChange, name, value, onBlur },
                    fieldState: { invalid, isDirty },
                    formState: { errors },
                  }) => (
                    <>
                      <CustomSelectInput
                        items={segHtList?.map((item: string) => {
                          return {
                            name: item,
                            value: Number(item),
                          };
                        })}
                        onOpen={onBlur}
                        value={value}
                        onChange={(newValue: string) => {
                          onChange(newValue ? newValue : "");
                        }}
                        label={VoOrderProcessingConstant?.LABEL?.LEFT_OC_HT}
                        outerStyle={styles.outerStyle}
                        isError={errors?.LeftOCHt}
                      />
                      {errors?.LeftOCHt?.type == "required" ? (
                        <FormHelperText className={styles.error}>
                          Please select an option.
                        </FormHelperText>
                      ) : errors?.LeftOCHt?.type == "validate" ? (
                        <FormHelperText className={styles.error}>
                          Please select an option.
                        </FormHelperText>
                      ) : (
                        ""
                      )}
                    </>
                  )}
                />
              </Grid>
            </>
          ) : (
            <>
              <Grid item xs={6}>
                <Controller
                  control={control}
                  name="RightSegHt"
                  rules={{ required: true, validate: (value) => !!value }}
                  render={({
                    field: { onChange, name, value, onBlur },
                    fieldState: { invalid, isDirty },
                    formState: { errors },
                  }) => (
                    <>
                      <CustomSelectInput
                        items={segHtList?.map((item: string) => {
                          return {
                            name: item,
                            value: Number(item),
                          };
                        })}
                        onOpen={onBlur}
                        value={value}
                        onChange={(newValue: string) => {
                          onChange(newValue ? newValue : "");
                        }}
                        label={VoOrderProcessingConstant?.LABEL?.RIGHT_SEG_HT}
                        outerStyle={styles.outerStyle}
                        isError={errors?.RightSegHt}
                      />
                      {errors?.RightSegHt?.type == "required" ? (
                        <FormHelperText className={styles.error}>
                          Please select an option.
                        </FormHelperText>
                      ) : errors?.RightSegHt?.type == "validate" ? (
                        <FormHelperText className={styles.error}>
                          Please select an option.
                        </FormHelperText>
                      ) : (
                        ""
                      )}
                    </>
                  )}
                />
              </Grid>
              <Grid item xs={6}>
                <Controller
                  control={control}
                  name="LeftSegHt"
                  rules={{ required: true, validate: (value) => !!value }}
                  render={({
                    field: { onChange, name, value, onBlur },
                    fieldState: { invalid, isDirty },
                    formState: { errors },
                  }) => (
                    <>
                      <CustomSelectInput
                        items={segHtList?.map((item: string) => {
                          return {
                            name: item,
                            value: Number(item),
                          };
                        })}
                        onOpen={onBlur}
                        value={value}
                        onChange={(newValue: string) => {
                          onChange(newValue ? newValue : "");
                        }}
                        label={VoOrderProcessingConstant?.LABEL?.LEFT_SEG_HT}
                        outerStyle={styles.outerStyle}
                        isError={errors?.LeftSegHt}
                      />
                      {errors?.LeftSegHt?.type == "required" ? (
                        <FormHelperText className={styles.error}>
                          Please select an option.
                        </FormHelperText>
                      ) : errors?.LeftSegHt?.type == "validate" ? (
                        <FormHelperText className={styles.error}>
                          Please select an option.
                        </FormHelperText>
                      ) : (
                        ""
                      )}
                    </>
                  )}
                />
              </Grid>
            </>
          )}

          <Grid item xs={6}>
            <Controller
              control={control}
              name="RightMonoPd"
              rules={{ required: true, validate: (value) => !!value }}
              render={({
                field: { onChange, name, value, onBlur },
                fieldState: { invalid, isDirty },
                formState: { errors },
              }) => (
                <>
                  <CustomSelectInput
                    items={monoPDList?.map((item: string) => {
                      return {
                        name: item,
                        value: Number(item),
                      };
                    })}
                    onOpen={onBlur}
                    value={value}
                    onChange={(
                      event: React.ChangeEvent<{ value: unknown }>
                    ) => {
                      const newValue = event.target.value as string;
                      onChange(newValue ? newValue : "");
                    }}
                    label={VoOrderProcessingConstant?.LABEL?.RIGHT_MONO_PD}
                    outerStyle={styles.outerStyle}
                    isError={errors?.RightMonoPd}
                  />
                  {errors?.RightMonoPd?.type == "required" ? (
                    <FormHelperText className={styles.error}>
                      Please select an option.
                    </FormHelperText>
                  ) : errors?.RightMonoPd?.type == "validate" ? (
                    <FormHelperText className={styles.error}>
                      Please select an option.
                    </FormHelperText>
                  ) : (
                    ""
                  )}
                </>
              )}
            />
          </Grid>
          <Grid item xs={6}>
            <Controller
              control={control}
              name="LeftMonoPd"
              rules={{ required: true, validate: (value) => !!value }}
              render={({
                field: { onChange, name, value, onBlur },
                fieldState: { invalid, isDirty },
                formState: { errors },
              }) => (
                <>
                  <CustomSelectInput
                    items={monoPDList?.map((item: string) => {
                      return {
                        name: item,
                        value: Number(item),
                      };
                    })}
                    onOpen={onBlur}
                    value={value}
                    onChange={(
                      event: React.ChangeEvent<{ value: unknown }>
                    ) => {
                      const newValue = event.target.value as string;
                      onChange(newValue ? newValue : "");
                    }}
                    label={VoOrderProcessingConstant?.LABEL?.LEFT_MONO_PD}
                    outerStyle={styles.outerStyle}
                    isError={errors?.LeftMonoPd}
                  />
                  {errors?.LeftMonoPd?.type == "required" ? (
                    <FormHelperText className={styles.error}>
                      Please select an option.
                    </FormHelperText>
                  ) : errors?.LeftMonoPd?.type == "validate" ? (
                    <FormHelperText className={styles.error}>
                      Please select an option.
                    </FormHelperText>
                  ) : (
                    ""
                  )}
                </>
              )}
            />
          </Grid>
          <Grid item xs={12}>
            {imagesList?.length ? (
              <Typography
                className={styles.modalHeading}
                variant="h6"
                component="h4"
              >
                Pictures
              </Typography>
            ) : (
              <></>
            )}
            <Box className={styles.imageSection}>
              {imagesList?.map((item, index) => (
                <Box key={index} className={styles.imagewrapper}>
                  {!!item && (
                    <Image
                      src={item}
                      alt={"picture"}
                      width={150}
                      height={112.5}
                      style={{ height: "auto" }}
                    />
                  )}
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>
      </div>
      <Box className={styles.pdWarningWrapper}>
        {showPdWarning() && (
          <Box className={styles.pdWarning}>
            <Typography>
              {`Warning message: The PD values difference is  equal to/more than ${pdWarningRange} mm. This is outside the ideal range defined. Please double check the patient values.`}
            </Typography>
          </Box>
        )}
        {showPdError() && (
          <Box className={styles.pdError}>
            <Typography>
              {`Error message: The PD values difference is more than ${pdErrorRange} mm. This is outside the ideal range defined. Please double check the patient values.`}
            </Typography>
          </Box>
        )}
      </Box>
      <Box className={styles.buttonsWrapper}>
        <Button
          type="submit"
          variant="outlined"
          className={styles.saveButton}
          onClick={handleSubmit(onSubmit)}
          disabled={showPdError()}
        >
          Save
        </Button>
        {!ifFromCart && showCamButton && (
          <Button
            type="submit"
            variant="contained"
            className={styles.camIconButton}
            onClick={() => setVoToolModal(true)}
            disabled={showPdError()}
          >
            <CamIcon />
          </Button>
        )}
      </Box>

      <PrimaryModal
        modalOpen={voToolModal}
        setModalOpen={setVoToolModal}
        modalInner={
          <VoToolModal
            handleClose={() => {
              setVoToolModal(false);
              getLocalStorageData();
            }}
          />
        }
        cstmStyle={"voOrderProcessingModal"}
      />
    </Box>
  );
};

export default VoOrderMeasurementModal;
