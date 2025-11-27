import style from "./AddOrderStatusCodeSeq.module.scss";
import React, { useEffect, useState } from "react";
import {
  AlertColor,
  Box,
  Button,
  TextField,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { useForm } from "react-hook-form";
import { FormDataOrderStatusCodeSeqDTO } from "@/types/order.types";
import {
  OrderStatusCodeSeqErrorConstants,
  DefaultOrderStatusCodeSeqFormData,
} from "@/constants/order.constants";
import {
  GetOrderStatusCodeGroupDropdown,
  GetToOrderStatusCodeDropdown,
  GetTransitionTypeDropdown,
  GetOrderStatusCodeSeqById,
  AddNewOrderStatusCodeSeq,
  EditOrderStatusCodeSeq,
  GetJourneyStatusDropdown,
} from "@/service/orderSetup.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SelectOption } from "@/types/Store.types";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddOrderStatusCodeSeq = (props: any) => {
  const [orderStatusCodeGrpSelectOptions, setOrderStatusCodeGrpSelectOptions] =
    useState<SelectOption[]>([]);
  const [
    fromOrderStatusCodeSelectOptions,
    setFromOrderStatusCodeSelectOptions,
  ] = useState<SelectOption[]>([]);
  const [toOrderStatusCodeSelectOptions, setToOrderStatusCodeSelectOptions] =
    useState<SelectOption[]>([]);
  const [
    orderStatusTransitionTypeSelectOptions,
    setOrderStatusTransitionTypeSelectOptions,
  ] = useState<SelectOption[]>([]);
  const [orderJourneyStatusSelectOptions, setOrderJourneyStatusSelectOptions] =
    useState<SelectOption[]>([]);

  const [selectedOrderStatusCodeGrp, setSelectedOrderStatusCodeGroup] =
    useState("");
  const [selectedFromOrderStatusCode, setSelectedFromOrderStatusCode] =
    useState("");
  const [selectedToOrderStatusCode, setSelectedToOrderStatusCode] =
    useState("");
  const [
    selectedOrderStatusTransitionType,
    setSelectedOrderStatusTransitionType,
  ] = useState("");
  const [sequenceNumber, setSequenceNumber] = useState("");
  const [selectedJourneyStatus, setSelectedJourneyStatus] = useState("");
  const [
    IsParallelTerminatingStatusChecked,
    setIsParallelTerminatingStatusChecked,
  ] = useState<boolean>(false);
  const [isPopOutStatusChecked, setIsPopOutStatusChecked] =
    useState<boolean>(false);
  const { showSnackBar } = useSnackBar();

  const handleInputChange = (event: any, type: string) => {
    switch (type) {
      case "OrderStatusCodeGroupId":
        setSelectedOrderStatusCodeGroup(event.target.value);
        break;
      case "FromOrderStatusCodeId":
        setSelectedFromOrderStatusCode(event.target.value);
        break;
      case "ToOrderStatusCodeId":
        setSelectedToOrderStatusCode(event.target.value);
        break;
      case "IsParallelTerminatingStatus":
        setIsParallelTerminatingStatusChecked(event.target.checked);
        break;
      case "OrderStatusTransitionTypeId":
        setSelectedOrderStatusTransitionType(event.target.value);
        break;
      case "OrderJourneyGroupStatusId":
        setSelectedJourneyStatus(event.target.value);
        break;
      case "SequenceNumber":
        setSequenceNumber(event.target.value);
        break;
      case "IsPopOutStatus":
        setIsPopOutStatusChecked(event.target.checked);
        break;
    }
  };

  const handleClose = () => {
    props.setModalOpen(false);
    props.setIsEditMode(false);
  };

  const getPrefilledFieldData = async () => {
    const result = await Promise.all([
      GetOrderStatusCodeGroupDropdown(),
      GetToOrderStatusCodeDropdown(),
      GetTransitionTypeDropdown(),
      GetJourneyStatusDropdown(),
    ]);
    setOrderStatusCodeGrpSelectOptions(result[0].data.Result);
    setFromOrderStatusCodeSelectOptions(result[1].data.Result);
    setToOrderStatusCodeSelectOptions(result[1].data.Result);
    setOrderStatusTransitionTypeSelectOptions(result[2].data.Result);
    setOrderJourneyStatusSelectOptions(result[3]?.data?.Result);
  };

  useEffect(() => {
    getPrefilledFieldData();
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<any>({
    defaultValues: props.isEditMode
      ? async () => {
          const result = await Promise.all([
            GetOrderStatusCodeSeqById(props.selectedOrderStatusCodeSeqData?.Id),
          ]);

          setSelectedOrderStatusCodeGroup(
            result[0].data.Result.OrderStatusCodeGroupId
          );
          setSelectedFromOrderStatusCode(
            result[0].data.Result.FromOrderStatusCodeId
          );
          setSelectedToOrderStatusCode(
            result[0].data.Result.ToOrderStatusCodeId
          );
          setSelectedOrderStatusTransitionType(
            result[0].data.Result.OrderStatusTransitionTypeId
          );

          setSelectedJourneyStatus(
            result[0]?.data?.Result?.OrderJourneyGroupStatusId
          );
          setIsParallelTerminatingStatusChecked(
            !!result[0].data.Result.IsParallelTerminatingStatus
          );
          setIsPopOutStatusChecked(!!result[0].data.Result.IsPopOutStatus);
          return result[0].data.Result;
        }
      : DefaultOrderStatusCodeSeqFormData,
    mode: "onChange",
  });

  const onSubmit = (data: FormDataOrderStatusCodeSeqDTO) => {
    // To handle from status code and to order status code never be same.
    if (data.FromOrderStatusCodeId === data.ToOrderStatusCodeId) {
      showSnackBar(
        "From and To Order Status Codes cannot be the same.",
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      return;
    }
    const postData = {
      Id: data.Id,
      OrderStatusCodeGroupId: data.OrderStatusCodeGroupId,
      FromOrderStatusCodeId: data.FromOrderStatusCodeId,
      ToOrderStatusCodeId: data.ToOrderStatusCodeId,
      IsParallelTerminatingStatus: data.IsParallelTerminatingStatus,
      OrderStatusTransitionTypeId: data.OrderStatusTransitionTypeId,
      OrderJourneyGroupStatusId: data.OrderJourneyGroupStatusId,
      SequenceNumber: data.SequenceNumber,
      IsPopOutStatus: data.IsPopOutStatus,
    };

    if (!props.isEditMode) {
      AddNewOrderStatusCodeSeq(postData)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getOrderStatusCodeSeqTableData();
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else {
      EditOrderStatusCodeSeq(postData)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getOrderStatusCodeSeqTableData();
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  return (
    <Box className={style.appointmentStatusModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {props.isEditMode ? "Edit" : "Add"} Order Status Code Sequencing
        </Typography>
        <Button onClick={handleClose}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box component="form" onSubmit={handleSubmit(onSubmit)}>
        <Box className={style.formGroup}>
          <Grid container>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="OrderStatusCodeGroupId"
                >
                  Order Group Status Code *
                </InputLabel>
                <Select
                  labelId="bIOrderStatusCodeGroupId"
                  id="bIOrderStatusCodeGroupId"
                  {...register("OrderStatusCodeGroupId", { required: true })}
                  className={style.selectInput}
                  data-testid="payment-category-id"
                  displayEmpty
                  size="small"
                  fullWidth
                  onChange={(e) =>
                    handleInputChange(e, "OrderStatusCodeGroupId")
                  }
                  value={selectedOrderStatusCodeGrp}
                  error={!!errors.OrderStatusCodeGroupId}
                >
                  <MenuItem value="">
                    {" "}
                    <p className={style.disabledMenuItem}>
                      Select order group status code
                    </p>{" "}
                  </MenuItem>
                  {orderStatusCodeGrpSelectOptions.map(
                    (option: SelectOption) => {
                      return (
                        <MenuItem
                          value={option.Id}
                          key={option.Id}
                          className={style.menuItem}
                        >
                          {option.Description}
                        </MenuItem>
                      );
                    }
                  )}
                </Select>
                {errors.OrderStatusCodeGroupId &&
                  errors.OrderStatusCodeGroupId.type === "required" && (
                    <FormHelperText className={style.error}>
                      {
                        OrderStatusCodeSeqErrorConstants.ERROR
                          .ORDER_STATUS_CODE_GROUP
                      }
                    </FormHelperText>
                  )}
              </Box>
            </Grid>

            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="FromOrderStatusCodeId"
                >
                  From Order Status Code
                </InputLabel>
                <Select
                  labelId="bIFromOrderStatusCodeId"
                  id="bIFromOrderStatusCodeId"
                  {...register("FromOrderStatusCodeId")}
                  className={style.selectInput}
                  data-testid="payment-category-id"
                  displayEmpty
                  size="small"
                  fullWidth
                  onChange={(e) =>
                    handleInputChange(e, "FromOrderStatusCodeId")
                  }
                  value={selectedFromOrderStatusCode || ""}
                  error={!!errors.FromOrderStatusCodeId}
                >
                  <MenuItem value="">
                    {" "}
                    {selectedFromOrderStatusCode ? (
                      ""
                    ) : (
                      <p className={style.disabledMenuItem}>
                        Select from order status code
                      </p>
                    )}
                  </MenuItem>
                  {fromOrderStatusCodeSelectOptions.map(
                    (option: SelectOption) => {
                      return (
                        <MenuItem
                          value={option.Id}
                          key={option.Id}
                          className={style.menuItem}
                        >
                          {option.Description}
                        </MenuItem>
                      );
                    }
                  )}
                </Select>
                {errors.FromOrderStatusCodeId &&
                  errors.FromOrderStatusCodeId.type === "required" && (
                    <FormHelperText className={style.error}>
                      {
                        OrderStatusCodeSeqErrorConstants.ERROR
                          .FROM_ORDER_STATUS_CODE
                      }
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="ToOrderStatusCodeId"
                >
                  To Order Status Code *
                </InputLabel>
                <Select
                  labelId="bIToOrderStatusCodeId"
                  id="bIToOrderStatusCodeId"
                  {...register("ToOrderStatusCodeId", { required: true })}
                  className={style.selectInput}
                  data-testid="payment-category-id"
                  displayEmpty
                  size="small"
                  fullWidth
                  onChange={(e) => handleInputChange(e, "ToOrderStatusCodeId")}
                  value={selectedToOrderStatusCode}
                  error={!!errors.ToOrderStatusCodeId}
                >
                  <MenuItem value="">
                    {" "}
                    <p className={style.disabledMenuItem}>
                      Select to order status code
                    </p>{" "}
                  </MenuItem>
                  {toOrderStatusCodeSelectOptions.map(
                    (option: SelectOption) => {
                      return (
                        <MenuItem
                          value={option.Id}
                          key={option.Id}
                          className={style.menuItem}
                        >
                          {option.Description}
                        </MenuItem>
                      );
                    }
                  )}
                </Select>
                {errors.ToOrderStatusCodeId &&
                  errors.ToOrderStatusCodeId.type === "required" && (
                    <FormHelperText className={style.error}>
                      {
                        OrderStatusCodeSeqErrorConstants.ERROR
                          .TO_ORDER_STATUS_CODE
                      }
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <div className={style.checkBoxWrapper}>
                <Box>
                  <FormControlLabel
                    className={style.checkBoxLabel}
                    control={
                      <Checkbox
                        className={style.checkBox}
                        data-testid="islocked-checkbox"
                        size="small"
                        {...register("IsParallelTerminatingStatus")}
                        onChange={(e) =>
                          handleInputChange(e, "IsParallelTerminatingStatus")
                        }
                        checked={IsParallelTerminatingStatusChecked}
                      />
                    }
                    label={
                      <span className={style.checkBoxLabelText}>
                        Parallel Terminating Status
                      </span>
                    }
                  />
                </Box>
                <Box>
                  <FormControlLabel
                    className={style.checkBoxLabel}
                    control={
                      <Checkbox
                        className={style.checkBox}
                        data-testid="islocked-checkbox"
                        size="small"
                        {...register("IsPopOutStatus")}
                        onChange={(e) => handleInputChange(e, "IsPopOutStatus")}
                        checked={isPopOutStatusChecked}
                      />
                    }
                    label={
                      <span className={style.checkBoxLabelText}>
                        Is Pop Out Status
                      </span>
                    }
                  />
                </Box>
              </div>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="PaymentTypeId"
                >
                  Order Status Transition Type *
                </InputLabel>
                <Select
                  labelId="bIOrderStatusTransitionTypeId"
                  id="bIOrderStatusTransitionTypeId"
                  {...register("OrderStatusTransitionTypeId", {
                    required: true,
                  })}
                  className={style.selectInput}
                  data-testid="payment-category-id"
                  displayEmpty
                  size="small"
                  fullWidth
                  onChange={(e) =>
                    handleInputChange(e, "OrderStatusTransitionTypeId")
                  }
                  value={selectedOrderStatusTransitionType}
                  error={!!errors.OrderStatusTransitionTypeId}
                >
                  <MenuItem value="">
                    {" "}
                    <p className={style.disabledMenuItem}>
                      Select order status transition type
                    </p>{" "}
                  </MenuItem>
                  {orderStatusTransitionTypeSelectOptions.map(
                    (option: SelectOption) => {
                      return (
                        <MenuItem
                          value={option.Id}
                          key={option.Id}
                          className={style.menuItem}
                        >
                          {option.Description}
                        </MenuItem>
                      );
                    }
                  )}
                </Select>
                {errors.OrderStatusTransitionTypeId &&
                  errors.OrderStatusTransitionTypeId.type === "required" && (
                    <FormHelperText className={style.error}>
                      {
                        OrderStatusCodeSeqErrorConstants.ERROR
                          .ORDER_STATUS_TRANSITION_TYPE
                      }
                    </FormHelperText>
                  )}
              </Box>
            </Grid>

            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="OrderJourneyGroupStatusId"
                >
                  Order Journey Group Status
                </InputLabel>
                <Select
                  labelId="bIOrderJourneyGroupStatusId"
                  id="bIOrderJourneyGroupStatusId"
                  {...register("OrderJourneyGroupStatusId")}
                  className={style.selectInput}
                  data-testid="order-journey-group-status-id"
                  displayEmpty
                  size="small"
                  fullWidth
                  onChange={(e) =>
                    handleInputChange(e, "OrderJourneyGroupStatusId")
                  }
                  value={selectedJourneyStatus || ""}
                >
                  <MenuItem value="">
                    {" "}
                    <p className={style.disabledMenuItem}>
                      Select order journey group status
                    </p>{" "}
                  </MenuItem>
                  {orderJourneyStatusSelectOptions.map(
                    (option: SelectOption) => {
                      return (
                        <MenuItem
                          value={option.Id}
                          key={option.Id}
                          className={style.menuItem}
                        >
                          {option.Description}
                        </MenuItem>
                      );
                    }
                  )}
                </Select>
              </Box>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="SequenceNumber"
                >
                  Sequence
                </InputLabel>
                <TextField
                  variant="outlined"
                  {...register("SequenceNumber")}
                  placeholder="Enter the sequence"
                  className={style.textInput}
                  error={!!errors.Code}
                  fullWidth
                />
              </Box>
            </Grid>
          </Grid>
        </Box>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`rightAlignedActionBtn ${style.updateBtn}`}
        >
          {props.isEditMode ? "UPDATE" : "ADD"}
        </Button>
      </Box>
    </Box>
  );
};

export default AddOrderStatusCodeSeq;
