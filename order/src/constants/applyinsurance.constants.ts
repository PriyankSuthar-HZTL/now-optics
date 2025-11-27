import { FormDTO } from "@/types/insurance.types";

export const initialPayloadForApplyInsurance: FormDTO = {
  physicianName: {
    value: null,
    isReqiured: false,
    errorMsg: "",
  },
  physicianNpi: {
    value: null,
    isReqiured: false,
    errorMsg: "",
  },
  leftEyeSurgeryDate: {
    value: null,
    isReqiured: false,
    errorMsg: "",
  },
  rightEyeSurgeryDate: {
    value: null,
    isReqiured: false,
    errorMsg: "",
  },
};
