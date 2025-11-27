import React from "react";
import style from "./RemakeExchange.module.scss";
import {
  Box,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  AlertColor,
  FormHelperText,
} from "@mui/material";
import { GetCommunicationType } from "@root/host/src/service/common.service";
import { SelectOption, remakeReasonDTO } from "@/types/exchangeMenu.types";
import { remakeExchangeDTO } from "@/types/exchangeMenu.types";
import { getRemakeReasonApi } from "../../../../../service/exchangeMenu.service";
import {
  useSnackBar,
} from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@/constants/patientInsurance.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { useRouter } from "next/router";
import { getExchangeReason, getExchangeType } from "@/utils/remakeExchange";

const RemakeExchangeStep1 = (props: {
  formData: remakeExchangeDTO;
  setFormData: React.Dispatch<React.SetStateAction<remakeExchangeDTO>>;
}) => {
  const router = useRouter();
  const query = router.query;
  const [remakeTypeOptions, setRemakeTypeOptions] = React.useState<
    SelectOption[]
  >([]);
  const [remakeReasonOptions, setRemakeReasonOptions] = React.useState<
    remakeReasonDTO[]
  >([]);
  const { showSnackBar } = useSnackBar();
  const getDropdownApiCalling = async () => {
    const result = await Promise.all([GetCommunicationType("RemakeType")]);
    setRemakeTypeOptions(result[0].data.Result);
  };
  React.useEffect(() => {
    getDropdownApiCalling();
  }, []);
  React.useEffect(() => {
    if (query.OrderNumber !== undefined) {
      getRemakeReasonApi(query.OrderNumber.toString())
        .then((res) => {
          setRemakeReasonOptions(res.data.Result);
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
  }, [query.OrderNumber]);

  const getBasicInformationFormData = (
    value: string | number,
    key: string = ""
  ) => {
    if (key === "remakeType") {
      props.setFormData((prev: any) => {
        return {
          ...prev,
          remakeExchangeTypeStep1: {
            ...prev.remakeExchangeTypeStep1,
            remakeReason: {
              value: "0",
              error: false,
              errorMessage: "",
            },
          },
        };
      });
    }
    props.setFormData((prev: any) => {
      return {
        ...prev,
        remakeExchangeTypeStep1: {
          ...prev.remakeExchangeTypeStep1,
          [key]: {
            value: value,
            error: false,
            errorMessage: "",
          },
        },
        productSelectionStep2: {
          ...prev.productSelectionStep2,
        },
      };
    });
  };

  const filteredExchangeType = getExchangeType(
    remakeTypeOptions,
    remakeReasonOptions
  );
  const filteredExchangeReason = getExchangeReason(
    remakeReasonOptions,
    Number(props?.formData?.remakeExchangeTypeStep1?.remakeType?.value)
  );

  return (
    <>
      <Grid item xs={12} md={6}>
        <Box>
          <InputLabel className={style.inputLabel} htmlFor="bIRemakeType">
            Remake Type
          </InputLabel>
          <Select
            labelId="bIRemakeType"
            id="bIRemakeType"
            name="RemakeType"
            className={style.selectInput}
            data-testid="Remake-type-id"
            displayEmpty
            size="small"
            onChange={(e) =>
              getBasicInformationFormData(
                filteredExchangeType?.length !== 0 ? e?.target?.value : "0",
                "remakeType"
              )
            }
            value={
              props?.formData?.remakeExchangeTypeStep1?.remakeType?.value || "0"
            }
            error={props?.formData?.remakeExchangeTypeStep1?.remakeType?.error}
          >
            <MenuItem value="0" key="0" className={style.menuItem} disabled>
              {" "}
              Select Remake Type{" "}
            </MenuItem>
            {filteredExchangeType?.map((option: SelectOption) => {
              return (
                <MenuItem
                  value={option?.Id}
                  key={option?.Id}
                  className={style.menuItem}
                >
                  {option?.Description}
                </MenuItem>
              );
            })}
          </Select>
          {props?.formData?.remakeExchangeTypeStep1?.remakeType.error && (
            <FormHelperText className={style.errorHelperText}>
              {
                props.formData?.remakeExchangeTypeStep1?.remakeType
                  ?.errorMessage
              }
            </FormHelperText>
          )}
        </Box>
      </Grid>
      <Grid item xs={12} md={6}>
        {props?.formData?.remakeExchangeTypeStep1?.remakeType?.value !== "0" &&
        props?.formData?.remakeExchangeTypeStep1?.remakeType?.value !==
          undefined &&
        props?.formData?.remakeExchangeTypeStep1?.remakeType?.value !== "" ? (
          <Box>
            <InputLabel className={style.inputLabel} htmlFor="bIRemakeReason">
              Remake Reason
            </InputLabel>
            <Select
              labelId="bIRemakeReason"
              id="bIRemakeReason"
              name="RemakeReason"
              className={style.selectInput}
              data-testid="Remake-Reason-id"
              displayEmpty
              size="small"
              onChange={(e) =>
                getBasicInformationFormData(
                  filteredExchangeReason?.length !== 0 ? e?.target?.value : "0",
                  "remakeReason"
                )
              }
              value={
                props?.formData?.remakeExchangeTypeStep1?.remakeReason?.value ||
                "0"
              }
              error={
                props?.formData?.remakeExchangeTypeStep1?.remakeReason?.error
              }
            >
              <MenuItem value="0" key="0" className={style.menuItem} disabled>
                {" "}
                Select Remake Reason{" "}
              </MenuItem>
              {filteredExchangeReason?.map((option: remakeReasonDTO) => {
                return (
                  <MenuItem
                    value={option?.RemakeReasonId}
                    key={option?.RemakeReasonId}
                    className={style.menuItem}
                  >
                    {option?.Description}
                  </MenuItem>
                );
              })}
            </Select>
            {props?.formData?.remakeExchangeTypeStep1?.remakeReason.error && (
              <FormHelperText className={style.errorHelperText}>
                {
                  props.formData?.remakeExchangeTypeStep1?.remakeReason
                    ?.errorMessage
                }
              </FormHelperText>
            )}
          </Box>
        ) : null}
      </Grid>
    </>
  );
};

export default RemakeExchangeStep1;
