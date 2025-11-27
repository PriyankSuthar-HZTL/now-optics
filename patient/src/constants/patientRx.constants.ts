import {
  PatientRxTabDTO,
  RxHeaderDTO,
  addRxPrescriptionDataType,
  rxPrescriptionHeaderDTO,
} from "@root/patient/src/types/Patient.types";

export const PatientRxTabItems: PatientRxTabDTO[] = [
  {
    tabIndex: "1",
    tabLabel: "Eyeglass RX",
  },
  {
    tabIndex: "2",
    tabLabel: "Contact RX",
  },
];

export const EyeGlassRxHeader: RxHeaderDTO[] = [
  {
    id: "Date",
    name: "Date",
    isSort: true,
    isFilter: false,
  },
  {
    id: "ExpirationDate",
    name: "Expiration Date",
    isSort: true,
    isFilter: false,
  },
  {
    id: "RxType",
    name: "RX Type",
    isSort: true,
    isFilter: true,
  },
  {
    id: "SourceType",
    name: "Source",
    isSort: true,
    isFilter: true,
  },
  {
    id: "action",
    name: "Action",
    isSort: false,
    isFilter: false,
  },
];

export const ContactRxHeader: RxHeaderDTO[] = [
  {
    id: "Date",
    name: "Date",
    isSort: true,
    isFilter: false,
  },
  {
    id: "ExpirationDate",
    name: "Expiration Date",
    isSort: true,
    isFilter: false,
  },
  {
    id: "RxType",
    name: "RX Type",
    isSort: true,
    isFilter: true,
  },
  {
    id: "SourceType",
    name: "Source",
    isSort: true,
    isFilter: true,
  },
  {
    id: "cta",
    name: "Action",
    isSort: false,
    isFilter: false,
  },
];

export const AfterVisitRxHeader: RxHeaderDTO[] = [
  {
    id: "date",
    name: "Date",
    isFilter: false,
    isSort: true,
  },
  {
    id: "name",
    name: "Name",
    isFilter: true,
    isSort: true,
  },
  {
    id: "actions",
    name: "Action",
    isFilter: false,
    isSort: false,
  },
];

export const addRxPrescriptionData: addRxPrescriptionDataType = {
  sphere: {
    name: "Sphere (SPH)",
    info: `SPH, for Spherical, refers to the refractive correction in the prescription.  Minus (-) are for near sightedness, and Plus (+) values are for far sightedness.   If "PL" or "Plano" is written for the either SPH value on your prescription, you should select a value of 0.00. OD-SPH is spherical correction for your RIGHT eye. OS-SPH is spherical correction for your LEFT eye.`,
    rightData: [
      { value: "0.1", label: "0.1" },
      { value: "0.2", label: "0.2" },
      { value: "0.3", label: "0.3" },
      { value: "0.4", label: "0.4" },
    ],
    leftData: [
      { value: "0.1", label: "0.1" },
      { value: "0.2", label: "0.2" },
      { value: "0.3", label: "0.3" },
      { value: "0.4", label: "0.4" },
    ],
  },
  cylinder: {
    name: "Cylinder (CYL)",
    info: `Cylinder`,
    rightData: [
      { value: "0.1", label: "0.1" },
      { value: "0.2", label: "0.2" },
      { value: "0.3", label: "0.3" },
      { value: "0.4", label: "0.4" },
    ],
    leftData: [
      { value: "0.1", label: "0.1" },
      { value: "0.2", label: "0.2" },
      { value: "0.3", label: "0.3" },
      { value: "0.4", label: "0.4" },
    ],
  },
  axis: {
    name: "Axis",
    info: "Axis",
    rightData: [
      { value: "0.1", label: "0.1" },
      { value: "0.2", label: "0.2" },
      { value: "0.3", label: "0.3" },
      { value: "0.4", label: "0.4" },
    ],
    leftData: [
      { value: "0.1", label: "0.1" },
      { value: "0.2", label: "0.2" },
      { value: "0.3", label: "0.3" },
      { value: "0.4", label: "0.4" },
    ],
  },
  add: {
    name: "Add",
    info: "Add",
    rightData: [
      { value: "0.1", label: "0.1" },
      { value: "0.2", label: "0.2" },
      { value: "0.3", label: "0.3" },
      { value: "0.4", label: "0.4" },
    ],
    leftData: [
      { value: "0.1", label: "0.1" },
      { value: "0.2", label: "0.2" },
      { value: "0.3", label: "0.3" },
      { value: "0.4", label: "0.4" },
    ],
  },
  prismInOut: {
    name: "Prism In/Out",
    info: "Prism In/Out",
    rightData: [
      { value: "0.1", label: "0.1" },
      { value: "0.2", label: "0.2" },
      { value: "0.3", label: "0.3" },
      { value: "0.4", label: "0.4" },
    ],
    leftData: [
      { value: "0.1", label: "0.1" },
      { value: "0.2", label: "0.2" },
      { value: "0.3", label: "0.3" },
      { value: "0.4", label: "0.4" },
    ],
  },
  prismUpDown: {
    name: "Prism Up/Down",
    info: "Prism Up/Down",
    rightData: [
      { value: "0.1", label: "0.1" },
      { value: "0.2", label: "0.2" },
      { value: "0.3", label: "0.3" },
      { value: "0.4", label: "0.4" },
    ],
    leftData: [
      { value: "0.1", label: "0.1" },
      { value: "0.2", label: "0.2" },
      { value: "0.3", label: "0.3" },
      { value: "0.4", label: "0.4" },
    ],
  },
  monoPD: {
    name: "monoPD",
    info: "monoPD",
    rightData: [
      { value: "0.1", label: "0.1" },
      { value: "0.2", label: "0.2" },
      { value: "0.3", label: "0.3" },
      { value: "0.4", label: "0.4" },
    ],
    leftData: [
      { value: "0.1", label: "0.1" },
      { value: "0.2", label: "0.2" },
      { value: "0.3", label: "0.3" },
      { value: "0.4", label: "0.4" },
    ],
  },
};

export const eyeglassPrescriptionHeaders: rxPrescriptionHeaderDTO[] = [
  {
    name: "Sphere (SPH)",
    inputType: "select",
    options: [],
    helpText: "",
    displayName: "SPH",
  },
  {
    name: "Cylinder",
    inputType: "select",
    options: [],
    helpText: "",
    displayName: "SPH",
  },
  {
    name: "Axis",
    inputType: "input",
    options: [],
    helpText: "",
    displayName: "SPH",
  },
  {
    name: "Add",
    inputType: "input",
    options: [],
    helpText: "",
    displayName: "SPH",
  },
  {
    name: "Prism In/Out",
    inputType: "select",
    options: [],
    helpText: "",
    displayName: "SPH",
  },
  {
    name: "Prism Up/Down",
    inputType: "select",
    options: [],
    helpText: "",
    displayName: "SPH",
  },
  {
    name: "Mono PD",
    inputType: "select",
    options: [],
    helpText: "",
    displayName: "SPH",
  },
];

export const contactPrescriptionHeaders: rxPrescriptionHeaderDTO[] = [
  {
    name: "Sphere (SPH)",
    inputType: "select",
    options: [],
    helpText: "",
    displayName: "SPH",
  },
  {
    name: "Cylinder",
    inputType: "select",
    options: [],
    helpText: "",
    displayName: "Cylinder",
  },
  {
    name: "Axis",
    inputType: "input",
    options: [],
    helpText: "",
    displayName: "Axis",
  },
  {
    name: "Add",
    inputType: "input",
    options: [],
    helpText: "",
    displayName: "Add",
  },
  {
    name: "Base Curve",
    inputType: "select",
    options: [],
    helpText: "",
    displayName: "Base Curve",
  },
  {
    name: "Diameter",
    inputType: "select",
    options: [],
    helpText: "",
    displayName: "Diameter",
  },
  {
    name: "Brand",
    inputType: "select",
    options: [],
    helpText: "",
    displayName: "Brand",
  },
];

export const ViewEyeGlassOptions = [
  { value: 0, label: "View All" },
  { value: 1, label: "View Expired" },
];

export const rxEyeConstants = {
  LEFT_EYE: "leftEye",
  RIGHT_EYE: "rightEye",
};

export const rxHeadingNameConstants = {
  SPHERE: "Sphere",
  CYLINDER: "Cylinder",
  AXIS: "Axis",
  ADD: "AddPower",
  PRISM_IN_OUT: "Prism In/Out",
  PRISM_UP_DOWN: "Prism Up/Down",
  MONO_PD: "Mono PD",
  BASE_CURVE: "BaseCurve",
  DIAMETER: "Diameter",
  BRAND: "Brand",
  monoVision: "MonoVisionTypes",
};

export const rxInputTypeConstants = {
  SELECT_INPUT: "select",
  MULTI_COLUMN_SELECT_INPUT: "multiColumnSelect",
};

export const rxSpClConstants = {
  SP: "sp",
  CL: "cl",
};

export const skipRxForPatientConfigCode = "SkipPaperCaptureForRx";
