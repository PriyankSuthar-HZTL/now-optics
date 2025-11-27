import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";

import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { orderTypeCode } from "@root/order/src/constants/productDetail.constants";
import { Exchange_Error } from "@/constants/patientOrder.constants";
import { getRemakeReasonApi } from "@/service/exchangeMenu.service";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { generateProductLink } from "@root/host/src/utils/common.utils";
import { GetCommunicationType } from "@root/host/src/service/common.service";
import { getExchangeReason, getExchangeType } from "@/utils/remakeExchange";
import { AlertColor, Box, Button, FormHelperText } from "@mui/material";
import {
  ContactRemakeExchangeModalType,
  ExchangeReasonOption,
  ExchangeTypeOption,
} from "@/types/orderTab.types";

import styles from "./ContactRemakeExchangeModal.module.scss";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const ContactRemakeExchangeModal = (props: ContactRemakeExchangeModalType) => {
  const [exchangeTypeOptions, setExchnageTypeOptions] = useState<
    ExchangeTypeOption[]
  >([]);
  const [exchangeReasonOptions, setExchnageReasonOptions] = useState<
    ExchangeReasonOption[]
  >([]);
  const [selectedExchangeType, setSelectedExchangeType] = useState<number>();
  const [selectedExchangeReason, setSelectedExchangeReason] =
    useState<number>();
  const [isError, setIsError] = useState<boolean>(false);

  const {
    patientId,
    selectedRow,
    setShowRemkaeExchangeModal,
    setRemakeExchangeModal,
  } = props;

  const { showSnackBar } = useSnackBar();
  const router = useRouter();

  const getDropdownApiCalling = async () => {
    const result = await Promise.all([GetCommunicationType("RemakeType")]);
    setExchnageTypeOptions(result[0].data.Result);
  };

  useEffect(() => {
    getDropdownApiCalling();
  }, []);

  useEffect(() => {
    getRemakeReasonApi(selectedRow?.OrderNumber)
      .then((res) => {
        setExchnageReasonOptions(res.data.Result);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  }, [selectedRow?.OrderNumber]);

  const onClose = () => {
    setShowRemkaeExchangeModal(false);
    setRemakeExchangeModal(true);
  };

  const onContinue = () => {
    if (!selectedExchangeType || !selectedExchangeReason) {
      return setIsError(true);
    } else {
      setIsError(false);
    }

    const query: any = {
      ParentOrderId: selectedRow?.Id,
      ParentOrderNumber: selectedRow?.OrderNumber,
      Ordercategory: "E",
      ProductModel: selectedRow?.OrderLineItems[0]?.ItemNumber,
      ProductName: selectedRow?.OrderLineItems[0]?.ProductName,
      ProductVariantNumber:
        selectedRow?.OrderLineItems[0]?.ProductVariantNumber,
      PatientId: patientId,
      ExchangeType: selectedExchangeType,
      ExchangeReason: selectedExchangeReason,
    };

    if (selectedRow?.IsRxActive) {
      query.PrescriptionId = selectedRow?.PrescriptionId;
    }

    if (selectedRow?.OrderTypeCode === orderTypeCode.CONTACT.code) {
      return router.push({
        pathname: `/product/${generateProductLink(
          selectedRow?.OrderLineItems[0]?.SubBrandCode,
          selectedRow?.OrderLineItems[0]?.ProductName,
          selectedRow?.OrderLineItems[0]?.ItemNumber,
          selectedRow?.OrderLineItems[0]?.ProductTypeCode
        )}`,
        query: query,
      });
    }

    if (selectedRow?.OrderTypeCode === orderTypeCode.OTC.code) {
      return router.push({
        pathname: `/product/${generateProductLink(
          selectedRow?.OrderLineItems[0]?.ItemNumber,
          selectedRow?.OrderLineItems[0]?.ProductName,
          selectedRow?.OrderLineItems[0]?.ProductVariantNumber
        )}`,
        query: {
          ParentOrderId: selectedRow?.Id,
          ParentOrderNumber: selectedRow?.OrderNumber,
          Ordercategory: "E",
          ProductModel: selectedRow?.OrderLineItems[0]?.ItemNumber,
          ProductName: selectedRow?.OrderLineItems[0]?.ProductName,
          ProductVariantNumber:
            selectedRow?.OrderLineItems[0]?.ProductVariantNumber,
          PatientId: patientId,
          ExchangeType: selectedExchangeType,
          ExchangeReason: selectedExchangeReason,
          PrescriptionId: selectedRow?.PrescriptionId,
        },
      });
    }
  };

  const filteredExchangeType = getExchangeType(
    exchangeTypeOptions,
    exchangeReasonOptions
  );
  const filteredExchangeReason = getExchangeReason(
    exchangeReasonOptions,
    Number(selectedExchangeType)
  );

  return (
    <Box className={styles.modalContainer}>
      <Box className={styles.headingwrapper}>
        <Box className={styles.headingtext}>
          <h2>{`Exchange On Order Type : ${
            selectedRow?.OrderTypeCode === orderTypeCode.CONTACT.code
              ? "Contact Lens"
              : "OTC"
          }`}</h2>
        </Box>
        <Button className={styles.closeIconWrapper} onClick={onClose}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box className={styles.modalContent}>
        <Box className={styles.modalExchangeContent}>
          <Box className={styles.exchangeBox}>
            <span className={styles.exchangeHeader}>{"Exchange Type"}</span>
            <Select
              fullWidth
              name="right"
              displayEmpty
              className={styles.customSelect}
              onChange={(event) => {
                setSelectedExchangeType(event?.target?.value as number);
              }}
              renderValue={(value) => {
                const option = filteredExchangeType?.find(
                  (exchangetype) => exchangetype?.Id === value
                );
                return value && option?.Description
                  ? option?.Description
                  : "Select exchange type";
              }}
            >
              <MenuItem value="0" key="0" disabled>
                Select Exchange Type
              </MenuItem>
              {filteredExchangeType.map((exchangeType) => {
                return (
                  <MenuItem
                    value={exchangeType.Id}
                    key={`remake-type-${exchangeType.Id}`}
                  >
                    {exchangeType.Description}
                  </MenuItem>
                );
              })}
            </Select>
            {isError && !selectedExchangeType && (
              <FormHelperText error={isError}>
                {Exchange_Error.Enter_Exchange_Type}
              </FormHelperText>
            )}
          </Box>
          <Box className={styles.exchangeBox}>
            <span className={styles.exchangeHeader}>{"Exchange Reason"}</span>
            <Select
              fullWidth
              name="right"
              displayEmpty
              className={styles.customSelect}
              onChange={(event) => {
                setSelectedExchangeReason(event?.target?.value as number);
              }}
              renderValue={(value) => {
                const option = filteredExchangeReason?.find(
                  (exchangereason) => exchangereason?.RemakeReasonId === value
                );
                return value && option?.Description
                  ? option?.Description
                  : "Select exchange reason";
              }}
            >
              <MenuItem value="0" key="0" disabled>
                Select Exchange Reason
              </MenuItem>
              {filteredExchangeReason.map((exchangeReason) => {
                return (
                  <MenuItem
                    value={exchangeReason?.RemakeReasonId}
                    key={`exchange-reason-${exchangeReason?.RemakeReasonId}`}
                  >
                    {exchangeReason?.Description}
                  </MenuItem>
                );
              })}
            </Select>
            {isError && !selectedExchangeReason && (
              <FormHelperText error={isError}>
                {Exchange_Error.Enter_Exchange_Reason}
              </FormHelperText>
            )}
          </Box>
        </Box>
        <Box className={styles.continueButtonContainer}>
          <Button
            className={styles.continueButton}
            color="inherit"
            onClick={onContinue}
          >
            Continue
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default ContactRemakeExchangeModal;
