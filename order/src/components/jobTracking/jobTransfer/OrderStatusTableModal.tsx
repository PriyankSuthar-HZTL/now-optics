import React, { FunctionComponent, useEffect, useState } from "react";
import style from "./OrderStatusTableModal.module.scss";
import {
  Box,
  Button,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";

import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { JobTrasferConstants } from "@/constants/jobTracking.constants";

import { JobTransferFormDTO, SelectOption } from "@/types/jobTracking.types";
const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

import { PostJobTransferApi } from "@/service/jobTracking.service";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import { GetCommunicationType } from "@root/host/src/service/common.service";
import { useRouter } from "next/router";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const OrderStatusTableModal = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  orderIds: number[];
  getDistributionCenter: any;
  resetStateData: () => void;
}) => {
  const { showSnackBar } = useSnackBar();
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const [jobTransferTypeOptions, setJobTransferTypeOptions] = useState<any[]>(
    []
  );
  const [getDistributionCenter, setGetDistributionCenter] = useState<any[]>([]);
  const handleClose = () => {
    props.setModalOpen(false);
  };
  const [formValues, setFormValues] = React.useState<JobTransferFormDTO>({
    orderIds: {
      value: props.orderIds,
      error: false,
      errorMessage: "",
    },
    jobTransferTypeId: {
      value: 7970,
      error: false,
      errorMessage: "",
    },
    toDcId: {
      value: 0,
      error: false,
      errorMessage: JobTrasferConstants.ERROR_MESSAGE.targetDC,
    },
    remark: {
      value: null,
      error: false,
      errorMessage: "",
    },
  });
  useEffect(() => {
    if (props.getDistributionCenter?.length > 0) {
      setGetDistributionCenter(props.getDistributionCenter);
    }
  }, [props.getDistributionCenter]);
  useEffect(() => {
    getDropdownApiCalling();
  }, []);
  const getDropdownApiCalling = async () => {
    const result: any = await Promise.all([
      GetCommunicationType("JobTransferType"),
    ]);
    setJobTransferTypeOptions(result[0].data.Result);
  };

  const setFormvaluesDataHandler = (e: any, keyName: string = "") => {
    let value = e.target.value;
    if (keyName !== "") {
      let _formValues: JobTransferFormDTO = { ...formValues };
      _formValues[keyName as keyof typeof formValues].value = value;
      _formValues[keyName as keyof typeof formValues].error = false;
      setFormValues(_formValues);

      if (value === "") {
        let _formValues: JobTransferFormDTO = { ...formValues };
        _formValues[keyName as keyof typeof formValues].value = value;
        _formValues[keyName as keyof typeof formValues].error = false;
        setFormValues(_formValues);
      }
    }
  };
  const processTransferHandler = async () => {
    let _formValues: JobTransferFormDTO = { ...formValues };
    let isError = false;
    if (_formValues.jobTransferTypeId.value === 0) {
      _formValues.jobTransferTypeId.error = true;
      _formValues.jobTransferTypeId.errorMessage =
        JobTrasferConstants.ERROR_MESSAGE.jobTransferType;
      isError = true;
    }

    if (
      _formValues.jobTransferTypeId.value === 7969 &&
      _formValues.toDcId.value === 0
    ) {
      _formValues.toDcId.error = true;
      _formValues.toDcId.errorMessage =
        JobTrasferConstants.ERROR_MESSAGE.targetDC;
      isError = true;
    }

    setFormValues(_formValues);
    if (!isError) {
      const payload = {
        jobTransferTypeId: _formValues.jobTransferTypeId.value,
        toDcId: _formValues.toDcId.value === 0 ? "" : _formValues.toDcId.value,
        remark: _formValues.remark.value,
        orderIds: _formValues.orderIds.value,
      };
      setLoading(true);
      const token = await fetchRecaptchaToken("Job_Transfer");
      PostJobTransferApi(payload, token)
        .then((res) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.resetStateData();
          props.setModalOpen(false);
          const batchId = res?.data?.Result?.batchId;
          router.push(`/job-tracking/job-transfer-history/?batchId=${batchId}`);
          setLoading(false);
        })
        .catch((err) => {
          showSnackBar(
            err?.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
          setLoading(false);
        });
    }
  };
  return (
    <>
      <Box className={style.addUserRoleModalWrapper}>
        <BackdropLoader openLoader={loading} />
        <Box className={style.modalHeader}>
          <Typography
            className={style.modalHeading}
            variant="h6"
            component="h4"
          >
            Job Transfer
          </Typography>
          <Button
            className={style.crossBtn}
            data-testid="add-user-role-modal-close-button"
            onClick={handleClose}
          >
            <IconSVG
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="var(--black)"
              name="modal_cross"
            />
          </Button>
        </Box>
        <Box className={style.formGroup}>
          <Grid container spacing={0}>
            <Grid item xs={12} md={12}>
              <div className={style.formFieldContainer}>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="JobTransferType"
                >
                  Job Transfer Type
                </InputLabel>
                <Select
                  labelId="JobTransferType"
                  id="JobTransferTypeID"
                  name="JobTransferTypeName"
                  className={style.selectInput}
                  data-testid="JobTransferTypeid"
                  displayEmpty
                  size="small"
                  onChange={(e) =>
                    setFormvaluesDataHandler(e, "jobTransferTypeId")
                  }
                  error={formValues.jobTransferTypeId.error}
                  value={formValues.jobTransferTypeId.value}
                  placeholder={JobTrasferConstants.PLACEHOLDER.jobTransferType}
                >
                  <MenuItem
                    value="0"
                    key="0"
                    classes={{
                      root: style.selectListItem,
                    }}
                    disabled
                  >
                    {JobTrasferConstants.PLACEHOLDER.jobTransferType}{" "}
                  </MenuItem>
                  {jobTransferTypeOptions?.map((option: SelectOption) => {
                    return (
                      <MenuItem
                        value={option.Id}
                        key={option.Id}
                        classes={{
                          root: style.selectListItem,
                        }}
                      >
                        {option.Description}
                      </MenuItem>
                    );
                  })}
                </Select>
                {formValues.jobTransferTypeId.error && (
                  <FormHelperText className={style.errorHelperText}>
                    {formValues.jobTransferTypeId.errorMessage}
                  </FormHelperText>
                )}
              </div>
            </Grid>
            <Grid item xs={12} md={12}>
              <div className={style.formFieldContainer}>
                <InputLabel className={style.inputLabel} htmlFor="toDcId">
                  Target DC
                </InputLabel>
                <Select
                  labelId="toDcId"
                  id="toDcId"
                  name="toDcIdName"
                  className={style.selectInput}
                  data-testid="toDcIdid"
                  displayEmpty
                  size="small"
                  onChange={(e) => setFormvaluesDataHandler(e, "toDcId")}
                  value={formValues.toDcId.value}
                  error={formValues.toDcId.error}
                  placeholder={JobTrasferConstants.PLACEHOLDER.targetDC}
                  disabled={
                    formValues?.jobTransferTypeId?.value === 7970 ? true : false
                  }
                >
                  <MenuItem
                    value="0"
                    key="0"
                    classes={{
                      root: style.selectListItem,
                    }}
                    disabled
                  >
                    {" "}
                    {JobTrasferConstants.PLACEHOLDER.targetDC}{" "}
                  </MenuItem>
                  {getDistributionCenter?.map((option: any) => {
                    return (
                      <MenuItem
                        value={option.Id}
                        key={option.Id}
                        classes={{
                          root: style.selectListItem,
                        }}
                      >
                        {option.DistributionNumber}
                      </MenuItem>
                    );
                  })}
                </Select>
                {formValues.toDcId.error && (
                  <FormHelperText className={style.errorHelperText}>
                    {formValues.toDcId.errorMessage}
                  </FormHelperText>
                )}
              </div>
            </Grid>
            <Grid item xs={12} md={12}>
              <div className={style.formFieldContainer}>
                <InputLabel className={style.inputLabel} htmlFor="remark">
                  Remark
                </InputLabel>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="remark"
                  placeholder={JobTrasferConstants.PLACEHOLDER.remark}
                  name="remark"
                  type="text"
                  multiline
                  maxRows={2}
                  className={style.textInput}
                  value={formValues.remark?.value}
                  onChange={(e) => setFormvaluesDataHandler(e, "remark")}
                  data-testid="remark"
                />
              </div>
            </Grid>
            <Grid item xs={12} md={12}>
              <Button
                type="button"
                variant="contained"
                className={style.addBtn}
                data-testid="add-user-role-submit-button"
                onClick={processTransferHandler}
              >
                Process Transfer
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </>
  );
};

export default OrderStatusTableModal;
