import { Dispatch, SetStateAction } from "react";

export interface availableRebatePayload {
  id: number;
  manufacturerId: number;
  brandId: number;
  subBrandId: number;
  annualNewWearer: number;
  sixMonthNewWearer: number;
  threeMonthNewWearer: number;
  annualRepurchase: number;
  isExclusive: boolean;
}

export interface addNewRebatePropsDTO {
  editMode: boolean;
  setModalOpen: Dispatch<SetStateAction<boolean>>;
  setEditMode: Dispatch<SetStateAction<boolean>>;
  formData: {
    id: number;
    manufacturer: number;
    brand: any;
    subBrand: any;
    annualNewWearer: number;
    sixMonthNewWearer: number;
    threeMonthNewWearer: number;
    annualRepurchase: number;
    isExclusive: boolean;
  };
  getRebateGridData: () => void;
  setFormData: Dispatch<SetStateAction<any>>;
}
