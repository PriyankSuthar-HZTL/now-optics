import { StoreHeaderDTO, TenderTypeHeaderDTO } from "@/types/Store.types";
import { BreadcrumbLink } from "@root/host/src/types/Breadcrumb.types";
import { SelectOptions } from "@root/host/src/types/TableFilter.types";

export const links: BreadcrumbLink[] = [
  { label: "Home", href: "/" },
  { label: "Store", href: "/setup/store" },
];

export const TabItems = [
  {
    tabIndex: 0,
    tabLabel: "Store",
    permissionKey: "storeTab",
  },
  {
    tabIndex: 1,
    tabLabel: "Brand",
    permissionKey: "storeBrandTab",
  },
  {
    tabIndex: 2,
    tabLabel: "Marketing DMA",
    permissionKey: "storeDMATab",
  },
  {
    tabIndex: 3,
    tabLabel: "Store District",
    permissionKey: "storeDistrictTab",
  },
  {
    tabIndex: 4,
    tabLabel: "Devices",
    permissionKey: "storeDeviceTab",
  },
];

export const StoreHeader: StoreHeaderDTO[] = [
  {
    id: "StoreNumber",
    name: "Store",
    isFilter: true,
    isSort: true,
    type: "string",
  },
  {
    id: "posDescription",
    name: "POS Description",
    isFilter: true,
    isSort: true,
    type: "string",
  },
  {
    id: "companyType",
    name: "Company",
    isFilter: true,
    isSort: false,
    type: "string",
  },
  {
    id: "brandName",
    name: "Brand",
    isFilter: true,
    isSort: false,
    type: "string",
  },
  {
    id: "labType",
    name: "Lab Status",
    isFilter: true,
    isSort: false,
    type: "string",
  },
  {
    id: "IsOperational",
    name: "Is Operational",
    isFilter: true,
    isSort: true,
    type: "boolean",
  },
  {
    id: "marketingDma",
    name: "Marketing DMA",
    isFilter: true,
    isSort: false,
    type: "string",
  },
  {
    id: "associatedStoreNumber",
    name: "Associated Store",
    isFilter: true,
    isSort: false,
    type: "string",
  },
  {
    id: "storeStatus",
    name: "Store Status",
    isFilter: true,
    isSort: false,
    type: "string",
  },
  {
    id: "storeType",
    name: "Store Type",
    isFilter: true,
    isSort: false,
    type: "string",
  },
  {
    id: "IntakeTemplateId",
    name: "Medical Form Template ID",
    isFilter: true,
    isSort: true,
    type: "number",
  },
  {
    id: "action",
    name: "Action",
    isFilter: false,
    isSort: false,
  },
];

export const TenderTypeHeader: TenderTypeHeaderDTO[] = [
  {
    id: "TenderType",
    name: "Tender Type",
    isFilter: true,
  },
  {
    id: "BankAccount",
    name: "Bank Account",
    isFilter: true,
  },
  {
    id: "MainAccount",
    name: "Main Account",
    isFilter: true,
  },
  {
    id: "action",
    name: "Action",
    isFilter: false,
  },
];

export const LabTypeHeader: TenderTypeHeaderDTO[] = [
  {
    id: "Description",
    name: "Lab Type",
    isFilter: false,
  },
  {
    id: "Description",
    name: "Description",
    isFilter: false,
  },
  {
    id: "action",
    name: "Action",
    isFilter: false,
  },
];

export const StringFilterOperatorOptions: SelectOptions[] = [
  {
    label: "Contains",
    value: "contain",
  },
  {
    label: "Starts with",
    value: "startswith",
  },
  {
    label: "Ends with",
    value: "endswith",
  },
];

export const NumberFilterOperatorOptions: SelectOptions[] = [
  {
    label: "Is less than",
    value: "lt",
  },
  {
    label: "Is greater than",
    value: "gt",
  },
];

export const myAccountFields = [
  {
    keyName: "communicationType",
    label: "Communication Type",
    value: "",
    isMultiple: false,
  },
  {
    keyName: "company",
    label: "Company",
    value: "",
    isMultiple: true,
  },
  {
    keyName: "brand",
    label: "Brand",
    value: "",
    isMultiple: true,
  },
  {
    keyName: "dma",
    label: "DMA",
    value: "",
    isMultiple: true,
  },
  {
    keyName: "state",
    label: "State",
    value: "",
    isMultiple: true,
  },
  {
    keyName: "store",
    label: "Store",
    value: "",
    isMultiple: true,
  },
];

export const AddNewStoreConstants = {
  ERROR: {
    STORE_NUMBER: {
      req: "Please enter store number",
      maxLength: "Store number should not be more than 6 characters",
      msg: "Store number should only contain digits",
    },
    MATERIAL_RENDERING_NPI: {
      req: "Please enter material rendering NPI",
      maxLength: "NPI should not be more than 15 characters",
      msg: "NPI should only contain digits",
      minMaxMsg: "NPI field can have exact 10 or 15 digits in length only",
    },
    POS_DESCRIPTION: {
      req: "Please enter pos description",
      maxLength: "Pos description should not be more than 100 characters",
    },
    STORE_OPENING_DATE: {
      req: "Please enter store opening date",
      msg: "Opening date should be less than closing date",
    },
    WEB_DESCRIPTION: {
      maxLength: "Web description should not be more than 50 characters",
    },
    ASSOCIATED_STORE: {
      msg: "The same store can not be added as it's associated store.",
      req: "Please select associated store",
    },
    COMPANY_TYPE: {
      req: "Please select company type",
    },
    LOCATION_PAGE_URL: {
      req: "Please enter valid URL",
    },
    LOCATION_PAGE_NAME: {
      maxLength: "Page name should not be more than 100 characters",
      msg: "Please enter only alphabets, number and dash without space",
    },
    STORE_BRAND: {
      req: "Please select store brand",
    },
    TAX_ENTITY: {
      req: "Please select tax entity",
    },
    STORE_STATUS: {
      req: "Please select store status",
    },
    STORE_TYPE: {
      req: "Please select store type",
    },
    IP_ADDRESS: {
      msg: "Please enter a valid IP address",
    },
    SCANNED_FOLDER: {
      maxLength: "Scanned folder should not be more than 2000 characters",
    },
    PROXIMITY_STORE: {
      maxLength: "Please select only 5 proximity stores",
      msg: "The same store can not be added as it's proximity store.",
    },
    ADDRESS_1: {
      req: "Please enter address line 1",
      maxLength: "Address 1 should not be more than 350 characters",
    },
    ADDRESS_2: {
      maxLength: "Address 2 should not be more than 350 characters",
    },
    LATITUDE: {
      msg: "Please enter valid latitude",
      req: "Please enter latitude",
    },
    LONGITUDE: {
      msg: "Please enter valid longitude",
      req: "Please enter longitude",
    },
    LANDMARK: {
      maxLength: "Landmark should not be more than 500 characters",
    },
    ZIP_CODE: {
      req: "Please enter zip code",
      maxLength: "Zip code should not be more than 10 characters",
    },
    CITY: {
      req: "Please select city",
    },
    PHONE_NUMBER_ID: {
      req: "Please select type",
    },
    ISD_CODE: {
      req: "Please select ISD code",
      maxLength: "ISD code should not be more than 8 characters",
    },
    PHONE_NUMBER: {
      req: "Please enter mobile number",
      valid: "Please enter valid mobile number",
    },
    LAB_TYPE_ID: {
      req: "Please select lab type",
    },
    RXI: {
      req: "Please enter RXI",
      maxLength: "RXI folder should not be more than 300 characters",
      msg: "Either RXI folder or innovation URL is required",
    },
    CLOVER_MERCHANT_ID: {
      req: "Please enter clover merchant Id",
      maxLength: "Clover merchant ID should not be more than 100 characters",
    },
    CARE_CREDIT_ID: {
      req: "Please enter care credit merchant Id",
      maxLength: "Care credit ID should not be more than 100 characters",
    },
    TELE_CREDIT_ID: {
      req: "Please enter tele check merchant Id",
      maxLength: "Tele credit ID should not be more than 100 characters",
    },
    REPLENISHMENT_CUSTOMER_NUMBER: {
      maxLength: "Replenishment number should not be more than 300 characters",
    },
    INNOVATIONAL_URL: {
      req: "Please enter valid URL",
      maxLength: "Innovation URL should not be more than 300 characters",
      msg: "Either innovation URL or RXI folder  is required",
    },
    LAB_TYPE_DISABLED: {
      msg: "Lab cannot be mapped to this store as store mapping is disable for this lab type",
    },
    TENDER_TYPE: {
      msg: "Please add at least one tender type",
      req: "Cannot delete, at least one tender type is required",
    },
    NO_OF_EXAM_ROOMS: {
      req: "Please enter number of exam rooms",
    },
    FORM_VALIDATION_ERROR_MESSAGE:
      "Please fill all the required fields with valid data",
    STORE_DATE_ERROR: "CAN'T OPEN STORE AGAIN",
  },
  PLACEHOLDER: {
    STORE_NUMBER: "Store Number",
    MATERIAL_RENDERING_NPI: "NPI",
    POS_DESCRIPTION: "Pos Description",
    WEB_DESCRIPTION: "Web Description",
    STORE_TIER: "Select Store Tier",
    STORE_OPENING_DATE: "Store Opening Date",
    LOCATION_PAGE_NAME: "Location Page Name",
    STORE_CLOSING_DATE: "Store Closing Date",
    COMPANY_TYPE: "Select Company Type",
    STORE_BRAND: "Select Store Brand",
    MARKETING_DMA: "Select Marketing DMA",
    TAX_ENTITY: "Select Tax Entity",
    STORE_STATUS: "Select Store Status",
    EXAM_TAX_ENTITY: "Select Exam Tax Entity",
    ASSOCIATED_STORE: "Enter at least three characters",
    STORE_TYPE: "Select Store Type",
    STORE_DISTRICT: "Select Store District",
    SCANNED_FOLDER: "Scanned Folder",
    COLLECTOR: "Collector",
    NO_OF_LANE: "No of Lanes",
    REPLENISHMENT_CUSTOMER_NUMBER: "Replenishment Customer Number",
    STORE_IP_SETTING: "Enter store IP Setting",
    SPOKEN_LANGUAGE: "Select Spoken Language",
    CLOVER_MERCHANT_ID: "Clover Merchant Id",
    ORDER_TYPE: "Select Order Type",
    PROXIMITY_STORE: "Select Proximity Store",
    CARE_CREDIT_MERCHANT_ID: "Care Credit Merchant Id",
    TELE_CHECK_MERCHANT_ID: "Tele Check Merchant Id",
    LAB_TYPE: "Enter at least three characters to get options",
    IS_EXCLUDED_BRAND: "Select Is Excluded Brand",
  },
};

export const AddNewStoreLabConstants = {
  PLACEHOLDER: {
    LAB_TYPE: "Select Lab Status",
    INNOVATION_URL: "Innovation URL",
    RXI_FOLDER: "Folder",
  },
};

export const AddNewStoreAddressConstants = {
  PLACEHOLDER: {
    LATITUDE: "Latitude",
    LONGITUDE: "Longitude",
    ADDRESS_LINE_1: "Address Line 1",
    ADDRESS_LINE_2: "Address Line 2",
    LANDMARK: "Landmark",
    ZIP_CODE: "Zip Code",
    CITY: "City",
    STATE: "State",
    COUNTRY: "Country",
  },
};

export const AddNewStorePhoneConstants = {
  PLACEHOLDER: {
    TYPE: "Type",
    ISD_CODE: "ISD Code",
    MOBILE_NUMBER: "Mobile Number",
  },
};

export const MESSAGES = {
  DELETE_STORE: "Are you sure you want to delete this store?",
  ARCHIVE_STORE: "Are you sure you want to activate this store?",
  DELETE_MARKETING_DMA: "Are you sure you want to delete this marketing DMA?",
  DELETE_STORE_DISTRICT: "Are you sure you want to delete this store district?",
  ARCHIVE_STORE_DISTRICT:
    "Are you sure you want to activate this store district?",
  DELETE_SERVICE_LAB: "Are you sure you want to delete this service lab?",
  DELETE_TENDER_TYPE: "Are you sure you want to delete this tender type?",
  ARCHIVE_MARKETING_DMA:
    "Are you sure you want to activate this marketing dma?",
  DELETE_BRAND: "Are you sure you want to delete this brand?",
  ARCHIVE_BRAND: "Are you sure you want to activate this brand?",
  LOGOUT_SINGLE_STORE:
    "Are you sure you want to log out all active associates for Store {0}?",
  LOGOUT_ALL_STORE:
    "Are you sure you want to log out all associates from all stores? This will affect all associates currently logged in.",
};

export const StoreType = {
  RETAIL: "Retail",
  RETAIL_DOCTOR: "Retail + Doctor",
  DOCTOR: "Doctor",
  WEB: "Web",
  SUPPORT: "Support",
};

export const StoreStatus = {
  CLOSED: "C",
  INACTIVE: "IA",
  DELETED: "D",
  ACTIVE: "A",
};

export const attributesMasterLookupCodes = {
  STORE_TIER: "StoreTier",
  STORE_REGION: "StoreRegion",
  COMPANY_ID: "CompanyId",
  COMPANY_NAME: "CompanyName",
  VINTAGE: "Vintage",
  VOLUME: "Volume",
  SQUARE_FT: "SquareFt",
  REAL_ESTATE_PROFILE: "RealEstateProfile",
  POPULATION: "Population",
  BRAND_TRANISITION_TYPE: "BrandTransitionType",
  ORIGINAL_BRAND: "OriginalBrand",
  OD_STATUS: "ODStatus",
  OWNED_OR_LEASED: "OwnedOrLeased",
  LANDLORD_TYPE: "LandlordType",
  CONSTRUCTION_TYPE: "ConstructionType",
  LAB_TYPE: "LabType",
};

export const attributesSectionInitialFormValues = {
  storeTier: {
    value: "",
    error: false,
    errorMessage: "Please select Store tier",
    required: true,
  },
  region: {
    value: "",
    error: false,
    errorMessage: "Please select Store region",
    required: true,
  },
  companyId: {
    value: "",
    error: false,
    errorMessage: "Please select Company Id",
    required: true,
  },
  companyName: {
    value: "",
    error: false,
    errorMessage: "Please select Company Name",
    required: true,
  },
  vintage: {
    value: "",
    error: false,
    errorMessage: "Please select Vintage",
    required: true,
  },
  volume: {
    value: "",
    error: false,
    errorMessage: "Please select Volume",
    required: true,
  },
  squareFt: {
    value: "",
    error: false,
    errorMessage: "Please select Square Ft",
    required: true,
  },
  population: {
    value: "",
    error: false,
    errorMessage: "Please select Population",
    required: true,
  },
  realEstateProfile: {
    value: "",
    error: false,
    errorMessage: "Please select Real Estate Profile",
    required: true,
  },
  originalBrand: {
    value: "",
    error: false,
    errorMessage: "Please select Original Brand",
    required: true,
  },
  brandTransitionType: {
    value: "",
    error: false,
    errorMessage: "Please select Brand Transition Type",
    required: true,
  },
  brandTransitionDate: {
    value: null,
    error: false,
    errorMessage: "",
    required: false,
  },
  labConversionDate: {
    value: null,
    error: false,
    errorMessage: "",
    required: false,
  },
  signageFinalDate: {
    value: null,
    error: false,
    errorMessage: "",
    required: false,
  },
  dateOwnershipTransferred: {
    value: null,
    error: false,
    errorMessage: "",
    required: false,
  },
  odStatus: {
    value: "",
    error: false,
    errorMessage: "Please select OD Status",
    required: true,
  },
  ownedLease: {
    value: "",
    error: false,
    errorMessage: "Please select Owned/Leased",
    required: true,
  },
  leaseExecutionDate: {
    value: null,
    error: false,
    errorMessage: "Please select Lease Execution Date",
  },
  leaseExpirationDate: {
    value: null,
    error: false,
    errorMessage: "Please select Lease Expiration Date",
  },
  landlordType: {
    value: "",
    error: false,
    errorMessage: "Please select Landlord Type",
    required: true,
  },
  constructionType: {
    value: "",
    error: false,
    errorMessage: "Please select Construction Type",
    required: true,
  },
  labType: {
    value: "",
    error: false,
    errorMessage: "Please select Lab Type",
    required: true,
  },
};

export const attributeSectionFields = [
  {
    id: "storeTier",
    label: "Store Tier",
    type: "select",
    required: true,
    controllerName: "StoreAttribute.TierId",
  },
  {
    id: "region",
    label: "Region",
    type: "select",
    required: true,
    controllerName: "StoreAttribute.RegionId",
  },
  {
    id: "companyId",
    label: "Company Id",
    type: "select",
    required: true,
    controllerName: "StoreAttribute.CompanyId",
  },
  {
    id: "companyName",
    label: "Company Name",
    type: "select",
    required: true,
    controllerName: "StoreAttribute.CompanyNameId",
  },
  {
    id: "vintage",
    label: "Vintage",
    type: "select",
    required: true,
    controllerName: "StoreAttribute.VintageId",
  },
  {
    id: "volume",
    label: "Volume",
    type: "select",
    required: true,
    controllerName: "StoreAttribute.VolumeId",
  },
  {
    id: "squareFt",
    label: "Square Ft",
    type: "select",
    required: true,
    controllerName: "StoreAttribute.SquareFtId",
  },
  {
    id: "population",
    label: "Population",
    type: "select",
    required: true,
    controllerName: "StoreAttribute.PopulationId",
  },
  {
    id: "realEstateProfile",
    label: "Real Estate Profile",
    type: "select",
    required: true,
    controllerName: "StoreAttribute.RealEstateProfileId",
  },
  {
    id: "originalBrand",
    label: "Original Brand",
    type: "select",
    required: true,
    controllerName: "StoreAttribute.OriginalBrandId",
  },
  {
    id: "brandTransitionType",
    label: "Brand Transition Type",
    type: "select",
    required: true,
    controllerName: "StoreAttribute.BrandTransitionTypeId",
  },
  {
    id: "brandTransitionDate",
    label: "Brand Transition Date",
    type: "date",
    required: false,
    controllerName: "StoreAttribute.BrandTransitionDate",
  },
  {
    id: "labConversionDate",
    label: "Lab Conversion Date",
    type: "date",
    required: false,
    controllerName: "StoreAttribute.LabConversionDate",
  },
  {
    id: "signageFinalDate",
    label: "Signage Final Date",
    type: "date",
    controllerName: "StoreAttribute.SignageFinalDate",
  },
  {
    id: "dateOwnershipTransferred",
    label: "Date Ownership Transferred",
    type: "date",
    required: false,
    controllerName: "StoreAttribute.DateOwnershipTransferred",
  },
  {
    id: "odStatus",
    label: "OD Status",
    type: "select",
    required: true,
    controllerName: "StoreAttribute.ODStatusId",
  },
  {
    id: "ownedLease",
    label: "Owned Lease",
    type: "select",
    required: true,
    submenu: [
      {
        id: "ownedLease",
        label: "Owned/Leased",
        type: "select",
        required: true,
        controllerName: "StoreAttribute.OwnedOrLeasedId",
      },
      {
        id: "leaseExecutionDate",
        label: "Lease Execution Date",
        type: "date",
        required: true,
        controllerName: "StoreAttribute.LeaseExecutionDate",
      },
      {
        id: "",
        label: "",
        type: "emptyDiv",
      },
      {
        id: "leaseExpirationDate",
        label: "Lease Expiration Date",
        type: "date",
        required: true,
        controllerName: "StoreAttribute.LeaseExpirationDate",
      },
    ],
  },
  {
    id: "landlordType",
    label: "Landlord Type",
    type: "select",
    required: true,
    controllerName: "StoreAttribute.LandlordTypeId",
  },
  {
    id: "constructionType",
    label: "Construction Type",
    type: "select",
    required: true,
    controllerName: "StoreAttribute.ConstructionTypeId",
  },
];
export const AutoLogoutTypeConst = {
  SingleStore: 0,
  AllStore: 1,
};

export const storeFormDefaultValues = {
  storeNumber: "",
  npiNumber: "",
  posDescription: "",
  webDescription: "",
  tier: "",
  storeOpeningDateTime: null,
  locationPageUrl: "",
  locationPageName: "",
  storeClosingDateTime: null,
  companyCategoryId: "",
  brandId: "",
  marketingDmaId: "",
  taxEntityId: "",
  examTaxEntityId: "",
  storeTypeId: "",
  storeDistrictId: "",
  scannedFolder: "",
  collectorUserId: [],
  isPatientCommunicationDisabled: false,
  isVomeasurementCamEnabled: false,
  isVomeasurementApprovalEnabled: false,
  isVodispenseCamEnabled: false,
  isVodispenseApprovalEnabled: false,
  IsDryEyeExamEnabled: false,
  CanUseD365companyCodeForExport: false,
  storeIpAddressMappings: [],
  isBuyOnlinePickupOrderEnabled: false,
  storeLanguageMappings: [],
  storeOrderTypeMappings: [],
  storeProximityStoreMappingStores: [],
  associatedStoreId: [],
  excludeStoreAndBrandPageMappings: [],
  primaryAddress: {
    latitude: "",
    longitude: "",
    addressLine1: "",
    addressLine2: "",
    landmark: "",
    zipCode: "",
    city: "",
    state: "",
    country: "",
  },
  billingAddress: {
    Latitude: "",
    Longitude: "",
    AddressLine1: "",
    AddressLine2: "",
    ZipCode: "",
    City: "",
    State: "",
    Country: "",
  },
  isProximityStoreSupport: false,
  numberOfStoreExamRooms: "",
  isTerminalIntegrated: false,
  cloverMerchantId: "",
  careCreditMerchantId: "",
  teleCheckMerchantId: "",
  isSurchargeApplicable: false,
  lab: {
    labTypeId: null,
    innovationUrl: "",
    rxifolder: "",
    isServiceLab: false,
    isOperational: false,
    serviceLabMappingLabs: [],
    storeLabTypeId: "",
  },
  replenishmentCustomerNumber: "",
  storePhoneMappings: [
    {
      Id: 0,
      PhoneTypeId: "",
      IsdCode: "",
      PhoneNumber: "",
    },
  ],
  storeStatusId: "",
  storePaymentTypeMappings: [],
  StoreAttribute: {
    TierId: "",
    RegionId: "",
    CompanyId: "",
    CompanyNameId: "",
    VintageId: "",
    SquareFtId: "",
    RealEstateProfileId: "",
    PopulationId: "",
    BrandTransitionTypeId: "",
    OriginalBrandId: "",
    ODStatusId: "",
    OwnedOrLeasedId: "",
    LeaseExecutionDate: null,
    LeaseExpirationDate: null,
    LandlordTypeId: "",
    ConstructionTypeId: "",
    BrandTransitionDate: null,
    LabConversionDate: null,
    SignageFinalDate: null,
    DateOwnershipTransferred: null,
    VolumeId: "",
  },
};

export const storeFormTriggerKeys = [
  "storeNumber",
  "npiNumber",
  "posDescription",
  "webDescription",
  "locationPageName",
  "companyCategoryId",
  "storeOpeningDateTime",
  "storeClosingDateTime",
  "storeStatusId",
  "storeTypeId",
  "storeDistrictId",
  "scannedFolder",
  "storeProximityStoreMappingStores",
  "replenishmentCustomerNumber",
  "associatedStoreId",
  "numberOfStoreExamRooms",
  "excludeStoreAndBrandPageMappings",
  "storeIpAddressMappings",
  "brandId",
  "taxEntityId",
  "examTaxEntityId",
  "marketingDmaId",
  "collectorUserId",
  "isVomeasurementCamEnabled",
  "isVomeasurementApprovalEnabled",
  "isVodispenseCamEnabled",
  "isVodispenseApprovalEnabled",
  "isBuyOnlinePickupOrderEnabled",
  "storeLanguageMappings",
  "storeOrderTypeMappings",
  "isTerminalIntegrated",
  "isProximityStoreSupport",
  "isSurchargeApplicable",
  "cloverMerchantId",
  "careCreditMerchantId",
  "teleCheckMerchantId",
];

export const storeAttributeTriggerKeys = [
  "StoreAttribute.TierId",
  "StoreAttribute.RegionId",
  "StoreAttribute.CompanyId",
  "StoreAttribute.CompanyNameId",
  "StoreAttribute.VintageId",
  "StoreAttribute.SquareFtId",
  "StoreAttribute.RealEstateProfileId",
  "StoreAttribute.PopulationId",
  "StoreAttribute.BrandTransitionTypeId",
  "StoreAttribute.OriginalBrandId",
  "StoreAttribute.ODStatusId",
  "StoreAttribute.OwnedOrLeasedId",
  "StoreAttribute.LeaseExecutionDate",
  "StoreAttribute.LeaseExpirationDate",
  "StoreAttribute.LandlordTypeId",
  "StoreAttribute.ConstructionTypeId",
  "StoreAttribute.BrandTransitionDate",
  "StoreAttribute.LabConversionDate",
  "StoreAttribute.SignageFinalDate",
  "StoreAttribute.DateOwnershipTransferred",
  "StoreAttribute.VolumeId",
];

export const AddNewStoreContactFormTriggerKeys = [
  "primaryAddress.addressLine1",
  "primaryAddress.addressLine2",
  "primaryAddress.city",
  "primaryAddress.country",
  "primaryAddress.landmark",
  "primaryAddress.latitude",
  "primaryAddress.longitude",
  "primaryAddress.state",
  "primaryAddress.zipCode",
  "billingAddress.AddressLine1",
  "billingAddress.AddressLine2",
  "billingAddress.City",
  "billingAddress.Country",
  "billingAddress.Latitude",
  "billingAddress.Longitude",
  "billingAddress.State",
  "billingAddress.ZipCode",
];
