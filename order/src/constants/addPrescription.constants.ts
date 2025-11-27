import {
  addNewContactsPrescriptionDataType,
  addNewPrescriptionDataType,
  addNewPrescriptionUserInputType,
} from "@/types/ProductDetail.types";

export const addNewPrescriptionData: addNewPrescriptionDataType[] = [
  {
    name: "sphere",
    title: "Sphere (SPH)",
    info: {
      heading: "SPHERE (SPH)",
      description:
        'SPH, for Spherical, refers to the refractive correction in the prescription.  Minus (-) are for near sightedness, and Plus (+) values are for far sightedness.   If "PL" or "Plano" is written for the either SPH value on your prescription, you should select a value of 0.00.',
      leftDescription: "OD-SPH is spherical correction for your RIGHT eye.",
      rightDescription: "OS-SPH is spherical correction for your LEFT eye.",
    },
    rightData: ["0.00", "0.1", "0.2", "0.3", "0.4"],
    leftData: ["0.00", "0.1", "0.2", "0.3", "0.4"],
    type: "select",
  },
  {
    name: "cylinder",
    title: "Cylinder",
    info: {
      heading: "CYLINDER (CYL)",
      description:
        'CYL, for Cylinder, refers to the strength of the correction for the astigmatism in the eye.  It can be either positive or negative.  If there is a CYL value on an eye, there must be an Axis value on that eye. If "DS" or "SPH" or "spherical" is noted in the CYL space on your prescription, you have no astigmatism in that eye.  In that case, enter 0.00 in both the CYL and Axis.',
      leftDescription: "OD-CYL is cylinder correction for your right eye.",
      rightDescription: "OS-CYL is cylinder correction for your left eye.",
    },
    rightData: ["0.00", "0.1", "0.2", "0.3", "0.4"],
    leftData: ["0.00", "0.1", "0.2", "0.3", "0.4"],
    type: "select",
  },
  {
    name: "axis",
    title: "Axis",
    info: {
      heading: "AXS AXIS",
      description:
        "AXS, or Axis, refers to the angle of the correction for the astigmatism in the eye (if one exists) from 1 to 180.  If there is an Axis value on an eye, there must be a CYL (Cylinder) value on that eye.  If there is no Cylinder value or if the value is zero, the OD Axis value is entered as 0.00. The Axis value is usually written as 3 digits, which means if your Axis value is 5, it is often written as 005. This Axis value is still 5, regardless of how it is displayed.",
      leftDescription: "OD Axis is Axis correction for your right eye",
      rightDescription: "OS Axis is Axis correction for your left eye.",
    },
    rightData: ["0.00", "0.1", "0.2", "0.3", "0.4"],
    leftData: ["0.00", "0.1", "0.2", "0.3", "0.4"],
    type: "input",
  },
  {
    name: "add",
    title: "Add",
    info: {
      heading: "NV-ADD",
      description:
        'Sometimes seen on your prescription as "NV, ADD, Near, Reading, or Reading Addition."  "NV" stands for "Near-Vision."  This number indicates the additional magnification that is added to the distance prescription to get the reading portion of the lens in a multi-focal prescription.  We display a single NV-ADD field since it is almost always the same value for both eyes.',
    },
    rightData: ["0.00", "0.1", "0.2", "0.3", "0.4"],
    leftData: ["0.00", "0.1", "0.2", "0.3", "0.4"],
    type: "input",
  },
  {
    name: "prism_in_out",
    title: "Prism IN/OUT",
    info: {
      heading: "NV-ADD",
      description:
        'Sometimes seen on your prescription as "NV, ADD, Near, Reading, or Reading Addition."  "NV" stands for "Near-Vision."  This number indicates the additional magnification that is added to the distance prescription to get the reading portion of the lens in a multi-focal prescription.  We display a single NV-ADD field since it is almost always the same value for both eyes.',
    },
    rightData: ["0.00", "0.1", "0.2", "0.3", "0.4"],
    leftData: ["0.00", "0.1", "0.2", "0.3", "0.4"],
    type: "select",
  },
  {
    name: "prism_up_down",
    title: "Prism UP/DOWN",
    info: {
      heading: "NV-ADD",
      description:
        'Sometimes seen on your prescription as "NV, ADD, Near, Reading, or Reading Addition."  "NV" stands for "Near-Vision."  This number indicates the additional magnification that is added to the distance prescription to get the reading portion of the lens in a multi-focal prescription.  We display a single NV-ADD field since it is almost always the same value for both eyes.',
    },
    rightData: ["0.00", "0.1", "0.2", "0.3", "0.4"],
    leftData: ["0.00", "0.1", "0.2", "0.3", "0.4"],
    type: "select",
  },
  {
    name: "monopd",
    title: "MonoPD",
    info: {
      heading: "NV-ADD",
      description:
        'Sometimes seen on your prescription as "NV, ADD, Near, Reading, or Reading Addition."  "NV" stands for "Near-Vision."  This number indicates the additional magnification that is added to the distance prescription to get the reading portion of the lens in a multi-focal prescription.  We display a single NV-ADD field since it is almost always the same value for both eyes.',
    },
    rightData: ["0.00", "0.1", "0.2", "0.3", "0.4"],
    leftData: ["0.00", "0.1", "0.2", "0.3", "0.4"],
    type: "select",
  },
];

export const addNewPrescriptionDataPatientView: addNewPrescriptionDataType[] = [
  {
    name: "sphere",
    title: "Sphere (SPH)",
    info: {
      heading: "SPHERE (SPH)",
      description:
        'SPH, for Spherical, refers to the refractive correction in the prescription.  Minus (-) are for near sightedness, and Plus (+) values are for far sightedness.   If "PL" or "Plano" is written for the either SPH value on your prescription, you should select a value of 0.00.',
      leftDescription: "OD-SPH is spherical correction for your RIGHT eye.",
      rightDescription: "OS-SPH is spherical correction for your LEFT eye.",
    },
    rightData: ["0.00", "0.1", "0.2", "0.3", "0.4"],
    leftData: ["0.00", "0.1", "0.2", "0.3", "0.4"],
    type: "select",
  },
  {
    name: "cylinder",
    title: "Cylinder",
    info: {
      heading: "CYLINDER (CYL)",
      description:
        'CYL, for Cylinder, refers to the strength of the correction for the astigmatism in the eye.  It can be either positive or negative.  If there is a CYL value on an eye, there must be an Axis value on that eye. If "DS" or "SPH" or "spherical" is noted in the CYL space on your prescription, you have no astigmatism in that eye.  In that case, enter 0.00 in both the CYL and Axis.',
      leftDescription: "OD-CYL is cylinder correction for your right eye.",
      rightDescription: "OS-CYL is cylinder correction for your left eye.",
    },
    rightData: ["0.00", "0.1", "0.2", "0.3", "0.4"],
    leftData: ["0.00", "0.1", "0.2", "0.3", "0.4"],
    type: "select",
  },
  {
    name: "axis",
    title: "Axis",
    info: {
      heading: "AXS AXIS",
      description:
        "AXS, or Axis, refers to the angle of the correction for the astigmatism in the eye (if one exists) from 1 to 180.  If there is an Axis value on an eye, there must be a CYL (Cylinder) value on that eye.  If there is no Cylinder value or if the value is zero, the OD Axis value is entered as 0.00. The Axis value is usually written as 3 digits, which means if your Axis value is 5, it is often written as 005. This Axis value is still 5, regardless of how it is displayed.",
      leftDescription: "OD Axis is Axis correction for your right eye",
      rightDescription: "OS Axis is Axis correction for your left eye.",
    },
    rightData: ["0.00", "0.1", "0.2", "0.3", "0.4"],
    leftData: ["0.00", "0.1", "0.2", "0.3", "0.4"],
    type: "input",
  },
  {
    name: "add",
    title: "Add",
    info: {
      heading: "NV-ADD",
      description:
        'Sometimes seen on your prescription as "NV, ADD, Near, Reading, or Reading Addition."  "NV" stands for "Near-Vision."  This number indicates the additional magnification that is added to the distance prescription to get the reading portion of the lens in a multi-focal prescription.  We display a single NV-ADD field since it is almost always the same value for both eyes.',
    },
    rightData: ["0.00", "0.1", "0.2", "0.3", "0.4"],
    leftData: ["0.00", "0.1", "0.2", "0.3", "0.4"],
    type: "input",
  },
];

export const addPrescriptionDefaultData: addNewPrescriptionUserInputType = {
  sphere: {
    right: "0.00",
    left: "0.00",
  },
  cylinder: {
    right: "0.00",
    left: "0.00",
  },
  axis: {
    right: "0",
    left: "0",
  },
  add: {
    right: "0",
    left: "0",
  },
  prism_in_out: {
    right: "0.00",
    left: "0.00",
  },
  prism_up_down: {
    right: "0.00",
    left: "0.00",
  },
  monopd: {
    right: "0.00",
    left: "0.00",
  },
};

export const contactsPrescriptionConstants: addNewContactsPrescriptionDataType[] =
  [
    {
      name: "sphere",
      title: "Sphere (SPH)",
      info: {
        heading: "SPHERE (SPH)",
        description:
          'SPH, for Spherical, refers to the refractive correction in the prescription.  Minus (-) are for near sightedness, and Plus (+) values are for far sightedness.   If "PL" or "Plano" is written for the either SPH value on your prescription, you should select a value of 0.00.',
        leftDescription: "OD-SPH is spherical correction for your RIGHT eye.",
        rightDescription: "OS-SPH is spherical correction for your LEFT eye.",
      },
      options: ["0.00", "0.1", "0.2", "0.3", "0.4"],
      type: "select",
    },
    {
      name: "basecurve",
      title: "Base Curve*",
      info: {
        heading: "Base Curve",
        description:
          'SPH, for Spherical, refers to the refractive correction in the prescription.  Minus (-) are for near sightedness, and Plus (+) values are for far sightedness.   If "PL" or "Plano" is written for the either SPH value on your prescription, you should select a value of 0.00.',
        leftDescription: "OD-SPH is spherical correction for your RIGHT eye.",
        rightDescription: "OS-SPH is spherical correction for your LEFT eye.",
      },
      options: ["0.00", "0.1", "0.2", "0.3", "0.4"],
      type: "select",
    },
    {
      name: "diameter",
      title: "Diameter",
      info: {
        heading: "Diameter",
        description:
          'SPH, for Spherical, refers to the refractive correction in the prescription.  Minus (-) are for near sightedness, and Plus (+) values are for far sightedness.   If "PL" or "Plano" is written for the either SPH value on your prescription, you should select a value of 0.00.',
        leftDescription: "OD-SPH is spherical correction for your RIGHT eye.",
        rightDescription: "OS-SPH is spherical correction for your LEFT eye.",
      },
      options: ["0.00", "0.1", "0.2", "0.3", "0.4"],
      type: "select",
    },
    {
      name: "cylinder",
      title: "Cylinder",
      info: {
        heading: "CYLINDER (CYL)",
        description:
          'CYL, for Cylinder, refers to the strength of the correction for the astigmatism in the eye.  It can be either positive or negative.  If there is a CYL value on an eye, there must be an Axis value on that eye. If "DS" or "SPH" or "spherical" is noted in the CYL space on your prescription, you have no astigmatism in that eye.  In that case, enter 0.00 in both the CYL and Axis.',
        leftDescription: "OD-CYL is cylinder correction for your right eye.",
        rightDescription: "OS-CYL is cylinder correction for your left eye.",
      },
      options: ["0.00", "0.1", "0.2", "0.3", "0.4"],
      type: "select",
    },
    {
      name: "axis",
      title: "Axis",
      info: {
        heading: "AXS AXIS",
        description:
          "AXS, or Axis, refers to the angle of the correction for the astigmatism in the eye (if one exists) from 1 to 180.  If there is an Axis value on an eye, there must be a CYL (Cylinder) value on that eye.  If there is no Cylinder value or if the value is zero, the OD Axis value is entered as 0.00. The Axis value is usually written as 3 digits, which means if your Axis value is 5, it is often written as 005. This Axis value is still 5, regardless of how it is displayed.",
        leftDescription: "OD Axis is Axis correction for your right eye",
        rightDescription: "OS Axis is Axis correction for your left eye.",
      },
      type: "input",
    },
    {
      name: "add",
      title: "Add",
      info: {
        heading: "NV-ADD",
        description:
          'Sometimes seen on your prescription as "NV, ADD, Near, Reading, or Reading Addition."  "NV" stands for "Near-Vision."  This number indicates the additional magnification that is added to the distance prescription to get the reading portion of the lens in a multi-focal prescription.  We display a single NV-ADD field since it is almost always the same value for both eyes.',
      },
      type: "input",
    },
  ];

export const addContactsPrescriptionDefaultData : addNewPrescriptionUserInputType = {
  sphere: {
    right: "0.00",
    left: "0.00",
  },
  cylinder: {
    right: "0.00",
    left: "0.00",
  },
  basecurve: { right: "0.00", left: "0.00" },
  diameter: { right: "0.00", left: "0.00" },

  axis: {
    right: "0",
    left: "0",
  },
  add: {
    right: "0",
    left: "0",
  },
};
