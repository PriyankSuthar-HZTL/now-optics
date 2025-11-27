import style from "./AddOrderGroupStatusCode.module.scss";
import React, { useEffect, useState } from "react";
import {
  AlertColor,
  Box,
  Button,
  TextField,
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
import { AddOrderGroupStatusCodeProps } from "@/types/Permission.types";
import { FormDataOrderGroupStatusCodeDTO } from "@/types/order.types";
import {
  OrderGroupStatusCodeErrorConstants,
  DefaultOrderGroupStatusCodeFormData,
  ORDER_GROUP_STATUS_CODE_ORDER_TYPE,
} from "@/constants/order.constants";
import {
  GetOrderGroupStatusCodeById,
  EditOrderGroupStatusCode,
  AddNewOrderGroupStatusCode,
  GetOrderTypeDropdown,
  GetOrderJobTypeDropdown,
  GetOrderServiceTypeDropdown,
  GetShippingModeDropdown,
} from "@/service/orderSetup.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SelectOption } from "@/types/Store.types";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddOrderGroupStatusCode = (props: AddOrderGroupStatusCodeProps) => {
  const [orderTypeSelectOptions, setOrderTypeSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [shippingModeSelectOptions, setShippingModeSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [orderJobTypeSelectOptions, setOrderJobTypeSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [orderServiceTypeSelectOptions, setOrderServiceTypeSelectOptions] =
    useState<SelectOption[]>([]);

  const [selectedOrderType, setSelectedOrderType] = useState("");
  const [selectedOrderTypeCode, setSelectedOrderTypeCode] = useState("");
  const [selectedShippingMode, setSelectedShippingMode] = useState("");
  const [selectedOrderJobType, setSelectedOrderJobType] = useState("");
  const [selectedOrderServiceType, setSelectedOrderServiceType] = useState("");
  const [name, setName] = useState("");

  const { showSnackBar } = useSnackBar();

  const handleInputChange = (event: any, type: string) => {
    switch (type) {
      case "OrderTypeId":
        setSelectedOrderType(event.target.value);
        break;
      case "OrderJobTypeId":
        setSelectedOrderJobType(event.target.value);
        break;
      case "OrderServiceTypeId":
        setSelectedOrderServiceType(event.target.value);
        break;
      case "ShippingModeId":
        setSelectedShippingMode(event.target.value);
        break;
      case "Name":
        setName(event.target.value);
        break;
    }
  };

  const handleClose = () => {
    props.setModalOpen(false);
    props.setIsEditMode(false);
  };

  const getPrefilledFieldData = async () => {
    const result = await Promise.all([
      GetOrderTypeDropdown(),
      GetOrderJobTypeDropdown(),
      GetOrderServiceTypeDropdown(),
      GetShippingModeDropdown(),
    ]);

    setOrderTypeSelectOptions(result[0].data.Result);
    setOrderJobTypeSelectOptions(result[1].data.Result);
    setOrderServiceTypeSelectOptions(result[2].data.Result);
    setShippingModeSelectOptions(result[3].data.Result);
  };

  useEffect(() => {
    getPrefilledFieldData();
  }, []);

  useEffect(() => {
    const selectedOrderTypeObj = orderTypeSelectOptions.find(
      (option: any) => option.Id === selectedOrderType
    );

    if (selectedOrderTypeObj) {
      setSelectedOrderTypeCode(selectedOrderTypeObj.Code);
    }
  }, [selectedOrderType]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<any>({
    defaultValues: props.isEditMode
      ? async () => {
          const result = await Promise.all([
            GetOrderGroupStatusCodeById(
              props.selectedOrderGroupStatusCodeData?.Id
            ),
          ]);

          setSelectedOrderType(result[0].data.Result.OrderTypeId);
          setSelectedOrderServiceType(result[0].data.Result.OrderServiceTypeId);
          setSelectedOrderJobType(result[0].data.Result.OrderJobTypeId);
          setSelectedShippingMode(result[0].data.Result.ShippingModeId);
          setName(result[0].data.Result.Name);
          return result[0].data.Result;
        }
      : DefaultOrderGroupStatusCodeFormData,
    mode: "onChange",
  });

  const onSubmit = (data: FormDataOrderGroupStatusCodeDTO) => {
    const postData = {
      Id: data.Id,
      Name: data.Name,
      OrderTypeId: data.OrderTypeId,
      OrderJobTypeId: data.OrderJobTypeId,
      OrderServiceTypeId: data.OrderServiceTypeId,
      ShippingModeId: data.ShippingModeId,
    };

    if (!props.isEditMode) {
      AddNewOrderGroupStatusCode(postData)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getAllOrderGroupStatusCodeDataTable();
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
      EditOrderGroupStatusCode(postData)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getAllOrderGroupStatusCodeDataTable();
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
          {props.isEditMode ? "Edit" : "Add"} Order Group Code Status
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
                <InputLabel className={style.inputLabel} htmlFor="Name">
                  Name *
                </InputLabel>
                <TextField
                  variant="outlined"
                  placeholder="Enter the name"
                  {...register("Name", { required: true, maxLength: 100 })}
                  className={style.textInput}
                  fullWidth
                  onChange={(e) => handleInputChange(e, "Name")}
                  value={name}
                  error={!!errors.Name}
                />
                {errors.Name && errors.Name.type === "required" && (
                  <FormHelperText className={style.error}>
                    {OrderGroupStatusCodeErrorConstants.ERROR.NAME_VALIDATION}
                  </FormHelperText>
                )}
                {errors.Name && errors.Name.type === "maxLength" && (
                  <FormHelperText className={style.error}>
                    {OrderGroupStatusCodeErrorConstants.ERROR.NAME_MAXLENGTH}
                  </FormHelperText>
                )}
              </Box>

              <Box>
                <InputLabel className={style.inputLabel} htmlFor="OrderTypeId">
                  Order Type *
                </InputLabel>
                <Select
                  labelId="bIOrderTypeId"
                  id="bIOrderTypeId"
                  {...register("OrderTypeId", { required: true })}
                  className={style.selectInput}
                  data-testid="order-type-id"
                  displayEmpty
                  size="small"
                  fullWidth
                  onChange={(e) => handleInputChange(e, "OrderTypeId")}
                  value={selectedOrderType}
                  error={!!errors.OrderTypeId}
                >
                  <MenuItem value="">
                    {" "}
                    <p className={style.disabledMenuItem}>
                      Select order type
                    </p>{" "}
                  </MenuItem>
                  {orderTypeSelectOptions.map((option: SelectOption) => {
                    return (
                      <MenuItem
                        value={option.Id}
                        key={option.Id}
                        className={style.menuItem}
                      >
                        {option.Description}
                      </MenuItem>
                    );
                  })}
                </Select>
                {errors.OrderTypeId &&
                  errors.OrderTypeId.type === "required" && (
                    <FormHelperText className={style.error}>
                      {
                        OrderGroupStatusCodeErrorConstants.ERROR
                          .ORDER_TYPE_DROPDOWN
                      }
                    </FormHelperText>
                  )}
              </Box>
            </Grid>

            {selectedOrderTypeCode == ORDER_GROUP_STATUS_CODE_ORDER_TYPE && (
              <>
                <Grid item xs={12} md={12}>
                  <Box>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="OrderJobTypeId"
                    >
                      Job Type
                    </InputLabel>
                    <Select
                      labelId="bIOrderJobTypeId"
                      id="bIOrderJobTypeId"
                      {...register("OrderJobTypeId")}
                      className={style.selectInput}
                      data-testid="order-job-type-id"
                      displayEmpty
                      size="small"
                      fullWidth
                      onChange={(e) => handleInputChange(e, "OrderJobTypeId")}
                      value={selectedOrderJobType || ""}
                      error={!!errors.OrderJobTypeId}
                    >
                      <MenuItem value="">
                        <p className={style.disabledMenuItem}>
                          Select job type
                        </p>
                      </MenuItem>
                      {orderJobTypeSelectOptions.map((option: SelectOption) => {
                        return (
                          <MenuItem
                            value={option.Id}
                            key={option.Id}
                            className={style.menuItem}
                          >
                            {option.Description}
                          </MenuItem>
                        );
                      })}
                    </Select>
                    {errors.OrderJobTypeId &&
                      errors.OrderJobTypeId.type === "required" && (
                        <FormHelperText className={style.error}>
                          {
                            OrderGroupStatusCodeErrorConstants.ERROR
                              .ORDER_JOB_TYPE_DROPDOWN
                          }
                        </FormHelperText>
                      )}
                  </Box>
                </Grid>
                <Grid item xs={12} md={12}>
                  <Box>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="OrderServiceTypeId"
                    >
                      Order Service Type
                    </InputLabel>
                    <Select
                      labelId="bIOrderServiceTypeId"
                      id="bIOrderServiceTypeId"
                      {...register("OrderServiceTypeId")}
                      className={style.selectInput}
                      data-testid="order-service-type-id"
                      displayEmpty
                      size="small"
                      fullWidth
                      onChange={(e) =>
                        handleInputChange(e, "OrderServiceTypeId")
                      }
                      value={selectedOrderServiceType || ""}
                      error={!!errors.OrderServiceTypeId}
                    >
                      <MenuItem value="">
                        <p className={style.disabledMenuItem}>
                          Select order service type
                        </p>
                      </MenuItem>
                      {orderServiceTypeSelectOptions.map(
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
                    {errors.OrderServiceTypeId &&
                      errors.OrderServiceTypeId.type === "required" && (
                        <FormHelperText className={style.error}>
                          {
                            OrderGroupStatusCodeErrorConstants.ERROR
                              .ORDER_SERVICE_DROPDOWN
                          }
                        </FormHelperText>
                      )}
                  </Box>
                </Grid>
              </>
            )}

            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="ShippingModeId"
                >
                  Internal Shipping Mode
                </InputLabel>
                <Select
                  labelId="bIShippingModeId"
                  id="bIShippingModeId"
                  {...register("ShippingModeId")}
                  className={style.selectInput}
                  data-testid="payment-category-id"
                  displayEmpty
                  size="small"
                  fullWidth
                  onChange={(e) => handleInputChange(e, "ShippingModeId")}
                  value={selectedShippingMode || ""}
                  error={!!errors.ShippingModeId}
                >
                  <MenuItem value="">
                    <p className={style.disabledMenuItem}>
                      Select internal shipping mode
                    </p>
                  </MenuItem>
                  {shippingModeSelectOptions.map((option: SelectOption) => {
                    return (
                      <MenuItem
                        value={option.Id}
                        key={option.Id}
                        className={style.menuItem}
                      >
                        {option.Description}
                      </MenuItem>
                    );
                  })}
                </Select>
                {errors.ShippingModeId &&
                  errors.ShippingModeId.type === "required" && (
                    <FormHelperText className={style.error}>
                      {
                        OrderGroupStatusCodeErrorConstants.ERROR
                          .SHIPPING_MODE_DROPDOWN
                      }
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
          </Grid>
        </Box>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`${style.updateBtn} rightAlignedActionBtn`}
        >
          {props.isEditMode ? "UPDATE" : "ADD"}
        </Button>
      </Box>
    </Box>
  );
};

export default AddOrderGroupStatusCode;
