import { PatientAddCreditModalProps } from "@/types/Patient.types";
import style from "./PatientAddCreditModal.module.scss";
import {
  AlertColor,
  Autocomplete,
  Box,
  Button,
  CircularProgress,
  Divider,
  TextField,
  debounce,
} from "@mui/material";
import dynamic from "next/dynamic";
import { FunctionComponent, useEffect, useState } from "react";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import Image from "next/image";
import searchIcon from "@root/assets/Images/icons/searchIcon.svg";
import React from "react";
import { ERROR_MESSAGE } from "@/constants/patientOverview.constants";
import {
  AddPatientCreditPayloadType,
  PatientAddCreditFormDTO,
  PatientOrderDataType,
} from "@/types/overview.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import {
  addPatientCreditInOverview,
  getPatientOrders,
} from "@/service/overview.service";
import {
  DEBOUNCE_TIME,
  SNACKBAR_COLOR_TYPE,
  onlyNumberRegex,
} from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const PatientAddCreditModal = (props: PatientAddCreditModalProps) => {
  const INITIAL_VALUE = {
    orderNumber: {
      value: "",
      error: false,
      errorMessage: ERROR_MESSAGE.ORDER_NUMBER,
    },
    creditAmount: {
      value: "",
      error: false,
      errorMessage: ERROR_MESSAGE.CREDIT_AMOUNT,
    },
    remark: {
      value: "",
      error: false,
    },
  };
  const { patientOverviewData } = props;
  const { showSnackBar } = useSnackBar();
  const [patientOrdersData, setPatientOrdersData] = React.useState<
    PatientOrderDataType[]
  >([]);
  const [loading, setLoading] = React.useState(false);
  const [formValues, setFormValues] =
    useState<PatientAddCreditFormDTO>(INITIAL_VALUE);
  const [confirmationModalOpen, setConfirmationModalOpen] =
    useState<boolean>(false);
  const [storeId, setStoreId] = React.useState<string | null>(null);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreId(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      );
    }
  }, [typeof window !== "undefined" && localStorage.getItem("selectedStore")]);

  const handleClose = () => props.setAddCreditModalOpen(false);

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

  const getSearchDataForPatientOrders = debounce(
    async (orderNumber: string) => {
      setPatientOrdersData([]);
      if (orderNumber.length > 2 && onlyNumberRegex.test(orderNumber)) {
        await getPatientOrders(
          patientOverviewData?.PatientId.toString() as string,
          orderNumber
        )
          .then((res) => {
            setLoading(false);
            setPatientOrdersData(res.data.Result);
          })
          .catch((error) => {
            setLoading(false);
            showSnackBar(
              error.response
                ? error.response.data.Error.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
          });
      }
      setLoading(false);
    },
    DEBOUNCE_TIME
  );

  const addPatientCredit = async () => {
    const payload: AddPatientCreditPayloadType = {
      PatientId: patientOverviewData?.PatientId as number,
      OrderNumber: formValues.orderNumber.value,
      StoreId: Number(storeId),
      Remarks: formValues.remark.value,
      Amount: Number(formValues.creditAmount.value),
    };
    await addPatientCreditInOverview(payload)
      .then((res) => {
        props.setIsGridReload(!props.isGridReload);
        setConfirmationModalOpen(false);
        props.setAddCreditModalOpen(false);
        props.setIsOverviewApiCall(!props.isOverviewApiCall);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formFields = Object.keys(formValues);
    let newFormValues = { ...formValues };
    let isError = false;

    for (let index = 0; index < formFields.length; index++) {
      const currentField = formFields[index];
      const currentValue =
        formValues[currentField as keyof typeof formValues].value;
      if (
        currentField === "orderNumber" &&
        (!currentValue || parseFloat(currentValue) <= 0)
      ) {
        newFormValues.orderNumber.errorMessage = ERROR_MESSAGE.ORDER_NUMBER;
        newFormValues.orderNumber.error = true;
        isError = true;
      } else if (currentField === "creditAmount" && !currentValue) {
        newFormValues.creditAmount.errorMessage = ERROR_MESSAGE.CREDIT_AMOUNT;
        newFormValues.creditAmount.error = true;
        isError = true;
      } else if (
        currentField === "creditAmount" &&
        parseFloat(currentValue) <= 0
      ) {
        newFormValues.creditAmount.errorMessage =
          ERROR_MESSAGE.CREDIT_AMOUNT_LOWER_LIMIT;
        newFormValues.creditAmount.error = true;
        isError = true;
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
    if (!isError) {
      setConfirmationModalOpen(true);
    }
  };

  return (
    <div className={style.addCreditModalContainer}>
      <div className={style.headingwrapper}>
        <h1 className={style.headingText}>Add Patient Credit</h1>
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
        <div className={style.nameIdSection}>
          <span className={style.sectionText}>
            Patient Name :{" "}
            {patientOverviewData?.FirstName +
              " " +
              patientOverviewData?.LastName}
          </span>
          <span className={style.sectionText}>
            Patient ID : #{patientOverviewData?.PatientId}
          </span>
        </div>
        <Box
          component="form"
          onSubmit={handleSubmit}
          data-testid="form"
          noValidate
          className={style.formFields}
        >
          <label className={style.formLabel}>Order Number*</label>
          <Box className={style.searchSection}>
            <Autocomplete
              options={patientOrdersData}
              sx={{ width: "100%" }}
              data-testid="autocomplete-search"
              noOptionsText={"No Records Found"}
              loading={loading}
              getOptionLabel={(option) => option.Description}
              onInputChange={(event, newInputValue, reason) => {
                if (
                  newInputValue.length > 0 &&
                  reason === "input" &&
                  !patientOrdersData.find(
                    (item) => item?.Description === newInputValue
                  )
                ) {
                  setLoading(true),
                    getSearchDataForPatientOrders(newInputValue);
                }
              }}
              onChange={(e, value) => {
                if (value) {
                  setFormValues({
                    ...formValues,
                    orderNumber: {
                      value: value?.Description,
                      error: false,
                      errorMessage: "",
                    },
                  });
                }
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder="Order Number"
                  className={style.textInput}
                  InputProps={{
                    ...params.InputProps,
                    endAdornment: (
                      <React.Fragment>
                        {loading ? (
                          <CircularProgress
                            color="inherit"
                            size={14}
                            sx={{ marginRight: "10px" }}
                          />
                        ) : null}
                        <Image
                          src={searchIcon}
                          width={14}
                          height={15}
                          alt="search-icon"
                          style={{ marginRight: "-20px" }}
                        />
                      </React.Fragment>
                    ),
                  }}
                  error={formValues.orderNumber.error}
                  helperText={
                    formValues.orderNumber.error &&
                    formValues.orderNumber.errorMessage
                  }
                />
              )}
            />
          </Box>
          <label className={style.formLabel}>Credit Amount*</label>
          <TextField
            margin="normal"
            required
            type="text"
            id="creditAmount"
            placeholder="Credit Amount"
            name="creditAmount"
            className={style.textInput}
            value={formValues.creditAmount.value}
            onChange={handleChange}
            error={formValues.creditAmount.error}
            helperText={
              formValues.creditAmount.error &&
              formValues.creditAmount.errorMessage
            }
            onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
              e.target.value = e.target.value.replace(/[^0-9.]/g, "");
            }}
          />
          <label className={style.formLabel}>Remark</label>
          <TextField
            margin="normal"
            fullWidth
            id="remark"
            placeholder="Remark"
            name="remark"
            className={`${style.remarkTextarea} ${style.textField}`}
            multiline
            rows={4}
            value={formValues.remark.value}
            onChange={handleChange}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            className={style.addCreditBtn}
            data-testid="add-credit"
          >
            ADD
          </Button>
        </Box>
      </div>
      {confirmationModalOpen && (
        <ConfirmationModal
          content={"Do you want to proceed?"}
          open={confirmationModalOpen}
          handleClose={() => {
            setConfirmationModalOpen(false);
          }}
          performAction={addPatientCredit}
          Id={patientOverviewData?.PatientId as number}
          btnOneText={"NO"}
          btnTwoText={"YES"}
        />
      )}
    </div>
  );
};

export default PatientAddCreditModal;
