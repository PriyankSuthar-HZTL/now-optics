import { AddNewStoreConstants, StoreType } from "@/constants/store.constants";
import { ValidationRules } from "@/types/Store.types";
import {
  ipV4Regex,
  isNumeric,
  isUrlValidRegex,
  isZipcodeValidRegex,
  latitude,
  longitude,
  npiNumberRegex,
  onlyAlphabetWithoutSpace,
} from "@root/host/src/constants/common.constants";
import dayjs from "dayjs";

export const getValidationRules = (
  methods?: any,
  editStoreId?: any,
  labTypeNone?: any,
  leasedId?: any,
  storeType?: any
) => {
  const validationRules: ValidationRules = {
    storeNumber: {
      required: {
        value: true,
        message: AddNewStoreConstants.ERROR.STORE_NUMBER.req,
      },
      maxLength: {
        value: 6,
        message: AddNewStoreConstants.ERROR.STORE_NUMBER.maxLength,
      },
      pattern: {
        value: isNumeric,
        message: AddNewStoreConstants.ERROR.STORE_NUMBER.msg,
      },
    },
    npiNumber: {
      required: {
        value: true,
        message: AddNewStoreConstants.ERROR.MATERIAL_RENDERING_NPI.req,
      },
      pattern: {
        value: isNumeric,
        message: AddNewStoreConstants.ERROR.MATERIAL_RENDERING_NPI.msg,
      },
      validate: {
        npiNumber: (
          value: any // check the type of value
        ) =>
          npiNumberRegex.test(value) ||
          AddNewStoreConstants.ERROR.MATERIAL_RENDERING_NPI.minMaxMsg,
      },
    },
    posDescription: {
      required: {
        value: true,
        message: AddNewStoreConstants.ERROR.POS_DESCRIPTION.req,
      },
      maxLength: {
        value: 100,
        message: AddNewStoreConstants.ERROR.POS_DESCRIPTION.maxLength,
      },
    },
    webDescription: {
      maxLength: {
        value: 50,
        message: AddNewStoreConstants.ERROR.WEB_DESCRIPTION.maxLength,
      },
    },
    locationPageName: {
      maxLength: {
        value: 100,
        message: AddNewStoreConstants.ERROR.LOCATION_PAGE_NAME.maxLength,
      },
      validate: {
        locationPageName: (
          value: any // check the type of value
        ) =>
          !value
            ? true
            : onlyAlphabetWithoutSpace.test(value) ||
              AddNewStoreConstants.ERROR.LOCATION_PAGE_NAME.msg,
      },
    },
    companyCategoryId: {
      required: {
        value: true,
        message: AddNewStoreConstants.ERROR.COMPANY_TYPE.req,
      },
    },
    storeOpeningDateTime: {
      required: {
        value: true,
        message: AddNewStoreConstants.ERROR.STORE_OPENING_DATE.req,
      },
      validate: {
        isValidDate: (value: any) => {
          // check the type of value
          const isValid = dayjs(value).isValid();
          return isValid || AddNewStoreConstants.ERROR.STORE_OPENING_DATE.req;
        },
        isBeforeClosingDate: (value: any) => {
          // check the type of value
          const openingDate = dayjs(value);
          const isValidaClosingDate = dayjs(
            methods.getValues("storeClosingDateTime")
          ).isValid();
          if (!isValidaClosingDate) {
            return true;
          }
          const closingDate = dayjs(methods.getValues("storeClosingDateTime"));
          const isValid = openingDate.isBefore(closingDate);
          return isValid || AddNewStoreConstants.ERROR.STORE_OPENING_DATE.msg;
        },
      },
    },
    storeClosingDateTime: {
      required: {
        value: false,
        message: "", // todo : add the error message here
      },
      validate: {
        isValidDate: (value: any) => {
          // check the type of value
          if (!value) return true;
          const isValid = dayjs(value).isValid();
          return isValid || ""; // todo : add the error message here
        },
      },
    },
    storeIpAddressMappings: {
      validate: {
        ipAddresses: (value: any) => {
          // check the type of value
          for (const ip of value) {
            if (!ip.IpAddress || !ipV4Regex.test(ip.IpAddress.value)) {
              return AddNewStoreConstants.ERROR.IP_ADDRESS.msg; // Validate IP address format
            }
          }
          return true; // Return true if all validations pass
        },
      },
    },
    brandId: {
      required: {
        value: true,
        message: AddNewStoreConstants.ERROR.STORE_BRAND.req,
      },
    },
    taxEntityId: {
      required: {
        value: true,
        message: AddNewStoreConstants.ERROR.TAX_ENTITY.req,
      },
    },
    storeStatusId: {
      required: {
        value: true,
        message: AddNewStoreConstants.ERROR.STORE_STATUS.req,
      },
    },
    storeTypeId: {
      required: {
        value: true,
        message: AddNewStoreConstants.ERROR.STORE_TYPE.req,
      },
    },
    scannedFolder: {
      maxLength: {
        value: 2000,
        message: AddNewStoreConstants.ERROR.SCANNED_FOLDER.maxLength,
      },
    },
    replenishmentCustomerNumber: {
      maxLength: {
        value: 500,
        message:
          AddNewStoreConstants.ERROR.REPLENISHMENT_CUSTOMER_NUMBER.maxLength,
      },
    },
    labTypeId: {
      required: {
        value: true,
        message: AddNewStoreConstants.ERROR.LAB_TYPE_ID.req,
      },
    },
    innovationUrl: {
      validate: {
        innovationUrl: (value: any) => {
          const rxiFolder = methods.getValues("lab.rxifolder");
          if (value) {
            if (isUrlValidRegex.test(value)) {
              return true;
            } else {
              return AddNewStoreConstants.ERROR.INNOVATIONAL_URL.req;
            }
          } else if (!labTypeNone && !value && !rxiFolder) {
            return AddNewStoreConstants.ERROR.RXI.msg;
          }
          return true;
        },
      },
    },
    rxifolder: {
      validate: {
        rxiFolder: (value: any) => {
          const innovationUrl = methods.getValues("lab.innovationUrl");
          if (value) {
            if (value.length > 300) {
              return AddNewStoreConstants.ERROR.RXI.maxLength;
            }
          } else if (!labTypeNone && !value && !innovationUrl) {
            return AddNewStoreConstants.ERROR.RXI.msg;
          }
          return true;
        },
      },
    },

    TierId: {
      required: {
        value: true,
        message: "Please select store tier",
      },
    },
    RegionId: {
      required: {
        value: true,
        message: "Please select store region",
      },
    },
    CompanyId: {
      required: {
        value: true,
        message: "Please select company",
      },
    },
    CompanyNameId: {
      required: {
        value: true,
        message: "Please select company name",
      },
    },
    VintageId: {
      required: {
        value: true,
        message: "Please select vintage",
      },
    },
    VolumeId: {
      required: {
        value: true,
        message: "Please select volume",
      },
    },
    SquareFtId: {
      required: {
        value: true,
        message: "Please select square ft",
      },
    },
    PopulationId: {
      required: {
        value: true,
        message: "Please select population",
      },
    },
    RealEstateProfileId: {
      required: {
        value: true,
        message: "Please select real estate profile",
      },
    },
    OriginalBrandId: {
      required: {
        value: true,
        message: "Please select original brand",
      },
    },
    BrandTransitionTypeId: {
      required: {
        value: true,
        message: "Please select brand transition type",
      },
    },
    BrandTransitionDate: {
      required: {
        value: false,
        message: "Please select brand transition date",
      },
    },
    LabConversionDate: {
      required: {
        value: false,
        message: "Please select lab conversion date",
      },
    },
    SignageFinalDate: {
      required: {
        value: false,
        message: "Please select signage final date",
      },
    },
    DateOwnershipTransferred: {
      required: {
        value: false,
        message: "Please select date ownership transferred",
      },
    },
    ODStatusId: {
      required: {
        value: true,
        message: "Please select OD status",
      },
    },
    OwnedOrLeasedId: {
      required: {
        value: true,
        message: "Please select owned or leased",
      },
    },
    LeaseExecutionDate: {
      validate: {
        required: (value) => {
          const ownedOrLeasedId = methods.getValues(
            "StoreAttribute.OwnedOrLeasedId"
          );
          if (ownedOrLeasedId === leasedId && !value) {
            return "Please select lease execution date";
          }
          return true; // If validation passes
        },
      },
    },
    LeaseExpirationDate: {
      validate: {
        required: (value) => {
          const ownedOrLeasedId = methods.getValues(
            "StoreAttribute.OwnedOrLeasedId"
          );
          if (ownedOrLeasedId === leasedId && !value) {
            return "Please select lease expiration date";
          }
          return true; // If validation passes
        },
      },
    },
    LandlordTypeId: {
      required: {
        value: true,
        message: "Please select landlord type",
      },
    },
    ConstructionTypeId: {
      required: {
        value: true,
        message: "Please enter construction type",
      },
    },
    addressLine1: {
      required: {
        value: true,
        message: "Please enter address line 1",
      },
      validate: {
        addressLine1: (value: any) => {
          if (value.length > 350) {
            return "Address line 1 should not exceed 100 characters";
          }
          return true;
        },
      },
    },
    addressLine2: {
      validate: {
        addressLine2: (value: any) => {
          if (value?.length > 350) {
            return "Address line 2 should not exceed 100 characters";
          }
          return true;
        },
      },
    },
    landMark: {
      validate: {
        landMark: (value: any) => {
          if (value.length > 500) {
            return "Landmark should not exceed 100 characters";
          }
          return true;
        },
      },
    },
    zipCode: {
      required: {
        value: true,
        message: "Please enter zip code",
      },
      validate: {
        zipCode: (value: any) => {
          if (value && !isZipcodeValidRegex.test(value)) {
            return "Please enter valid zip code";
          }
          return true;
        },
      },
    },
    city: {
      required: {
        value: true,
        message: "Please enter city",
      },
    },
    latitude: {
      validate: {
        requiredIfLongitude: (value: any) => {
          const longitude = methods.getValues("primaryAddress.longitude");
          if (longitude && !value) {
            return "Latitude is required.";
          }
          return true; // No validation error
        },
        isValidLatitude: (value: any) => {
          if (value && !latitude.test(value)) {
            return "Please enter a valid latitude.";
          }
          return true;
        },
      },
    },
    longitude: {
      validate: {
        requiredIfLatitude: (value: any) => {
          const latitude = methods.getValues("primaryAddress.latitude");
          if (latitude && !value) {
            return "Longitude is required.";
          }
          return true; // No validation error
        },
        isValidLongitude: (value: any) => {
          if (value && !longitude.test(value)) {
            return "Please enter a valid longitude.";
          }
          return true;
        },
      },
    },
    Latitude: {
      validate: {
        requiredIfLongitude: (value: any) => {
          const longitude = methods.getValues("billingAddress.Longitude");
          if (longitude && !value) {
            return "Latitude is required.";
          }
          return true; // No validation error
        },
        isValidLatitude: (value: any) => {
          if (value && !latitude.test(value)) {
            return "Please enter a valid latitude.";
          }
          return true;
        },
      },
    },
    Longitude: {
      validate: {
        requiredIfLatitude: (value: any) => {
          const latitude = methods.getValues("billingAddress.Latitude");
          if (latitude && !value) {
            return "Longitude is required.";
          }
          return true; // No validation error
        },
        isValidLongitude: (value: any) => {
          if (value && !longitude.test(value)) {
            return "Please enter a valid longitude.";
          }
          return true;
        },
      },
    },
    AddressLine1: {
      validate: {
        AddressLine1: (value: any) => {
          if (value?.length > 350) {
            return "Address line 1 should not exceed 350 characters";
          }
          return true;
        },
        requiredIfZipCode: (value: any) => {
          const zipCode = methods.getValues("billingAddress.ZipCode");
          if (!value && zipCode) {
            return "Address Line 1 is required.";
          }
          return true; // No validation error
        },
      },
    },
    ZipCode: {
      validate: {
        ZipCode: (value: any) => {
          if (value && !isZipcodeValidRegex.test(value)) {
            return "Please enter valid zip code";
          }
          return true;
        },
        requiredIfAddressLine1: (value: any) => {
          const addressLine1 = methods.getValues("billingAddress.AddressLine1");
          if (!value && addressLine1) {
            return "Zip code is required.";
          }
          return true;
        },
      },
    },
    City: {
      validate: {
        requiredIfZipCode: (value: any) => {
          const zipCode = methods.getValues("billingAddress.ZipCode");
          if (!value && zipCode) {
            return "City is required.";
          }
          return true;
        },
      },
    },
    PhoneTypeId: {
      required: {
        value: true,
        message: "Please select phone type",
      },
    },
    PhoneNumber: {
      required: {
        value: true,
        message: "Please enter phone number",
      },
    },
    IsdCode: {
      required: {
        value: true,
        message: "Please enter ISD code",
      },
    },
    cloverMerchantId: {
      validate: {
        requiredIfTerminalIntegrated: (value: any) => {
          const terminalIntegrated = methods.getValues("isTerminalIntegrated");
          if (terminalIntegrated && !value) {
            return "Clover Merchant Id is required.";
          }
          return true;
        },
      },
    },
    careCreditMerchantId: {
      validate: {
        requiredIfTerminalIntegrated: (value: any) => {
          const terminalIntegrated = methods.getValues("isTerminalIntegrated");
          if (terminalIntegrated && !value) {
            return "Care Credit Merchant Id is required.";
          }
          return true;
        },
      },
    },
    teleCheckMerchantId: {
      validate: {
        requiredIfTerminalIntegrated: (value: any) => {
          const terminalIntegrated = methods.getValues("isTerminalIntegrated");
          if (terminalIntegrated && !value) {
            return "Tele Check Merchant Id is required.";
          }
          return true;
        },
      },
    },
    numberOfStoreExamRooms: {
      validate: {
        requiredIfStore: (value: any) => {
          if (
            !value && (storeType === StoreType.RETAIL ||
            storeType === StoreType.RETAIL_DOCTOR)
          ) {
            return AddNewStoreConstants.ERROR.NO_OF_EXAM_ROOMS.req;
          }
          return true;
        },
      },
    },
  };
  return validationRules;
};

export const registerFormFields = (
  methods: any,
  storeFormDefaultValues: any,
  editStoreId: any,
  labTypeNone: any,
  leasedId: any,
  storeType: any
) => {
  const validationRules = getValidationRules(
    methods,
    editStoreId,
    labTypeNone,
    leasedId,
    storeType
  );
  const registerField = (name: string, value: any, validation: any) => {
    // check the type of value and validation
    if (Array.isArray(value)) {
      value.forEach((item, index) => {
        registerField(`${name}[${index}]`, item, validation); // Register array items
      });
    } else if (typeof value === "object" && value !== null) {
      Object.entries(value).forEach(([key, val]) => {
        registerField(`${name}.${key}`, val, validationRules?.[key]); // Register nested object fields with validation
      });
    } else {
      methods.register(name, validation); // Register base fields with validation
    }
  };

  Object.entries(storeFormDefaultValues).forEach(([key, value]) => {
    registerField(key, value, validationRules[key]); // Start registering fields with their validation rules
  });
};
