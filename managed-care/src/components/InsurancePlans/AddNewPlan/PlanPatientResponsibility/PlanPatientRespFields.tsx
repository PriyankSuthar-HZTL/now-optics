import { SelectOption } from "@/types/common.types";
import {
  AlertColor,
  Box,
  Checkbox,
  FormHelperText,
  Grid,
  MenuItem,
  Paper,
  Select,
  SelectChangeEvent,
  TextField,
} from "@mui/material";
import Autocomplete from "@mui/material/Autocomplete";
import Image from "next/image";
import style from "./PlanPatientResponsibilty.module.scss";
import { GetMasterProductDropdown } from "@/service/insurancePlans.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { useEffect, useState } from "react";
import searchIcon from "../../../../../../assets/Images/icons/search.svg";
import { AddNewPlansFormDTO } from "@/types/insurancePlans.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { useDebounce } from "@/hooks/useDebounce";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const PlanPatientRespFields = (props: {
  pprItem: AddNewPlansFormDTO["planPatientResponsibility"][0];
  formValues: AddNewPlansFormDTO;
  setFormValues: React.Dispatch<React.SetStateAction<AddNewPlansFormDTO>>;
  productTypeSelectOptions: SelectOption[];
  productGroupSelectOptions: SelectOption[];
  discountTypeSelectOptions: SelectOption[];
  handleSelectChange: (
    e: SelectChangeEvent,
    id: number,
    isNew: boolean
  ) => void;
  handleAddPlanPatientRespItem: () => void;
  handleRemovePlanPatientRespItem: (id: number, isNew: boolean) => void;
  handleAutocompleteSelectChange: (
    fieldName: keyof (typeof formValues)["planPatientResponsibility"][0],
    value: number,
    id: number,
    isNew: boolean
  ) => void;
  initialMasterProductData: SelectOption[];
  planPatientRespError: {
    error: boolean;
    errorMessage: string;
  }[];
}) => {
  const {
    pprItem,
    formValues,
    setFormValues,
    productGroupSelectOptions,
    productTypeSelectOptions,
    discountTypeSelectOptions,
    handleSelectChange,
    handleAddPlanPatientRespItem,
    handleRemovePlanPatientRespItem,
    handleAutocompleteSelectChange,
    initialMasterProductData,
    planPatientRespError,
  } = props;

  const { showSnackBar } = useSnackBar();
  const [masterProductSelectOptions, setMasterProductSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [isMasterProductSelectLoading, setIsMasterProductSelectLoading] =
    useState<boolean>(false);
  const [masterProductInputValue, setMasterProductInputValue] =
    useState<string>("");
  const masterProductInputValueDebounced = useDebounce(
    masterProductInputValue,
    500
  );

  useEffect(() => {
    if (initialMasterProductData) {
      setMasterProductSelectOptions([
        ...initialMasterProductData.filter((item: SelectOption) => {
          return item?.Id === pprItem.masterProductId.value;
        }),
        ...masterProductSelectOptions,
      ]);
    }
  }, [initialMasterProductData]);

  useEffect(() => {
    if (
      masterProductInputValue?.length > 2 &&
      !masterProductSelectOptions.find(
        (item) => item.Id === pprItem.masterProductId.value
      )
    ) {
      if (pprItem.productTypeId.value) {
        getMasterProductSelectOptions(
          pprItem.productTypeId.value,
          masterProductInputValueDebounced
        );
      }
    } else {
      setMasterProductInputValue(
        masterProductSelectOptions.find(
          (item) => item?.Id === pprItem.masterProductId.value
        )?.Code || ""
      );
    }
  }, [masterProductInputValueDebounced]);

  const getMasterProductSelectOptions = async (
    productTypeId: number,
    inputString: string
  ) => {
    setIsMasterProductSelectLoading(true);
    GetMasterProductDropdown(productTypeId, inputString)
      .then((res) => {
        const data = res?.data?.Result;
        setMasterProductSelectOptions([
          ...data,
          ...masterProductSelectOptions.filter((item: SelectOption) => {
            return pprItem.masterProductId.value === item.Id;
          }),
        ]);
        setIsMasterProductSelectLoading(false);
      })
      .catch((err) => {
        setMasterProductSelectOptions([
          ...masterProductSelectOptions.filter((item: SelectOption) => {
            return item.Id === pprItem.masterProductId.value;
          }),
        ]);
        setIsMasterProductSelectLoading(false);
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  return (
    <div
      style={{ display: "flex" }}
      key={`${pprItem.isNew ? "n" : "o"}${pprItem.id.value}`}
    >
      <Grid
        container
        spacing={0.5}
        style={{ width: "95%", margin: "0px 10px 10px 0px" }}
      >
        <Grid item xs>
          <Select
            id="productTypeId"
            name="productTypeId"
            value={pprItem?.productTypeId?.value?.toString() || ""}
            placeholder="Select"
            onChange={(e) => {
              handleSelectChange(e, pprItem.id.value, pprItem.isNew.value);
            }}
            className={style.selectInput}
            displayEmpty
            error={pprItem.productTypeId.error}
            inputProps={{
              id: "productTypeId",
            }}
          >
            <MenuItem value={""}>Select Product Type</MenuItem>
            {productTypeSelectOptions.map((option: SelectOption) => {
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
          {pprItem.productTypeId.error && (
            <FormHelperText className={style.errorHelperText}>
              {pprItem.productTypeId.errorMessage}
            </FormHelperText>
          )}
        </Grid>
        <Grid item xs>
          <Autocomplete
            disabled={pprItem.productTypeId.value ? false : true}
            className={style.multipleSelectInput}
            popupIcon={
              <Image
                src={searchIcon}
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
            id="masterProductId"
            PaperComponent={(props) => {
              if (masterProductSelectOptions.length > 0) {
                return <Paper {...props} style={{ width: 330 }} />;
              } else {
                return <Paper {...props} style={{ width: 165 }} />;
              }
            }}
            options={masterProductSelectOptions.map((option: any) => {
              return option.Id;
            })}
            filterOptions={(options: any[], state: any) => options}
            filterSelectedOptions
            getOptionLabel={(option: any) => {
              return `${
                masterProductSelectOptions.find((store) => {
                  return store.Id === option;
                })?.Code
              }`;
            }}
            value={pprItem.masterProductId.value}
            renderOption={(props, option, { selected }) => (
              <li {...props} className={style.menuItem}>
                <Checkbox
                  sx={{
                    "& .MuiSvgIcon-root": {
                      fontSize: 16,
                    },
                  }}
                  checked={selected}
                />
                {`${
                  masterProductSelectOptions.find((store) => {
                    return store.Id === option;
                  })?.Code
                } - ${
                  masterProductSelectOptions.find((store) => {
                    return store.Id === option;
                  })?.Description
                }`}
              </li>
            )}
            onChange={(event: React.SyntheticEvent, value: any) => {
              handleAutocompleteSelectChange(
                "masterProductId",
                value as number,
                pprItem.id.value,
                pprItem.isNew.value
              );
            }}
            loading={isMasterProductSelectLoading}
            inputValue={masterProductInputValue}
            onInputChange={(event: React.ChangeEvent<{}>, value: any) => {
              setMasterProductInputValue(value);
            }}
            renderInput={(params) => (
              <TextField {...params} placeholder="Enter" />
            )}
          />
          {pprItem.masterProductId.error && (
            <FormHelperText className={style.errorHelperText}>
              {pprItem.masterProductId.errorMessage}
            </FormHelperText>
          )}
        </Grid>
        <Grid item xs>
          <Select
            id="productGroupId"
            name="productGroupId"
            value={pprItem?.productGroupId?.value?.toString() || ""}
            placeholder="Select"
            onChange={(e) => {
              handleSelectChange(e, pprItem.id.value, pprItem.isNew.value);
            }}
            className={style.selectInput}
            displayEmpty
            error={pprItem.productGroupId.error}
            inputProps={{
              id: "productGroupId",
            }}
          >
            <MenuItem value={""}>Select Product Group</MenuItem>
            {productGroupSelectOptions.map((option: SelectOption) => {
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
          {pprItem.productGroupId.error && (
            <FormHelperText className={style.errorHelperText}>
              {pprItem.productGroupId.errorMessage}
            </FormHelperText>
          )}
        </Grid>
        <Grid item xs>
          <Select
            id="discountTypeId"
            name="discountTypeId"
            value={pprItem?.discountTypeId?.value?.toString() || ""}
            placeholder="Select"
            onChange={(e) => {
              handleSelectChange(e, pprItem.id.value, pprItem.isNew.value);
            }}
            className={style.selectInput}
            displayEmpty
            error={pprItem.discountTypeId.error}
            inputProps={{
              id: "discountTypeId",
            }}
          >
            <MenuItem value={""}>Select Discount Type</MenuItem>
            {discountTypeSelectOptions.map((option: SelectOption) => {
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
          {pprItem.discountTypeId.error && (
            <FormHelperText className={style.errorHelperText}>
              {pprItem.discountTypeId.errorMessage}
            </FormHelperText>
          )}
        </Grid>
        <Grid item xs>
          <TextField
            margin="normal"
            required
            fullWidth
            id={`discountValue-${pprItem.id.value}`}
            placeholder="Enter Value"
            name="discountValue"
            type="text"
            className={style.textInput}
            value={pprItem.discountValue.value}
            onChange={(e: any) => {
              const decimalIdx = e.target.value.indexOf(".");
              if (decimalIdx !== -1 && e.target.value.length - decimalIdx > 3)
                return;
              handleSelectChange(e, pprItem.id.value, pprItem.isNew.value);
            }}
            error={pprItem.discountValue.error}
            helperText={
              pprItem.discountValue.error && pprItem.discountValue.errorMessage
            }
            inputProps={{
              pattern: "[0-9]*[.]?[0-9]+",
            }}
            onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
              e.target.value = e.target.value.replace(/[^0-9.]/g, "");
            }}
          />
        </Grid>
        {planPatientRespError[pprItem.id.value]?.error && (
          <FormHelperText className={style.errorHelperText}>
            {planPatientRespError[pprItem.id.value]?.errorMessage}
          </FormHelperText>
        )}
      </Grid>
      <Box className={style.peHeadButtonContainer}>
        {formValues.planPatientResponsibility.length > 1 ? (
          <div
            className={style.tableActionButton}
            data-testid={`delete-benefit-sheet-details-button`}
            aria-label="delete button"
            onClick={() =>
              handleRemovePlanPatientRespItem(
                pprItem.id.value,
                pprItem.isNew.value
              )
            }
          >
            <IconSVG
              width="24"
              height="24"
              viewBox="0 -960 960 960"
              fill="#7B7E7B"
              name="rounded_minus_icon"
            />
          </div>
        ) : (
          <div
            className={style.tableActionButton}
            aria-label="Add button"
            onClick={handleAddPlanPatientRespItem}
            data-testid="add-benefit-sheet-details-button"
          >
            <IconSVG
              width="24"
              height="24"
              viewBox="0 -960 960 960"
              fill="#7B7E7B"
              name="rounded_plus_icon"
            />
          </div>
        )}
      </Box>
    </div>
  );
};
export default PlanPatientRespFields;
