import {
  CancellationReasonsDTO,
  CancelReorderModalDTO,
  CancelReorderModalProps,
} from "@/types/easyReorder.types";
import style from "./CancelReordeModal.module.scss";
import {
  AlertColor,
  Button,
  FormControl,
  FormHelperText,
  MenuItem,
  Select,
  SelectChangeEvent,
} from "@mui/material";
import { FunctionComponent, useEffect, useState } from "react";
import { getAllMasterLookupByType } from "@root/host/src/service/common.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@/constants/patientInsurance.constants";
import {
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import {
  canelEasyReorderSubscriptionForAssociate,
  canelEasyReorderSubscriptionForPatient,
} from "@/service/easyReorder.service";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const INITIAL_VALUE = {
  reason: {
    value: "",
    error: false,
    errorMessage: "",
  },
};

const CancelReorderModal = (props: CancelReorderModalProps) => {
  const { showSnackBar } = useSnackBar();
  const [formValues, setFormValues] =
    useState<CancelReorderModalDTO>(INITIAL_VALUE);
  const [cancellationOptions, setCancellationOptions] = useState<
    CancellationReasonsDTO[] | null
  >(null);
  const { fetchRecaptchaToken } = useRecaptchaToken();

  const handleClose = () => props.setOpenCancelReorderModal(false);

  useEffect(() => {
    getAllCancellationReasons("EasyReOrderCancellationReason");
  }, []);

  const getAllCancellationReasons = async (type: string) => {
    getAllMasterLookupByType(type)
      .then((response) => {
        if (response?.status === 200) {
          setCancellationOptions(response?.data?.Result || []);
        }
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleSelectChange = (e: SelectChangeEvent<number | string>) => {
    const { name, value } = e.target;

    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value,
        error: false,
      },
    });
  };

  const handleCancelReorder = async () => {
    if (!formValues.reason.value) {
      setFormValues({
        ...formValues,
        reason: {
          ...formValues.reason,
          error: true,
          errorMessage: "Please select a reason for cancellation",
        },
      });
      return;
    }
    const payload = {
      subscriptionId: props.autoShipId,
      cancellationReasonId: Number(formValues.reason.value),
    };
    if (props.userType === USER_TYPE.PATIENT) {
      const token = await fetchRecaptchaToken("CANCEL_REORDER_SUBSCRIPTION");
      canelEasyReorderSubscriptionForPatient(payload, token)
        .then((response) => {
          showSnackBar(
            response?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setOpenCancelReorderModal(false);
          props.setOpenAutoShipSideBar(false);
          props.getMyAccountEasyReorder && props.getMyAccountEasyReorder();
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else {
      canelEasyReorderSubscriptionForAssociate(payload)
        .then((response) => {
          showSnackBar(
            response?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setOpenCancelReorderModal(false);
          props.setOpenAutoShipSideBar(false);
          props.getMyAccountEasyReorder && props.getMyAccountEasyReorder();
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  return (
    <div className={style.cancelReorderModalContainer}>
      <div className={style.headingwrapper}>
        <div className={style.closeIconWrapper} data-testid="close-icon">
          <div className={style.crossIcon} onClick={handleClose}>
            <IconSVG
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="#4d4d4d"
              name="modal_cross"
            />
          </div>
        </div>
        <h1 className={style.headingText}>Cancel your Reorder &amp; Save?</h1>
      </div>
      <ul className={style.listStyle}>
        <li className={style.listItem}>
          You will no longer receive your additional discount.
        </li>
        <li className={style.listItem}>
          We will cancel any orders that haven&apos;t started the delivery
          process.
        </li>
      </ul>
      <div className={style.selectContainer}>
        <span className={style.reasonText}>
          Let us know why you&apos;re cancelling.
        </span>
        <FormControl
          fullWidth
          className={style.selectSection}
          error={formValues.reason.error}
        >
          <Select
            id="reason"
            name="reason"
            data-testid="reason"
            displayEmpty
            defaultValue=""
            value={formValues.reason.value}
            onChange={handleSelectChange}
            renderValue={(value) => {
              const option: any = cancellationOptions?.find(
                ({ Id }) => Id === Number(value)
              );
              return value
                ? option?.Description
                : "Select reason for cancellation";
            }}
            MenuProps={{
              style: {
                zIndex: 2002,
              },
            }}
          >
            {cancellationOptions?.map((item: any, index) => {
              return (
                <MenuItem key={index} value={item.Id}>
                  {item.Description}
                </MenuItem>
              );
            })}
          </Select>
          <FormHelperText className={style.genderErrorText}>
            {formValues.reason.error && formValues.reason.errorMessage}
          </FormHelperText>
        </FormControl>
      </div>
      <div className={style.cancelBtnContainer}>
        <Button
          fullWidth
          variant="contained"
          className={style.cancelBtn}
          data-testid="create-account"
          onClick={handleCancelReorder}
        >
          Cancel
        </Button>
      </div>
    </div>
  );
};

export default CancelReorderModal;
