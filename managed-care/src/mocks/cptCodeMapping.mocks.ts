import {
  AddNewCptCodeMappingFormSelectOptionsDTO,
  CptCodeMappingDataDTO,
} from "../types/cptCodeMapping.types";

export const CptCodeMappingTableMock: CptCodeMappingDataDTO[] = [
  {
    carrier: "Tricare East",
    plan: "All Plans",
    productType: "",
    cptCode: "-",
    billingCptCode: "V2750",
    billingModifier: "",
    action: true,
  },
  {
    carrier: "Tricare East",
    plan: "All Plans",
    productType: "",
    cptCode: "-",
    billingCptCode: "V2750",
    billingModifier: "",
    action: true,
  },
  {
    carrier: "Tricare East",
    plan: "All Plans",
    productType: "",
    cptCode: "-",
    billingCptCode: "V2750",
    billingModifier: "",
    action: true,
  },
  {
    carrier: "Tricare East",
    plan: "All Plans",
    productType: "",
    cptCode: "-",
    billingCptCode: "V2750",
    billingModifier: "",
    action: true,
  },
  {
    carrier: "Tricare East",
    plan: "All Plans",
    productType: "",
    cptCode: "-",
    billingCptCode: "V2750",
    billingModifier: "",
    action: true,
  },
];

export const AddNewCptCodeMappingFormSelectOptions: AddNewCptCodeMappingFormSelectOptionsDTO =
  {
    carrier: [
      { value: "carrier-1", label: "carrier-1" },
      { value: "carrier-2", label: "carrier-2" },
      { value: "carrier-3", label: "carrier-3" },
      { value: "carrier-4", label: "carrier-4" },
      { value: "carrier-5", label: "carrier-5" },
    ],
    plan: [
      { value: "plan-1", label: "plan-1" },
      { value: "plan-2", label: "plan-2" },
      { value: "plan-3", label: "plan-3" },
      { value: "plan-4", label: "plan-4" },
      { value: "plan-5", label: "plan-5" },
    ],
    productType: [
      { value: "productType-1", label: "productType-1" },
      { value: "productType-2", label: "productType-2" },
      { value: "productType-3", label: "productType-3" },
      { value: "productType-4", label: "productType-4" },
      { value: "productType-5", label: "productType-5" },
    ],
    cptCode: [
      { value: "cptCode-1", label: "cptCode-1" },
      { value: "cptCode-2", label: "cptCode-2" },
      { value: "cptCode-3", label: "cptCode-3" },
      { value: "cptCode-4", label: "cptCode-4" },
      { value: "cptCode-5", label: "cptCode-5" },
    ],
    billingModifier: [
      { value: "billingModifier-1", label: "billingModifier-1" },
      { value: "billingModifier-2", label: "billingModifier-2" },
      { value: "billingModifier-3", label: "billingModifier-3" },
      { value: "billingModifier-4", label: "billingModifier-4" },
      { value: "billingModifier-5", label: "billingModifier-5" },
    ],
    allowanceType: [
      { value: "allowanceType-1", label: "allowanceType-1" },
      { value: "allowanceType-2", label: "allowanceType-2" },
      { value: "allowanceType-3", label: "allowanceType-3" },
      { value: "allowanceType-4", label: "allowanceType-4" },
      { value: "allowanceType-5", label: "allowanceType-5" },
    ],
    contactLensGroup: [
      { value: "contactLensGroup-1", label: "contactLensGroup-1" },
      { value: "contactLensGroup-2", label: "contactLensGroup-2" },
      { value: "contactLensGroup-3", label: "contactLensGroup-3" },
      { value: "contactLensGroup-4", label: "contactLensGroup-4" },
      { value: "contactLensGroup-5", label: "contactLensGroup-5" },
    ],
  };
