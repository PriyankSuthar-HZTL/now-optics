import dayjs from "dayjs";

import {
  decimalNumberRegex,
  isEmailValidRegex,
  isMobileNumberValidRegex,
  isNameValidRegex,
  isZipcodeValidRegex,
} from "@root/host/src/constants/common.constants";
import { nameFieldValidator } from "@root/host/src/utils/common.utils";
import { DEMOGRAPHICS_ERROR_MESSAGE } from "@/constants/patientDemographics.constants";
import { PatientInformationValuesType } from "@/types/demographics.types";

import { AddressFormType } from "../types/demographics.types";

export const demographicsInfoFormValidator = (
  values: PatientInformationValuesType
) => {
  const dobMinDate = new Date(
    dayjs().year() - 100,
    dayjs().month(),
    dayjs().date()
  );
  let errors: any = {};

  if (values?.firstName && values?.firstName?.length > 100) {
    errors.firstName = {
      message: DEMOGRAPHICS_ERROR_MESSAGE.FIRST_NAME_MAX_LENGTH,
      type: "max_limit",
    };
  }

  if (
    (values?.firstName &&
      !isNameValidRegex.test(nameFieldValidator(values?.firstName))) ||
    (values?.firstName && !nameFieldValidator(values?.firstName).length)
  ) {
    errors.firstName = {
      message: DEMOGRAPHICS_ERROR_MESSAGE.INVALID_FIRST_NAME,
      type: "invalid",
    };
  }

  if (values?.lastName && values?.lastName?.length > 100) {
    errors.lastName = {
      message: DEMOGRAPHICS_ERROR_MESSAGE.LAST_NAME_MAX_LENGTH,
      type: "max_limit",
    };
  }

  if (
    (values?.lastName &&
      !isNameValidRegex.test(nameFieldValidator(values?.lastName))) ||
    (values?.lastName && !nameFieldValidator(values?.lastName).length)
  ) {
    errors.lastName = {
      message: DEMOGRAPHICS_ERROR_MESSAGE.INVALID_LAST_NAME,
      type: "invalid",
    };
  }

  if (!values.email) {
    errors.email = {
      message: DEMOGRAPHICS_ERROR_MESSAGE.EMAIL_REQUIRED,
      type: "required",
    };
  } else {
    if (!isEmailValidRegex.test(values?.email)) {
      errors.email = {
        message: DEMOGRAPHICS_ERROR_MESSAGE.INVALID_EMAIL,
        type: "invalid",
      };
    }
  }

  if (!values.dob.toString()) {
    errors.dob = {
      message: DEMOGRAPHICS_ERROR_MESSAGE.DOB_REQUIRED,
      type: "required",
    };
  } else if (
    !dayjs(values?.dob).isValid() ||
    dayjs(values?.dob).isAfter(dayjs()) ||
    dayjs(values?.dob).isBefore(dayjs(dobMinDate))
  ) {
    errors.dob = {
      message: DEMOGRAPHICS_ERROR_MESSAGE.INVALID_DOB,
      type: "invalid",
    };
  }

  if (!values.primaryPhoneNumber) {
    errors.primaryPhoneNumber = {
      message: DEMOGRAPHICS_ERROR_MESSAGE.MOBILE_NUMBER_REQUIRED,
      type: "required",
    };
  }

  if (
    values?.secondaryPhoneNumber &&
    !isMobileNumberValidRegex.test(values?.secondaryPhoneNumber)
  ) {
    errors.secondaryPhoneNumber = {
      message: DEMOGRAPHICS_ERROR_MESSAGE.INVALID_MOBILE_NUMBER,
      type: "invalid",
    };
  }

  return errors;
};

export const PatientAddressFormValidator = (values: AddressFormType) => {
  const errors: any = {};

  if (!values?.addressLine1) {
    errors.addressLine1 = {
      message: DEMOGRAPHICS_ERROR_MESSAGE.ADDRESS_LINE1_REQUIRED,
      type: "required",
    };
  }

  if (!values?.zipCode) {
    errors.zipCode = {
      message: DEMOGRAPHICS_ERROR_MESSAGE.ZIP_CODE_REQUIED,
      type: "required",
    };
  }

  if (values?.zipCode && !isZipcodeValidRegex.test(values?.zipCode)) {
    errors.zipCode = {
      message: DEMOGRAPHICS_ERROR_MESSAGE.INVALID_ZIP_CODE,
      type: "invalid",
    };
  }

  if (!values?.country || !values?.county || !values?.state) {
    errors.zipCode = {
      message: DEMOGRAPHICS_ERROR_MESSAGE.INVALID_ZIP_CODE,
      type: "invalid",
    };
  }

  return errors;
};

export const requiredMessage = (field: string) => {
  return `${field} is required`;
};

export const isNumberAndPositive = (value: string) => {
  return /^\+?(0|[1-9]\d*)$/.test(value);
};

export const validateWriteOffInputs = (
  amount: string,
  balance: number | undefined
) => {
  const errorState: Record<"amount", { error: boolean; helperText: string }> = {
    amount: {
      error: false,
      helperText: "",
    },
  };

  if (amount.length === 0) {
    errorState.amount = {
      error: true,
      helperText: "Please enter amount",
    };
  } else {
    if (!decimalNumberRegex.test(amount)) {
      errorState.amount = {
        error: true,
        helperText: "Please enter valid amount",
      };
    } else if (Number(amount) > Number(balance)) {
      errorState.amount = {
        error: true,
        helperText: "Please enter valid amount",
      };
    } else {
      errorState.amount = {
        error: false,
        helperText: "",
      };
    }
  }

  return errorState;
};
