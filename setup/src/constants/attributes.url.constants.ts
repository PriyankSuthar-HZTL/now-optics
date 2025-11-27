export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const storeAttributesUrlConstants = {
  GET_STORE_ATTRIBUTES_DROPDOWN_BY_ALL_MASTER_TYPE_CODE:
    BASE_URL_REST_API + "mastersetup/masterLookup/list?masterLookUpTypes={0}",
  UPDATE_STORE_ATTRIBUTES: BASE_URL_REST_API + "storesetup/store/storeAttribute",
};
