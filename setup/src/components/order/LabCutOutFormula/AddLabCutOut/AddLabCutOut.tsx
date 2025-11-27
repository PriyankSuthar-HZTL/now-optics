import style from "./AddLabCutOut.module.scss";
import React, { useEffect, useState } from "react";
import {
  AlertColor,
  Autocomplete,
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
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { useForm } from "react-hook-form";
import { AddLabCutOutFormulaProps } from "@/types/Permission.types";
import { FormDataLabCutOutFormulaDTO } from "@/types/order.types";
import {
  AllowedLabCutOutFormulaKeywords,
  DefaultLabCutOutFormData,
  LabCutOutFormulaErrorConstants,
} from "@/constants/order.constants";
import {
  AddNewLabCutOutFormula,
  EditLabCutOffFormula,
  GetLabDropdownByFilterText,
  GetLabGroupDropdown,
  getLabCutOutFormulaById,
} from "@/service/orderSetup.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SelectOption } from "@/types/Store.types";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddLabCutOutFormula = (props: AddLabCutOutFormulaProps) => {
  const [inputValue, setInputValue] = useState("");
  const [labGroupSelectOptions, setLabGroupSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [labSelectOptions, setLabSelectOptions] = useState<SelectOption[]>([]);

  const [selectedLabGroup, setSelectedLabgroup] = useState("");
  const [selectedLab, setSelectedLab] = useState<SelectOption>();

  const { showSnackBar } = useSnackBar();

  const handleInputChange = (event: any, type: string) => {
    switch (type) {
      case "LabGroupId":
        setSelectedLabgroup(event.target.value);
        break;
    }
  };

  const handleClose = () => {
    props.setModalOpen(false);
    props.setIsEditMode(false);
  };

  const getPrefilledFieldData = async () => {
    const result = await Promise.all([GetLabGroupDropdown()]);
    setLabGroupSelectOptions(result[0].data.Result);
  };

  useEffect(() => {
    getPrefilledFieldData();
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
    setValue,
    control,
    setError,
    clearErrors,
  } = useForm<FormDataLabCutOutFormulaDTO>({
    defaultValues: props.isEditMode
      ? async () => {
          const result = await Promise.all([
            getLabCutOutFormulaById(props.selectedLabCutOutId),
          ]);
          setSelectedLabgroup(result[0].data.Result.LabGroupId);
          setLabSelectOptions([result[0].data.Result.LabDetails]);
          setSelectedLab(result[0].data.Result.LabDetails);
          return {
            ...result[0].data.Result,
            LabId: result[0].data.Result.LabDetails.Description,
          };
        }
      : DefaultLabCutOutFormData,
    mode: "onChange",
  });

  const onSubmit = (data: FormDataLabCutOutFormulaDTO) => {
    const postData = {
      ...data,
      LabId: selectedLab ? selectedLab.Id : "",
    };
    if (!props.isEditMode) {
      AddNewLabCutOutFormula(postData)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getLabCutOffTableData();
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
      EditLabCutOffFormula(postData)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.getLabCutOffTableData();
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

  const handleLabInputChange = (event: any, newInputValue: string) => {
    setInputValue(newInputValue);
    if (newInputValue.length >= 3) {
      GetLabDropdownByFilterText(newInputValue)
        .then((response) => {
          if (Array.isArray(response.data.Result.Data)) {
            setLabSelectOptions(response.data.Result.Data);
          } else {
            setLabSelectOptions([]);
          }
        })
        .catch((error) => {});
    }
  };

  const blockInvalidChar = (e: any) =>
    ["e", "E", "+", "-"].includes(e.key) && e.preventDefault();

  const validateCutOutFormulaFormValue = (
    inputString: string,
    acceptedWords: any
  ) => {
    const regex = /@([A-Za-z_][A-Za-z0-9_]*)/g;
    const matches = inputString.match(regex);

    if (matches) {
      const extractedWords = matches.map((match) =>
        match.slice(1).toLowerCase()
      );
      const allWordsValid = extractedWords.every((word) =>
        acceptedWords.some(
          (acceptedWord: any) => acceptedWord.toLowerCase() === word
        )
      );

      return allWordsValid;
    } else {
      return false;
    }
  };

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {props.isEditMode ? "Edit" : "Add"} Lab Cut Out Formula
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
                <InputLabel className={style.inputLabel} htmlFor="LabGroupId">
                  Lab Group*
                </InputLabel>
                <Select
                  labelId="bILabGroupId"
                  id="bILabGroupId"
                  {...register("LabGroupId", {
                    required: true,
                  })}
                  className={style.selectInput}
                  data-testid="payment-category-id"
                  displayEmpty
                  size="small"
                  fullWidth
                  onChange={(e) => {
                    handleInputChange(e, "LabGroupId");
                    clearErrors("LabGroupId");
                  }}
                  value={selectedLabGroup}
                  error={!!errors.LabGroupId}
                >
                  <MenuItem value="" disabled>
                    {" "}
                    <p className={style.disabledMenuItem}>
                      Select lab group
                    </p>{" "}
                  </MenuItem>
                  {labGroupSelectOptions.map((option: SelectOption) => {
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
                {errors.LabGroupId && (
                  <FormHelperText className={style.error}>
                    {LabCutOutFormulaErrorConstants.ERROR.LAB_GROUP}
                  </FormHelperText>
                )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel className={style.inputLabel} htmlFor="LabId">
                  Lab
                </InputLabel>
                <Autocomplete
                  id="bILabId"
                  {...register("LabId")}
                  options={
                    labSelectOptions.length === 0 ? [] : labSelectOptions
                  }
                  getOptionLabel={(option: any) =>
                    Object.entries(option).length === 0
                      ? ""
                      : option.Description
                  }
                  inputValue={inputValue}
                  onInputChange={handleLabInputChange}
                  data-testid="payment-category-id"
                  size="small"
                  fullWidth
                  onChange={(e, newValue: any) => {
                    setSelectedLab(newValue);
                    clearErrors("LabId");
                    setValue("LabId", newValue ? newValue.Description : "");
                  }}
                  value={selectedLab}
                  defaultValue={selectedLab}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      className={style.textField}
                      placeholder="Select lab"
                      error={!!errors.LabId}
                    />
                  )}
                />
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel className={style.inputLabel} htmlFor="SequenceNo">
                  Sequence Number*
                </InputLabel>
                <TextField
                  variant="outlined"
                  type="number"
                  {...register("SequenceNo", { required: true, maxLength: 9 })}
                  onKeyDown={blockInvalidChar}
                  placeholder="Enter the sequence number"
                  className={style.textInput}
                  error={!!errors.SequenceNo}
                  fullWidth
                />
                {errors.SequenceNo && errors.SequenceNo.type === "required" && (
                  <FormHelperText className={style.error}>
                    {LabCutOutFormulaErrorConstants.ERROR.SEQUENCE_NUMBER}
                  </FormHelperText>
                )}
                {errors.SequenceNo &&
                  errors.SequenceNo.type === "maxLength" && (
                    <FormHelperText className={style.error}>
                      {
                        LabCutOutFormulaErrorConstants.ERROR
                          .SEQUENCE_NUMBER_MAX_LENGTH
                      }
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="CutOutFormula1"
                >
                  Cut Out Formula*
                </InputLabel>
                <TextField
                  variant="outlined"
                  {...register("CutOutFormula1", {
                    required: true,
                    maxLength: 200,
                    validate: {
                      checkValidCutOutFormula: (value) =>
                        validateCutOutFormulaFormValue(
                          value,
                          AllowedLabCutOutFormulaKeywords
                        ),
                    },
                  })}
                  placeholder="Enter the cut out formula"
                  className={style.textInput}
                  error={!!errors.CutOutFormula1}
                  fullWidth
                />
                {errors.CutOutFormula1 &&
                  errors.CutOutFormula1.type === "required" && (
                    <FormHelperText className={style.error}>
                      {LabCutOutFormulaErrorConstants.ERROR.CUT_OUT_FORMULA}
                    </FormHelperText>
                  )}
                {errors.CutOutFormula1 &&
                  errors.CutOutFormula1.type === "maxLength" && (
                    <FormHelperText className={style.error}>
                      {
                        LabCutOutFormulaErrorConstants.ERROR
                          .CUT_OUT_FORMULA_MAX_LENGTH
                      }
                    </FormHelperText>
                  )}
                {errors.CutOutFormula1 &&
                  errors.CutOutFormula1.type === "checkValidCutOutFormula" && (
                    <FormHelperText className={style.error}>
                      {
                        LabCutOutFormulaErrorConstants.ERROR
                          .INVALID_CUT_OUT_FORMULA
                      }
                    </FormHelperText>
                  )}
              </Box>
            </Grid>
            <Grid item xs={12} md={12}>
              <Box>
                <InputLabel className={style.inputLabel} htmlFor="Keywords">
                  Allowed Keywords List for Cut Out Formula
                </InputLabel>
                <p className={style.keywordList}>
                  {" "}
                  EyeSize, Bridge, VerticalLensHeight, EffectiveDiameter,
                  LeftMonoPD, RightMonoPD, LeftOCH, RightOCH, LeftSegHT,
                  RightSegHT, SmallestPD, LargestPD, SmallestOCH, LargestOCH,
                  SmallestSegHT, LargestSegHT
                </p>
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

export default AddLabCutOutFormula;
