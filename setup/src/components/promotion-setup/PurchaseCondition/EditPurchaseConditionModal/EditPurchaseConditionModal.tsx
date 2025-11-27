import React, { FC, FunctionComponent, useEffect, useState } from "react";
import styles from "./EditPurchaseConditionModal.module.scss";
import {
  Box,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  AlertColor,
  FormHelperText,
  Button,
  Autocomplete,
  styled,
} from "@mui/material";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import {
  AddPurchaseConditionDTO,
  EditPurchaseConditionDTO,
  ProductTypeDTO,
  PurchaseConditionFormData,
} from "@/types/loyaltyClub.types";
import {
  addPurchaseCondition,
  getMasterProductSearch,
  getProductTypeDropdown,
  getPurchaseConditionDetails,
  updatePurchaseCondition,
} from "@/service/loyaltyClub.services";
import { AxiosError } from "axios";
import { STORE_ERROR_MESSAGE } from "@root/host/src/constants/store.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { LABELS } from "@/constants/loyaltyClubs.constants";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { DropdownDTO } from "@/types/masterSetup.types";

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important", // Adjust the value as needed
    padding: "0px",
  },
}));

interface EditPurchaseConditionModalProps {
  editMode: boolean;
  handleCloseModal: () => void;
  selectedId: number;
  selectedLoyaltyClubId: number;
  getPurchaseConditionData: () => void;
}
const EditPurchaseConditionModal: FC<EditPurchaseConditionModalProps> = ({
  editMode,
  handleCloseModal,
  selectedId,
  selectedLoyaltyClubId,
  getPurchaseConditionData,
}) => {
  const [productTypes, setProductTypes] = useState<ProductTypeDTO[]>([]);
  const [formData, setFormData] = useState<PurchaseConditionFormData>({
    productTypeId: -1,
    maxQty: null,
    minQty: 0,
    masterProductId: null,
  });
  const [errors, setErrors] = useState({ productTypeId: false, minQty: false });
  const [minMaxError, setMinMaxError] = useState(false);
  const [showApplyToPastLCConfirmation, setShowApplyToPastLCConfirmation] =
    useState(false);
  const [masterProductSearchTerm, setMasterProductSearchTerm] = useState("");
  const [
    autoCompleteMasterProductLoading,
    setAutoCompleteMasterProductLoading,
  ] = useState(false);
  const [
    autoCompleteMasterProductOptions,
    setAutoCompleteMasterProductOptions,
  ] = useState<DropdownDTO[]>([]);
  const [selectedOption, setSelectedOption] = useState<DropdownDTO | null>(
    null
  );

  const { showSnackBar } = useSnackBar();

  useEffect(() => {
    getProductTypeDropdown()
      .then((data) => {
        setProductTypes(data.data.Result);
      })
      .catch((err) => {
        const errorMessage = (err as AxiosError).message
          ? (err as AxiosError).message
          : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  }, []);

  useEffect(() => {
    if (!editMode) return;
    getPurchaseConditionDetails(selectedId)
      .then((data) => {
        const details = data.data.Result;
        setFormData({
          maxQty: details.MaxQty,
          minQty: details.MinQty,
          productTypeId: details.ProductTypeId,
          masterProductId: details.MasterProductId ?? null,
        });
        if (details.MasterProductId) {
          setMasterProductSearchTerm(details.MasterProductName);
          setSelectedOption({
            Code: details.MasterProductName,
            Description: "",
            Id: details.MasterProductId!,
          });
        }
      })
      .catch((err) => {
        const errorMessage = (err as AxiosError).message
          ? (err as AxiosError).message
          : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  }, [editMode]);

  const handleMasterProductSearchTerm = (term: string) => {
    if (term.length < 3) {
      setAutoCompleteMasterProductOptions([]);
      return;
    }
    setAutoCompleteMasterProductLoading(true);
    getMasterProductSearch(formData.productTypeId, term)
      .then((data) => {
        setAutoCompleteMasterProductOptions(data.data.Result);
      })
      .catch((err: any) => {
        if (err.response.status === 404)
          setAutoCompleteMasterProductOptions([]);
        else {
          const errorMessage = (err as AxiosError).message
            ? (err as AxiosError).message
            : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
          showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        }
      })
      .finally(() => setAutoCompleteMasterProductLoading(false));
  };

  const handleErrors = () => {
    let isError = false;
    const newErrors = {
      productTypeId: false,
      minQty: false,
    };

    if (formData.productTypeId === -1) newErrors.productTypeId = true;
    if (isNaN(formData.minQty)) newErrors.minQty = true;

    Object.values(newErrors).forEach((val) => {
      if (val) isError = true;
    });

    setErrors(newErrors);
    return isError || minMaxError;
  };

  const handleMinMaxError = (minQty: number, maxQty: number | null) => {
    let newMinMaxError = false;
    if (!isNaN(minQty) && maxQty !== null && maxQty < minQty)
      newMinMaxError = true;
    setMinMaxError(newMinMaxError);
  };

  const handleAdd = () => {
    const isError = handleErrors();
    if (isError) return;
    const data: AddPurchaseConditionDTO = {
      LoyaltyClubDetailId: selectedLoyaltyClubId,
      MaxQty: formData.maxQty,
      MinQty: formData.minQty,
      ProductTypeId: formData.productTypeId,
      MasterProductId: formData.masterProductId,
    };
    addPurchaseCondition(data)
      .then((data) => {
        showSnackBar(
          LABELS.ADD_PURCHASE_SUCCESS,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getPurchaseConditionData();
        handleCloseModal();
      })
      .catch((err: any) => {
        const errorMessage = (err as AxiosError).message
          ? (err as AxiosError).message
          : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const handleUpdate = (applyToPastLc: boolean) => {
    const isError = handleErrors();
    if (isError) return;
    const data: EditPurchaseConditionDTO = {
      Id: selectedId,
      MaxQty: formData.maxQty,
      MinQty: formData.minQty,
      ProductTypeId: formData.productTypeId,
      ApplyToPastLc: applyToPastLc,
      MasterProductId: formData.masterProductId,
    };
    updatePurchaseCondition(data)
      .then((data) => {
        showSnackBar(
          LABELS.UPDATE_PURCHASE_SUCCESS,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getPurchaseConditionData();
        handleCloseModal();
      })
      .catch((err: any) => {
        const errorMessage = (err as AxiosError).message
          ? (err as AxiosError).message
          : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(errorMessage, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  return (
    <div className={styles.container}>
      <Box className={styles.modalHeader}>
        <Typography className={styles.modalHeading} variant="h6" component="h4">
          {editMode ? LABELS.EDIT_PURCHASE_TITLE : LABELS.ADD_PURCHASE_TITLE}
        </Typography>
        <Button
          className={styles.crossBtn}
          data-testid="add-store-modal-close-button"
          onClick={handleCloseModal}
        >
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <div className={styles.contactForm}>
        <Box
          component="form"
          className={styles.formContainer}
          noValidate
          data-testid="add-new-store-address-form"
        >
          <div className={styles.formAddressInputs}>
            <Box className={styles.fieldWrapper}>
              <InputLabel className={styles.inputLabel} htmlFor="productType">
                Product Type *
              </InputLabel>
              <Select
                labelId="productType"
                id="productType"
                name="productType"
                required
                className={styles.selectInput}
                value={formData.productTypeId}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    productTypeId: parseInt(e.target.value as string),
                    masterProductId: null,
                  });
                  setErrors({ ...errors, productTypeId: false });
                  setMasterProductSearchTerm("");
                  setSelectedOption(null);
                  setAutoCompleteMasterProductOptions([]);
                }}
                error={errors.productTypeId}
              >
                <MenuItem value="-1" disabled>
                  {"Select Product Type"}
                </MenuItem>
                {productTypes?.map((type) => {
                  return (
                    <MenuItem value={type.Id} key={type.Id}>
                      {type.Description}
                    </MenuItem>
                  );
                })}
              </Select>
              {errors.productTypeId && (
                <FormHelperText className={styles.errorHelperText}>
                  {LABELS.MANDATORY_ERROR}
                </FormHelperText>
              )}
            </Box>

            <Box className={`${styles.fieldWrapper} ${styles.searchBox}`}>
              <InputLabel
                className={styles.inputLabel}
                htmlFor="addNewStorePrimaryAddressLongitude"
              >
                Master Product
              </InputLabel>
              <Autocomplete
                key={formData.productTypeId}
                options={autoCompleteMasterProductOptions}
                inputValue={masterProductSearchTerm}
                onInputChange={(e, newValue, reason) => {
                  if (reason === "clear") {
                    setFormData({ ...formData, masterProductId: null });
                    setSelectedOption(null);
                    setMasterProductSearchTerm("");
                    handleMasterProductSearchTerm("");
                  } else {
                    setMasterProductSearchTerm(newValue);
                    handleMasterProductSearchTerm(newValue);
                  }
                }}
                getOptionLabel={(option) => option.Code}
                loading={autoCompleteMasterProductLoading}
                onChange={(e, value) => {
                  if (value === null) return;
                  setFormData({ ...formData, masterProductId: value!.Id });
                  setSelectedOption(
                    autoCompleteMasterProductOptions.filter(
                      (option) => option.Id === value.Id
                    )[0]
                  );
                }}
                value={selectedOption}
                PaperComponent={(props) => (
                  <Box className={styles.autoCompleteBox}>{props.children}</Box>
                )}
                renderInput={(params) => (
                  <CustomTextField
                    {...params}
                    margin="normal"
                    placeholder="Enter description"
                    disabled={formData.productTypeId === 0}
                    fullWidth
                    className={`${styles.textInput}`}
                  />
                )}
              />
            </Box>

            <Box className={styles.fieldWrapper}>
              <InputLabel className={styles.inputLabel} htmlFor="minQty">
                Min Qty *
              </InputLabel>
              <TextField
                margin="normal"
                fullWidth
                id="minQty"
                placeholder={"Enter Min Qty"}
                name="min-qty"
                type="number"
                className={styles.textInput}
                value={formData.minQty}
                onChange={(e) => {
                  if (
                    parseInt(e.target.value) < 0 ||
                    parseInt(e.target.value) > 1000000000
                  )
                    return;
                  setFormData({
                    ...formData,
                    minQty: parseInt(e.target.value),
                  });
                  setErrors({ ...errors, minQty: false });
                  handleMinMaxError(parseInt(e.target.value), formData.maxQty);
                }}
                error={errors.minQty}
                helperText={errors.minQty && LABELS.MANDATORY_ERROR}
              />
            </Box>
            <Box className={styles.fieldWrapper}>
              <InputLabel className={styles.inputLabel} htmlFor="maxQty">
                Max Qty
              </InputLabel>
              <TextField
                margin="normal"
                fullWidth
                id="maxQty"
                placeholder={"Enter Max Quantity"}
                name="max-qty"
                type="number"
                className={styles.textInput}
                value={formData.maxQty}
                onChange={(e) => {
                  if (
                    parseInt(e.target.value) < 0 ||
                    parseInt(e.target.value) > 1000000000
                  )
                    return;
                  setFormData({
                    ...formData,
                    maxQty: parseInt(e.target.value),
                  });
                  handleMinMaxError(formData.minQty, parseInt(e.target.value));
                }}
                error={minMaxError}
                helperText={
                  minMaxError && "Max Qty cannot be less than Min Qty"
                }
              />
            </Box>
          </div>
          {editMode && (
            <Button
              onClick={() => setShowApplyToPastLCConfirmation(true)}
              className={`${styles.updateButton} rightAlignedActionBtn`}
            >
              {LABELS.UPDATE}
            </Button>
          )}
          {!editMode && (
            <Button
              onClick={handleAdd}
              className={`${styles.updateButton} rightAlignedActionBtn`}
            >
              {LABELS.ADD}
            </Button>
          )}
        </Box>
      </div>
      <ConfirmationModal
        content={LABELS.APPLY_PAST_MESSAGE}
        open={showApplyToPastLCConfirmation}
        handleClose={() => {
          setShowApplyToPastLCConfirmation(false);
          handleUpdate(false);
        }}
        performAction={() => {
          setShowApplyToPastLCConfirmation(false);
          handleUpdate(true);
        }}
        Id={1}
        btnOneText="NO"
        btnTwoText="YES"
      />
    </div>
  );
};

export default EditPurchaseConditionModal;
