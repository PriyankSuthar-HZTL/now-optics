import {
  AlertColor,
  Box,
  Button,
  FormHelperText,
  Grid,
  IconButton,
  Typography,
} from "@mui/material";
import Image from "next/image";
import React, { useState, useEffect, FunctionComponent } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import CustomSelectInput from "../common/CustomSelectInput/CustomSelectInput";
import styles from "./VerificationModal.module.scss";
import CustomInput from "../common/CustomInput/CustomInput";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import {
  BlobFileDTO,
  GetVoOrderDetailsResultDTO,
  UpdateMeasurementBodyDTO,
  VerificationFormDTO,
  VerificationModalContentDTO,
} from "@/types/virtualOptician.types";
import {
  CONFIRMATION_MESSAGE,
  VerificationModalCommonConstant,
} from "@/constants/virtualOptician.constants";
import {
  confirmVtoOrder,
  getVoOrderDataImages,
  getVoOrderDetails,
  updateMeasurements,
  updateVtoFlag,
} from "@/service/virtualOptician.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";

import { Permission } from "@/constants/virtulaOptician-permission.constants";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { useAppSelector } from "@root/host/src/store/useStore";
import useAxiosLoader from "@/hooks/useAxiosLoader";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const initialFormData: VerificationFormDTO = {
  RightSegHt: 0,
  LeftSegHt: 0,
  RightMonoPd: 0,
  LeftMonoPd: 0,
  Notes: "",
  DispensedNotes: "",
};

const VerificationModalContent = (props: VerificationModalContentDTO) => {
  const { handleClose, usedInComp, modalHeading, orderId } = props;
  const [segHtList, setSegHtList] = useState<string[]>(
    VerificationModalCommonConstant.SGHT_VALUES
  );
  const [monoPDList, setMonoPDList] = useState<string[]>(
    VerificationModalCommonConstant.PD_VALUES
  );

  const [imagesList, setImageList] = useState<string[]>([]);
  const [confirmationModal, setConfirmationModal] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const isLoading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const [orderDetails, setOrderDetails] =
    useState<GetVoOrderDetailsResultDTO | null>(null);

  const {
    handleSubmit,
    control,
    watch,
    formState: {
      errors,
      dirtyFields,
      touchedFields,
      isValid,
      isSubmitted,
      isSubmitting,
    },
    resetField,
    getFieldState,
    setValue,
    getValues,
    reset,
  } = useForm<VerificationFormDTO>({
    mode: "onChange",
    defaultValues: { ...initialFormData },
  });

  const [
    updateMeasurementsPermission,
    confirmVtoOrderPermission,
    updateVToFlagPermission,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [
        Permission.VirtualOptician_UpdateMeasurements,
        Permission.VirtualOptician_ConfirmVtoOrder,
        Permission.VirtualOptician_UpdateVtoFlag,
      ],
    })
  ) as boolean[];

  const handleBlobFile = (blobFile: BlobFileDTO) => {
    const octetStream = blobFile?.FileContent as string;
    const buffer = Buffer.from(octetStream, "base64");
    const blob = new Blob([Buffer.from(octetStream, "base64")], {
      type: "application/pdf",
    });
    const url = URL.createObjectURL(blob);
    return url;
  };

  const getOrderDetails = () => {
    const userId = localStorage?.getItem("userId");
    if (userId && orderId) {
      getVoOrderDetails(orderId, Number(userId))
        .then((res) => {
          const data = res?.data?.Result;
          setOrderDetails(data);
          setValue("LeftMonoPd", data?.LeftMonoPd);
          setValue("RightMonoPd", data?.RightMonoPd);
          setValue("LeftSegHt", data?.LeftSegHt);
          setValue("RightSegHt", data?.RightSegHt);
          setValue("DispensedNotes", data?.TestNotesDispensed);
          setValue("Notes", data?.TestNotes);
        })
        .catch((err) => {
          showSnackBar(
            err?.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const getOrderDataImages = () => {
    const userId = localStorage?.getItem("userId");
    if (userId && orderId) {
      setLoading(true);
      getVoOrderDataImages(orderId, Number(userId))
        .then((res) => {
          const data = res?.data?.Result;
          const imagelist = data?.map((itemData: BlobFileDTO) => {
            let url = handleBlobFile(itemData);
            return url;
          });
          setImageList(imagelist);
          setLoading(false);
        })
        .catch((err) => {
          setLoading(false);
          showSnackBar(
            err?.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  useEffect(() => {
    getOrderDetails();
    getOrderDataImages();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderId]);

  const onSubmit: SubmitHandler<VerificationFormDTO> = async (data) => {
    let paylooadData: UpdateMeasurementBodyDTO = {
      Id: orderId,
      AdminVo: orderDetails?.AdminVo as boolean,
      LeftMonoPd: data?.LeftMonoPd,
      RightMonoPd: data?.RightMonoPd,
      LeftSegHt: data?.LeftSegHt,
      RightSegHt: data?.RightSegHt,
      TestNotes: data?.Notes,
      TestNotesDispensed: data?.DispensedNotes ? data?.DispensedNotes : "",
    };
    updateMeasurements(paylooadData)
      .then((res) => {
        showSnackBar(
          res?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const confirmVToOrderCall = (orderId: number) => {
    if (orderId) {
      confirmVtoOrder(orderId)
        .then((res) => {
          setConfirmationModal(false);
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        })
        .catch((err) => {
          showSnackBar(
            err?.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const confirmButtonHanlder = () => {
    // calculate differnece between FH.
    if (orderDetails) {
      let differnece = getValues("LeftSegHt") - getValues("RightSegHt");

      if (differnece < 0) {
        differnece = -1 * differnece;
      }
      if (differnece >= 3) {
        setConfirmationModal(true);
      } else {
        confirmVToOrderCall(orderId);
      }
    }
  };

  const updateVToFlagHandler = () => {
    if (orderId) {
      updateVtoFlag(orderId)
        .then((res) => {
          //do nothing.
        })
        .catch((err) => {
          showSnackBar(
            err?.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const closeButtonHandler = () => {
    if (usedInComp != "CompletedVer" && updateVToFlagPermission) {
      updateVToFlagHandler();
    }
    handleClose();
  };

  return (
    <Box className={styles.verificationContentWrapper}>
      <BackdropLoader openLoader={isLoading || loading} />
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
      <Box className={styles.voForm} component={"form"}>
        <Grid container spacing={2}>
          <Grid xs={12} item>
            <Typography
              className={styles.modalHeading}
              variant="h6"
              component="h4"
            >
              Pictures
            </Typography>

            <Box className={styles.imageSection}>
              {imagesList?.map((item, index) => (
                <Box key={index} className={styles.imagewrapper}>
                  {!!item && (
                    <Image
                      src={item}
                      alt={"picture"}
                      height={150}
                      width={150}
                    />
                  )}

                  {index == 0 && (
                    <Box className={styles.measurementInfoWrapper}>
                      {orderDetails?.LeftMonoPd && (
                        <Typography className={styles.measurementInfo}>
                          Left MonoPD: {orderDetails?.LeftMonoPd}
                        </Typography>
                      )}
                      {orderDetails?.RightMonoPd && (
                        <Typography className={styles.measurementInfo}>
                          Right MonoPD: {orderDetails?.RightMonoPd}
                        </Typography>
                      )}
                      {orderDetails?.LeftSegHt && (
                        <Typography className={styles.measurementInfo}>
                          Left SH: {orderDetails?.LeftSegHt}
                        </Typography>
                      )}
                      {orderDetails?.RightSegHt && (
                        <Typography className={styles.measurementInfo}>
                          Right SH: {orderDetails?.RightSegHt}
                        </Typography>
                      )}
                    </Box>
                  )}
                </Box>
              ))}
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Controller
              control={control}
              name="RightSegHt"
              disabled={
                usedInComp === "CompletedVer" ||
                usedInComp === "PendingDispenseVer"
              }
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
                    disabled={
                      usedInComp === "CompletedVer" ||
                      usedInComp === "PendingDispenseVer"
                    }
                    value={value}
                    onChange={(newValue: string) => {
                      onChange(newValue ? newValue : "");
                    }}
                    label={VerificationModalCommonConstant?.LABEL?.RIGHT_SEG_HT}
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
            <Controller
              control={control}
              name="LeftSegHt"
              disabled={
                usedInComp === "CompletedVer" ||
                usedInComp === "PendingDispenseVer"
              }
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
                    disabled={
                      usedInComp === "CompletedVer" ||
                      usedInComp === "PendingDispenseVer"
                    }
                    onChange={(newValue: string) => {
                      onChange(newValue ? newValue : "");
                    }}
                    label={VerificationModalCommonConstant?.LABEL?.LEFT_SEG_HT}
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
          <Grid item xs={6}>
            <Controller
              control={control}
              name="RightMonoPd"
              disabled={
                usedInComp === "CompletedVer" ||
                usedInComp === "PendingDispenseVer"
              }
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
                    disabled={
                      usedInComp === "CompletedVer" ||
                      usedInComp === "PendingDispenseVer"
                    }
                    onChange={(newValue: string) => {
                      onChange(newValue ? newValue : "");
                    }}
                    label={
                      VerificationModalCommonConstant?.LABEL?.RIGHT_MONO_PD
                    }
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
            <Controller
              control={control}
              name="LeftMonoPd"
              disabled={
                usedInComp === "CompletedVer" ||
                usedInComp === "PendingDispenseVer"
              }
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
                    disabled={
                      usedInComp === "CompletedVer" ||
                      usedInComp === "PendingDispenseVer"
                    }
                    onChange={(newValue: string) => {
                      onChange(newValue ? newValue : "");
                    }}
                    label={VerificationModalCommonConstant?.LABEL?.LEFT_MONO_PD}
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

          <Grid item xs={6} rowSpacing={0}>
            <Controller
              control={control}
              name="Notes"
              disabled={
                usedInComp === "CompletedVer" ||
                usedInComp === "PendingDispenseVer"
              }
              rules={{ required: true }}
              render={({
                field: { onChange, name, value, onBlur },
                fieldState: { invalid, isDirty },
                formState: { errors },
              }) => (
                <>
                  <CustomInput
                    value={value}
                    onChange={(newValue: string) => {
                      onChange(newValue);
                    }}
                    disabled={
                      usedInComp === "CompletedVer" ||
                      usedInComp === "PendingDispenseVer"
                    }
                    multiline
                    inputProps={{
                      maxLength:
                        VerificationModalCommonConstant.NOTES_MAX_LENGTH,
                    }}
                    label={VerificationModalCommonConstant?.LABEL.NOTES}
                  />
                  {errors?.Notes?.type == "required" ? (
                    <FormHelperText className={styles.error}>
                      Please enter note.
                    </FormHelperText>
                  ) : (
                    ""
                  )}
                </>
              )}
            />
          </Grid>
          <Grid item xs={6} rowSpacing={0}>
            {(usedInComp === "PendingDispenseVer" ||
              usedInComp === "CompletedVer") && (
              <Controller
                control={control}
                name="DispensedNotes"
                disabled={usedInComp === "CompletedVer"}
                rules={{ required: true }}
                render={({
                  field: { onChange, name, value, onBlur },
                  fieldState: { invalid, isDirty },
                  formState: { errors },
                }) => (
                  <>
                    <CustomInput
                      value={value}
                      onChange={(newValue: string) => {
                        onChange(newValue);
                      }}
                      multiline
                      disabled={usedInComp === "CompletedVer"}
                      inputProps={{
                        maxLength:
                          VerificationModalCommonConstant.DISPENSED_NOTES_MAX_LENGTH,
                      }}
                      label={
                        VerificationModalCommonConstant?.LABEL.DISPENSED_NOTES
                      }
                    />
                    {errors?.DispensedNotes?.type == "required" ? (
                      <FormHelperText className={styles.error}>
                        Please enter dispensed note.
                      </FormHelperText>
                    ) : (
                      ""
                    )}
                  </>
                )}
              />
            )}
          </Grid>
        </Grid>
      </Box>
      {usedInComp !== "CompletedVer" && (
        <Box className={styles.buttonsWrapper}>
          {updateMeasurementsPermission && (
            <Button
              type="submit"
              variant="outlined"
              className={styles.updateButton}
              onClick={handleSubmit(onSubmit)}
            >
              UPDATE
            </Button>
          )}
          {confirmVtoOrderPermission && (
            <Button
              type="submit"
              variant="contained"
              className={styles.confirmButton}
              onClick={confirmButtonHanlder}
            >
              Confirm
            </Button>
          )}
        </Box>
      )}

      {confirmationModal && (
        <ConfirmationModal
          content={CONFIRMATION_MESSAGE}
          open={confirmationModal}
          handleClose={() => {
            setConfirmationModal(false);
          }}
          performAction={confirmVToOrderCall}
          Id={orderId && (orderId as number)}
          btnOneText="Cancel"
          btnTwoText="Confirm"
        />
      )}
    </Box>
  );
};

export default VerificationModalContent;
