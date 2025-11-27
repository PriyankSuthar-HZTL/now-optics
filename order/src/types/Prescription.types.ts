import { AlertColor } from "@mui/material";
import { ProductDetailType } from "./ProductDetail.types";
import { LensMaterial, LensOption, LensType } from "./lensSelection.type";
import { Dispatch, SetStateAction } from "react";

export interface prescriptionFormType {
  handleSubmit: (
    isFrame?: boolean,
    orderTypeCode?: string,
    qty?: number,
    orderCategoryCode?: string,
    patientFrameOnly?: boolean,
    masterProductIds?: number[]
  ) => void;
  productData: ProductDetailType | null;
  setUserSelectedData: Dispatch<SetStateAction<any>>;
  userSelecteData: any;
  selectedPrescriptionId?: string;
  activeStep: number;
  setActiveStep: Dispatch<SetStateAction<number>>;
  loadAvailablePromotion?: () => Promise<void>;
  displaySnackbar: (text: string, typeColor: AlertColor) => void;
  isContinueWithOriginalFrame?: boolean;
}

export interface globalSelectedDataType {
  [key: string]: prescriptionDataType;
}
export interface prescriptionDataType {
  selectedOption: string;
  selectedRadio?: string;
  selectedCheckbox?: string;
  price?: number;
  old_price?: number;
}

export interface prescriptionTypeOption {
  name: string;
  radio_options?: string[] | null;
  checkbox_options?: string[] | null;
  price: number | null;
  old_price: number;
}

export interface optionsPropsType {
  optionData: LensOption[] | LensMaterial[] | LensType[] | [];
  setSelectedOption: Dispatch<SetStateAction<any>>;
  selectedOption: any;
  setActivateButton: Dispatch<SetStateAction<boolean>>;
  selectedRadio: any;
  setSelectedRadio: Dispatch<SetStateAction<any>>;
  selectedCheckbox: any;
  setSelectedCheckbox: Dispatch<SetStateAction<any>>;
  selectedRadio2: any;
  setSelectedRadio2: Dispatch<SetStateAction<any>>;
  clickedOptionIndex: number | null;
  setClickedOptionIndex: Dispatch<SetStateAction<number | null>>;
}

export interface summaryPropsType {
  handleEdit: (stepNumber: number) => void;
  userSelecteData: any;
  productData: ProductDetailType | null;
}

export interface customStepIconProps {
  active?: boolean;
  completed?: boolean;
}

export interface addPromocodeCardsDataType {
  title: string;
  description: string;
}

export interface addInsuranceModalPropsType {
  isVisible: boolean;
  toggle: () => void;
}

export interface prescriptionValuesDTO {
  Id: number | null;
  PrescriptionId: number | null;
  RightBaseCurve: number | null;
  LeftBaseCurve: number | null;
  RightDiameter: number | null;
  LeftDiameter: number | null;
  RightSphere: number | null;
  LeftSphere: number | null;
  RightCylinder: number | null;
  LeftCylinder: number | null;
  RightAxis: number | null;
  LeftAxis: number | null;
  RightAdd: number | null;
  LeftAdd: number | null;
  RightMonoPd: number | null;
  LeftMonoPd: number | null;
  RightPin: number | null;
  LeftPin: number | null;
  RightPup: number | null;
  LeftPup: number | null;
  ExpirationDate: string;
  PatientPaperCaptureId: number | null;
  IsSpectacleRx: null;
  LeftBrandId: number | null;
  RightBrandId: number | null;
  LeftBrandName: string | null;
  RightBrandName: string | null;
}
