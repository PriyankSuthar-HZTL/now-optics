import axios from "axios";

import { HeaderConfig } from "@root/host/src/config/headerConfig";
import { PatientUrlConstants } from "@/constants/patient.url.constants";
import { GetQueryParamsType } from "@/types/common.types";
import { EmailReceiptPayloadType } from "@/types/receipt.types";

export const getAllReceipts = async (
  patientId: number,
  params: GetQueryParamsType
) =>
  await axios.get(
    PatientUrlConstants.GET_RECEIPTS.replace("{0}", patientId.toString()),
    {
      params: params,
      ...HeaderConfig(),
    }
  );

export const emailReceipt = async (payload: EmailReceiptPayloadType) =>
  await axios.post(PatientUrlConstants.EMAIL_RECEIPT, payload, HeaderConfig());

export const getReceiptByStoreId = async (orderGroupId: number) =>
  await axios.get(
    PatientUrlConstants.GET_RECEIPT.replace("{0}", orderGroupId.toString()),
    {
      ...HeaderConfig(),
    }
  );
