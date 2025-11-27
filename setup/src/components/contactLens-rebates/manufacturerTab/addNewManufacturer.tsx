import {
  AlertColor,
  Autocomplete,
  FormHelperText,
  InputLabel,
  TextField,
} from "@mui/material";
import style from "./addNewManufacturer.module.scss";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { GetManufacturerDropdown } from "@/service/orderSetup.service";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useDebounce } from "@/hooks/useDebounce";
import { validateWebsiteUrl } from "@/utils/formValidation";
import {
  saveContactLensManufacturer,
  updateContactLensManufacturer,
} from "@/service/contactLensRebates.service";
const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddNewManufacturer = ({
  editMode,
  setModalOpen,
  editFormData,
  getManufacturerGridData,
  setEditMode,
  setEditFormData,
}: {
  editMode: boolean;
  setModalOpen: Dispatch<SetStateAction<boolean>>;
  editFormData?: {
    Id: number;
    Manufacturer: any;
    RebateUrl: string;
  };
  getManufacturerGridData: () => void;
  setEditMode: Dispatch<SetStateAction<boolean>>;
  setEditFormData: Dispatch<SetStateAction<any>>;
}) => {
  const { showSnackBar } = useSnackBar();
  const [manufacturerOptions, setManufacturerOptions] = useState(
    editFormData?.Manufacturer ? [editFormData.Manufacturer] : []
  );
  const [manufacturerInputValue, setManufacturerInputValue] = useState("");
  const manufacturerInputValueDebounced = useDebounce(
    manufacturerInputValue,
    500
  );
  const [selectedManufacturer, setSelectedManufacturer] = useState<any>(
    editFormData?.Manufacturer || null
  );
  const [isManufacturerSelectLoading, setIsManufacturerSelectLoading] =
    useState(false);
  const [formData, setFormData] = useState<any>({
    Id: editFormData?.Id || 0,
    ManufacturerId: {
      value: editFormData?.Manufacturer?.Id || 0,
      error: false,
      errorMessage: "",
    },
    RebateUrl: {
      value: editFormData?.RebateUrl || "",
      error: false,
      errorMessage: "",
    },
  });

  const getManufacturerOptions = async (text: string) => {
    setIsManufacturerSelectLoading(true);
    try {
      const response = await GetManufacturerDropdown(text);
      setManufacturerOptions(response?.data?.Result);
      setIsManufacturerSelectLoading(false);
    } catch (err: any) {
      setIsManufacturerSelectLoading(false);
      showSnackBar(
        err.response
          ? err?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  useEffect(() => {
    if (
      manufacturerInputValueDebounced?.length >= 3 &&
      manufacturerInputValueDebounced !== selectedManufacturer?.Description
    ) {
      getManufacturerOptions(manufacturerInputValueDebounced);
    }
  }, [manufacturerInputValueDebounced]);

  const ValidateFormData = () => {
    let isValid = true;
    const inValidUrlMessage = validateWebsiteUrl(formData.RebateUrl.value);
    const updatedFormData = { ...formData };
    if (!formData.ManufacturerId.value) {
      updatedFormData.ManufacturerId = {
        ...updatedFormData.ManufacturerId,
        error: "error",
        errorMessage: "Please select manufacturer",
      };
      isValid = false;
    }
    if (!formData.RebateUrl.value) {
      updatedFormData.RebateUrl = {
        ...updatedFormData.RebateUrl,
        error: "error",
        errorMessage: "Please enter rebate url",
      };
      isValid = false;
    } else if (inValidUrlMessage) {
      updatedFormData.RebateUrl = {
        ...updatedFormData.RebateUrl,
        error: "error",
        errorMessage: inValidUrlMessage,
      };
      isValid = false;
    }

    setFormData(updatedFormData);
    return isValid;
  };

  const saveFormData = (payload: {
    Id: number;
    ManufacturerId: number;
    RebateUrl: string;
  }) => {
    saveContactLensManufacturer(payload)
      .then((response) => {
        getManufacturerGridData();
        setEditFormData({
          Id: 0,
          Manufacturer: null,
          RebateUrl: "",
        });
        setEditMode(false);
        showSnackBar(
          response.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setModalOpen(false);
      })
      .catch((err: any) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const updatedFormData = (payload: {
    Id: number;
    ManufacturerId: number;
    RebateUrl: string;
  }) => {
    updateContactLensManufacturer(payload)
      .then((response) => {
        getManufacturerGridData();
        setEditFormData({
          Id: 0,
          Manufacturer: null,
          RebateUrl: "",
        });
        setEditMode(false);
        showSnackBar(
          response.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setModalOpen(false);
      })
      .catch((err: any) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleSubmit = (edit: boolean) => {
    if (ValidateFormData()) {
      const payload = {
        Id: formData.Id,
        ManufacturerId: formData.ManufacturerId.value,
        RebateUrl: formData.RebateUrl.value,
      };
      if (edit) updatedFormData(payload);
      else saveFormData(payload);
    }
  };

  return (
    <div>
      <div className={style.addNewManufacturerContainer}>
        <div className={style.addNewManufacturerHeader}>
          <p className={style.addNewHeading}>
            {!editMode ? "Add new manufacturer" : "Update manufacturer"}
          </p>
          <div className={style.closeIcon}>
            <div
              onClick={() => {
                setModalOpen(false);
                setEditMode(false);
                setEditFormData({
                  Id: 0,
                  Manufacturer: null,
                  RebateUrl: "",
                });
              }}
              style={{ cursor: "pointer" }}
            >
              {" "}
              <IconSVG
                width="12"
                height="12"
                viewBox="0 0 15 15"
                fill="#4d4d4d"
                name="modal_cross"
              />
            </div>
          </div>
        </div>
        <div className={style.addNewManufacturerContent}>
          <div className={style.addNewManufacturerForm}>
            <div className={style.addNewManufacturerFormRow}>
              <InputLabel className={style.inputLabel} htmlFor="ManufacturerId">
                Manufacturer*
              </InputLabel>
              <Autocomplete
                value={selectedManufacturer}
                className={style.autocomplete}
                classes={{
                  root: `${
                    formData.ManufacturerId.error && style.autocompleteError
                  }`,
                }}
                options={manufacturerOptions || []}
                getOptionLabel={(option: any) => option?.Description || ""}
                inputValue={manufacturerInputValue}
                onInputChange={(_event, value) => {
                  setManufacturerInputValue(value);
                  if (!value) {
                    setSelectedManufacturer(null);
                    setFormData((prev: any) => ({
                      ...prev,
                      ManufacturerId: {
                        value: "",
                        error: "error",
                        errorMessage: "Please select manufacturer",
                      },
                    }));
                  }
                }}
                onChange={(event, value) => {
                  setSelectedManufacturer(value || null);
                  setFormData((prev: any) => ({
                    ...prev,
                    ManufacturerId: {
                      value: value?.Id || "",
                      error: value ? "" : "error",
                      errorMessage: value ? "" : "Please select manufacturer",
                    },
                  }));
                }}
                loading={isManufacturerSelectLoading}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder="Enter manufacturer"
                    variant="outlined"
                    name="ManufacturerId"
                    id="ManufacturerId"
                  />
                )}
              />
              <FormHelperText className={style.errorText}>
                {formData.ManufacturerId.error &&
                  formData.ManufacturerId.errorMessage}
              </FormHelperText>
            </div>
            <div className={style.addNewManufacturerFormRow}>
              <InputLabel className={style.inputLabel} htmlFor="ManufacturerId">
                Rebate Url*
              </InputLabel>{" "}
              <TextField
                className={`${style.rebateUrlField} ${
                  formData.RebateUrl.error ? style.inputError : ""
                }`}
                variant="outlined"
                name="RebateUrl"
                id="RebateUrl"
                placeholder="Enter rebate url"
                value={formData.RebateUrl.value}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    RebateUrl: {
                      value: e.target.value,
                      error: "",
                      errorMessage: "",
                    },
                  });
                }}
                error={!!formData.RebateUrl.error}
              />
              <FormHelperText className={style.errorText}>
                {formData.RebateUrl.error && formData.RebateUrl.errorMessage}
              </FormHelperText>
            </div>
          </div>
          <div className={style.addNewManufacturerActions}>
            {editMode ? (
              <button
                className={style.addButton}
                onClick={() => {
                  handleSubmit(true);
                }}
              >
                Update
              </button>
            ) : (
              <button
                className={style.addButton}
                onClick={() => {
                  handleSubmit(false);
                }}
              >
                Add
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddNewManufacturer;
