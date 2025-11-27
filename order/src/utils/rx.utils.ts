import { UsedRxListItemFromCartDTO } from "@root/order/src/types/Cart.types";

export const convertToPrescriptionDataAssociatePatient = (result: any) => {
  const values = {
    rightEye: {
      Axis:
        result?.RightEyeEntity?.Axis !== null
          ? result?.RightEyeEntity?.Axis.toFixed(0)
          : "",
      Cylinder:
        result?.RightEyeEntity?.Cylinder !== null
          ? result?.RightEyeEntity?.Cylinder.toFixed(2)
          : "",
      Sphere:
        result?.RightEyeEntity?.Sphere !== null
          ? result?.RightEyeEntity?.Sphere.toFixed(2)
          : "",
      Add:
        result?.RightEyeEntity?.Add !== null ||
        result?.RightEyeEntity?.AddPowerText !== null
          ? result?.RightEyeEntity?.Add?.toFixed(2) ||
            result?.RightEyeEntity?.AddPowerText
          : "",
      PrismInOut: {
        In: result?.RightEyeEntity?.Pin
          ? result?.RightEyeEntity?.Pin.toFixed(2)
          : "",
        Out:
          result?.RightEyeEntity?.Pout < 0
            ? (-result?.RightEyeEntity?.Pout).toFixed(2)
            : "",
      },
      PrismUpDown: {
        Up: result?.RightEyeEntity?.Pup
          ? result?.RightEyeEntity?.Pup.toFixed(2)
          : "",
        Down:
          result?.RightEyeEntity?.PDown < 0
            ? (-result?.RightEyeEntity?.PDown).toFixed(2)
            : "",
      },
      MonoPd: result?.RightEyeEntity?.MonoPd
        ? result?.RightEyeEntity?.MonoPd.toFixed(2)
        : "",
      Brand: result?.RightEyeEntity?.BrandName,
      BaseCurve: result?.RightEyeEntity?.BaseCurve,
      Diameter: result?.RightEyeEntity?.Diameter,
      BrandId: result?.RightEyeEntity?.BrandId,
      MonoVisionType:
        result?.RightEyeEntity?.MonoVisionType !== null
          ? result?.RightEyeEntity?.MonoVisionType
          : "",
    },
    leftEye: {
      Axis:
        result?.LeftEyeEntity?.Axis !== null
          ? result?.LeftEyeEntity?.Axis.toFixed(0)
          : "",
      Cylinder:
        result?.LeftEyeEntity?.Cylinder !== null
          ? result?.LeftEyeEntity?.Cylinder.toFixed(2)
          : "",
      Sphere:
        result?.LeftEyeEntity?.Sphere !== null
          ? result?.LeftEyeEntity?.Sphere.toFixed(2)
          : "",
      Add:
        result?.LeftEyeEntity?.Add !== null ||
        result?.LeftEyeEntity?.AddPowerText !== null
          ? result?.LeftEyeEntity?.Add?.toFixed(2) ||
            result?.LeftEyeEntity?.AddPowerText
          : "",
      PrismInOut: {
        In: result?.LeftEyeEntity?.Pin
          ? result?.LeftEyeEntity?.Pin.toFixed(2)
          : "",
        Out:
          result?.LeftEyeEntity?.Pout < 0
            ? (-result?.LeftEyeEntity?.Pout).toFixed(2)
            : "",
      },
      PrismUpDown: {
        Up: result?.LeftEyeEntity?.Pup
          ? result?.LeftEyeEntity?.Pup.toFixed(2)
          : "",
        Down:
          result?.LeftEyeEntity?.PDown < 0
            ? (-result?.LeftEyeEntity?.PDown).toFixed(2)
            : "",
      },
      MonoPd: result?.LeftEyeEntity?.MonoPd
        ? result?.LeftEyeEntity?.MonoPd.toFixed(2)
        : "",
      Brand: result?.LeftEyeEntity?.BrandName,
      BaseCurve: result?.LeftEyeEntity?.BaseCurve,
      Diameter: result?.LeftEyeEntity?.Diameter,
      BrandId: result?.LeftEyeEntity?.BrandId,
      MonoVisionType:
        result?.LeftEyeEntity?.MonoVisionType !== null
          ? result?.LeftEyeEntity?.MonoVisionType
          : "",
    },
    description: {
      sourceType: result?.Source,
      expiryDate: result?.ExpirationDate,
      doctorName: result?.DoctorName,
      diagnosisCode: result?.DiagnosisCode,
      employeeName: result?.Employee,
      paperCaptureId: result?.PatientPaperCaptureId,
      createdAtStoreId: result?.CreatedAtStoreId,
      id: result?.Id,
    },
  };
  return values;
};
export const convertToPrescriptionDataAssociatePatientContact = (
  result: any
) => {
  const values = {
    rightEye: {
      Axis: result?.RightEyeEntity?.Axis ? result?.RightEyeEntity?.Axis : "",
      Cylinder:
        result?.RightEyeEntity?.Cylinder !== null
          ? result?.RightEyeEntity?.Cylinder
          : "",
      Sphere:
        result?.RightEyeEntity?.Sphere !== null
          ? result?.RightEyeEntity?.Sphere
          : "",
      Add:
        result?.RightEyeEntity?.Add !== null ||
        result?.RightEyeEntity?.AddPowerText !== null
          ? result?.RightEyeEntity?.Add || result?.RightEyeEntity?.AddPowerText
          : "",
      Brand: result?.RightEyeEntity?.BrandName,
      BaseCurve:
        result?.RightEyeEntity?.BaseCurve !== null
          ? result?.RightEyeEntity?.BaseCurve
          : "",
      Diameter:
        result?.RightEyeEntity?.Diameter !== null
          ? result?.RightEyeEntity?.Diameter
          : "",
      BrandId: result?.RightEyeEntity?.BrandId,
      MonoVisionType:
        result?.RightEyeEntity?.MonoVisionType !== null
          ? result?.RightEyeEntity?.MonoVisionType
          : "",
    },
    leftEye: {
      Axis:
        result?.LeftEyeEntity?.Axis !== null ? result?.LeftEyeEntity?.Axis : "",
      Cylinder:
        result?.LeftEyeEntity?.Cylinder !== null
          ? result?.LeftEyeEntity?.Cylinder
          : "",
      Sphere:
        result?.LeftEyeEntity?.Sphere !== null
          ? result?.LeftEyeEntity?.Sphere
          : "",
      Add:
        result?.LeftEyeEntity?.Add !== null ||
        result?.LeftEyeEntity?.AddPowerText !== null
          ? result?.LeftEyeEntity?.Add || result?.LeftEyeEntity?.AddPowerText
          : "",
      Brand: result?.LeftEyeEntity?.BrandName,
      BaseCurve:
        result?.LeftEyeEntity?.BaseCurve !== null
          ? result?.LeftEyeEntity?.BaseCurve
          : "",
      Diameter:
        result?.LeftEyeEntity?.Diameter !== null
          ? result?.LeftEyeEntity?.Diameter
          : "",
      BrandId:
        result?.LeftEyeEntity?.BrandId !== null
          ? result?.LeftEyeEntity?.BrandId
          : "",
      MonoVisionType:
        result?.LeftEyeEntity?.MonoVisionType !== null
          ? result?.LeftEyeEntity?.MonoVisionType
          : "",
    },
    description: {
      sourceType: result?.Source,
      expiryDate: result?.ExpirationDate,
      doctorName: result?.DoctorName,
      diagnosisCode: result?.DiagnosisCode,
      employeeName: result?.Employee,
    },
  };
  return values;
};

export const convertToPrescriptionDataGuest = (prescriptionData: any) => {
  const values = {
    rightEye: {
      Axis: prescriptionData?.RightAxis
        ? prescriptionData?.RightAxis?.toFixed(0)
        : "",
      Cylinder: prescriptionData?.RightCylinder
        ? prescriptionData?.RightCylinder?.toFixed(2)
        : "",
      Sphere: prescriptionData?.RightSphere
        ? prescriptionData?.RightSphere?.toFixed(2)
        : "",
      Add:
        prescriptionData.RightAdd !== null ||
        prescriptionData.RightAddPowerText !== null
          ? prescriptionData?.RightAdd?.toFixed(2) ||
            prescriptionData.RightAddPowerText
          : "",
      PrismInOut: {
        In: prescriptionData?.RightPin
          ? prescriptionData?.RightPin?.toFixed(2)
          : "",
        Out:
          prescriptionData?.RightPout < 0
            ? (-prescriptionData?.RightPout)?.toFixed(2)
            : "",
      },
      PrismUpDown: {
        Up: prescriptionData?.RightPup
          ? prescriptionData?.RightPup?.toFixed(2)
          : "",
        Down:
          prescriptionData?.RightPDown < 0
            ? (-prescriptionData?.RightPDown)?.toFixed(2)
            : "",
      },
      MonoPd: prescriptionData?.RightMonoPd
        ? prescriptionData?.RightMonoPd?.toFixed(2)
        : "",
      Brand: prescriptionData?.RightBrandName,
      BaseCurve: prescriptionData?.RightBaseCurve,
      Diameter: prescriptionData?.RightDiameter,
      BrandId: prescriptionData?.RightBrandId,
      MonoVisionType:
        prescriptionData?.RightMonoVisionType !== null
          ? prescriptionData?.RightMonoVisionType
          : "",
    },
    leftEye: {
      Axis: prescriptionData?.LeftAxis
        ? prescriptionData?.LeftAxis?.toFixed(0)
        : "",
      Cylinder: prescriptionData?.LeftCylinder
        ? prescriptionData?.LeftCylinder?.toFixed(2)
        : "",
      Sphere: prescriptionData?.LeftSphere
        ? prescriptionData?.LeftSphere?.toFixed(2)
        : "",
      Add:
        prescriptionData.LeftAdd !== null ||
        prescriptionData.LeftAddPowerText !== null
          ? prescriptionData?.LeftAdd?.toFixed(2) ||
            prescriptionData.LeftAddPowerText
          : "",
      PrismInOut: {
        In: prescriptionData?.LeftPin
          ? prescriptionData?.LeftPin?.toFixed(2)
          : "",
        Out:
          prescriptionData?.LeftPout < 0
            ? (-prescriptionData?.LeftPout)?.toFixed(2)
            : "",
      },
      PrismUpDown: {
        Up: prescriptionData?.LeftPup
          ? prescriptionData?.LeftPup?.toFixed(2)
          : "",
        Down:
          prescriptionData?.LeftPDown < 0
            ? (-prescriptionData?.LeftPDown)?.toFixed(2)
            : "",
      },
      MonoPd: prescriptionData?.LeftMonoPd
        ? prescriptionData?.LeftMonoPd?.toFixed(2)
        : "",
      Brand: prescriptionData?.LeftBrandName,
      BaseCurve: prescriptionData?.LeftBaseCurve,
      Diameter: prescriptionData?.LeftDiameter,
      BrandId: prescriptionData?.LeftBrandId,
      MonoVisionType:
        prescriptionData?.LeftMonoVisionType !== null
          ? prescriptionData?.LeftMonoVisionType
          : "",
    },
    description: {
      expiryDate: prescriptionData?.ExpirationDate,
    },
  };
  return values;
};

export const convertPrescriptionDataForCart = (prescriptionData: any) => {
  const values: any = {};
  values.PatientPaperCaptureId = prescriptionData?.PatientPaperCaptureId;
  values.CartPrescriptionPaperCaptureId =
    prescriptionData?.CartPrescriptionPaperCaptureId;
  values.IsSpectacleRx = prescriptionData?.IsSpectacleRx;
  values.ExpirationDate = prescriptionData?.ExpirationDate;
  values.RightSphere = prescriptionData?.RightEyeEntity?.Sphere;
  values.LeftSphere = prescriptionData?.LeftEyeEntity?.Sphere;
  values.RightCylinder = prescriptionData?.RightEyeEntity?.Cylinder;
  values.LeftCylinder = prescriptionData?.LeftEyeEntity?.Cylinder;
  values.RightAxis = prescriptionData?.RightEyeEntity?.Axis;
  values.LeftAxis = prescriptionData?.LeftEyeEntity?.Axis;

  values.LeftBrandId = prescriptionData?.LeftEyeEntity?.BrandId;
  values.LeftDiameter = prescriptionData?.LeftEyeEntity?.Diameter;
  values.LeftBaseCurve = prescriptionData?.LeftEyeEntity?.BaseCurve;

  values.RightAdd = prescriptionData?.RightEyeEntity?.Add;
  values.LeftAdd = prescriptionData?.LeftEyeEntity?.Add;
  values.RightAddPowerText = prescriptionData?.RightEyeEntity?.AddPowerText;
  values.LeftAddPowerText = prescriptionData?.LeftEyeEntity?.AddPowerText;
  values.RightMonoVisionType = prescriptionData?.RightEyeEntity?.MonoVisionType;
  values.LeftMonoVisionType = prescriptionData?.LeftEyeEntity?.MonoVisionType;
  values.RightMonoPd = prescriptionData?.RightEyeEntity?.MonoPd;
  values.LeftMonoPd = prescriptionData?.LeftEyeEntity?.MonoPd;
  values.RightPin = prescriptionData?.RightEyeEntity?.Pin;
  values.LeftPDown = prescriptionData?.LeftEyeEntity?.PDown;
  values.RightPDown = prescriptionData?.RightEyeEntity?.PDown;
  values.LeftPout = prescriptionData?.LeftEyeEntity?.Pout;
  values.RightPout = prescriptionData?.RightEyeEntity?.Pout;
  values.LeftPin = prescriptionData?.LeftEyeEntity?.Pin;
  values.RightPup = prescriptionData?.RightEyeEntity?.Pup;
  values.LeftPup = prescriptionData?.LeftEyeEntity?.Pup;
  values.RightBrandId = prescriptionData?.RightEyeEntity?.BrandId;
  values.RightDiameter = prescriptionData?.RightEyeEntity?.Diameter;
  values.RightBaseCurve = prescriptionData?.RightEyeEntity?.BaseCurve;
  return values;
};

export const convertRxDataForVariantId = (prescriptionData: any) => {
  const values = {
    RightSphere: prescriptionData?.RightEyeEntity?.Sphere || null,
    LeftSphere: prescriptionData?.LeftEyeEntity?.Sphere || null,
    RightCylinder: prescriptionData?.RightEyeEntity?.Cylinder || null,
    LeftCylinder: prescriptionData?.LeftEyeEntity?.Cylinder || null,
    RightAxis: prescriptionData?.RightEyeEntity?.Axis || null,
    LeftAxis: prescriptionData?.LeftEyeEntity?.Axis || null,
    RightAdd:
      prescriptionData?.RightEyeEntity?.Add ||
      prescriptionData?.RightEyeEntity?.AddPowerText ||
      null,
    LeftAdd:
      prescriptionData?.LeftEyeEntity?.Add ||
      prescriptionData?.LeftEyeEntity?.AddPowerText ||
      null,
    RightMonoVisionType:
      prescriptionData?.RightEyeEntity?.MonoVisionType || null,
    LeftMonoVisionType: prescriptionData?.LeftEyeEntity?.MonoVisionType || null,
    RightBrandId: prescriptionData?.RightEyeEntity?.BrandId || null,
    LeftBrandId: prescriptionData?.LeftEyeEntity?.BrandId || null,
    LeftBaseCurve: prescriptionData?.LeftEyeEntity?.BaseCurve || null,
    RightBaseCurve: prescriptionData?.RightEyeEntity?.BaseCurve || null,
    RightDiameter: prescriptionData?.RightEyeEntity?.Diameter || null,
    LeftDiameter: prescriptionData?.LeftEyeEntity?.Diameter || null,
  };
  return values;
};
export const sortRxOptions = (sortRxOptions: (string | number)[]) => {
  return sortRxOptions.sort((a, b) => {
    if (typeof a === "number" && typeof b === "number") {
      return a - b;
    }
    const stringA = String(a);
    const stringB = String(b);
    return stringA.localeCompare(stringB, undefined, { numeric: true });
  });
};

export const convertRxForLocalStorageInGuest = (
  data: UsedRxListItemFromCartDTO
) => {
  return {
    IsSpectacleRx: data.IsSpectacleRx,
    PatientId: null,
    PatientPaperCaptureId: data.PatientPaperCaptureId,
    CreatedAtStoreId: null,
    CartPrescriptionPaperCaptureId: data.CartPrescriptionPaperCaptureId,
    ExpirationDate: data.ExpirationDate,
    RightEyeEntity: {
      Sphere: data.RightSphere,
      Cylinder: data.RightCylinder,
      Axis: data.RightAxis,
      Add: data.RightAdd,
      // NOTE : [IR-2119] - PDown and Pout values are not coming from the api
      // PDown: data.RightPDown, // not getting pdown values from the api
      // Pout: data.rightPOut, // not getting pout values from the api
      MonoPd: data.RightMonoPd,
      Pup: data.RightPup,
      Pin: data.RightPin,
      BrandId: data.RightBrandId,
      BaseCurve: data.RightBaseCurve,
      Diameter: data.RightDiameter,
    },
    LeftEyeEntity: {
      Sphere: data.LeftSphere,
      Cylinder: data.LeftCylinder,
      Axis: data.LeftAxis,
      Add: data.LeftAdd,
      Pup: data.LeftPup,
      Pin: data.LeftPin,
      // NOTE : [IR-2119] - PDown and Pout values are not coming from the api
      // PDown: data.LeftPDown,
      // Pout: data.LeftPOut,
      MonoPd: null,
      BrandId: data.LeftBrandId,
      BaseCurve: data.LeftBaseCurve,
      Diameter: data.LeftDiameter,
    },
  };
};
