import Image from "next/image";
import { Controller } from "react-hook-form";
import {
  ChangeEvent,
  FunctionComponent,
  memo,
  useEffect,
  useState,
} from "react";

import Checkbox from "@/components/common/checkbox";
import ErrorIcon from "@root/assets/Images/icons/error.svg";
import TickIcon from "@root/assets/Images/icons/circleFilledWithTick.svg";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { AddressFormProps } from "@/types/demographics.types";
import { isZipcodeValidRegex } from "@root/host/src/constants/common.constants";
import { DEMOGRAPHICS_ERROR_MESSAGE } from "@/constants/patientDemographics.constants";
import { Box, FormHelperText, Typography, TextField } from "@mui/material";

import styles from "../Address.module.scss";
import { ZipCodeMask } from "@/components/ZipCodeMask/ZipCodeMask";

const AddressForm: FunctionComponent<AddressFormProps> = ({
  values,
  errors,
  register,
  suffix,
  cityList,
  control,
  billShippingAddress,
  isAddressSaved,
  isAddressValid,
  handleZipChange,
  onUpdateSameAsShipping,
  maskedZipCode
}) => {
  const [showZipFields, setShowZipFields] = useState<boolean>(true);
  const [maskedZipcode, setMaskedZipcode] = useState<string>(
    values?.[suffix]?.zipCode || ""
  );

  useEffect(() => {
    if (
      isZipcodeValidRegex.test(values?.[suffix]?.zipCode) &&
      !!values?.[suffix]?.state &&
      !!values?.[suffix]?.county &&
      !!values?.[suffix]?.country
    ) {
      setShowZipFields(true);
    } else {
      setShowZipFields(false);
    }
  }, [
    values?.[suffix]?.zipCode,
    values?.[suffix]?.state,
    values?.[suffix]?.county,
    values?.[suffix]?.country,
  ]);

  register(`${suffix}.zipCode`, {
    required:
      suffix === "billingAddress" && billShippingAddress
        ? false
        : DEMOGRAPHICS_ERROR_MESSAGE.ZIP_CODE_REQUIED,
  });

  useEffect(() => {
    setMaskedZipcode(values?.[suffix]?.zipCode || "");
  }, [values]);

  return (
    <>
      {suffix === "billingAddress" && (
        <Box className={styles.sameShippingContainer}>
          <Checkbox
            className={styles.checkBox}
            checked={billShippingAddress}
            id="billingCheck"
            label="Same as Shipping"
            name="billingCheck"
            handleChange={onUpdateSameAsShipping}
          />
        </Box>
      )}
      <div className={styles.formAddressInputs}>
        <Box className={styles.fieldWrapper}>
          <Typography className={styles.label}>{"Address Line 1 *"}</Typography>
          <TextField
            fullWidth
            error={!!errors?.[suffix]?.addressLine1}
            InputProps={{
              classes: {
                root: styles.formInputGridItem,
              },
            }}
            placeholder="Enter Address Line 1"
            {...register(`${suffix}.addressLine1`, {
              required:
                suffix === "billingAddress" && billShippingAddress
                  ? false
                  : DEMOGRAPHICS_ERROR_MESSAGE.ADDRESS_LINE1_REQUIRED,
            })}
            disabled={suffix === "billingAddress" ? billShippingAddress : false}
            inputProps={{ maxLength: 350 }}
          />
          {errors?.[suffix]?.addressLine1 && (
            <FormHelperText error={!!errors?.[suffix]?.addressLine1}>
              {errors?.[suffix]?.addressLine1?.message?.toString()}
            </FormHelperText>
          )}
        </Box>
        <Box className={styles.fieldWrapper}>
          <Typography className={styles.label}>{"Address Line 2"}</Typography>
          <TextField
            fullWidth
            error={!!errors?.[suffix]?.addressLine2}
            InputProps={{
              classes: {
                root: styles.formInputGridItem,
              },
            }}
            placeholder="Enter Address Line 2"
            {...register(`${suffix}.addressLine2`)}
            disabled={suffix === "billingAddress" ? billShippingAddress : false}
            inputProps={{ maxLength: 350 }}
          />
          {errors?.[suffix]?.addressLine2 && (
            <FormHelperText error={!!errors?.[suffix]?.addressLine2}>
              {errors?.[suffix]?.addressLine2?.message?.toString()}
            </FormHelperText>
          )}
        </Box>
        <Box className={styles.fieldWrapper}>
          <Typography className={styles.label}>{"Zip Code *"}</Typography>
          {maskedZipCode ? <>
            <TextField
              fullWidth
              InputProps={{
                classes: {
                  root: styles.formInputGridItem,
                },
              }}
              type="text"
              value={values?.[suffix]?.zipCode}
              placeholder="Enter Zip Code"
              disabled={true}
            />

          </> : <>
            <TextField
              fullWidth
              error={!!errors?.[suffix]?.zipCode}
              InputProps={{
                classes: {
                  root: styles.formInputGridItem,
                },
                inputComponent: ZipCodeMask as any,
              }}
              type="text"
              value={maskedZipcode}
              placeholder="Enter Zip Code"
              disabled={suffix === "billingAddress" ? billShippingAddress : false}
              onChange={(e: ChangeEvent<HTMLInputElement>) => {
                setMaskedZipcode(e.target.value);
                const unMaskedValue = e.target.value.replaceAll("-", "");
                handleZipChange({
                  ...e,
                  target: { ...e.target, value: unMaskedValue },
                });
              }}
            />
            {errors?.[suffix]?.zipCode && (
              <FormHelperText error={!!errors?.[suffix]?.zipCode}>
                {errors?.[suffix]?.zipCode?.message?.toString()}
              </FormHelperText>
            )}
          </>}
        </Box>
        {showZipFields && (
          <>
            <Box className={styles.fieldWrapper}>
              <Typography className={styles.label}>
                {cityList.length > 1 ? "City *" : "City"}
              </Typography>
              {cityList.length > 1 ? (
                <Controller
                  control={control}
                  name={`${suffix}.city`}
                  render={({ field: { value } }) => (
                    <Select
                      fullWidth
                      value={value}
                      error={errors?.[suffix]?.city?.type === "required"}
                      className={styles.formInputGridItem}
                      displayEmpty
                      disabled={
                        suffix === "billingAddress"
                          ? billShippingAddress
                          : false
                      }
                      renderValue={(value) => {
                        return value ? value : "Select City";
                      }}
                      {...register(`${suffix}.city`, {
                        ...(cityList?.length > 0
                          ? {
                              required:
                                DEMOGRAPHICS_ERROR_MESSAGE.CITY_REQUIRED,
                            }
                          : {}),
                      })}
                    >
                      {cityList.map(({ value, label }, index) => {
                        return (
                          <MenuItem key={index} value={value}>
                            {label}
                          </MenuItem>
                        );
                      })}
                    </Select>
                  )}
                />
              ) : (
                <TextField
                  fullWidth
                  error={!!errors?.[suffix]?.city}
                  InputProps={{
                    classes: {
                      root: `${styles.formInputGridItem} ${styles.disabled}`,
                    },
                  }}
                  disabled
                  {...register(`${suffix}.city`)}
                />
              )}
              {errors?.[suffix]?.city && (
                <FormHelperText error={!!errors?.[suffix]?.city}>
                  {errors?.[suffix]?.city?.message?.toString()}
                </FormHelperText>
              )}
            </Box>
            <Box className={styles.fieldWrapper}>
              <Typography className={styles.label}>{"State"}</Typography>
              <TextField
                fullWidth
                error={!!errors?.[suffix]?.state}
                InputProps={{
                  classes: {
                    root: `${styles.formInputGridItem} ${styles.disabled}`,
                  },
                }}
                disabled
                {...register(`${suffix}.state`)}
              />
              {errors?.[suffix]?.state && (
                <FormHelperText error={!!errors?.[suffix]?.state}>
                  {errors?.[suffix]?.state?.message?.toString()}
                </FormHelperText>
              )}
            </Box>
            <Box className={styles.fieldWrapper}>
              <Typography className={styles.label}>{"County"}</Typography>
              <TextField
                fullWidth
                error={!!errors?.[suffix]?.county}
                InputProps={{
                  classes: {
                    root: `${styles.formInputGridItem} ${styles.disabled}`,
                  },
                }}
                disabled
                {...register(`${suffix}.county`)}
              />
              {errors?.[suffix]?.county && (
                <FormHelperText error={!!errors?.[suffix]?.county}>
                  {errors?.[suffix]?.county?.message?.toString()}
                </FormHelperText>
              )}
            </Box>
            <Box className={styles.fieldWrapper}>
              <Typography className={styles.label}>{"Country"}</Typography>
              <TextField
                fullWidth
                error={!!errors?.[suffix]?.country}
                InputProps={{
                  classes: {
                    root: `${styles.formInputGridItem} ${styles.disabled}`,
                  },
                }}
                disabled
                {...register(`${suffix}.country`)}
              />
              {errors?.[suffix]?.country && (
                <FormHelperText error={!!errors?.[suffix]?.country}>
                  {errors?.[suffix]?.country?.message?.toString()}
                </FormHelperText>
              )}
            </Box>
          </>
        )}
      </div>
      {isAddressSaved && !maskedZipCode && (
        <Box>
          {isAddressValid ? (
            <div className={styles.errorContainer}>
              <Image alt="error-icon" src={TickIcon} width={20} height={20} />
              <span className={styles.addressValid}>Address Valid</span>
            </div>
          ) : (
            <div className={styles.errorContainer}>
              <Image alt="error-icon" src={ErrorIcon} width={20} height={20} />
              <span className={styles.addressInvalid}>Address Invalid</span>
            </div>
          )}
        </Box>
      )}
    </>
  );
};

export default memo(AddressForm);
