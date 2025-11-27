export interface EyeGlassType {
  CanBeEdited: boolean;
  Date: string;
  ExpirationDate: string;
  Id: number;
  PatientPaperCaptureId: number;
  RxType: string;
  SourceType: string;
}

export interface EmailPrescriptionPayloadType {
  RxId: number;
  storeId: string | null;
}

export interface brandListItemDTO {
  Id: number;
  Code: string;
  Description: string;
  error : boolean;
}

export interface contactRxFormValuesDTO {
  Sphere: {
    value: string | number;
    error: boolean;
    errorText: string;
    required: boolean;
  };
  Cylinder: {
    value: string | number;
    error: boolean;
    errorText: string;
    required: boolean;
  };
  Axis: {
    value: string | number;
    error: boolean;
    errorText: string;
    required: boolean;
  };
  AddPower: {
    value: string | number;
    error: boolean;
    errorText: string;
    required: boolean;
  };
  BaseCurve: {
    value: string | number;
    error: boolean;
    errorText: string;
    required: boolean;
  };
  Diameter: {
    value: string | number;
    error: boolean;
    errorText: string;
    required: boolean;
  };
  [key: string]: {
    value: string | number;
    error: boolean;
    errorText: string;
    required: boolean;
  };
}
