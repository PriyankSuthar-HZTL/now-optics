export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const ManagedCareUrlConstants = {
  INSURENCE_CARRIERS_GRID_DATA:
    BASE_URL_REST_API + "managedCareSetup/insuranceCarrier/grid",
  GET_INSURANCE_CARRIERS_DROPDOWN_DATA:
    BASE_URL_REST_API + "managedCareSetup/insuranceCarriersDropdown",
  GET_INSURANCE_CARRIER_BY_ID:
    BASE_URL_REST_API + "managedCareSetup/insuranceCarrier/{0}",
  CPT_CODE_GRID_DATA: BASE_URL_REST_API + "ManagedCareSetup/cptCode/grid",
  CPT_CODE_BY_ID: BASE_URL_REST_API + "ManagedCareSetup/cptCode/{0}",
  CPT_CODE_DROPDOWN_DATA:
    BASE_URL_REST_API + "ManagedCareSetup/cptCodesDropdown",
  SAVE_CPT_CODE: BASE_URL_REST_API + "ManagedCareSetup/cptCode",
  UPDATE_CPT_CODE: BASE_URL_REST_API + "ManagedCareSetup/cptCode",
  DELETE_CPT_CODE: BASE_URL_REST_API + "ManagedCareSetup/cptCode/{0}",
  SAVE_INSURANCE_CARRIER:
    BASE_URL_REST_API + "ManagedCareSetup/insuranceCarrier",
  UPDATE_INSURANCE_CARRIER:
    BASE_URL_REST_API + "ManagedCareSetup/insuranceCarrier",
  DELETE_INSURANCE_CARRIER:
    BASE_URL_REST_API + "ManagedCareSetup/insuranceCarrier/{0}",
  ACTIVATE_INSURANCE_CARRIER:
    BASE_URL_REST_API + "ManagedCareSetup/insuranceCarrier/{0}",
  GET_RULES_GRID_DATA: BASE_URL_REST_API + "managedcaresetup/rule/grid",
  GET_RULE_BY_ID: BASE_URL_REST_API + "managedcaresetup/rule/{0}",
  ADD_RULE: BASE_URL_REST_API + "managedcaresetup/rule",
  UPDATE_RULE: BASE_URL_REST_API + "managedcaresetup/rule",
  ACTIVATE_RULE: BASE_URL_REST_API + "ManagedCareSetup/rule/{0}",
  GET_RULE_TYPES_GRID_DATA:
    BASE_URL_REST_API + "managedcaresetup/ruleType/grid",
  GET_RULE_TYPE_BY_ID: BASE_URL_REST_API + "managedcaresetup/ruleType/{0}",
  GET_RULE_TYPE_DROPDOWN_DATA:
    BASE_URL_REST_API + "managedcaresetup/ruleTypesDropdown",
  DELETE_RULE_TYPE: BASE_URL_REST_API + "managedcaresetup/ruleType/{0}",
  ACTIVATE_RULE_TYPE: BASE_URL_REST_API + "ManagedCareSetup/ruleType/{0}",
  ADD_RULE_TYPE: BASE_URL_REST_API + "managedcaresetup/ruleType",
  UPDATE_RULE_TYPE: BASE_URL_REST_API + "managedcaresetup/ruleType",
  DELETE_RULE: BASE_URL_REST_API + "managedcaresetup/rule/{0}",
  GET_INSURANCE_PLANS_GRID_DATA:
    BASE_URL_REST_API + "managedcaresetup/insurancePlan/grid",
  GET_INSURANCE_PLANS_DROPDOWN_DATA:
    BASE_URL_REST_API + "managedcaresetup/insurancePlansDropdown",
  GET_INSURANCE_PLANS_BY_STORE_ID_AND_BY_CARRIER_ID:
    BASE_URL_REST_API + "managedcaresetup/insurancePlan/{0}/{1}",
  GET_INSURANCE_PLAN_BY_ID:
    BASE_URL_REST_API + "managedcaresetup/insurancePlan/{0}",
  SAVE_INSURANCE_PLAN: BASE_URL_REST_API + "managedcaresetup/insurancePlan",
  UPDATE_INSURANCE_PLAN: BASE_URL_REST_API + "managedcaresetup/insurancePlan",
  DELETE_INSURANCE_PLAN:
    BASE_URL_REST_API + "managedcaresetup/insurancePlan/{0}",
  ACTIVATE_INSURANCE_PLAN:
    BASE_URL_REST_API + "ManagedCareSetup/insurancePlan/{0}",
  GET_PRODUCT_TYPE_SELECT_OPTIONS: BASE_URL_REST_API + "inventory/productType",
  GET_BENEFIT_SHEET_GRID_DATA:
    BASE_URL_REST_API + "managedcaresetup/benefitSheet/grid",
  GET_BENEFIT_SHEET_BY_ID:
    BASE_URL_REST_API + "managedcaresetup/benefitSheet/{0}",
  ADD_BENEFIT_SHEET: BASE_URL_REST_API + "managedcaresetup/benefitSheet",
  UPDATE_BENEFIT_SHEET: BASE_URL_REST_API + "managedcaresetup/benefitSheet",
  DELETE_BENEFIT_SHEET: BASE_URL_REST_API + "managedcaresetup/benefitSheet/{0}",
  ACTIVATE_BENEFIT_SHEET:
    BASE_URL_REST_API + "ManagedCareSetup/benefitSheet/{0}",
  GET_CLAIMS_GRID_DATA: BASE_URL_REST_API + "ManagedCare/billingClaim/grid",
  UPDATE_CLAIM_STATUS: BASE_URL_REST_API + "ManagedCare/billingClaim",
  GET_CLAIM_HCFA_PDF:
    BASE_URL_REST_API + "ManagedCare/billingClaimHcfa/pdf/{0}",
  GET_CLAIM_HCFA_DATA: BASE_URL_REST_API + "ManagedCare/billingClaimHcfa/{0}",
  UPDATE_CLAIM_HCFA_DATA: BASE_URL_REST_API + "ManagedCare/billingClaimHcfa",
  GET_CLAIM_DETAILS_GRID_DATA:
    BASE_URL_REST_API + "ManagedCare/billingClaim/billingClaimDetail/grid/{0}",
  GET_CLAIM_STATUS_TRACKING_GRID_DATA:
    BASE_URL_REST_API + "ManagedCare/billingClaim/statusTracking/grid/{0}",
  ADD_CLAIM_STATUS_TRACKING_ADD_REMARK:
    BASE_URL_REST_API + "ManagedCare/billingClaim/remark",
  GET_BILLING_CLAIM_STATUS_DROPDOWN_DATA:
    BASE_URL_REST_API + "ManagedCareSetup/claimStatus/dropDown",
  GET_BILLING_CLAIM_STATUS_GRID_DATA:
    BASE_URL_REST_API + "ManagedCareSetup/claimStatus/grid",
  ADD_BILLING_CLAIM_STATUS: BASE_URL_REST_API + "ManagedCareSetup/claimStatus",
  BILLING_CLAIM_STATUS_BY_ID:
    BASE_URL_REST_API + "ManagedCareSetup/claimStatus/{0}",
  UPDATE_BILLING_CLAIM_STATUS:
    BASE_URL_REST_API + "ManagedCareSetup/claimStatus",
  DELETE_BILLING_CLAIM_STATUS:
    BASE_URL_REST_API + "ManagedCareSetup/claimStatus/{0}",
  ACTIVATE_BILLING_CLAIM_STATUS:
    BASE_URL_REST_API + "ManagedCareSetup/claimStatus/{0}",
  GET_INSURANCE_CARRIER_CREDENTIALS_GRID_DATA:
    BASE_URL_REST_API + "Managedcaresetup/insuranceCarrierCredential/grid",
  ADD_NEW_INSURANCE_CARRIER:
    BASE_URL_REST_API + "Managedcaresetup/insuranceCarrierCredential",
  GET_INSURANCE_CARRIER_DATA_BY_ID:
    BASE_URL_REST_API + "Managedcaresetup/insuranceCarrierCredential/{0}",
  UPDATE_INSURANCE_CARRIER_CREDENTIALS:
    BASE_URL_REST_API + "Managedcaresetup/insuranceCarrierCredential",
  DELETE_INSURANCE_CARRIER_CREDENTIALS:
    BASE_URL_REST_API + "Managedcaresetup/insuranceCarrierCredential/{0}",
  ACTIVATE_INSURANCE_CARRIER_CREDENTIALS:
    BASE_URL_REST_API + "ManagedCareSetup/insuranceCarrierCredential/{0}",
  GET_STORE_DROPDOWN_BY_INSURANCE_CARRIER:
    BASE_URL_REST_API + "managedcaresetup/insuranceCarrier/{0}/store/{1}",
  GET_ADDRESS_BY_ZIP: BASE_URL_REST_API + "mastersetup/zip/address",
};

export const MasterSetupUrlConstants = {
  GET_ALL_MASTER_LOOKUP_BY_LOOKUP_TYPE:
    BASE_URL_REST_API + "mastersetup/masterlookup/type/{0}",
  GET_ALL_COUNTRY_CODE: BASE_URL_REST_API + "mastersetup/country/countrycode",
};

export const StoreSetupUrlConstants = {
  GET_ALL_TAX_ENTITY: BASE_URL_REST_API + "storesetup/taxentity",
};

export const OrderSetupUrlConstants = {
  GET_PRODUCT_TYPE_DROPDOWN:
    BASE_URL_REST_API + "orderSetup/productTypeDropdown",
  GET_MASTER_PRODUCT_DROPDOWN:
    BASE_URL_REST_API +
    "orderSetup/masterProductSearch?searchText={0}&productTypeId={1}",
};
