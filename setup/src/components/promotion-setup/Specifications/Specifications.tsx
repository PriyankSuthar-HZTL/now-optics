import React, { Dispatch, FC, SetStateAction, useState } from "react";
import styles from "./Specifications.module.scss";
import {
  Box,
  Checkbox,
  FormControlLabel,
  InputLabel,
  TextField,
  Typography,
} from "@mui/material";
import {
  SpecficationErrors,
  SpecficationsFormData,
} from "@/types/loyaltyClub.types";
import { LABELS } from "@/constants/loyaltyClubs.constants";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import dynamic from "next/dynamic";

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

interface SpecificationProps {
  formData: SpecficationsFormData;
  setFormData: Dispatch<SetStateAction<SpecficationsFormData>>;
  errors: SpecficationErrors;
  setErrors: React.Dispatch<React.SetStateAction<SpecficationErrors>>;
  historyMode: boolean | undefined;
}

const Specifications: FC<SpecificationProps> = ({
  formData,
  setFormData,
  errors,
  setErrors,
  historyMode,
}) => {
  const [showApplyToPastLCConfirmation, setShowApplyToPastLCConfirmation] =
    useState(false);

  return (
    <Box
      component="form"
      className={styles.newStoreFormWrapper}
      noValidate
      data-testid="add-new-store-form"
    >
      <Box className={styles.formGroup}>
        <div className={styles.formRowContainer}>
          <div className={styles.formFieldContainer}>
            <InputLabel className={styles.inputLabel} htmlFor="code">
              {LABELS.SPECIFICATIONS_FORM.CODE}
            </InputLabel>
            <TextField
              margin="normal"
              fullWidth
              disabled={true}
              id="code"
              placeholder={"Product Code"}
              name="innovationUrl"
              type="text"
              className={`${styles.textInput} ${styles.disabledInput}`}
              value={formData.code}
            />
          </div>
          <div className={styles.formFieldContainer}>
            <InputLabel className={styles.inputLabel} htmlFor="name">
              {LABELS.SPECIFICATIONS_FORM.CLUB_IDENTIFIER}
            </InputLabel>
            <TextField
              margin="normal"
              fullWidth
              disabled={true}
              id="name"
              placeholder={"Product Name"}
              name="innovationUrl"
              type="text"
              className={`${styles.textInput} ${styles.disabledInput}`}
              value={formData.name}
            />
          </div>
        </div>
        <div className={styles.formRowContainer}>
          <div className={styles.formFieldContainer}>
            <InputLabel className={styles.inputLabel} htmlFor="validityInDays">
              {LABELS.SPECIFICATIONS_FORM.VALIDITY_IN_DAYS}
            </InputLabel>
            <TextField
              margin="normal"
              fullWidth
              disabled={historyMode}
              id="validityInDays"
              name="validityInDays"
              placeholder={LABELS.SPECIFICATIONS_FORM.VALIDITY_IN_DAYS}
              type="number"
              className={`${styles.textInput} ${
                historyMode ? styles.disabledInput : ""
              }`}
              value={formData.validityPeriodInDays}
              onChange={(e) => {
                if (
                  parseInt(e.target.value) > 1000 ||
                  parseInt(e.target.value) < 0
                )
                  return;
                setFormData({
                  ...formData,
                  validityPeriodInDays: parseInt(e.target.value),
                });
                setErrors({ ...errors, validityPeriodInDays: false });
              }}
              error={errors.validityPeriodInDays}
              helperText={errors.validityPeriodInDays && LABELS.MANDATORY_ERROR}
            />
          </div>
          <div className={styles.formFieldContainer}>
            <InputLabel
              className={styles.inputLabel}
              htmlFor="maxSaleQtyPerOrdergroup"
            >
              {LABELS.SPECIFICATIONS_FORM.MAX_SALE}
            </InputLabel>
            <TextField
              margin="normal"
              fullWidth
              disabled={historyMode}
              id="maxSaleQtyPerOrdergroup"
              placeholder={LABELS.SPECIFICATIONS_FORM.MAX_SALE}
              name="maxSaleQtyPerOrdergroup"
              type="number"
              className={`${styles.textInput} ${
                historyMode ? styles.disabledInput : ""
              }`}
              value={formData.maxSaleQtyPerOrdergroup}
              onChange={(e) => {
                if (
                  parseInt(e.target.value) < 1 ||
                  parseInt(e.target.value) > 10
                )
                  return;
                setFormData({
                  ...formData,
                  maxSaleQtyPerOrdergroup: parseInt(e.target.value),
                });
                setErrors({ ...errors, maxSaleQtyPerOrdergroup: false });
              }}
              error={errors.maxSaleQtyPerOrdergroup}
              helperText={
                errors.maxSaleQtyPerOrdergroup && LABELS.MANDATORY_ERROR
              }
            />
          </div>
        </div>
        <div className={styles.formRowContainer}>
          <div className={styles.formFieldContainer}>
            <InputLabel
              className={styles.inputLabel}
              htmlFor="addNewStoreLabInnovationUrl"
            >
              {LABELS.SPECIFICATIONS_FORM.CART}
            </InputLabel>
            <TextField
              margin="normal"
              fullWidth
              disabled={historyMode}
              id="addNewStoreLabInnovationUrl"
              placeholder={"Enter Message"}
              name="innovationUrl"
              type="text"
              className={`${styles.textInput} ${
                historyMode ? styles.disabledInput : ""
              }`}
              value={formData.cartPopupMessageConfiguration}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  cartPopupMessageConfiguration: e.target.value,
                })
              }
            />
          </div>
          <div className={`${styles.formFieldContainer} ${styles.checkBoxes}`}>
            <FormControlLabel
              className={styles.checkBoxLabel}
              label={
                <span className={styles.checkBoxLabelText}>
                  {LABELS.SPECIFICATIONS_FORM.DIRECT_PURCHASE}
                </span>
              }
              labelPlacement="end"
              control={
                <Checkbox
                  name="isPurchaseAllowed"
                  id="isPurchaseAllowed"
                  disabled={historyMode}
                  checked={formData.isPurchaseAllowed}
                  onChange={() =>
                    setFormData({
                      ...formData,
                      isPurchaseAllowed: !formData.isPurchaseAllowed,
                    })
                  }
                  className={styles.checkBox}
                />
              }
            />
            <FormControlLabel
              className={styles.checkBoxLabel}
              label={
                <span className={styles.checkBoxLabelText}>
                  {LABELS.SPECIFICATIONS_FORM.BALANCE_DUE}
                </span>
              }
              labelPlacement="end"
              control={
                <Checkbox
                  name="canBeTransferredWithBalanceDue"
                  id="canBeTransferredWithBalanceDue"
                  disabled={historyMode}
                  checked={formData.canBeTransferredWithBalanceDue}
                  onChange={() =>
                    setFormData({
                      ...formData,
                      canBeTransferredWithBalanceDue:
                        !formData.canBeTransferredWithBalanceDue,
                    })
                  }
                  className={styles.checkBox}
                  data-testid="add-new-store-lab-is-service-lab"
                />
              }
            />
            {!historyMode && (
              <FormControlLabel
                className={styles.checkBoxLabel}
                label={
                  <span className={styles.checkBoxLabelText}>
                    {LABELS.SPECIFICATIONS_FORM.APPLY_TO_PAST}
                  </span>
                }
                labelPlacement="end"
                control={
                  <Checkbox
                    name="applyToPast"
                    id="applyToPast"
                    checked={formData.applyToPastLc}
                    onChange={() => {
                      if (formData.applyToPastLc)
                        setFormData({
                          ...formData,
                          applyToPastLc: !formData.applyToPastLc,
                        });
                      else setShowApplyToPastLCConfirmation(true);
                    }}
                    className={styles.checkBox}
                  />
                }
              />
            )}
          </div>
        </div>
        <div className={styles.formRowContainer}>
          <div className={styles.formFieldContainer}>
            <Typography className={styles.subTitle}>
              {LABELS.SPECIFICATIONS_FORM.TRANSFER}
            </Typography>
            <InputLabel
              className={styles.inputLabel}
              htmlFor="maxNoOfTransferAllowed"
            >
              Max No of Transfers *
            </InputLabel>
            <TextField
              margin="normal"
              fullWidth
              disabled={historyMode}
              id="maxNoOfTransferAllowed"
              placeholder={"Enter Transfer Value"}
              name="maxNoOfTransferAllowed"
              type="number"
              className={`${styles.textInput} ${
                historyMode ? styles.disabledInput : ""
              }`}
              value={formData.maxNoOfTransferAllowed}
              onChange={(e) => {
                if (
                  parseInt(e.target.value) < 0 ||
                  parseInt(e.target.value) > 50
                )
                  return;
                setFormData({
                  ...formData,
                  maxNoOfTransferAllowed: parseInt(e.target.value),
                });
                setErrors({ ...errors, maxNoOfTransferAllowed: false });
              }}
              error={errors.maxNoOfTransferAllowed}
              helperText={
                errors.maxNoOfTransferAllowed && LABELS.MANDATORY_ERROR
              }
            />
          </div>
          <div className={styles.formFieldContainer}></div>
        </div>
      </Box>
      <ConfirmationModal
        content={LABELS.APPLY_PAST_CONFIRMATION}
        open={showApplyToPastLCConfirmation}
        handleClose={() => {
          setShowApplyToPastLCConfirmation(false);
        }}
        performAction={() => {
          setFormData({ ...formData, applyToPastLc: true });
          setShowApplyToPastLCConfirmation(false);
        }}
        Id={1}
        btnOneText="NO"
        btnTwoText="YES"
      />
    </Box>
  );
};

export default Specifications;
