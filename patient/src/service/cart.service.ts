import axios from "axios";

import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { PatientUrlConstants } from "@/constants/patient.url.constants";
import { GetQueryParamsType } from "@/types/common.types";

export const getCartItems = async (
  patientId: number,
  storeId: number,
  params: GetQueryParamsType
) =>
  await axios.get(
    PatientUrlConstants.GET_CART_ITEMS.replace(
      "{0}",
      storeId.toString()
    ).replace("{1}", patientId.toString()),
    {
      params: params,
      ...HeaderConfig(),
    }
  );

export const deleteCartItem = async (patientCartId: number) =>
  await axios.delete(
    PatientUrlConstants.DELETE_CART_ITEM.replace(
      "{0}",
      patientCartId.toString()
    ),
    HeaderConfig()
  );
