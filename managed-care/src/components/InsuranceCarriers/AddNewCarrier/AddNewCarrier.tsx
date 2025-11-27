import React, { useEffect, useState } from "react";
import style from "./AddNewCarrier.module.scss";
import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  RadioGroup,
  Select,
  SelectChangeEvent,
  TextField,
  Typography,
} from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import {
  AddNewCarrierFormDTO,
  CountryCodeSelectOption,
  InsuranceCarrierData,
  PhoneType,
  SelectOptions,
  ZipCodeDetails,
  ZipDetailsType,
} from "../../../types/insuranceCarriers.types";
import { SelectOption } from "../../../types/common.types";
import {
  AddNewCarrierConstants,
  MAX_ALLOWED_PHONE_NUMBERS,
  EXPIRATION_TYPE_CODE_FOR_CUSTOM_ENTRY,
  formFieldsCharLimit,
} from "../../../constants/insuranceCarriers.constants";
import {
  GetAllCountryCode,
  GetAllMasterLookUpByLookupType,
} from "../../../service/masterSetup.service";
import { GetAllTaxEntity } from "../../../service/storeSetup.service";
import {
  GetCompanyDropdown,
  GetMarketingDropdown,
  GetStoreDropdown,
} from "../../../../../host/src/service/common.service";
import { useDebounce } from "../../../hooks/useDebounce";
import multiSelectIcon from "../../../../../assets/images/Icons/multiSelectIcon.svg";
import Image from "next/image";
import { GetCptCodeSelectOptions } from "../../../service/cptCode.service";
import {
  GetInsuranceCarrierById,
  SaveInsuranceCarrier,
  UpdateInsuranceCarrier,
  getAddressByZipCode,
} from "../../../service/insuranceCarrier.service";
import { useSnackBar } from "../../../contexts/Snackbar/SnackbarContext";
import {
  SNACKBAR_COLOR_TYPE,
  isUrlValidRegex,
  isZipcodeValidRegex,
} from "../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import PhoneNumber from "./PhoneNumber";
import { ZipCodeMask } from "../../ZipCodeMask/ZipCodeMask";
import { normalizeWhitespace } from "@root/host/src/utils/common.utils";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddNewCarrier = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isCarrierEditMode: boolean;
  editCarrierId?: number;
  getInsuranceCarriersData: () => void;
}) => {
  const { showSnackBar } = useSnackBar();
  const handleClose = () => props.setModalOpen(false);
  const { getInsuranceCarriersData } = props;
  const [formValues, setFormValues] = React.useState<AddNewCarrierFormDTO>({
    id: {
      value: 0,
    },
    code: {
      value: "",
      error: false,
      errorMessage: AddNewCarrierConstants.ERROR.CODE,
    },
    description: {
      value: "",
      error: false,
      errorMessage: AddNewCarrierConstants.ERROR.DESCRIPTION,
    },
    taxEntityId: {
      value: null,
      error: false,
      errorMessage: AddNewCarrierConstants.ERROR.TAX_ENTITY,
    },
    payerId: {
      value: "",
      error: false,
      errorMessage: AddNewCarrierConstants.ERROR.PAYER_ID,
    },
    isGroupIdMandatory: {
      value: false,
      error: false,
      errorMessage: "",
    },
    isEmployerNameMandatory: {
      value: false,
      error: false,
      errorMessage: "",
    },
    IsBillingAddressRequired: {
      value: true,
      error: false,
      errorMessage: "",
    },
    isExamAuthorizationRequired: {
      value: false,
      error: false,
      errorMessage: "",
    },
    isMaterialAuthorizationRequired: {
      value: false,
      error: false,
      errorMessage: "",
    },
    billingCptCodeIdForNewPatient: {
      value: null,
      error: false,
      errorMessage: AddNewCarrierConstants.ERROR.CPT_CODE_FOR_NEW_PATIENT,
    },
    billingCptCodeIdForExistingPatient: {
      value: null,
      error: false,
      errorMessage: AddNewCarrierConstants.ERROR.CPT_CODE_FOR_EXISTING_PATIENT,
    },
    isVisionCarrier: {
      value: true,
      error: false,
      errorMessage: "",
    },
    processModeId: {
      value: null,
      error: false,
      errorMessage: AddNewCarrierConstants.ERROR.PROCESS_MODE,
    },
    address: {
      id: {
        value: 0,
      },
      addressLine1: {
        value: "",
        error: false,
        errorMessage: AddNewCarrierConstants.ERROR.ADDRESS_LINE_1,
      },
      addressLine2: {
        value: "",
        error: false,
        errorMessage: AddNewCarrierConstants.ERROR.ADDRESS_LINE_2,
      },
      zipCode: {
        value: "",
        error: false,
        errorMessage: AddNewCarrierConstants.ERROR.ZIP_CODE,
      },
      state: {
        value: "",
        error: false,
        errorMessage: "",
      },

      city: {
        value: "",
        error: false,
        errorMessage: AddNewCarrierConstants.ERROR.CITY_REQUIRED,
      },
      county: {
        value: "",
        error: false,
        errorMessage: "",
      },
      country: {
        value: "",
        error: false,
        errorMessage: "",
      },
    },
    website: {
      value: "",
      error: false,
      errorMessage: AddNewCarrierConstants.ERROR.WEBSITE,
    },
    phones: [
      {
        id: {
          value: 0,
        },
        isdCode: {
          value: "",
          error: false,
          errorMessage: AddNewCarrierConstants.ERROR.COUNTRY_CODE,
        },
        phoneNumber: {
          value: "",
          error: false,
          errorMessage: AddNewCarrierConstants.ERROR.MOBILE_NUMBER,
        },
        isPreferred: {
          value: true,
          error: false,
          errorMessage: "",
        },
      },
      {
        id: {
          value: 0,
        },
        isdCode: {
          value: "",
          error: false,
          errorMessage: AddNewCarrierConstants.ERROR.COUNTRY_CODE,
        },
        phoneNumber: {
          value: "",
          error: false,
          errorMessage: AddNewCarrierConstants.ERROR.MOBILE_NUMBER,
        },
        isPreferred: {
          value: false,
          error: false,
          errorMessage: "",
        },
      },
    ],
    storeIds: {
      value: [],
      error: false,
      errorMessage: AddNewCarrierConstants.ERROR.STORE,
    },
    companyCategoryIds: {
      value: [],
      error: false,
      errorMessage: AddNewCarrierConstants.ERROR.COMPANY,
    },
    taxEntityAvailabilityIds: {
      value: [],
      error: false,
      errorMessage: AddNewCarrierConstants.ERROR.TAX_ENTITY_AVAILABILITY,
    },
    dmaIds: {
      value: [],
      error: false,
      errorMessage: AddNewCarrierConstants.ERROR.DMA,
    },
    expirationTypeId: {
      value: null,
      error: false,
      errorMessage: AddNewCarrierConstants.ERROR.INSURANCE_EXPIRATION_LIMIT,
    },
    expirationValue: {
      value: null,
      error: false,
      errorMessage:
        AddNewCarrierConstants.ERROR.INSURANCE_EXPIRATION_LIMIT_DAYS,
    },
  });
  const [availabilityError, setAvailabilityError] = useState<{
    error: boolean;
    errorMessage: string;
  }>({
    error: false,
    errorMessage: AddNewCarrierConstants.ERROR.AVAILABILITY,
  });
  const [taxEntitySelectOptions, setTaxEntitySelectOptions] = useState<
    SelectOption[]
  >([]);
  const [companySelectOptions, setCompanySelectOptions] = useState<
    SelectOption[]
  >([]);
  const [dmaSelectOptions, setDmaSelectOptions] = useState<SelectOption[]>([]);
  const [storeSelectOptions, setStoreSelectOptions] = useState<SelectOption[]>(
    []
  );
  const [processModeSelectOptions, setProcessModeSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [storeInputValue, setStoreInputValue] = useState("");
  const storeInputValueDebounced = useDebounce(storeInputValue, 500);
  const [isStoreSelectLoading, setIsStoreSelectLoading] = useState(false);
  const [insuranceExpLimitSelectOptions, setInsuranceExpLimitSelectOptions] =
    useState<SelectOption[]>([]);
  const [cptCodeSelectOptions, setCptCodeSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [countryCodeSelectOptions, setCountryCodeSelectOptions] = useState<
    CountryCodeSelectOption[]
  >([]);
  const [addButtonDisabled, setAddButtonDisabled] = useState(false);
  const [zipCodeMasked, setZipCodeMasked] = useState("");
  const zipCodeValueDebounced = useDebounce(
    formValues.address.zipCode.value,
    200
  );
  const [check, setCheck] = useState(false);
  const getCarrierDetails = async () => {
    GetInsuranceCarrierById(props.editCarrierId as number)
      .then((res) => {
        let newFormValues = { ...formValues };

        const data = res.data?.Result;

        if (data?.Phones !== null && data?.Phones?.length > 0) {
          const primaryPhone =
            data?.Phones?.length > 0 && data?.Phones[0].PhoneType === ""
              ? data?.Phones[0]
              : data?.Phones?.find((phone: PhoneType) => {
                  return phone.IsPrimary;
                });

          const secondaryPhone =
            data?.Phones?.length > 1 && data?.Phones[1].PhoneType === ""
              ? data?.Phones[1]
              : data?.Phones?.find(
                  (phone: {
                    Id: number;
                    IsPreferred: boolean;
                    IsPrimary: boolean;
                    IsdCode: string;
                    PhoneNumber: string;
                    PhoneType: string;
                  }) => {
                    return !phone.IsPrimary;
                  }
                );

          newFormValues.phones[0].id.value = primaryPhone?.Id;
          newFormValues.phones[0].isPreferred.value = primaryPhone?.IsPreferred;
          newFormValues.phones[0].isdCode.value = primaryPhone?.IsdCode;
          newFormValues.phones[0].phoneNumber.value = primaryPhone?.PhoneNumber;

          if (data?.Phones?.length > 1) {
            newFormValues.phones[1].id.value = secondaryPhone?.Id;
            newFormValues.phones[1].isPreferred.value =
              secondaryPhone?.IsPreferred;
            newFormValues.phones[1].isdCode.value = secondaryPhone?.IsdCode;
            newFormValues.phones[1].phoneNumber.value =
              secondaryPhone?.PhoneNumber;
          }
        }

        newFormValues = {
          ...newFormValues,
          id: {
            value: data.Id,
          },
          code: {
            ...newFormValues.code,
            value: data.Code,
          },
          description: {
            ...newFormValues.description,
            value: data.Description,
          },
          taxEntityId: {
            ...newFormValues.taxEntityId,
            value: data?.TaxEntity?.Id,
          },
          payerId: {
            ...newFormValues.payerId,
            value: data.PayerId,
          },
          isGroupIdMandatory: {
            ...newFormValues.isGroupIdMandatory,
            value: data.IsGroupIdMandatory,
          },
          isEmployerNameMandatory: {
            ...newFormValues.isEmployerNameMandatory,
            value: data.IsEmployerNameMandatory,
          },
          IsBillingAddressRequired: {
            ...newFormValues.IsBillingAddressRequired,
            value: data.IsBillingAddressRequired,
          },
          isExamAuthorizationRequired: {
            ...newFormValues.isExamAuthorizationRequired,
            value: data.IsExamAuthorizationRequired,
          },
          isMaterialAuthorizationRequired: {
            ...newFormValues.isMaterialAuthorizationRequired,
            value: data.IsMaterialAuthorizationRequired,
          },
          billingCptCodeIdForNewPatient: {
            ...newFormValues.billingCptCodeIdForNewPatient,
            value: data?.BillingCptCodeIdForNewPatient?.Id,
          },
          billingCptCodeIdForExistingPatient: {
            ...newFormValues.billingCptCodeIdForExistingPatient,
            value: data?.BillingCptCodeIdForExistingPatient?.Id,
          },
          isVisionCarrier: {
            ...newFormValues.isVisionCarrier,
            value: data.IsVisionCarrier,
          },
          processModeId: {
            ...newFormValues.processModeId,
            value: data?.ProcessMode?.Id,
          },
          address: {
            id: {
              value: data.Address?.Id,
            },
            addressLine1: {
              ...newFormValues.address.addressLine1,
              value: data.Address?.AddressLine1,
            },
            addressLine2: {
              ...newFormValues.address.addressLine2,
              value: data.Address?.AddressLine2,
            },
            zipCode: {
              ...newFormValues.address.zipCode,
              value: data.Address?.ZipCode,
            },
            state: {
              ...newFormValues.address.state,
              value: zipCodeDetails?.address?.StateName as string,
            },
            city: {
              ...newFormValues.address.city,
              value: data.Address?.City,
            },
            county: {
              ...newFormValues.address.county,
              value: zipCodeDetails.address?.CountyName as string,
            },
            country: {
              ...newFormValues.address.country,
              value: zipCodeDetails.address?.CountryName as string,
            },
          },
          website: {
            ...newFormValues.website,
            value: data.Website,
          },
          storeIds: {
            ...newFormValues.storeIds,
            value: data.InsuranceCarrierStoreAvailabilities.map(
              (store: SelectOption) => {
                return store.Id;
              }
            ),
          },
          companyCategoryIds: {
            ...newFormValues.companyCategoryIds,
            value: data.InsuranceCarrierCompanyCategoryAvailabilities.map(
              (companyCategory: SelectOption) => {
                return companyCategory.Id;
              }
            ),
          },
          taxEntityAvailabilityIds: {
            ...newFormValues.taxEntityAvailabilityIds,
            value: data.InsuranceCarrierTaxEntityAvailabilities.map(
              (taxEntity: SelectOption) => {
                return taxEntity.Id;
              }
            ),
          },
          dmaIds: {
            ...newFormValues.dmaIds,
            value: data.InsuranceCarrierDmaAvailabilities.map(
              (dmaParam: SelectOption) => {
                return dmaParam.Id;
              }
            ),
          },
          expirationTypeId: {
            ...newFormValues.expirationTypeId,
            value: data?.ExpirationType?.Id,
          },
          expirationValue: {
            ...newFormValues.expirationValue,
            value: data.ExpirationValue,
          },
        };

        setFormValues(newFormValues);
        setStoreSelectOptions([
          ...data.InsuranceCarrierStoreAvailabilities.map(
            (store: SelectOption) => {
              return {
                Id: store.Id,
                Code: store.Code,
                Description: store.Description,
              };
            }
          ),
        ]);

        setZipCodeMasked(data.Address?.ZipCode as string);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      })
      .finally(() => {
        setCheck(true);
      });
  };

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

  const getDmaSelectOprions = async () => {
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

  const getCptCodeSelectOptions = async () => {
    GetCptCodeSelectOptions()
      .then((res) => {
        const data = res?.data?.Result;
        setCptCodeSelectOptions(data);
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
          ...storeSelectOptions.filter((item) => {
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

  const getProcessModeSelectOptions = async () => {
    GetAllMasterLookUpByLookupType("ProcessModeType")
      .then((res) => {
        const data = res?.data?.Result;
        setProcessModeSelectOptions(data);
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

  const getInsuranceExpLimitSelectOptions = async () => {
    GetAllMasterLookUpByLookupType("InsuranceCarrierExpirationLimitType")
      .then((res) => {
        const data = res?.data?.Result;
        setInsuranceExpLimitSelectOptions(data);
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

  const getCountryCodeSelectOptions = async () => {
    GetAllCountryCode()
      .then((res) => {
        const data = res?.data?.Result;
        setCountryCodeSelectOptions(data);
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

  const addNewInsuranceCarrier = async (data: InsuranceCarrierData) => {
    SaveInsuranceCarrier(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getInsuranceCarriersData();
        handleClose();
        setAddButtonDisabled(false);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setAddButtonDisabled(false);
      });
  };

  const updateNewInsuranceCarrier = async (data: InsuranceCarrierData) => {
    UpdateInsuranceCarrier(data)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getInsuranceCarriersData();
        handleClose();
        setAddButtonDisabled(false);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setAddButtonDisabled(false);
      });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value,
        error: false,
      },
    });
  };

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormValues({
      ...formValues,
      address: {
        ...formValues.address,
        [name]: {
          ...formValues.address[name as keyof typeof formValues.address],
          value,
          error: false,
        },
      },
    });
  };

  const handlePreferredPhoneNoChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { value } = e.target;
    const newPhones = [...formValues.phones].map((phone, i) => {
      if (i === parseInt(value)) {
        return {
          ...phone,
          isPreferred: {
            ...phone.isPreferred,
            value: true,
            error: false,
          },
        };
      } else {
        return {
          ...phone,
          isPreferred: {
            ...phone.isPreferred,
            value: false,
            error: false,
          },
        };
      }
    });
    setFormValues({
      ...formValues,
      phones: newPhones,
    });
  };

  const handleSelectChange = (e: SelectChangeEvent) => {
    const { name, value } = e.target;
    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value,
        error: false,
      },
    });
    if (name == "city") {
      setFormValues({
        ...formValues,
        address: {
          ...formValues.address,
          city: {
            ...formValues.address.city,
            value,
            error: false,
          },
        },
      });
    }
  };
  const handleCountryCodeChange = (index: number, e: SelectChangeEvent) => {
    const { value } = e.target;
    const newPhones = [...formValues.phones];
    newPhones[index] = {
      ...newPhones[index],
      isdCode: {
        ...newPhones[index].isdCode,
        value,
        error: false,
      },
    };
    setFormValues({
      ...formValues,
      phones: newPhones,
    });
  };

  const handlePhoneNoChange = (
    index: number,
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { value } = e.target;
    const newPhones = [...formValues.phones];
    newPhones[index] = {
      ...newPhones[index],
      phoneNumber: {
        ...newPhones[index].phoneNumber,
        value,
        error: false,
      },
    };
    setFormValues({
      ...formValues,
      phones: newPhones,
    });
  };

  const handleMultipleSelectChange = (
    fieldName: keyof typeof formValues,
    value: SelectOption[]
  ) => {
    if (
      fieldName === "companyCategoryIds" ||
      fieldName === "taxEntityAvailabilityIds" ||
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

  const handelCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormValues({
      ...formValues,
      [name]: {
        ...formValues[name as keyof typeof formValues],
        value: checked,
        error: false,
      },
    });
  };

  const handleAddPhoneNo = () => {
    if (formValues.phones.length >= MAX_ALLOWED_PHONE_NUMBERS) {
      return;
    }

    setFormValues({
      ...formValues,
      phones: [
        ...formValues.phones,
        {
          id: {
            value: 0,
          },
          isdCode: {
            value: "",
            error: false,
            errorMessage: AddNewCarrierConstants.ERROR.COUNTRY_CODE,
          },
          phoneNumber: {
            value: "",
            error: false,
            errorMessage: AddNewCarrierConstants.ERROR.MOBILE_NUMBER,
          },
          isPreferred: {
            value: false,
            error: false,
            errorMessage: "",
          },
        },
      ],
    });
  };

  const handleStoreInputChange = (inputValue: string) => {
    setStoreInputValue(inputValue);
  };
  const validateForm = () => {
    let isError = false;

    const newFormValues = { ...formValues };

    if (
      !newFormValues.code.value ||
      newFormValues.code.value.trim().length === 0
    ) {
      newFormValues.code = {
        ...newFormValues.code,
        error: true,
      };
      isError = true;
    } else if (newFormValues.code.value.length > formFieldsCharLimit.code) {
      newFormValues.code.errorMessage =
        AddNewCarrierConstants.ERROR.CODE_INVALID;
      newFormValues.code.error = true;
      isError = true;
    }

    if (
      !newFormValues.description.value ||
      newFormValues.description.value.trim().length === 0
    ) {
      newFormValues.description = {
        ...newFormValues.description,
        error: true,
      };
      isError = true;
    } else if (
      newFormValues.description.value.length > formFieldsCharLimit.description
    ) {
      newFormValues.description.errorMessage =
        AddNewCarrierConstants.ERROR.DESCRIPTION_INVALID;
      newFormValues.description.error = true;
      isError = true;
    }

    if (
      newFormValues.payerId.value != null &&
      newFormValues.payerId.value.length > formFieldsCharLimit.payerId
    ) {
      newFormValues.payerId.errorMessage =
        AddNewCarrierConstants.ERROR.PAYER_ID_INVALID;
      newFormValues.payerId.error = true;
      isError = true;
    }

    if (!newFormValues.processModeId.value) {
      newFormValues.processModeId = {
        ...newFormValues.processModeId,
        error: true,
      };
      isError = true;
    }
    if (isZipcodeValidRegex.test(formValues.address.zipCode.value)) {
      if (!newFormValues.address.city.value) {
        newFormValues.address.city = {
          ...newFormValues.address.city,
          error: true,
        };
        isError = true;
      }
    }

    if (
      newFormValues.expirationTypeId.value ===
      insuranceExpLimitSelectOptions.find((option: SelectOption) => {
        return option.Code === EXPIRATION_TYPE_CODE_FOR_CUSTOM_ENTRY;
      })?.Id
    ) {
      if (!newFormValues.expirationValue.value) {
        newFormValues.expirationValue = {
          ...newFormValues.expirationValue,
          error: true,
        };
        isError = true;
      } else if (newFormValues.expirationValue.value <= 0) {
        newFormValues.expirationValue.errorMessage =
          AddNewCarrierConstants.ERROR.INSURANCE_EXPIRATION_LIMIT_DAYS_INVALID;
        newFormValues.expirationValue.error = true;
        isError = true;
      }
    }
    if (isZipcodeValidRegex.test(formValues.address.zipCode.value)) {
      if (
        !newFormValues.address.addressLine1.value ||
        newFormValues.address.addressLine1.value.trim().length === 0
      ) {
        newFormValues.address.addressLine1 = {
          ...newFormValues.address.addressLine1,
          error: true,
        };
        isError = true;
      } else if (
        newFormValues.address.addressLine1.value.length >
        formFieldsCharLimit.addressLine1
      ) {
        newFormValues.address.addressLine1.errorMessage =
          AddNewCarrierConstants.ERROR.ADDRESS_LINE_1_INVALID;
        newFormValues.address.addressLine1.error = true;
        isError = true;
      }
    }
    if (!formValues.address.zipCode.value) {
      newFormValues.address.city = {
        ...newFormValues.address.city,
        value: "",
        error: false,
      };
    }
    if (
      newFormValues.address.addressLine1.value &&
      (!isZipcodeValidRegex.test(formValues.address.zipCode.value) ||
        !formValues.address.zipCode.value)
    ) {
      newFormValues.address.zipCode = {
        ...newFormValues.address.zipCode,
        error: true,
        errorMessage: AddNewCarrierConstants.ERROR.ZIP_VALIDATE,
      };
      isError = true;
    }
    if (
      isZipcodeValidRegex.test(formValues.address.zipCode.value) &&
      !newFormValues.address.addressLine1.value
    ) {
      newFormValues.address.addressLine1 = {
        ...newFormValues.address.addressLine1,
        error: true,
        errorMessage: AddNewCarrierConstants.ERROR.ADDRESS_VALIDATE,
      };
      isError = true;
    }
    if (
      newFormValues.address.addressLine2.value &&
      newFormValues.address.addressLine2.value.length >
        formFieldsCharLimit.addressLine2
    ) {
      newFormValues.address.addressLine2.errorMessage =
        AddNewCarrierConstants.ERROR.ADDRESS_LINE_2_INVALID;
      newFormValues.address.addressLine2.error = true;
      isError = true;
    }
    if (
      !newFormValues.website.value ||
      newFormValues.website.value.trim().length === 0
    ) {
      newFormValues.website = {
        ...newFormValues.website,
        error: true,
      };
      isError = true;
    } else {
      const isUrlValid = isUrlValidRegex.test(
        newFormValues.website.value as string
      );
      if (!isUrlValid) {
        newFormValues.website = {
          ...newFormValues.website,
          error: true,
          errorMessage: AddNewCarrierConstants.ERROR.WEBSITE_INVALID,
        };
        isError = true;
      } else if (
        newFormValues.website.value.length > formFieldsCharLimit.website
      ) {
        newFormValues.website = {
          ...newFormValues.website,
          error: true,
          errorMessage: AddNewCarrierConstants.ERROR.WEBSITE_INVALID,
        };
        isError = true;
      }
    }

    if (newFormValues.phones.length > 0) {
      newFormValues.phones.forEach((phone, index) => {
        if (
          index === 0 ||
          phone.isPreferred.value ||
          phone.phoneNumber.value?.trim().length > 0
        ) {
          if (!phone.isdCode.value) {
            newFormValues.phones[index].isdCode = {
              ...phone.isdCode,
              error: true,
            };
            isError = true;
          }

          if (
            !phone?.phoneNumber?.value ||
            phone?.phoneNumber?.value?.length !== 10
          ) {
            newFormValues.phones[index].phoneNumber = {
              ...phone.phoneNumber,
              error: true,
            };
            isError = true;
          }
        }
      });
    }

    if (
      formValues.companyCategoryIds.value.length === 0 &&
      formValues.storeIds.value.length === 0 &&
      formValues.taxEntityAvailabilityIds.value.length === 0 &&
      formValues.dmaIds.value.length === 0
    ) {
      setAvailabilityError({
        error: true,
        errorMessage: AddNewCarrierConstants.ERROR.AVAILABILITY,
      });
      isError = true;
    }

    setFormValues(newFormValues);
    return isError;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validateForm()) {
      return;
    }

    setAddButtonDisabled(true);
    let newAddress = null;
    if (
      formValues.address.addressLine1.value ||
      formValues.address.addressLine2.value ||
      formValues.address.zipCode.value ||
      formValues.address.city.value
    ) {
      newAddress = {
        id: formValues.address.id.value,
        addressLine1: normalizeWhitespace(
          formValues.address.addressLine1.value
        ),
        addressLine2: normalizeWhitespace(
          formValues.address.addressLine2.value
        ),
        zipCode: formValues.address.zipCode.value,
        city: formValues.address.zipCode.value
          ? formValues.address.city.value
          : null,
      };
    }
    let newInsuranceCarrierData = {
      id: formValues.id.value,
      code: formValues.code.value,
      description: formValues.description.value,
      payerId: formValues.payerId.value,
      isGroupIdMandatory: formValues.isGroupIdMandatory.value,
      isEmployerNameMandatory: formValues.isEmployerNameMandatory.value,
      IsBillingAddressRequired: formValues.IsBillingAddressRequired.value,
      isExamAuthorizationRequired: formValues.isExamAuthorizationRequired.value,
      isMaterialAuthorizationRequired:
        formValues.isMaterialAuthorizationRequired.value,
      isVisionCarrier: formValues.isVisionCarrier.value,
      address: newAddress,
      website: formValues.website.value,
      storeIds: formValues.storeIds.value,
      companyCategoryIds: formValues.companyCategoryIds.value,
      taxEntityAvailabilityIds: formValues.taxEntityAvailabilityIds.value,
      dmaIds: formValues.dmaIds.value,
      phones: [],
      ...(formValues.taxEntityId.value
        ? { taxEntityId: formValues.taxEntityId.value }
        : {}),
      ...(formValues.billingCptCodeIdForNewPatient.value
        ? {
            billingCptCodeIdForNewPatient:
              formValues.billingCptCodeIdForNewPatient.value,
          }
        : {}),
      ...(formValues.billingCptCodeIdForExistingPatient.value
        ? {
            billingCptCodeIdForExistingPatient:
              formValues.billingCptCodeIdForExistingPatient.value,
          }
        : {}),
      ...(formValues.processModeId.value
        ? { processModeId: formValues.processModeId.value }
        : {}),
      ...(formValues.expirationTypeId.value
        ? { expirationTypeId: formValues.expirationTypeId.value }
        : {}),
      ...(formValues.expirationTypeId.value ===
      insuranceExpLimitSelectOptions.find((option: SelectOption) => {
        return option.Code === EXPIRATION_TYPE_CODE_FOR_CUSTOM_ENTRY;
      })?.Id
        ? { expirationValue: formValues.expirationValue.value }
        : {}),
      ...(formValues.phones.length > 0
        ? {
            phones: formValues.phones
              .filter((phones, index) => {
                return (
                  index === 0 ||
                  phones.isPreferred.value ||
                  phones.phoneNumber.value.trim().length > 0
                );
              })
              .map((phone, index) => {
                return {
                  id: phone.id.value,
                  isdCode: phone.isdCode.value.toString(),
                  phoneNumber: phone.phoneNumber.value,
                  isPreferred: phone.isPreferred.value,
                  isPrimary: index === 0,
                };
              }),
          }
        : {}),
    };

    if (props.isCarrierEditMode) {
      updateNewInsuranceCarrier(
        newInsuranceCarrierData as InsuranceCarrierData
      );
    } else {
      addNewInsuranceCarrier(newInsuranceCarrierData as InsuranceCarrierData);
    }
  };

  const handleZipChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target as HTMLInputElement;

    setZipCodeMasked(value);

    const zipCodeUnMasked = value.replaceAll("-", "");

    if (!zipCodeUnMasked || zipCodeUnMasked.trim().length === 0) {
      setFormValues({
        ...formValues,
        address: {
          ...formValues.address,
          [name]: {
            ...formValues.address[name as keyof typeof formValues.address],
            value: null,
            error: false,
            errorMessage: "",
          },
        },
      });
    } else if (!isZipcodeValidRegex.test(zipCodeUnMasked as string)) {
      setFormValues({
        ...formValues,
        address: {
          ...formValues.address,
          [name]: {
            ...formValues.address[name as keyof typeof formValues.address],
            value: zipCodeUnMasked,
            error: true,
            errorMessage: AddNewCarrierConstants.ERROR.ZIP_CODE_INVALID,
          },
        },
      });
    } else {
      setFormValues({
        ...formValues,
        address: {
          ...formValues.address,
          [name]: {
            ...formValues.address[name as keyof typeof formValues.address],
            value: zipCodeUnMasked,
            error: false,
            errorMessage: "",
          },
        },
      });
    }
  };

  const [showZipFields, setShowZipFields] = useState<boolean>(true);
  const [cityList, setCityList] = useState<SelectOptions[]>([]);
  const [zipCodeDetails, setZipCodeDetails] = useState<ZipCodeDetails>({});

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
      (cityName) => cityName === formValues.address.city.value
    );
    const updatedFormValues = {
      ...formValues,
      address: {
        ...formValues.address,
        city: {
          ...formValues.address.city,
          value: city || currentCity || "",
          error: false,
        },
        state: {
          ...formValues.address.state,
          value: zipDetails?.StateName || "",
          error: false,
        },
        country: {
          ...formValues.address.country,
          value: zipDetails?.CountryName || "",
          error: false,
        },
        county: {
          ...formValues.address.county,
          value: zipDetails?.CountyName || "",
          error: false,
        },
      },
    };

    setFormValues(updatedFormValues);
    setZipCodeDetails({
      ...zipCodeDetails,
      address: zipDetails || null,
    });
    setCityList(cityList || []);
  };

  const onUpdateZipCode = async () => {
    const zip = formValues?.address?.zipCode?.value;
    if (isZipcodeValidRegex.test(zip)) {
      getAddressByZipCode(zip)
        .then((response) => {
          const result = response?.data?.Result;
          updateZipFields(result);
        })
        .catch((error) => {
          setFormValues({
            ...formValues,
            address: {
              ...formValues.address,
              zipCode: {
                ...formValues.address.zipCode,
                error: true,
                errorMessage: AddNewCarrierConstants.ERROR.ZIP_CODE,
              },
            },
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
    if (zipCodeValueDebounced) {
      onUpdateZipCode();
    }
  }, [zipCodeValueDebounced]);

  useEffect(() => {
    if (
      isZipcodeValidRegex.test(formValues?.address?.zipCode?.value) &&
      !!formValues?.address?.state?.value &&
      !!formValues?.address?.county?.value &&
      !!formValues?.address?.country?.value
    ) {
      setShowZipFields(true);
    } else {
      setShowZipFields(false);
    }
  }, [
    formValues?.address?.zipCode?.value,
    formValues?.address?.state?.value,
    formValues?.address?.county?.value,
    formValues?.address?.country?.value,
  ]);

  useEffect(() => {
    getTaxEntitySelectOprions();
    getProcessModeSelectOptions();
    getCompanySelectOprions();
    getDmaSelectOprions();
    getInsuranceExpLimitSelectOptions();
    getCountryCodeSelectOptions();
    getCptCodeSelectOptions();
    if (
      props.isCarrierEditMode &&
      props.editCarrierId &&
      props.editCarrierId !== 0
    ) {
      getCarrierDetails();
    }
  }, []);

  useEffect(() => {
    if (storeInputValueDebounced.length > 2) {
      getStoreSelectOprions(storeInputValueDebounced);
    }
  }, [storeInputValueDebounced]);

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h2">
          {props.isCarrierEditMode ? `Edit Carrier` : `Add New Carrier`}
        </Typography>
        <Button
          className={style.crossBtn}
          data-testid="add-new-carrier-modal-close-button"
          aria-label="close"
          onClick={handleClose}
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
      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
        data-testid="add-new-carrier-form"
      >
        <Box className={style.formGroup}>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCarrierCode"
              >
                Code *
              </InputLabel>
              <TextField
                margin="normal"
                required
                fullWidth
                id="addNewCarrierCode"
                placeholder={AddNewCarrierConstants.PLACEHOLDER.CODE}
                name="code"
                type="text"
                className={style.textInput}
                value={formValues.code.value}
                onChange={handleChange}
                data-testid="add-new-carrier-code"
                error={formValues.code.error}
                helperText={
                  formValues.code.error && formValues.code.errorMessage
                }
                inputProps={{
                  maxLength: formFieldsCharLimit.code,
                }}
              />
            </div>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCarrierDescription"
              >
                Description *
              </InputLabel>
              <TextField
                margin="normal"
                required
                fullWidth
                id="addNewCarrierDescription"
                placeholder={AddNewCarrierConstants.PLACEHOLDER.DESCRIPTION}
                name="description"
                type="text"
                className={style.textInput}
                value={formValues.description.value}
                onChange={handleChange}
                data-testid="add-new-carrier-description"
                error={formValues.description.error}
                helperText={
                  formValues.description.error &&
                  formValues.description.errorMessage
                }
                inputProps={{
                  maxLength: formFieldsCharLimit.description,
                }}
              />
            </div>
          </div>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCarrierPayerId"
              >
                Payer ID
              </InputLabel>
              <TextField
                margin="normal"
                required
                fullWidth
                id="addNewCarrierPayerId"
                placeholder={AddNewCarrierConstants.PLACEHOLDER.PAYER_ID}
                name="payerId"
                type="text"
                className={style.textInput}
                value={formValues.payerId.value}
                onChange={handleChange}
                data-testid="add-new-carrier-payer-id"
                error={formValues.payerId.error}
                helperText={
                  formValues.payerId.error && formValues.payerId.errorMessage
                }
                inputProps={{
                  maxLength: formFieldsCharLimit.payerId,
                }}
              />
            </div>
            <div className={style.formFieldContainer}></div>
          </div>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <FormControlLabel
                className={style.checkBoxLabel}
                control={
                  <Checkbox
                    name="isGroupIdMandatory"
                    checked={formValues.isGroupIdMandatory.value}
                    value={formValues.isGroupIdMandatory.value}
                    onChange={handelCheckboxChange}
                    className={style.checkBox}
                    data-testid="is-group-id-mandatory"
                  />
                }
                label={
                  <span className={style.checkBoxLabelText}>
                    Is Group ID Mandatory
                  </span>
                }
              />
            </div>
            <div className={style.formFieldContainer}>
              <FormControlLabel
                className={style.checkBoxLabel}
                control={
                  <Checkbox
                    name="isEmployerNameMandatory"
                    checked={formValues.isEmployerNameMandatory.value}
                    value={formValues.isEmployerNameMandatory.value}
                    onChange={handelCheckboxChange}
                    className={style.checkBox}
                    data-testid="is-employer-name-mandatory"
                  />
                }
                label={
                  <span className={style.checkBoxLabelText}>
                    Is Employer Name Mandatory
                  </span>
                }
              />
            </div>
          </div>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <FormControlLabel
                className={style.checkBoxLabel}
                control={
                  <Checkbox
                    name="isExamAuthorizationRequired"
                    checked={formValues.isExamAuthorizationRequired.value}
                    value={formValues.isExamAuthorizationRequired.value}
                    onChange={handelCheckboxChange}
                    className={style.checkBox}
                    data-testid="is-exam-authorization-required"
                  />
                }
                label={
                  <span className={style.checkBoxLabelText}>
                    Is Exam Authorization Required
                  </span>
                }
              />
            </div>
            <div className={style.formFieldContainer}>
              <FormControlLabel
                className={style.checkBoxLabel}
                control={
                  <Checkbox
                    name="isMaterialAuthorizationRequired"
                    checked={formValues.isMaterialAuthorizationRequired.value}
                    value={formValues.isMaterialAuthorizationRequired.value}
                    onChange={handelCheckboxChange}
                    className={style.checkBox}
                    data-testid="is-material-authorization-required"
                  />
                }
                label={
                  <span className={style.checkBoxLabelText}>
                    Is Material Authorization Required
                  </span>
                }
              />
            </div>
          </div>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <FormControlLabel
                className={style.checkBoxLabel}
                control={
                  <Checkbox
                    name="IsBillingAddressRequired"
                    checked={formValues.IsBillingAddressRequired.value}
                    value={formValues.IsBillingAddressRequired.value}
                    onChange={handelCheckboxChange}
                    className={style.checkBox}
                    data-testid="is-address-mandatory"
                  />
                }
                label={
                  <span className={style.checkBoxLabelText}>
                    Is Address Mandatory
                  </span>
                }
              />
            </div>
          </div>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="cptCodeNewSelectInput"
              >
                CPT Code for New Patient
              </InputLabel>
              <Select
                labelId="addNewCarrierCCFNP"
                id="addNewCarrierCCFNP"
                name="billingCptCodeIdForNewPatient"
                value={
                  formValues?.billingCptCodeIdForNewPatient?.value?.toString() ||
                  ""
                }
                placeholder={
                  AddNewCarrierConstants.PLACEHOLDER.CPT_CODE_FOR_NEW_PATIENT
                }
                onChange={handleSelectChange}
                className={style.selectInput}
                data-testid="add-new-carrier-ccfnp"
                displayEmpty
                error={formValues.billingCptCodeIdForNewPatient.error}
                inputProps={{
                  id: "cptCodeNewSelectInput",
                }}
              >
                <MenuItem value={""}>Select Billing CPT Code</MenuItem>
                {cptCodeSelectOptions.map((option: SelectOption) => {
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
              {formValues.billingCptCodeIdForNewPatient.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.billingCptCodeIdForNewPatient.errorMessage}
                </FormHelperText>
              )}
            </div>
            <div className={style.formFieldContainer}>
              <div className={style.formRowContainer}>
                <div>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="cptCodeExistingSelectInput"
                  >
                    CPT Code for Existing Patient
                  </InputLabel>
                </div>
                <div className={style.visionCarrierCheckBox}>
                  <FormControlLabel
                    className={style.checkBoxLabel}
                    control={
                      <Checkbox
                        name="isVisionCarrier"
                        checked={formValues.isVisionCarrier.value}
                        value={formValues.isVisionCarrier.value}
                        onChange={handelCheckboxChange}
                        className={style.checkBox}
                        data-testid="vision-carrier"
                      />
                    }
                    label={
                      <span className={style.checkBoxLabelText}>
                        Vision Carrier
                      </span>
                    }
                  />
                </div>
              </div>

              <Select
                labelId="addNewCarrierCCFEP"
                id="addNewCarrierCCFEP"
                name="billingCptCodeIdForExistingPatient"
                value={
                  formValues?.billingCptCodeIdForExistingPatient?.value?.toString() ||
                  ""
                }
                placeholder={
                  AddNewCarrierConstants.PLACEHOLDER
                    .CPT_CODE_FOR_EXISTING_PATIENT
                }
                onChange={handleSelectChange}
                className={style.selectInput}
                data-testid="add-new-carrier-ccfep"
                displayEmpty
                inputProps={{
                  id: "cptCodeExistingSelectInput",
                }}
                error={formValues.billingCptCodeIdForExistingPatient.error}
              >
                <MenuItem value={""}>Select Billing CPT Code</MenuItem>
                {cptCodeSelectOptions.map((option: SelectOption) => {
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
              {formValues.billingCptCodeIdForExistingPatient.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.billingCptCodeIdForExistingPatient.errorMessage}
                </FormHelperText>
              )}
            </div>
          </div>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="processModeSelectInput"
              >
                Process Mode *
              </InputLabel>
              <Select
                labelId="addNewCarrierProcessMode"
                id="addNewCarrierProcessMode"
                name="processModeId"
                value={formValues?.processModeId?.value?.toString() || ""}
                onChange={handleSelectChange}
                className={style.selectInput}
                data-testid="add-new-carrier-process-mode"
                displayEmpty
                error={formValues.processModeId.error}
                inputProps={{
                  id: "processModeSelectInput",
                }}
              >
                <MenuItem value={""} disabled>
                  {AddNewCarrierConstants.PLACEHOLDER.PROCESS_MODE}
                </MenuItem>
                {processModeSelectOptions?.map((option: SelectOption) => {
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
              {formValues.processModeId.error && (
                <FormHelperText className={style.errorHelperText}>
                  {formValues.processModeId.errorMessage}
                </FormHelperText>
              )}
            </div>
            <div className={style.formFieldContainer}>
              <div>
                <InputLabel
                  className={style.inputLabel}
                  htmlFor="ielSelectInput"
                >
                  Insurance Expiration Limit
                </InputLabel>
                <Select
                  labelId="addNewCarrierInsuranceExpirationLimitId"
                  id="addNewCarrierInsuranceExpirationLimitId"
                  name="expirationTypeId"
                  value={formValues?.expirationTypeId?.value?.toString() || ""}
                  onChange={handleSelectChange}
                  className={style.selectInput}
                  data-testid="add-new-carrier-insurance-expiration-limit-id"
                  displayEmpty
                  inputProps={{
                    id: "ielSelectInput",
                  }}
                  error={formValues.expirationTypeId.error}
                >
                  <MenuItem value={""}>
                    {
                      AddNewCarrierConstants.PLACEHOLDER
                        .INSURANCE_EXPIRATION_LIMIT
                    }
                  </MenuItem>
                  {insuranceExpLimitSelectOptions?.map(
                    (option: SelectOption) => {
                      return (
                        <MenuItem
                          value={option.Id}
                          key={option.Id}
                          className={style.menuItem}
                        >
                          {option.Description}
                        </MenuItem>
                      );
                    }
                  )}
                </Select>
                {formValues.expirationTypeId.error && (
                  <FormHelperText className={style.errorHelperText}>
                    {formValues.expirationTypeId.errorMessage}
                  </FormHelperText>
                )}
              </div>
              {formValues.expirationTypeId.value ===
              insuranceExpLimitSelectOptions.find((option: SelectOption) => {
                return option.Code === EXPIRATION_TYPE_CODE_FOR_CUSTOM_ENTRY;
              })?.Id ? (
                <div>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="addNewCarrierExpirationValue"
                  >
                    No of days *
                  </InputLabel>
                  <TextField
                    margin="normal"
                    required
                    fullWidth
                    id="addNewCarrierExpirationValue"
                    placeholder={
                      AddNewCarrierConstants.PLACEHOLDER
                        .INSURANCE_EXPIRATION_LIMIT_DAYS
                    }
                    name="expirationValue"
                    type="text"
                    inputProps={{
                      pattern: "[0-9]*",
                      maxLength: 3,
                    }}
                    onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                      e.target.value = e.target.value.replace(/\D/g, "");
                    }}
                    className={style.textInput}
                    value={formValues.expirationValue?.value}
                    onChange={handleChange}
                    data-testid="add-new-carrier-expiration-value"
                    error={formValues.expirationValue?.error}
                    helperText={
                      formValues.expirationValue?.error &&
                      formValues.expirationValue?.errorMessage
                    }
                  />
                </div>
              ) : null}
            </div>
          </div>
          <Box className={style.formHeadingContainer}>
            <Typography
              className={style.formHeading}
              variant="h6"
              component="h2"
            >
              Contact Information
            </Typography>
          </Box>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCarrierAdressLine1"
              >
                {isZipcodeValidRegex.test(formValues.address.zipCode.value)
                  ? "Address Line1 *"
                  : "Address Line1"}
              </InputLabel>
              <TextField
                margin="normal"
                required
                fullWidth
                id="addNewCarrierAdressLine1"
                placeholder={AddNewCarrierConstants.PLACEHOLDER.ADDRESS_LINE_1}
                name="addressLine1"
                type="text"
                className={style.textInput}
                value={formValues.address.addressLine1.value}
                onChange={handleAddressChange}
                data-testid="add-new-carrier-adress-line-1"
                error={formValues.address.addressLine1.error}
                helperText={
                  formValues.address.addressLine1.error &&
                  formValues.address.addressLine1.errorMessage
                }
                inputProps={{
                  maxLength: formFieldsCharLimit.addressLine1,
                }}
              />
            </div>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCarrierAdressLine2"
              >
                Address Line 2
              </InputLabel>
              <TextField
                margin="normal"
                required
                fullWidth
                id="addNewCarrierAdressLine2"
                placeholder={AddNewCarrierConstants.PLACEHOLDER.ADDRESS_LINE_2}
                name="addressLine2"
                type="text"
                className={style.textInput}
                value={formValues.address.addressLine2.value}
                onChange={handleAddressChange}
                data-testid="add-new-carrier-adress-line-2"
                error={formValues.address.addressLine2.error}
                helperText={
                  formValues.address.addressLine2.error &&
                  formValues.address.addressLine2.errorMessage
                }
                inputProps={{
                  maxLength: formFieldsCharLimit.addressLine2,
                }}
              />
            </div>
          </div>
          <div className={style.formRowContainer}>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCarrierZipCode"
              >
                {formValues.address.addressLine1.value
                  ? "Zip Code *"
                  : "Zip Code"}
              </InputLabel>
              <TextField
                margin="normal"
                required
                fullWidth
                id="addNewCarrierZipCode"
                placeholder={AddNewCarrierConstants.PLACEHOLDER.ZIP_CODE}
                name="zipCode"
                type="text"
                className={style.textInput}
                value={zipCodeMasked}
                onChange={handleZipChange}
                data-testid="add-new-carrier-zip-code"
                error={formValues.address.zipCode.error}
                helperText={
                  formValues.address.zipCode.error &&
                  formValues.address.zipCode.errorMessage
                }
                InputProps={{
                  inputComponent: ZipCodeMask as any,
                }}
              />
            </div>
            <div className={style.formFieldContainer}>
              <InputLabel
                className={style.inputLabel}
                htmlFor="addNewCarrierWebsite"
              >
                Website *
              </InputLabel>
              <TextField
                margin="normal"
                required
                fullWidth
                id="addNewCarrierWebsite"
                placeholder={AddNewCarrierConstants.PLACEHOLDER.WEBSITE}
                name="website"
                type="text"
                className={style.textInput}
                value={formValues.website.value}
                onChange={handleChange}
                data-testid="add-new-carrier-website"
                error={formValues.website.error}
                helperText={
                  formValues.website.error && formValues.website.errorMessage
                }
                inputProps={{
                  maxLength: formFieldsCharLimit.website,
                }}
              />
            </div>
          </div>
          {showZipFields && (
            <>
              <div className={style.formRowContainer}>
                <div className={style.formFieldContainer}>
                  <Typography className={style.inputLabel}>
                    {cityList.length > 1 ? "City *" : "City"}
                  </Typography>
                  {cityList.length > 1 ? (
                    <Select
                      fullWidth
                      name="city"
                      error={formValues.address.city.error}
                      className={style.selectInput}
                      displayEmpty
                      value={formValues?.address?.city?.value?.toString() || ""}
                      onChange={handleSelectChange}
                    >
                      <MenuItem value={""} disabled>
                        {AddNewCarrierConstants.PLACEHOLDER.CITY}
                      </MenuItem>
                      {cityList.map(({ value, label }, index) => {
                        return (
                          <MenuItem
                            key={index}
                            value={value}
                            className={style.menuItem}
                          >
                            {label}
                          </MenuItem>
                        );
                      })}
                    </Select>
                  ) : (
                    <TextField
                      fullWidth
                      type="text"
                      name="city"
                      className={style.textInput}
                      value={formValues.address.city.value}
                      error={formValues.address.city.error}
                      disabled
                    />
                  )}
                  {formValues.address.city.error && (
                    <FormHelperText className={style.errorHelperText}>
                      {formValues.address.city.errorMessage}
                    </FormHelperText>
                  )}
                </div>
                <div className={style.formFieldContainer}>
                  <Typography className={style.inputLabel}>
                    {"State"}
                  </Typography>
                  <TextField
                    fullWidth
                    value={formValues.address.state.value}
                    className={style.textInput}
                    type="text"
                    name="state"
                    disabled
                  />
                  {formValues.address.state.error && (
                    <FormHelperText className={style.errorHelperText}>
                      {formValues.address.state.errorMessage}
                    </FormHelperText>
                  )}
                </div>
              </div>
              <div className={style.formRowContainer}>
                <div className={style.formFieldContainer}>
                  <Typography className={style.inputLabel}>
                    {"County"}
                  </Typography>
                  <TextField
                    fullWidth
                    error={formValues.address.county.error}
                    value={formValues.address.county.value}
                    className={style.textInput}
                    type="text"
                    name="county"
                    disabled
                  />
                  {formValues.address.county.error && (
                    <FormHelperText className={style.errorHelperText}>
                      {formValues.address.county.errorMessage}
                    </FormHelperText>
                  )}
                </div>
                <div className={style.formFieldContainer}>
                  <Typography className={style.inputLabel}>
                    {"Country"}
                  </Typography>
                  <TextField
                    fullWidth
                    value={formValues.address.country.value}
                    error={formValues.address.country.error}
                    className={style.textInput}
                    type="text"
                    name="country"
                    disabled
                  />
                  {formValues.address.country.error && (
                    <FormHelperText className={style.errorHelperText}>
                      {formValues.address.country.errorMessage}
                    </FormHelperText>
                  )}
                </div>
              </div>
            </>
          )}
          <Box className={style.formHeadingContainer}>
            <Typography
              className={style.formHeading}
              variant="h6"
              component="h2"
            >
              Phone Number
            </Typography>
          </Box>
          <Box className={style.phoneNumbersContainer}>
            <RadioGroup
              name="preferredPhoneNo"
              onChange={handlePreferredPhoneNoChange}
              value={formValues.phones.findIndex(
                (phone) => phone.isPreferred.value
              )}
            >
              <Grid
                container
                rowSpacing={"20px"}
                columnSpacing={"20px"}
                display={"flex"}
                flexDirection={"row"}
              >
                {formValues.phones.map((phone, index) => {
                  return (
                    <Grid item xs={12} md={6} key={index}>
                      <Box>
                        <Grid
                          display={"flex"}
                          flexDirection={"row"}
                          justifyContent={"space-between"}
                          alignItems={"center"}
                        >
                          <Grid>
                            <Box>
                              <Typography
                                className={style.phoneNoSubHeading}
                                variant="subtitle1"
                                component="h3"
                              >
                                {index === 0
                                  ? "Primary Number *"
                                  : `Fax Number ${
                                      phone.isPreferred.value ? "*" : ""
                                    }`}
                              </Typography>
                            </Box>
                          </Grid>
                        </Grid>
                      </Box>
                      <Box display={"flex"} flexDirection={"row"} gap={"10px"}>
                        <Grid item xs={12} md={4}>
                          <Box>
                            <InputLabel
                              className={style.inputLabel}
                              htmlFor="countryCodeSelectInput"
                            >
                              {`Country Code ${
                                index === 0 || phone.isPreferred.value
                                  ? "*"
                                  : ""
                              }`}
                            </InputLabel>
                            <Select
                              labelId="addNewCarrierCountryCode"
                              id="addNewCarrierCountryCode"
                              name="countryCode"
                              value={formValues.phones[index].isdCode.value}
                              placeholder={
                                AddNewCarrierConstants.PLACEHOLDER.COUNTRY_CODE
                              }
                              onChange={(e) =>
                                handleCountryCodeChange(index, e)
                              }
                              className={style.selectInput}
                              data-testid="add-new-carrier-country-code"
                              displayEmpty
                              error={formValues.phones[index].isdCode.error}
                              inputProps={{
                                id: "countryCodeSelectInput",
                              }}
                            >
                              <MenuItem value={""} disabled>
                                {
                                  AddNewCarrierConstants.PLACEHOLDER
                                    .COUNTRY_CODE
                                }
                              </MenuItem>
                              {countryCodeSelectOptions.map(
                                (option: CountryCodeSelectOption) => {
                                  return (
                                    <MenuItem
                                      value={option.IsdCode}
                                      key={option.Id}
                                      className={style.menuItem}
                                    >
                                      {`${option.IsdCode} (${option.Code})`}
                                    </MenuItem>
                                  );
                                }
                              )}
                            </Select>
                            {formValues.phones[index].isdCode.error && (
                              <FormHelperText className={style.errorHelperText}>
                                {formValues.phones[index].isdCode.errorMessage}
                              </FormHelperText>
                            )}
                          </Box>
                        </Grid>
                        <Grid item xs={12} md={8}>
                          <Box>
                            <InputLabel
                              className={style.inputLabel}
                              htmlFor="addNewCarrierMobileNo"
                            >
                              {`Phone Number ${
                                index === 0 || phone.isPreferred.value
                                  ? "*"
                                  : ""
                              }`}
                            </InputLabel>
                            {props.isCarrierEditMode ? (
                              check && (
                                <PhoneNumber
                                  id="addNewCarrierMobileNo"
                                  placeholder={
                                    AddNewCarrierConstants.PLACEHOLDER
                                      .MOBILE_NUMBER
                                  }
                                  name="phoneNumber"
                                  type="tel"
                                  formValues={formValues}
                                  setFormValues={setFormValues}
                                  className={style.textInput}
                                  index={index}
                                  value={
                                    formValues.phones[index].phoneNumber
                                      ?.value || ""
                                  }
                                  data-testid="add-new-carrier-mobile-no"
                                  error={
                                    formValues.phones[index].phoneNumber.error
                                  }
                                  helperText={
                                    formValues.phones[index].phoneNumber
                                      .error &&
                                    formValues.phones[index].phoneNumber
                                      .errorMessage
                                  }
                                />
                              )
                            ) : (
                              <PhoneNumber
                                id="addNewCarrierMobileNo"
                                placeholder={
                                  AddNewCarrierConstants.PLACEHOLDER
                                    .MOBILE_NUMBER
                                }
                                name="phoneNumber"
                                type="tel"
                                formValues={formValues}
                                setFormValues={setFormValues}
                                className={style.textInput}
                                index={index}
                                value={
                                  formValues.phones[index].phoneNumber?.value ||
                                  ""
                                }
                                data-testid="add-new-carrier-mobile-no"
                                error={
                                  formValues.phones[index].phoneNumber.error
                                }
                                helperText={
                                  formValues.phones[index].phoneNumber.error &&
                                  formValues.phones[index].phoneNumber
                                    .errorMessage
                                }
                              />
                            )}
                          </Box>
                        </Grid>
                      </Box>
                    </Grid>
                  );
                })}
              </Grid>
            </RadioGroup>
          </Box>
          <Box className={style.IPAContainer}>
            <Typography
              className={style.IPAHeading}
              variant="h6"
              component="h3"
            >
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
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="addNewCarrierInsuranceCarrierCompany"
                  >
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
                    id="addNewCarrierInsuranceCarrierCompany"
                    options={companySelectOptions}
                    disableCloseOnSelect
                    getOptionLabel={(option) => option.Description}
                    data-testid="add-new-carrier-insurance-carrier-company-select"
                    value={companySelectOptions.filter((item: SelectOption) => {
                      return formValues.companyCategoryIds.value.includes(
                        item.Id
                      );
                    })}
                    renderOption={(props, option, { selected }) => (
                      <li {...props} className={style.menuItem}>
                        <Checkbox
                          style={{ marginRight: 8 }}
                          checked={selected}
                        />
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
                            ? AddNewCarrierConstants.PLACEHOLDER.COMPANY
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
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="addNewCarrierStore"
                  >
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
                    id="addNewCarrierStore"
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
                    data-testid="add-new-carrier-store-select"
                    value={formValues.storeIds.value}
                    renderOption={(props, option, { selected }) => (
                      <li {...props} className={style.menuItem}>
                        <Checkbox
                          style={{ marginRight: 8 }}
                          checked={selected}
                        />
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
                          formValues.storeIds.value.length === 0
                            ? AddNewCarrierConstants.PLACEHOLDER.STORE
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
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="addNewCarrierTaxEntityAvailability"
                  >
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
                    id="addNewCarrierTaxEntityAvailability"
                    options={taxEntitySelectOptions}
                    disableCloseOnSelect
                    getOptionLabel={(option) => option.Description}
                    data-testid="add-new-carrier-tax-entity-availability-select"
                    value={taxEntitySelectOptions.filter(
                      (item: SelectOption) => {
                        return formValues.taxEntityAvailabilityIds.value.includes(
                          item.Id
                        );
                      }
                    )}
                    renderOption={(props, option, { selected }) => (
                      <li {...props} className={style.menuItem}>
                        <Checkbox
                          style={{ marginRight: 8 }}
                          checked={selected}
                        />
                        {option.Description}
                      </li>
                    )}
                    onChange={(event, value) => {
                      handleMultipleSelectChange(
                        "taxEntityAvailabilityIds",
                        value as SelectOption[]
                      );
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        placeholder={
                          formValues.taxEntityAvailabilityIds.value.length === 0
                            ? AddNewCarrierConstants.PLACEHOLDER
                                .TAX_ENTITY_AVAILABILITY
                            : ""
                        }
                      />
                    )}
                  />
                  {formValues.taxEntityAvailabilityIds.error && (
                    <FormHelperText className={style.errorHelperText}>
                      {formValues.taxEntityAvailabilityIds.errorMessage}
                    </FormHelperText>
                  )}
                </Box>
              </Grid>
              <Grid item xs={12} md={6} className={style.IPAFieldGridItem}>
                <Box>
                  <InputLabel
                    className={style.inputLabel}
                    htmlFor="addNewCarrierDMA"
                  >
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
                    id="addNewCarrierDMA"
                    options={dmaSelectOptions}
                    disableCloseOnSelect
                    getOptionLabel={(option) => option.Description}
                    value={dmaSelectOptions.filter((item: SelectOption) => {
                      return formValues.dmaIds.value.includes(item.Id);
                    })}
                    renderOption={(props, option, { selected }) => (
                      <li {...props} className={style.menuItem}>
                        <Checkbox
                          style={{ marginRight: 8 }}
                          checked={selected}
                        />
                        {option.Description}
                      </li>
                    )}
                    onChange={(event, value) => {
                      handleMultipleSelectChange(
                        "dmaIds",
                        value as SelectOption[]
                      );
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        placeholder={
                          formValues.dmaIds.value.length === 0
                            ? AddNewCarrierConstants.PLACEHOLDER.DMA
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
        </Box>
        <Button
          type="submit"
          fullWidth
          variant="contained"
          className={`rightAlignedActionBtn ${style.addBtn}`}
          data-testid="add-new-carrier-submit-button"
          disabled={addButtonDisabled}
        >
          {props.isCarrierEditMode ? `UPDATE` : `Add`}
        </Button>
      </Box>
    </Box>
  );
};
export default AddNewCarrier;
