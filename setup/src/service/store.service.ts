import axios from "axios";
import { SetupUrlConstants } from "../constants/setup.url.constants";
import { HeaderConfig } from "../../../host/src/config/headerConfig";
import { TableQueryParamsDTO } from "@root/host/src/types/TableFilter.types";

export const GetAllStoresWithGrid = async (
  viewDeactivatedStores: boolean,
  params: TableQueryParamsDTO,
  filters: string
) => {
  return axios.get(SetupUrlConstants.GET_ALL_STORE_WITH_GRID, {
    params: { showDeleted: viewDeactivatedStores, filters, ...params },
    ...HeaderConfig(),
  });
};

export const GetAllCompanyType = async () => {
  return axios.get(SetupUrlConstants.GET_ALL_COMPANY_TYPE, HeaderConfig());
};

export const GetAllStoreBrand = async () => {
  return axios.get(SetupUrlConstants.GET_ALL_STORE_BRAND, HeaderConfig());
};

export const GetAllMarketingDMA = async () => {
  return axios.get(SetupUrlConstants.GET_ALL_MARKETING_DMA, HeaderConfig());
};

export const GetAllTaxEntity = async () => {
  return axios.get(SetupUrlConstants.GET_ALL_TAX_ENTITY, HeaderConfig());
};

export const GetAllStoreStatus = async () => {
  return axios.get(SetupUrlConstants.GET_ALL_STORE_STATUS, HeaderConfig());
};

export const GetAllStoreType = async () => {
  return axios.get(SetupUrlConstants.GET_ALL_STORE_TYPE, HeaderConfig());
};
export const GetAllStoreLanguage = async () => {
  return axios.get(SetupUrlConstants.GET_ALL_STORE_LANGUAGE, HeaderConfig());
};

export const GetAllAssociatedStores = async (id: string) => {
  return axios.get(
    SetupUrlConstants.GET_ALL_ASSOCIATED_STORES.replace("{id}", id.toString()),
    HeaderConfig()
  );
};

export const GetAllStoreDistrict = async () => {
  return axios.get(SetupUrlConstants.GET_ALL_STORE_DISTRICT, HeaderConfig());
};

export const GetAllStoreOrderType = async () => {
  return axios.get(SetupUrlConstants.GET_ALL_STORE_ORDER_TYPE, HeaderConfig());
};

export const GetAllProximityStores = async (inputText: string) => {
  return axios.get(
    SetupUrlConstants.GET_ALL_PROXIMITY_STORES_BY_TEXT.replace(
      "{inputText}",
      inputText
    ),
    HeaderConfig()
  );
};

export const GetUserByUsername = async (username: string) => {
  return axios.get(
    SetupUrlConstants.GET_USER_BY_USERNAME.replace("{username}", username),
    HeaderConfig()
  );
};

export const GetAllPhoneNumberType = async () => {
  return axios.get(SetupUrlConstants.GET_ALL_PHONE_NUMBER_TYPE, HeaderConfig());
};

export const GetAllIsdCode = async () => {
  return axios.get(SetupUrlConstants.GET_ALL_COUNTRY_ISD_CODE, HeaderConfig());
};

export const GetAllStoreLabType = async () => {
  return axios.get(SetupUrlConstants.GET_ALL_STORE_LAB_TYPE, HeaderConfig());
};

export const DeleteStore = async (id: number) => {
  return axios.delete(
    SetupUrlConstants.STORE_REMOVE_STORE.replace("{id}", id.toString()),
    HeaderConfig()
  );
};

export const GetAddressByZipCode = async (zipCode: string) => {
  return axios.get(
    `${SetupUrlConstants.GET_ADDRESS_BY_ZIP}?postalCode=${zipCode}`,
    HeaderConfig()
  );
};

export const SaveStore = async (data: any) => {
  return axios.post(SetupUrlConstants.ADD_STORE, data, HeaderConfig());
};
export const RestoreStore = async (id: number) => {
  return axios.put(
    SetupUrlConstants.RESTORE_STORE.replace("{id}", id.toString()),
    {},
    HeaderConfig()
  );
};

export const GetTenderType = async () => {
  return axios.get(SetupUrlConstants.GET_TENDER_TYPE_DROPDOWN, HeaderConfig());
};

export const GetLabDetailsByText = async (inputText: string) => {
  return axios.get(
    SetupUrlConstants.GET_LAB_BY_TEXT.replace("{inputText}", inputText),
    HeaderConfig()
  );
};

export const GetStoreLocatorById = async (id: number) => {
  return axios.get(
    SetupUrlConstants.GET_STORE_LOCATOR_BY_ID.replace("{id}", id.toString()),
    HeaderConfig()
  );
};

export const GetStoreDetailsById = async (id: number) => {
  return axios.get(
    SetupUrlConstants.GET_STORE_DETAILS_BY_ID.replace("{id}", id.toString()),
    HeaderConfig()
  );
};

export const GetStoreNotes = async (id: number) => {
  return axios.get(
    SetupUrlConstants.GET_STORE_NOTES + id.toString(),
    HeaderConfig()
  );
};

export const UpdateStoreDetails = async (data: any) => {
  return axios.put(
    SetupUrlConstants.UPDATE_STORE_DETAILS,
    data,
    HeaderConfig()
  );
};

export const UpdateStoreContactDetails = async (data: any) => {
  return axios.put(
    SetupUrlConstants.UPDATE_STORE_CONTACT_DETAILS,
    data,
    HeaderConfig()
  );
};

export const UpdateStorePhoneDetails = async (data: any) => {
  return axios.put(
    SetupUrlConstants.UPDATE_STORE_PHONE_DETAILS,
    data,
    HeaderConfig()
  );
};

export const GetAllServicingLabs = async (id: number) => {
  return axios.get(
    SetupUrlConstants.GET_ALL_SERVICING_LABS.replace("{id}", id.toString()),
    HeaderConfig()
  );
};

export const UpdateStoreLabDetails = async (data: any) => {
  return axios.put(SetupUrlConstants.UPDATE_STORE_LAB, data, HeaderConfig());
};

export const GetAllTenderTypes = async (
  storeId: number,
  params: TableQueryParamsDTO,
  filters: string
) => {
  return axios.get(SetupUrlConstants.GET_ALL_TENDER_TYPE, {
    params: { storeId, filters, ...params },
    ...HeaderConfig(),
  });
};

export const AddStoreTenderTypeDetails = async (data: any) => {
  return axios.post(
    SetupUrlConstants.ADD_STORE_TENDER_TYPE,
    data,
    HeaderConfig()
  );
};

export const UpdateStoreTenderTypeDetails = async (data: any) => {
  return axios.put(
    SetupUrlConstants.UPDATE_STORE_TENDER_TYPE,
    data,
    HeaderConfig()
  );
};

export const RemoveStoreTenderType = async (id: number) => {
  return axios.delete(
    SetupUrlConstants.DELETE_TENDER_TYPE.replace("{id}", id.toString()),
    HeaderConfig()
  );
};

export const AddServicingLab = async (data: any) => {
  return axios.post(SetupUrlConstants.ADD_SERVICING_LAB, data, HeaderConfig());
};

export const RemoveServicingLab = async (id: number) => {
  return axios.delete(
    SetupUrlConstants.DELETE_SERVICING_LAB.replace("{id}", id.toString()),
    HeaderConfig()
  );
};

export const RequestLogoutSingleStore = async (id: number) => {
  return axios.post(
    SetupUrlConstants.REQUEST_LOGOUT_SINGLE_STORE.replace("{0}", String(id)),
    { Id: id },
    HeaderConfig()
  );
};

export const RequestLogoutAllStore = async () => {
  return axios.post(
    SetupUrlConstants.REQUEST_LOGOUT_All_STORE,
    {},
    HeaderConfig()
  );
};
