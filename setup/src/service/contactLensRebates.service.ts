import { contactLensRebatesUrls } from "@/constants/contactLensRebates.url.constants";
import { HeaderConfig } from "@root/host/src/config/headerConfig";
import axios from "axios";

export const getContactLensManufacturers = async (params: any) =>
  axios.get(contactLensRebatesUrls.GET_MANUFACTURER_GRID, {
    headers: HeaderConfig().headers,
    params: params,
  });

export const getContactLensManufacturerDetailsById = async (id: string) =>
  axios.get(
    contactLensRebatesUrls.GET_MANUFACTURER_DETAILS_BY_ID.replace("{id}", id),
    HeaderConfig()
  );

export const saveContactLensManufacturer = async (data: {
  Id: number;
  ManufacturerId: number;
  RebateUrl: string;
}) => axios.post(contactLensRebatesUrls.SAVE_REBATE_URL, data, HeaderConfig());

export const updateContactLensManufacturer = async (data: {
  Id: number;
  ManufacturerId: number;
  RebateUrl: string;
}) => axios.put(contactLensRebatesUrls.UPDATE_REBATE_URL, data, HeaderConfig());

export const deleteContactLensManufacturer = async (id: string) =>
  axios.delete(
    contactLensRebatesUrls.DELETE_REBATE_URL.replace("{id}", id),
    HeaderConfig()
  );

export const reactivateContactLensManufacturer = async (id: string) =>
  axios.put(
    contactLensRebatesUrls.REACTIVATE_REBATE_URL.replace("{id}", id),
    {},
    HeaderConfig()
  );

export const getAvailableRebatesGrid = async (params: any) =>
  axios.get(contactLensRebatesUrls.GET_AVAILABLE_REBATES_GRID, {
    headers: HeaderConfig().headers,
    params: params,
  });

export const getAvailableRebateDetailsById = async (id: string) =>
  axios.get(
    contactLensRebatesUrls.GET_AVAILABLE_REBATE_DETAILS_BY_ID.replace(
      "{id}",
      id
    ),
    HeaderConfig()
  );

export const saveAvailableRebate = async (data: any) =>
  axios.post(
    contactLensRebatesUrls.SAVE_AVAILABLE_REBATE,
    data,
    HeaderConfig()
  );

export const updateAvailableRebate = async (data: any) =>
  axios.put(
    contactLensRebatesUrls.UPDATE_AVAILABLE_REBATE,
    data,
    HeaderConfig()
  );

export const deleteAvailableRebate = async (id: string) =>
  axios.delete(
    contactLensRebatesUrls.DELETE_AVAILABLE_REBATE.replace("{id}", id),
    HeaderConfig()
  );

export const reactivateAvailableRebate = async (id: string) =>
  axios.put(
    contactLensRebatesUrls.REACTIVATE_AVAILABLE_REBATE.replace("{id}", id),
    {},
    HeaderConfig()
  );

export const getProductDropdownForRebate = async (filterText: string) =>
  axios.get(
    contactLensRebatesUrls.GET_PRODUCT_LIST.replace("{filterText}", filterText),
    HeaderConfig()
  );
