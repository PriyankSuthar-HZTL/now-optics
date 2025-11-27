import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import {
  PatientAddressProps,
  PatientAddressValuesType,
  ZipDetailsType,
} from "@/types/demographics.types";
import { PatientAddressFormValidator } from "@/utils/validation";
import { AlertColor, Button } from "@mui/material";
import { getAddressByZipCode } from "@/service/demographics.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  isZipcodeValidRegex,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SelectOptions } from "@/types/BaseInput.types";
import { DEMOGRAPHICS_ERROR_MESSAGE } from "@/constants/patientDemographics.constants";
import { useAppSelector } from "@root/host/src/store/useStore";
import AddressForm from "./form";
import styles from "./Address.module.scss";

export default function Address(props: PatientAddressProps) {
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const {
    defaultValues,
    onSubmit,
    zipCodeDetails,
    setZipCodeDetails,
    patientId,
    billShippingAddress,
    setBillShippingAddress,
    updateAddress,
  } = props;

  const [isBillingEnabled, setBillingEnabled] = useState<boolean>(false);
  const [billingCityList, setBillingCityList] = useState<SelectOptions[]>([]);
  const [shippingCityList, setShippingCityList] = useState<SelectOptions[]>([]);
  const {
    handleSubmit,
    formState: { errors },
    getValues,
    register,
    reset,
    clearErrors,
    setError,
    watch,
    setValue,
    control,
  } = useForm<PatientAddressValuesType>({
    defaultValues: defaultValues,
  });

  const { showSnackBar } = useSnackBar();
  const values = getValues();

  useEffect(() => {
    if (isBillingEnabled && billShippingAddress) {
      setValue(
        "billingAddress.addressLine1",
        values?.shippingAddress.addressLine1
      );
      setValue(
        "billingAddress.addressLine2",
        values?.shippingAddress.addressLine2
      );
      setValue("billingAddress.zipCode", values?.shippingAddress.zipCode);
      setValue("billingAddress.city", values?.shippingAddress.city);
      setValue("billingAddress.state", values?.shippingAddress.state);
      setValue("billingAddress.county", values?.shippingAddress.county);
      setValue("billingAddress.country", values?.shippingAddress.country);
    } else {
      reset(defaultValues, {
        keepErrors:
          billShippingAddress &&
          (!!errors?.shippingAddress?.addressLine1?.message ||
            !!errors?.shippingAddress?.zipCode?.message),
      });
    }
  }, [isBillingEnabled, patientId]);

  const suffix = isBillingEnabled ? "billingAddress" : "shippingAddress";
  watch(["shippingAddress.zipCode", "billingAddress.zipCode"]);

  const updateZipFields = (zipDetails: ZipDetailsType | null) => {
    const citiesNameList = zipDetails?.AddressCityZip?.CitiesNameList || [];
    const cityList = citiesNameList.map((cityName: string) => {
      return {
        label: cityName,
        value: cityName,
      };
    });
    const city = cityList?.length === 1 ? cityList[0].label : "";
    const currentCity = citiesNameList.find(
      (cityName) => cityName === values?.[suffix]?.city
    );

    setValue(`${suffix}.city`, city || currentCity || "");
    setValue(`${suffix}.state`, zipDetails?.StateName || "");
    setValue(`${suffix}.country`, zipDetails?.CountryName || "");
    setValue(`${suffix}.county`, zipDetails?.CountyName || "");
    setZipCodeDetails({
      ...zipCodeDetails,
      [suffix]: zipDetails || null,
    });
    isBillingEnabled
      ? setBillingCityList(cityList || [])
      : setShippingCityList(cityList || []);
  };

  const onUpdateZipCode = async () => {
    const zip = values?.[suffix]?.zipCode;

    if (isZipcodeValidRegex.test(zip)) {
      getAddressByZipCode(zip)
        .then((response) => {
          const result = response?.data?.Result;
          updateZipFields(result);
        })
        .catch((error) => {
          setError(`${suffix}.zipCode`, {
            message: DEMOGRAPHICS_ERROR_MESSAGE.INVALID_ZIP_CODE,
            type: "invalid",
          });
          updateZipFields(null);
          showSnackBar(
            error?.response
              ? error?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else {
      updateZipFields(null);
    }
  };

  useEffect(() => {
    onUpdateZipCode();
  }, [
    values?.shippingAddress.zipCode,
    values?.billingAddress?.zipCode,
    suffix,
  ]);

  const handleTabSwitch = (toggle: boolean) => () => {
    setBillingEnabled(toggle);
  };

  const handleAddressFormSubmit = (values: PatientAddressValuesType) => {
    let formErrors: any = {};
    if (isBillingEnabled) {
      formErrors = PatientAddressFormValidator(values?.billingAddress);
    } else {
      formErrors = PatientAddressFormValidator(values?.shippingAddress);
    }

    isBillingEnabled &&
      billShippingAddress &&
      Object.keys(formErrors).length > 0 &&
      setBillingEnabled(false);

    const newSuffix = isBillingEnabled
      ? billShippingAddress
        ? "shippingAddress"
        : "billingAddress"
      : "shippingAddress";

    if (Object.keys(formErrors).length > 0) {
      Object.keys(formErrors).forEach((error: string) => {
        setError(`${newSuffix}.${error}` as any, {
          message: formErrors[error].message,
          type: formErrors[error].type,
        });
      });
    } else {
      const suffixTab = isBillingEnabled ? "billing" : "shipping";
      onSubmit(values, suffixTab);
    }
  };

  const onUpdateSameAsShipping = () => {
    if (!billShippingAddress) {
      setValue(
        "billingAddress.addressLine1",
        values?.shippingAddress.addressLine1
      );
      setValue(
        "billingAddress.addressLine2",
        values?.shippingAddress.addressLine2
      );
      setValue("billingAddress.zipCode", values?.shippingAddress.zipCode);
      setValue("billingAddress.city", values?.shippingAddress.city);
      setValue("billingAddress.state", values?.shippingAddress.state);
      setValue("billingAddress.county", values?.shippingAddress.county);
      setValue("billingAddress.country", values?.shippingAddress.country);
    } else {
      setValue(
        "billingAddress.addressLine1",
        defaultValues?.billingAddress.addressLine1
      );
      setValue(
        "billingAddress.addressLine2",
        defaultValues?.billingAddress.addressLine2
      );
      setValue("billingAddress.zipCode", defaultValues?.billingAddress.zipCode);
      setValue("billingAddress.city", defaultValues?.billingAddress.city);
      setValue("billingAddress.state", defaultValues?.billingAddress.state);
      setValue("billingAddress.county", defaultValues?.billingAddress.county);
      setValue("billingAddress.country", defaultValues?.billingAddress.country);
    }
    setBillShippingAddress(!billShippingAddress);
  };

  const handleZipChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target as HTMLInputElement;
    if (value.indexOf(" ") < 0 && !isNaN(Number(value))) {
      setValue(`${suffix}.zipCode`, value);
      if (!value) {
        setError(`${suffix}.zipCode`, {
          message: DEMOGRAPHICS_ERROR_MESSAGE.ZIP_CODE_REQUIED,
          type: "required",
        });
      } else if (!isZipcodeValidRegex.test(value)) {
        setError(`${suffix}.zipCode`, {
          message: DEMOGRAPHICS_ERROR_MESSAGE.INVALID_ZIP_CODE,
          type: "invalid",
        });
      } else {
        clearErrors(`${suffix}.zipCode`);
      }
    }
  };

  return (
    <div className={`cardSection ${styles.formContainer}`}>
      <h2 className={styles.formHeader}>Address</h2>
      <div className={styles.formTabs}>
        <a
          className={`${!isBillingEnabled && styles.activeTab}`}
          onClick={handleTabSwitch(false)}
        >
          Shipping Address
        </a>
        <a
          className={`${isBillingEnabled && styles.activeTab}`}
          style={{ cursor: "pointer" }}
          onClick={handleTabSwitch(true)}
        >
          Billing Address
        </a>
      </div>
      {isBillingEnabled ? (
        <AddressForm
          register={register}
          values={values}
          errors={errors}
          suffix={"billingAddress"}
          cityList={billingCityList}
          control={control}
          billShippingAddress={billShippingAddress}
          isAddressSaved={
            !!defaultValues?.billingAddress?.addressLine1 &&
            !!defaultValues?.billingAddress?.zipCode
          }
          isAddressValid={defaultValues?.billingAddress?.isValid}
          handleZipChange={handleZipChange}
          onUpdateSameAsShipping={onUpdateSameAsShipping}
          maskedZipCode={props.maskedZip}
        />
      ) : (
        <AddressForm
          register={register}
          values={values}
          errors={errors}
          suffix={"shippingAddress"}
          cityList={shippingCityList}
          control={control}
          billShippingAddress={billShippingAddress}
          isAddressSaved={
            !!defaultValues?.shippingAddress?.addressLine1 &&
            !!defaultValues?.shippingAddress?.zipCode
          }
          isAddressValid={defaultValues?.shippingAddress?.isValid}
          handleZipChange={handleZipChange}
          onUpdateSameAsShipping={onUpdateSameAsShipping}
          maskedZipCode={props.maskedZip}
        />
      )}
      <div className={`${styles.formFooter} ${styles.addressFormFooter}`}>
        {updateAddress && !isCDC && (
          <Button
            className={styles.updateButton}
            onClick={handleSubmit(handleAddressFormSubmit)}
          >
            Update
          </Button>
        )}
      </div>
    </div>
  );
}
