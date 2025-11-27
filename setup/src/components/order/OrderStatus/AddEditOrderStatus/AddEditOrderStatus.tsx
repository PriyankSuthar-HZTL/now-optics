import MultiSelect from "@/components/common/multiselect/MultiSelect";
import {
  NO_SELECTION_OPTION,
  ORDER_JOURNEY_GROUP_CANCELLED_CODE,
  OrderStatusHeaderErrorConstants,
} from "@/constants/order.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  AddNewOrderStatus,
  EquivalentCancelledOrderStatusDropdown,
  OrderJourneyGroupDropdown,
  OrderStatusCodeDcMappingsDropdown,
  UpdateOrderStatus,
} from "@/service/orderSetup.service";
import { SelectOption } from "@/types/masterSetup.types";
import {
  OrderStatusAddNewDTO,
  OrderStatusEditFormDTO,
  OrderStatusFormDTO,
  OrderStatusUpdateDTO,
} from "@/types/order.types";
import {
  AlertColor,
  Box,
  Button,
  Checkbox,
  FormHelperText,
  InputLabel,
  TextField,
  Typography,
  styled,
} from "@mui/material";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import Dropdown from "../../../common/dropdown/Dropdown";
import style from "./AddEditOrderStatus.module.scss";

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important", // Adjust the value as needed
  },
}));

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const AddEditOrderStatus = (props: {
  handleCloseModal: (reload: boolean) => void;
  formData: OrderStatusEditFormDTO;
  editMode: boolean;
}) => {
  const [selectedOrderJourneyGroup, setSelectedOrderJourneyGroup] =
    useState<string>("");
  const [orderStatusCodeList, setOrderStatusCodeList] = useState<
    SelectOption[]
  >([]);
  const [orderJourneyGroupList, setOrderJourneyGroupList] = useState<
    SelectOption[]
  >([]);
  const [orderJourneyGroupId, setOrderJourneyGroupId] = useState<number>(0);
  const [
    selectedEquivalentCancelledOrderStatus,
    setSelectedEquivalentCancelledOrderStatus,
  ] = useState<string>("");
  const [
    equivalentCancelledOrderStatusList,
    setEquivalentCancelledOrderStatusList,
  ] = useState<SelectOption[]>([]);
  const [
    equivalentCancelledOrderStatusCodeId,
    setEquivalentCancelledOrderStatusCodeId,
  ] = useState<number | null>(0);
  const [
    showEquivalentCancelledStatusDropdown,
    setShowEquivalentCancelledStatusDropdown,
  ] = useState(true);
  const handleClose = () => props.handleCloseModal(false);

  const { showSnackBar } = useSnackBar();
  const [selectedDcMappings, setSelectedDcMappings] = useState<SelectOption[]>(
    []
  );
  const [showConfirmationBox, setShowConfirmationBox] =
    useState<boolean>(false);
  const [confirmationBoxMessage, setConfirmationBoxMessage] =
    useState<string>("");
  const [addFormData, setAddFormData] = useState<OrderStatusAddNewDTO>();
  const [updateFormData, setUpdateFormData] = useState<OrderStatusUpdateDTO>();

  const {
    handleSubmit,
    control,
    formState: { errors },
    setValue,
    clearErrors,
  } = useForm({
    defaultValues: {
      code: props?.editMode ? props?.formData?.Code : "",
      description: props?.editMode ? props?.formData?.Description : "",
      orderJourneyGroup: "",
      equivalentCancelledOrderStatus: "",
      webStatus: props?.editMode ? props?.formData?.WebStatus : "",
      isRevertAllowed: props?.editMode
        ? props?.formData?.IsRevertAllowed
        : false,
      isCourierTrackingMandatory: props?.editMode
        ? props?.formData?.IsCourierTrackingMandatory
        : false,
      shouldRemoveFrameFromStagingBin: props?.editMode
        ? props?.formData?.ShouldRemoveFrameFromStagingBin
        : false,
      orderStatusCodeDcmappings: [],
    },
    mode: "onChange",
  });

  const onSubmit = (payload: OrderStatusFormDTO) => {
    const {
      code,
      description,
      webStatus,
      isRevertAllowed,
      isCourierTrackingMandatory,
      shouldRemoveFrameFromStagingBin,
      orderStatusCodeDcmappings,
    } = payload;
    const mappedOrderStatusCodeDcmappings = orderStatusCodeDcmappings.map(
      (el) => el.Id
    );
    if (props.editMode) {
      const api_payload: OrderStatusUpdateDTO = {
        id: props?.formData.Id,
        code,
        description,
        webStatus,
        orderJourneyGroupId: orderJourneyGroupId,
        isRevertAllowed,
        isCourierTrackingMandatory,
        shouldRemoveFrameFromStagingBin,
        orderStatusCodeDcmappings: mappedOrderStatusCodeDcmappings,
        isOverride: false,
        equivalentCancelledOrderStatusCodeId:
          showEquivalentCancelledStatusDropdown &&
          equivalentCancelledOrderStatusCodeId !== 0
            ? equivalentCancelledOrderStatusCodeId
            : null,
      };
      setUpdateFormData(api_payload);
      updateDetails(false, api_payload);
    } else {
      const api_payload: OrderStatusAddNewDTO = {
        code,
        description,
        orderJourneyGroupId: orderJourneyGroupId,
        webStatus,
        isRevertAllowed,
        isCourierTrackingMandatory,
        shouldRemoveFrameFromStagingBin,
        orderStatusCodeDcmappings: mappedOrderStatusCodeDcmappings,
        isOverride: false,
        equivalentCancelledOrderStatusCodeId:
          showEquivalentCancelledStatusDropdown &&
          equivalentCancelledOrderStatusCodeId !== 0
            ? equivalentCancelledOrderStatusCodeId
            : null,
      };
      setAddFormData(api_payload);
      createNew(false, api_payload);
    }
  };

  const updateDetails = (
    IsOverride: boolean,
    payload?: OrderStatusUpdateDTO
  ) => {
    let modifiedAddaddFormDataFormData: OrderStatusUpdateDTO;
    if (IsOverride) {
      modifiedAddaddFormDataFormData = {
        ...updateFormData!,
        isOverride: IsOverride,
      };
    }
    UpdateOrderStatus(IsOverride ? modifiedAddaddFormDataFormData! : payload!)
      .then((response) => {
        if (response?.data.Result) {
          showSnackBar(
            response?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.handleCloseModal(true);
          setConfirmationBoxMessage("");
        } else {
          setConfirmationBoxMessage(response?.data?.SuccessMessage);
          setShowConfirmationBox(true);
        }
      })
      .catch((error: any) => {
        const message = error.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const createNew = (IsOverride: boolean, payload?: OrderStatusAddNewDTO) => {
    let modifiedAddaddFormDataFormData: OrderStatusAddNewDTO;
    if (IsOverride) {
      modifiedAddaddFormDataFormData = {
        ...addFormData!,
        isOverride: IsOverride,
      };
    }
    AddNewOrderStatus(IsOverride ? modifiedAddaddFormDataFormData! : payload!)
      .then((response) => {
        if (response?.data.Result) {
          showSnackBar(
            response?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.handleCloseModal(true);
          setConfirmationBoxMessage("");
        } else {
          setConfirmationBoxMessage(response?.data?.SuccessMessage);
          setShowConfirmationBox(true);
        }
      })
      .catch((error) => {
        const message = error.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const getOrderStatusCodeDcMappings = () => {
    OrderStatusCodeDcMappingsDropdown()
      .then((resp) => {
        const orderStatusCode: SelectOption[] = resp.data.Result;
        setOrderStatusCodeList(orderStatusCode);
        if (!props?.editMode) return;
        const orderStatusCodeDcMappings: SelectOption[] =
          orderStatusCode?.filter((el) =>
            props?.formData.OrderStatusCodeDcmappings.includes(el.Id)
          );
        if (orderStatusCodeDcMappings) {
          setSelectedDcMappings(orderStatusCodeDcMappings);
          if (orderStatusCodeDcMappings.length !== 0) {
            setValue(
              "orderStatusCodeDcmappings",
              orderStatusCodeDcMappings as never[],
              { shouldValidate: true }
            );
          }
        }
      })
      .catch((error) => {
        const message = error.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const getOrderJourneyGroupDropdown = () => {
    OrderJourneyGroupDropdown()
      .then((resp) => {
        const orderJourneyGroupList: SelectOption[] = resp.data.Result;
        setOrderJourneyGroupList(orderJourneyGroupList);
        if (!props?.editMode) return;
        const orderJourneyGroupData = orderJourneyGroupList?.find(
          (el) => el.Id === props?.formData.OrderJourneyGroupId
        );
        if (orderJourneyGroupData) {
          setSelectedOrderJourneyGroup(orderJourneyGroupData.Description);
          setValue("orderJourneyGroup", orderJourneyGroupData.Description, {
            shouldValidate: true,
          });
        }
      })
      .catch((error) => {
        const message = error.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const getEquivalentCancelledOrderStatusDropdown = () => {
    EquivalentCancelledOrderStatusDropdown()
      .then((resp) => {
        let equivalentCancelledOrderStatusList: SelectOption[] = [
          NO_SELECTION_OPTION,
          ...resp.data.Result,
        ];
        setEquivalentCancelledOrderStatusList(
          equivalentCancelledOrderStatusList
        );
        if (!props?.editMode) return;
        const equivalentCancelledOrderStatusData =
          equivalentCancelledOrderStatusList?.find(
            (el) =>
              el.Id === props?.formData.EquivalentCancelledOrderStatusCodeId
          );
        if (equivalentCancelledOrderStatusData) {
          setSelectedEquivalentCancelledOrderStatus(
            equivalentCancelledOrderStatusData.Description
          );
          setValue(
            "equivalentCancelledOrderStatus",
            equivalentCancelledOrderStatusData.Description,
            {
              shouldValidate: false,
            }
          );
        }
      })
      .catch((error) => {
        const message = error.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  useEffect(() => {
    getOrderStatusCodeDcMappings();
    getOrderJourneyGroupDropdown();
    getEquivalentCancelledOrderStatusDropdown();
    if (props?.editMode) {
      setOrderJourneyGroupId(props?.formData?.OrderJourneyGroupId);
      setEquivalentCancelledOrderStatusCodeId(
        props?.formData?.EquivalentCancelledOrderStatusCodeId
      );
    }
  }, []);

  useEffect(() => {
    handleShowEquivalentCancelledStatusDropdown();
  }, [orderJourneyGroupId, orderJourneyGroupList]);

  const handleShowEquivalentCancelledStatusDropdown = () => {
    if (orderJourneyGroupId === 0 || orderJourneyGroupList.length === 0) return;
    const code = orderJourneyGroupList.filter(
      (item) => item.Id === orderJourneyGroupId
    )[0].Code;
    if (code === ORDER_JOURNEY_GROUP_CANCELLED_CODE)
      setShowEquivalentCancelledStatusDropdown(false);
    else setShowEquivalentCancelledStatusDropdown(true);
  };

  const validateCode = (code: string) => {
    if (!code.trim()) {
      return OrderStatusHeaderErrorConstants.ERROR.INVALID_CODE;
    } else if (code.trim().length > 50) {
      return OrderStatusHeaderErrorConstants.ERROR.CODE_MAX_LENGTH;
    }
    return true;
  };

  const validateDescription = (desc: string) => {
    if (!desc.trim()) {
      return OrderStatusHeaderErrorConstants.ERROR.INVALID_DESCRIPTION;
    } else if (desc.trim().length > 100) {
      return OrderStatusHeaderErrorConstants.ERROR.DESCRIPTION_MAX_LENGTH;
    }
    return true;
  };

  const validateWebStatus = (webStatus: string) => {
    if (!webStatus.trim()) {
      return OrderStatusHeaderErrorConstants.ERROR.INVALID_WEB_STATUS;
    } else if (webStatus.trim().length > 100) {
      return OrderStatusHeaderErrorConstants.ERROR.WEB_STATUS_MAX_LENGTH;
    }
    return true;
  };

  useEffect(() => {
    if (props?.formData?.Code) {
      setValue("code", props.formData.Code);
    }
  }, [props?.formData?.Code]);

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {props?.editMode ? "Edit Order Status" : "Add Order Status"}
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
          <div>
            <Controller
              name="code"
              control={control}
              rules={{
                required: OrderStatusHeaderErrorConstants.ERROR.CODE,
                validate: validateCode,
              }}
              defaultValue={props?.formData?.Code}
              render={({ field, fieldState }) => (
                <div>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="orderStatusCode"
                  >
                    Code *
                  </InputLabel>
                  <CustomTextField
                    margin="normal"
                    variant="outlined"
                    fullWidth
                    disabled={props?.editMode}
                    id="orderStatusCode"
                    placeholder="Enter the code"
                    error={!!fieldState?.error}
                    className={style.textInput}
                    {...field}
                  />
                  {errors.code && (
                    <FormHelperText error>
                      {errors?.code?.message as string}
                    </FormHelperText>
                  )}
                </div>
              )}
            />

            <Controller
              name="description"
              control={control}
              rules={{
                required: OrderStatusHeaderErrorConstants.ERROR.DESCRIPTION,
                validate: validateDescription,
              }}
              render={({ field, fieldState }) => (
                <div>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="orderStatusDesc"
                  >
                    Description *
                  </InputLabel>
                  <CustomTextField
                    margin="normal"
                    variant="outlined"
                    fullWidth
                    id="orderStatusDesc"
                    placeholder="Enter the description"
                    error={!!fieldState?.error}
                    className={style.textInput}
                    {...field}
                  />
                  {errors.description && (
                    <FormHelperText error>
                      {errors?.description?.message as string}
                    </FormHelperText>
                  )}
                </div>
              )}
            />

            <Controller
              name="orderJourneyGroup"
              control={control}
              rules={{
                required:
                  OrderStatusHeaderErrorConstants.ERROR.ORDER_JOURNEY_GROUP,
              }}
              render={({ field, fieldState }) => (
                <div>
                  <Dropdown
                    firstItem="Select order journey group"
                    label="Order Journey Group"
                    value={selectedOrderJourneyGroup}
                    list={orderJourneyGroupList}
                    showLabel={true}
                    error={!!fieldState?.error}
                    selectedData={(data) => setOrderJourneyGroupId(data.Id)}
                    handleChange={(event: any) => {
                      setSelectedOrderJourneyGroup(event.target.value);
                      field.onChange(event);
                    }}
                    width="100%"
                  />
                  {errors.orderJourneyGroup && (
                    <FormHelperText error>
                      {errors.orderJourneyGroup.message as string}
                    </FormHelperText>
                  )}
                </div>
              )}
            />

            {showEquivalentCancelledStatusDropdown && (
              <Controller
                name="equivalentCancelledOrderStatus"
                control={control}
                render={({ field, fieldState }) => (
                  <div>
                    <Dropdown
                      firstItem="Select equivalent cancelled order status"
                      label="Equivalent Cancelled Order Status"
                      value={selectedEquivalentCancelledOrderStatus}
                      list={equivalentCancelledOrderStatusList}
                      showLabel={true}
                      isRequired={false}
                      selectedData={(data) =>
                        setEquivalentCancelledOrderStatusCodeId(data.Id)
                      }
                      handleChange={(event: any) => {
                        setSelectedEquivalentCancelledOrderStatus(
                          event.target.value
                        );
                        field.onChange(event);
                      }}
                      width="100%"
                    />
                  </div>
                )}
              />
            )}

            <Controller
              name="webStatus"
              control={control}
              rules={{
                required: OrderStatusHeaderErrorConstants.ERROR.WEB_STATUS,
                validate: validateWebStatus,
              }}
              render={({ field, fieldState }) => (
                <div>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="orderStatusWebStatus"
                  >
                    Web Status *
                  </InputLabel>
                  <CustomTextField
                    margin="normal"
                    variant="outlined"
                    fullWidth
                    id="orderStatusWebStatus"
                    placeholder="Enter the web status"
                    error={!!fieldState?.error}
                    className={style.textInput}
                    {...field}
                  />
                  {errors.webStatus && (
                    <FormHelperText error>
                      {errors?.webStatus?.message as string}
                    </FormHelperText>
                  )}
                </div>
              )}
            />

            <div className={style.checkBoxWrapper}>
              <Controller
                name="isRevertAllowed"
                control={control}
                render={({ field }) => (
                  <div className={style.innerWrapper}>
                    <Checkbox
                      sx={{ paddingLeft: "0px" }}
                      {...field}
                      checked={field.value}
                      size="small"
                    />
                    <InputLabel
                      className={style.checkBoxInputLabel}
                      htmlFor="orderStatusIsRevertAllowed"
                    >
                      Is Revert Allowed
                    </InputLabel>
                  </div>
                )}
              />
              <Controller
                name="isCourierTrackingMandatory"
                control={control}
                render={({ field }) => (
                  <div className={style.innerWrapper}>
                    <Checkbox {...field} checked={field.value} size="small" />
                    <InputLabel
                      className={style.checkBoxInputLabel}
                      htmlFor="orderStatusIsCourierTrackingMandatory"
                    >
                      Is Courier Tracking Mandatory
                    </InputLabel>
                  </div>
                )}
              />
            </div>
            <div className={style.checkBoxWrapper}>
              <Controller
                name="shouldRemoveFrameFromStagingBin"
                control={control}
                render={({ field }) => (
                  <div className={style.innerWrapper}>
                    <Checkbox
                      sx={{ paddingLeft: "0px" }}
                      {...field}
                      checked={field.value}
                      size="small"
                    />
                    <InputLabel
                      className={style.checkBoxInputLabel}
                      htmlFor="shouldRemoveFrameFromStagingBin"
                    >
                      Should Remove From Staging Bin
                    </InputLabel>
                  </div>
                )}
              />
            </div>
            <Controller
              name="orderStatusCodeDcmappings"
              control={control}
              render={({ fieldState }) => (
                <MultiSelect
                  label={
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="CompanyCategoryMappings"
                    >
                      Dc Lab Status Name
                    </InputLabel>
                  }
                  list={orderStatusCodeList}
                  value={selectedDcMappings}
                  changeHandler={(newValue: any) => {
                    setSelectedDcMappings(newValue);
                    clearErrors("orderStatusCodeDcmappings");
                    setValue("orderStatusCodeDcmappings", newValue);
                  }}
                  placeHolderText="Select dc lab status name"
                  keyName="CompanyCategoryMappings"
                  required={false}
                  err={{
                    error: fieldState.error ? true : false,
                    errorMessage:
                      OrderStatusHeaderErrorConstants.ERROR
                        .ORDER_STATUS_CODE_DCMAPPINGS,
                  }}
                />
              )}
            />
          </div>
        </Box>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`${style.addBtn} rightAlignedActionBtn`}
        >
          {props.editMode ? "Update" : "Add"}
        </Button>
      </Box>
      {showConfirmationBox && (
        <ConfirmationModal
          content={confirmationBoxMessage}
          open={showConfirmationBox}
          handleClose={() => {
            setShowConfirmationBox(false);
          }}
          performAction={() => {
            setShowConfirmationBox(false);
            if (props?.editMode) {
              updateDetails(true);
              return;
            }
            createNew(true);
          }}
          Id={1}
          btnOneText="NO"
          btnTwoText="YES"
        />
      )}
    </Box>
  );
};

export default AddEditOrderStatus;
