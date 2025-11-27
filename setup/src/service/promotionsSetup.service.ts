import axios from "axios";
import { SetupUrlConstants } from "@/constants/setup.url.constants";
import { HeaderConfig } from "../../../host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";

export const GetAllPromotions = async (
  showDeleted: boolean,
  params?: TableQueryParamsDTO
) =>
  axios.get(SetupUrlConstants.GET_ALL_PROMOTION, {
    params: { ...params, showDeleted: showDeleted },
    ...HeaderConfig(),
  });

export const DeletePromotion = (id: number) => {
  return axios.delete(
    SetupUrlConstants.DELETE_PROMOTION.replace("{0}", id.toString()),
    HeaderConfig()
  );
};

export const ActivatePromotion = (id: number) => {
  return axios.put(
    SetupUrlConstants.ACTIVATE_PROMOTION.replace("{0}", id.toString()),
    {},
    HeaderConfig()
  );
};

export const GetPromotionDropdown = (promotionCode: string) => {
  return axios.get(SetupUrlConstants.GET_PROMOTION_DROPDOWN, {
    params: { searchText: promotionCode },
    ...HeaderConfig(),
  });
};

export const GetLoyaltyClubDropdown = () => {
  return axios.get(SetupUrlConstants.GET_LOYALTY_CLUB_DROPDOWN, HeaderConfig());
};

export const GetMasterProductDropdown = (
  productTypeId: number,
  text: string
) => {
  return axios.get(
    SetupUrlConstants.GET_MASTER_PRODUCT_DROPDOWN.replace(
      "{1}",
      productTypeId.toString()
    ).replace("{0}", text),
    HeaderConfig()
  );
};

export const GetProductTypeDropdown = () => {
  return axios.get(
    SetupUrlConstants.GET_PRODUCT_TYPE_DROPDOWN_1,
    HeaderConfig()
  );
};

export const GetOrderTypeDropdown = () => {
  return axios.get(SetupUrlConstants.GET_ORDER_TYPE_DROPDOWN, HeaderConfig());
};

export const GetProductVariantDropdown = (
  productTypeId: number,
  text: string
) => {
  return axios.get(
    SetupUrlConstants.GET_PRODUCT_VARIANT_DROPDOWN.replace(
      "{0}",
      productTypeId.toString()
    ).replace("{1}", text),
    HeaderConfig()
  );
};

export const AddPromotion = (data: any) => {
  return axios.post(SetupUrlConstants.ADD_PROMOTION, data, {
    headers: {
      ...HeaderConfig().headers,
      "Content-Type": "multipart/form-data",
    },
  });
};

export const UpdatePromotion = (data: any) => {
  return axios.put(SetupUrlConstants.UPDATE_PROMOTION, data, {
    headers: {
      ...HeaderConfig().headers,
      "Content-Type": "multipart/form-data",
    },
  });
};

export const GetPromotionCodeGridById = (
  promotionId: number,
  params?: TableQueryParamsDTO
) => {
  return axios.get(
    SetupUrlConstants.GET_PROMOTION_CODE_GRID.replace(
      "{0}",
      promotionId.toString()
    ),
    {
      params: { ...params },
      ...HeaderConfig(),
    }
  );
};

export const GetPromotionById = (promotionId: number) => {
  return axios.get(
    SetupUrlConstants.GET_PROMOTION_BY_ID.replace(
      "{0}",
      promotionId.toString()
    ),
    HeaderConfig()
  );
};
