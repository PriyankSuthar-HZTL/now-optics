import axios from "axios";
import { OrderUrlConstants } from "../constants/order.url.constants";

export const getRelatedProducts = (
  page: number,
  rowPerPage: number,
  isVariant: boolean,
  filter?: string
) => {
  let url = OrderUrlConstants.GET_RELATED_PRODUCTS.replace(
    "{{page}}",
    page.toString()
  )
    .replace("{{rowPerPage}}", rowPerPage.toString())
    .replace("{{isVariant}}", isVariant.toString());

  if (filter) {
    const [urlPart, subPart] = url.split("*");
    url = `${urlPart}*&filter=${filter}${subPart}`;
  }
  return axios.get(url);
};
