import { SetupUrlConstants } from "@/constants/setup.url.constants";
import {
  AddPurchaseConditionDTO,
  AddRedemptionRuleDTO,
  DropdownAPI,
  EditPurchaseConditionDTO,
  EditRedemptionRuleDTO,
  LoyaltyClubDetailsAPI,
  LoyaltyClubGridAPI,
  LoyaltyClubHistoryGridAPI,
  OrderTypeDropdownAPI,
  ProductGroupAPI,
  ProductSearchAPI,
  ProductTypeDropdownAPI,
  PurchaseConditionAPI,
  PurchaseConditionGridAPI,
  RedemptionRuleDetailAPI,
  RedemptionRulesGridAPI,
  SpecficationsFormDataAPI,
} from "@/types/loyaltyClub.types";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";
import axios from "axios";

export const getLoyaltyClubGrid = async (
  showDeleted: boolean,
  params: TableQueryParamsDTO,
  filters: string
): Promise<LoyaltyClubGridAPI> =>
  axios.get(SetupUrlConstants.GET_LOYALTY_CLUB_GRID, {
    params: { ...params, showDeleted, filters },
    ...HeaderConfig(),
  });

export const getLoyaltyClubDetails = async (id: string): Promise<LoyaltyClubDetailsAPI> =>
  axios.get(SetupUrlConstants.GET_LOYALTY_CLUB_DETAILS.replace("{0}", id), { ...HeaderConfig() });

export const editLoyaltyClubSpecifications = async (formData: SpecficationsFormDataAPI) => {
  return axios.put(SetupUrlConstants.EDIT_LOYALTY_CLUB_SPECIFICATIONS, formData, { ...HeaderConfig() });
};

export const deleteLoyaltyClubById = async (id: number) =>
  axios.delete(SetupUrlConstants.DELETE_LOYALTY_CLUB.replace("{0}", id.toString()), HeaderConfig());

export const reactivateLoyaltyClubById = async (id: number) =>
  axios.put(SetupUrlConstants.REACTIVATE_LOYALTY_CLUB.replace("{0}", id.toString()), {}, { ...HeaderConfig() });

export const getLoyaltyClubPurchaseConditionGrid = async (
  id: number,
  params: TableQueryParamsDTO,
  filters: string
): Promise<PurchaseConditionGridAPI> =>
  axios.get(SetupUrlConstants.GET_PURCHASE_CONDITION_GRID.replace("{0}", id.toString()), {
    params: { ...params, filters },
    ...HeaderConfig(),
  });

export const getProductTypeDropdown = (): Promise<ProductTypeDropdownAPI> => {
  return axios.get(SetupUrlConstants.GET_PRODUCT_TYPE_DROPDOWN, {
    ...HeaderConfig(),
  });
};

export const getPurchaseConditionDetails = async (id: number): Promise<PurchaseConditionAPI> =>
  axios.get(SetupUrlConstants.GET_PURCHASE_CONDITION_DETAILS.replace("{0}", id.toString()), { ...HeaderConfig() });

export const addPurchaseCondition = async (data: AddPurchaseConditionDTO) =>
  axios.post(SetupUrlConstants.ADD_PURCHASE_CONDITION, data, HeaderConfig());

export const updatePurchaseCondition = async (data: EditPurchaseConditionDTO) =>
  axios.put(SetupUrlConstants.UPDATE_PURCHASE_CONDITION, data, HeaderConfig());

export const deletePurchaseConditionById = async (id: number) =>
  axios.delete(SetupUrlConstants.DELETE_PURCHASE_CONDITION.replace("{0}", id.toString()), HeaderConfig());

export const getRedemptionRulesGrid = (
  id: number,
  params: TableQueryParamsDTO,
  filters: string
): Promise<RedemptionRulesGridAPI> =>
  axios.get(SetupUrlConstants.GET_REDEMPTION_RULES_GRID.replace("{0}", id.toString()), {
    params: { ...params, filters },
    ...HeaderConfig(),
  });

export const addRedemptionRule = async (data: AddRedemptionRuleDTO) =>
  axios.post(SetupUrlConstants.ADD_REDEMPTION_RULE, data, HeaderConfig());

export const getRedemptionRuleDetails = async (id: number): Promise<RedemptionRuleDetailAPI> =>
  axios.get(SetupUrlConstants.GET_REDEMPTION_RULE_DETAILS.replace("{0}", id.toString()), HeaderConfig());

export const updateRedemptionRule = async (data: EditRedemptionRuleDTO) =>
  axios.put(SetupUrlConstants.UPDATE_REDEMPTION_RULE, data, HeaderConfig());

export const deleteRedemptionRuleById = async (id: number) =>
  axios.delete(SetupUrlConstants.DELETE_REDEMPTION_RULE.replace("{0}", id.toString()), HeaderConfig());

export const getOrderTypeDropdown = (): Promise<OrderTypeDropdownAPI> =>
  axios.get(SetupUrlConstants.GET_ORDER_TYPE_DROPDOWN, HeaderConfig());

export const getProductGroupDropdown = (): Promise<ProductGroupAPI> =>
  axios.get(SetupUrlConstants.GET_PRODUCT_GROUP_DROPDOWN, HeaderConfig());

export const getDiscountTypeDropdown = (): Promise<DropdownAPI> =>
  axios.get(SetupUrlConstants.GET_DISCOUNT_DROPDOWN, HeaderConfig());

export const getMasterProductSearch = (filterProductId: number, searchTerm: string): Promise<DropdownAPI> => {
  return axios.get(
    SetupUrlConstants.GET_MASTER_PRODUCT_DROPDOWN.replace("{0}", searchTerm).replace("{1}", filterProductId.toString()),
    {
      ...HeaderConfig(),
    }
  );
};

export const getProductVariantSearch = (filterProductId: number, searchTerm: string): Promise<ProductSearchAPI> => {
  return axios.get(
    SetupUrlConstants.GET_PRODUCT_TYPE_SEARCH.replace("{0}", filterProductId.toString()).replace("{1}", searchTerm),
    {
      ...HeaderConfig(),
    }
  );
};

export const getRuleDropdown = (loyaltyClubId: number, ruleId: number): Promise<DropdownAPI> => {
  if (ruleId !== 0) {
    return axios.get(SetupUrlConstants.GET_RULE_DROPDOWN.replace("{0}", loyaltyClubId.toString()), {
      params: { redemptionRuleId: ruleId },
      ...HeaderConfig(),
    });
  } else {
    return axios.get(SetupUrlConstants.GET_RULE_DROPDOWN.replace("{0}", loyaltyClubId.toString()), {
      ...HeaderConfig(),
    });
  }
};

export const getLoyaltyClubHistoryGrid = async (
  id: number,
  params: TableQueryParamsDTO,
  filters: string
): Promise<LoyaltyClubHistoryGridAPI> =>
  axios.get(SetupUrlConstants.GET_LOYALTY_CLUB_HISTORY_GRID.replace("{0}", id.toString()), {
    params: { ...params, filters },
    ...HeaderConfig(),
  });

export const getLoyaltyClubHistoryDetails = async (id: number, version: number): Promise<LoyaltyClubDetailsAPI> =>
  axios.get(SetupUrlConstants.GET_LOYALTY_CLUB_HISTORY_DETAILS.replace("{0}", id.toString()).replace("{1}", version.toString()), {
    ...HeaderConfig(),
  });

export const getLoyaltyClubPurchaseConditionHistoryGrid = async (
  id: number,
  params: TableQueryParamsDTO,
  filters: string,
  version: number
): Promise<PurchaseConditionGridAPI> =>
  axios.get(
    SetupUrlConstants.GET_PURCHASE_CONDITION_HISTORY_GRID.replace("{0}", id.toString()).replace("{1}", version.toString()),
    {
      params: { ...params, filters },
      ...HeaderConfig(),
    }
  );

export const getRedemptionRulesHistoryGrid = (
  id: number,
  params: TableQueryParamsDTO,
  filters: string,
  version: number
): Promise<RedemptionRulesGridAPI> =>
  axios.get(
    SetupUrlConstants.GET_REDEMPTION_RULES_HISTORY_GRID.replace("{0}", id.toString()).replace("{1}", version.toString()),
    {
      params: { ...params, filters },
      ...HeaderConfig(),
    }
  );

export const getRedemptionRuleHistoryDetails = async (id: number, version: number): Promise<RedemptionRuleDetailAPI> =>
  axios.get(
    SetupUrlConstants.GET_REDEMPTION_RULE_HISTORY_DETAILS.replace("{0}", id.toString()).replace("{1}", version.toString()),
    HeaderConfig()
  );
