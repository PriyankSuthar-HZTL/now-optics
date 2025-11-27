import Typography from "@mui/material/Typography";
import React from "react";
import styles from "./Forms.module.scss";
import IconButton from "@mui/material/IconButton";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import TextFieldBox from "./common/TextFieldBox";
import SelectFieldBox from "./common/SelectFieldBox";
import { CountryCode, InventoryType } from "@/types/DistributionCenter.types";
import { Box, Button, Checkbox, FormControlLabel } from "@mui/material";
import { INPUT_MASK } from "@root/host/src/constants/common.constants";
import { useMaskInput } from "@root/host/src/hooks/useMaskInput";
import { Controller, useFormContext } from "react-hook-form";

export type Prop = {
  closeAcordian: (expanded: number) => void;
  countryCodes: CountryCode[];
  inventoryTypes: InventoryType[];
  showZipCodeInfo: boolean;
  cities: string[];
  editMode: boolean;
  updateBasicDetails: () => void;
  methods?: any;
};

const BasicDetailsForm: React.FC<Prop> = ({
  closeAcordian,
  countryCodes,
  inventoryTypes,
  showZipCodeInfo,
  cities,
  editMode,
  updateBasicDetails,
  methods,
}) => {
  const { value: maskedPhoneNumber, ref: maskedPhoneNumberRef } = useMaskInput(
    INPUT_MASK.MOBILE_NUMBER,
    methods.getValues("PhoneNumber"),
    (unmaskedValue) => {
      methods.setValue("PhoneNumber", unmaskedValue);
    }
  );

  const { control } = useFormContext();

  return (
    <>
      <div className={styles.formsBody}>
        <div className={styles.formsHeader}>
          <Typography variant="h6" component="h6" className={styles.heading}>
            Basic Details
          </Typography>
          <IconButton
            className={styles.expandIcon}
            onClick={() => closeAcordian(1)}
          >
            <ExpandLessIcon />
          </IconButton>
        </div>
        <div className={styles.formInputInformation}>
          <TextFieldBox
            label={"Distribution Number *"}
            placeholder={"Code"}
            formKey="DistributionNumber"
          />
          <TextFieldBox
            label={"Distribution Name *"}
            placeholder={"Distribution Name"}
            formKey="Name"
          />
          <TextFieldBox
            label={"Lens Selection Rank"}
            placeholder={"Lens Selection Rank"}
            formKey="LensSelectionRank"
            numeric={true}
          />
          <TextFieldBox
            label={"Stock Selection Rank"}
            placeholder={"Stock Selection Rank"}
            formKey="StockSelectionRank"
            numeric={true}
          />
          <TextFieldBox
            label={"Innovation Lab Number"}
            placeholder={"Innovation Lab Number"}
            formKey="InnovationLabNumber"
          />
          <SelectFieldBox
            label={"DC Inventory"}
            placeholder={"DC Inventory"}
            options={[...inventoryTypes]}
            formKey="InventoryTypeId"
          />
          <TextFieldBox
            label={"HOYA Customer Number"}
            placeholder={"HOYA Customer Number"}
            formKey="HoyaCustomerNumber"
          />

          <Controller
            name="CanSupportEcomInventory"
            control={control}
            render={({ field: { onChange, value } }) => (
              <Box className={styles.checkBoxWrapper}>
                <FormControlLabel
                  onChange={(e) => onChange(e)}
                  checked={value}
                  control={<Checkbox />}
                  label={
                    <Typography
                      component={"span"}
                      className={styles.checkBoxLabel}
                    >
                      Can Support Ecom Inventory
                    </Typography>
                  }
                  labelPlacement="start"
                />
              </Box>
            )}
          />
          <Controller
            name="IsMountingAtStoreAllowed"
            control={control}
            render={({ field: { onChange, value } }) => (
              <Box className={styles.checkBoxWrapper}>
                <FormControlLabel
                  onChange={(e) => onChange(e)}
                  checked={value}
                  control={<Checkbox />}
                  label={
                    <Typography
                      component={"span"}
                      className={styles.checkBoxLabel}
                    >
                      Is Mounting At Store Allowed
                    </Typography>
                  }
                  labelPlacement="start"
                />
              </Box>
            )}
          />
        </div>
      </div>
      <div className={styles.formsBody}>
        <div className={styles.formsHeader}>
          <Typography variant="h6" component="h6" className={styles.heading}>
            Contact Details
          </Typography>
        </div>
        <div className={styles.formInputInformation}>
          <SelectFieldBox
            label={"Country Code"}
            placeholder={"Select Country Code"}
            isCountryCode={true}
            options={[
              ...countryCodes.map((code) => ({ ...code, Id: code.Code })),
            ]}
            formKey="Address.CountryCode"
          />
          <TextFieldBox
            label={"Phone Number"}
            placeholder={"Phone Number"}
            formKey="PhoneNumber"
            phoneNumberVal={maskedPhoneNumber}
            phoneNumberRef={maskedPhoneNumberRef}
          />
          <TextFieldBox
            label={"Email Address *"}
            placeholder={"Email Address"}
            formKey="Email"
          />
        </div>
        <div className={styles.formInputInformation}>
          <TextFieldBox
            label={"Address Line 1 *"}
            placeholder={"Address Line 1"}
            formKey="Address.AddressLine1"
          />
          <TextFieldBox
            label={"Address Line 2"}
            placeholder={"Address Line 2"}
            formKey="Address.AddressLine2"
          />
          <TextFieldBox
            label={"Address Line 3"}
            placeholder={"Address Line 3"}
            formKey="Address.AddressLine3"
          />
          <TextFieldBox
            label={"Zip Code*"}
            placeholder={"Zip Code"}
            formKey="Address.ZipCode"
            usedFor="ZIP_CODE"
          />
          {showZipCodeInfo && (
            <>
              <TextFieldBox
                label={"Country"}
                placeholder={"Country"}
                isDisable={true}
                formKey="Address.Country"
              />
              {cities.length <= 1 ? (
                <TextFieldBox
                  label={"City"}
                  placeholder={"City"}
                  isDisable={true}
                  formKey="Address.City"
                />
              ) : (
                <SelectFieldBox
                  label={"City *"}
                  placeholder={"Select City"}
                  isCountryCode={false}
                  options={[
                    ...cities.map((city) => ({ Id: city, Description: city })),
                  ]}
                  formKey="Address.City"
                />
              )}
              <TextFieldBox
                label={"State"}
                placeholder={"State"}
                isDisable={true}
                formKey="Address.State"
              />
              <TextFieldBox
                label={"County"}
                placeholder={"County"}
                isDisable={true}
                formKey="Address.County"
              />
            </>
          )}
        </div>
      </div>
      {editMode && (
        <div className={styles.formActionContainer}>
          <Button
            fullWidth
            variant="contained"
            type="button"
            className={`rightAlignedActionBtn ${styles.updateBtn}`}
            onClick={updateBasicDetails}
          >
            Update
          </Button>
        </div>
      )}
    </>
  );
};

export default BasicDetailsForm;
