import style from "./AddNewPlan.module.scss";
import Image from "next/image";
import { AddNewPlansFormDTO } from "../../../types/insurancePlans.types";
import multiSelectIcon from "../../../../../assets/images/Icons/multiSelectIcon.svg";
import { useEffect, useState } from "react";
import { useDebounce } from "../../../hooks/useDebounce";
import { SelectOption } from "../../../types/common.types";
import {
  Autocomplete,
  Box,
  Checkbox,
  FormHelperText,
  Grid,
  InputLabel,
  TextField,
  Typography,
} from "@mui/material";
import { AddNewPlanConstants } from "../../../constants/insurancePlans.constants";
import { GetAllTaxEntity } from "../../../service/storeSetup.service";
import {
  GetCompanyDropdown,
  GetMarketingDropdown,
  GetStoreDropdown,
} from "../../../../../host/src/service/common.service";
import { SNACKBAR_COLOR_TYPE } from "../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import { useSnackBar } from "../../../contexts/Snackbar/SnackbarContext";

const InsurancePlanAvailability = (props: {
  formValues: AddNewPlansFormDTO;
  setFormValues: React.Dispatch<React.SetStateAction<AddNewPlansFormDTO>>;
  isInEditMode?: boolean;
  storeSelectedOptions?: SelectOption[];
  availabilityError: {
    error: boolean;
    errorMessage: string;
  };
  setAvailabilityError: React.Dispatch<
    React.SetStateAction<{
      error: boolean;
      errorMessage: string;
    }>
  >;
}) => {
  const { formValues, setFormValues } = props;
  const { showSnackBar } = useSnackBar();
  const [taxEntitySelectOptions, setTaxEntitySelectOptions] = useState<
    SelectOption[]
  >([]);
  const [companySelectOptions, setCompanySelectOptions] = useState<
    SelectOption[]
  >([]);
  const [storeSelectOptions, setStoreSelectOptions] = useState<SelectOption[]>(
    []
  );
  const [dmaSelectOptions, setDmaSelectOptions] = useState<SelectOption[]>([]);
  const [storeInputValue, setStoreInputValue] = useState("");
  const storeInputValueDebounced = useDebounce(storeInputValue, 500);
  const [isStoreSelectLoading, setIsStoreSelectLoading] = useState(false);
  const {
    isInEditMode,
    storeSelectedOptions,
    availabilityError,
    setAvailabilityError,
  } = props;

  useEffect(() => {
    if (isInEditMode && storeSelectedOptions) {
      setStoreSelectOptions(storeSelectedOptions);
    }
  }, [isInEditMode, storeSelectedOptions]);

  const getTaxEntitySelectOprions = async () => {
    GetAllTaxEntity()
      .then((res) => {
        const data = res?.data?.Result;
        setTaxEntitySelectOptions(data);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getCompanySelectOprions = async () => {
    GetCompanyDropdown()
      .then((res) => {
        const data = res?.data?.Result;
        setCompanySelectOptions(data);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getStoreSelectOprions = async (inputString: string) => {
    setIsStoreSelectLoading(true);
    GetStoreDropdown(inputString)
      .then((res) => {
        const data = res?.data?.Result;
        setStoreSelectOptions([
          ...data,
          ...storeSelectOptions.filter((item: SelectOption) => {
            return formValues.storeIds.value.includes(item.Id);
          }),
        ]);
        setIsStoreSelectLoading(false);
      })
      .catch((err) => {
        setIsStoreSelectLoading(false);
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getDMASelectOprions = async () => {
    GetMarketingDropdown()
      .then((res) => {
        const data = res?.data?.Result;
        setDmaSelectOptions(data);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleStoreInputChange = (inputValue: string) => {
    setStoreInputValue(inputValue);
  };

  const handleMultipleSelectChange = (
    fieldName: keyof typeof formValues,
    value: SelectOption[]
  ) => {
    if (
      fieldName === "companyCategoryIds" ||
      fieldName === "taxEntityIds" ||
      fieldName === "dmaIds"
    ) {
      setAvailabilityError({
        error: false,
        errorMessage: "",
      });
    }
    setFormValues({
      ...formValues,
      [fieldName]: {
        ...formValues[fieldName as keyof typeof formValues],
        value: [...value.map((item: SelectOption) => item.Id)],
        error: false,
      },
    });
  };

  const handleMultipleSelectStoreChange = (
    fieldName: keyof typeof formValues,
    value: number[]
  ) => {
    setAvailabilityError({
      error: false,
      errorMessage: "",
    });
    setFormValues({
      ...formValues,
      [fieldName]: {
        ...formValues[fieldName as keyof typeof formValues],
        value: value,
        error: false,
      },
    });
  };

  useEffect(() => {
    if (storeInputValueDebounced.length > 2) {
      getStoreSelectOprions(storeInputValueDebounced);
    }
  }, [storeInputValueDebounced]);

  useEffect(() => {
    getTaxEntitySelectOprions();
    getCompanySelectOprions();
    getDMASelectOprions();
  }, []);

  return (
    <>
      <Box className={style.IPAContainer}>
        <Typography className={style.IPAHeading} variant="h6" component="h3">
          Availability *
        </Typography>
        {availabilityError.error && (
          <FormHelperText className={style.errorHelperText}>
            {availabilityError.errorMessage}
          </FormHelperText>
        )}
        <Grid container>
          <Grid item xs={12} md={6} className={style.IPAFieldGridItem}>
            <Box>
              <InputLabel className={style.inputLabel} htmlFor="company">
                Company
              </InputLabel>
              <Autocomplete
                className={style.multipleSelectInput}
                multiple
                popupIcon={
                  <Image
                    src={multiSelectIcon}
                    alt="Multi select icon"
                    width={20}
                    height={20}
                  />
                }
                sx={{
                  width: "100%",
                  "& .MuiAutocomplete-popupIndicator": {
                    transform: "none",
                  },
                }}
                id="company"
                options={companySelectOptions}
                disableCloseOnSelect
                getOptionLabel={(option) => option.Description}
                data-testid="company-select"
                value={companySelectOptions.filter((item: SelectOption) => {
                  return formValues.companyCategoryIds.value.includes(item.Id);
                })}
                renderOption={(props, option, { selected }) => (
                  <li {...props} className={style.menuItem}>
                    <Checkbox style={{ marginRight: 8 }} checked={selected} />
                    {option.Description}
                  </li>
                )}
                onChange={(event, value) => {
                  handleMultipleSelectChange(
                    "companyCategoryIds",
                    value as SelectOption[]
                  );
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder={
                      formValues.companyCategoryIds.value.length === 0
                        ? AddNewPlanConstants.PLACEHOLDER.COMPANY_CATEGORY
                        : ""
                    }
                  />
                )}
              />
              {formValues.companyCategoryIds.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.companyCategoryIds.errorMessage}
                </FormHelperText>
              )}
            </Box>
          </Grid>
          <Grid item xs={12} md={6} className={style.IPAFieldGridItem}>
            <Box>
              <InputLabel className={style.inputLabel} htmlFor="store">
                Store
              </InputLabel>
              <Autocomplete
                filterSelectedOptions
                className={style.multipleSelectInput}
                multiple
                popupIcon={
                  <Image
                    src={multiSelectIcon}
                    alt="Multi select icon"
                    width={20}
                    height={20}
                  />
                }
                sx={{
                  width: "100%",
                  "& .MuiAutocomplete-popupIndicator": {
                    transform: "none",
                  },
                }}
                id="store"
                options={storeSelectOptions.map((option: SelectOption) => {
                  return option.Id;
                })}
                disableCloseOnSelect
                getOptionLabel={(option) => {
                  return `${
                    storeSelectOptions.find((store) => {
                      return store.Id === option;
                    })?.Code
                  }`;
                }}
                data-testid="store-select"
                value={formValues.storeIds.value}
                renderOption={(props, option, { selected }) => (
                  <li {...props} className={style.menuItem}>
                    <Checkbox style={{ marginRight: 8 }} checked={selected} />
                    {`${
                      storeSelectOptions.find((store) => {
                        return store.Id === option;
                      })?.Code
                    }`}
                  </li>
                )}
                onChange={(event, value) => {
                  handleMultipleSelectStoreChange(
                    "storeIds",
                    value as number[]
                  );
                }}
                loading={isStoreSelectLoading}
                inputValue={storeInputValue}
                onInputChange={(event, value) => {
                  handleStoreInputChange(value);
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder={
                      formValues.storeIds.value?.length === 0
                        ? AddNewPlanConstants.PLACEHOLDER.STORE
                        : ""
                    }
                  />
                )}
              />
              {formValues.storeIds.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.storeIds.errorMessage}
                </FormHelperText>
              )}
            </Box>
          </Grid>
          <Grid item xs={12} md={6} className={style.IPAFieldGridItem}>
            <Box>
              <InputLabel className={style.inputLabel} htmlFor="taxEntity">
                Tax Entity
              </InputLabel>
              <Autocomplete
                className={style.multipleSelectInput}
                multiple
                popupIcon={
                  <Image
                    src={multiSelectIcon}
                    alt="Multi select icon"
                    width={20}
                    height={20}
                  />
                }
                sx={{
                  width: "100%",
                  "& .MuiAutocomplete-popupIndicator": {
                    transform: "none",
                  },
                }}
                id="taxEntity"
                options={taxEntitySelectOptions}
                disableCloseOnSelect
                getOptionLabel={(option) => option.Description}
                data-testid="tax-entity-select"
                value={taxEntitySelectOptions.filter((item: SelectOption) => {
                  return formValues.taxEntityIds.value.includes(item.Id);
                })}
                renderOption={(props, option, { selected }) => (
                  <li
                    {...props}
                    className={style.menuItem}
                    data-testid={`tax-entity-select-${option.Description}`}
                  >
                    <Checkbox style={{ marginRight: 8 }} checked={selected} />
                    {option.Description}
                  </li>
                )}
                onChange={(event, value) => {
                  handleMultipleSelectChange(
                    "taxEntityIds",
                    value as SelectOption[]
                  );
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder={
                      formValues.taxEntityIds.value.length === 0
                        ? AddNewPlanConstants.PLACEHOLDER.TAX_ENTITY
                        : ""
                    }
                  />
                )}
              />
              {formValues.taxEntityIds.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.taxEntityIds.errorMessage}
                </FormHelperText>
              )}
            </Box>
          </Grid>
          <Grid item xs={12} md={6} className={style.IPAFieldGridItem}>
            <Box>
              <InputLabel className={style.inputLabel} htmlFor="dma">
                DMA
              </InputLabel>
              <Autocomplete
                className={style.multipleSelectInput}
                multiple
                popupIcon={
                  <Image
                    src={multiSelectIcon}
                    alt="Multi select icon"
                    width={20}
                    height={20}
                  />
                }
                sx={{
                  width: "100%",
                  "& .MuiAutocomplete-popupIndicator": {
                    transform: "none",
                  },
                }}
                id="dma"
                options={dmaSelectOptions}
                disableCloseOnSelect
                getOptionLabel={(option) => option.Description}
                data-testid="dma-select"
                value={dmaSelectOptions.filter((item: SelectOption) => {
                  return formValues.dmaIds.value.includes(item.Id);
                })}
                renderOption={(props, option, { selected }) => (
                  <li {...props} className={style.menuItem}>
                    <Checkbox style={{ marginRight: 8 }} checked={selected} />
                    {option.Description}
                  </li>
                )}
                onChange={(event, value) => {
                  handleMultipleSelectChange("dmaIds", value as SelectOption[]);
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder={
                      formValues.dmaIds.value.length === 0
                        ? AddNewPlanConstants.PLACEHOLDER.DMA
                        : ""
                    }
                  />
                )}
              />
              {formValues.dmaIds.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.dmaIds.errorMessage}
                </FormHelperText>
              )}
            </Box>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default InsurancePlanAvailability;
