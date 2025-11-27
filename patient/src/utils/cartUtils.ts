import { addToCartInitialPayload } from "@root/host/src/constants/order-common.constant";

const orderTypeCode = {
  EXAM: {
    id: 1,
    description: "Exam",
    code: "EX",
  },
  SPECTACLE: {
    id: 2,
    description: "Spectacle",
    code: "SP",
  },
  CONTACT: {
    id: 3,
    description: "Contact Lens",
    code: "CL",
  },
  OTC: {
    id: 4,
    description: "OTC",
    code: "OC",
  },
  LOYALTY_CLUB: {
    id: 5,
    description: "Loyalty Club",
    code: "LC",
  },
};

export const modifyAddToCartData = async (
  productData: any | null,
  productDataId: string,
  prescriptionData: any,
  patientId?: string,
  selectedVarient?: any,
  orderTyepId?: number,
  userLensMaterialSelection?: any,
  selectedPrescriptionId?: number,
  pofData?: any
) => {
  let data: any = JSON.parse(JSON.stringify(addToCartInitialPayload));

  data.PatientId = patientId;

  const selectedStoreData = localStorage.getItem("selectedStore");

  if (selectedStoreData) {
    const selectedStore = JSON.parse(selectedStoreData);

    data.CreatedForStoreId = selectedStore.Id;
    data.CreatedByStoreId = selectedStore.Id;
  }

  data.OrderCategoryId = 143;

  data.Orders[0].OrderTypeId = orderTyepId || orderTypeCode.SPECTACLE.id;

  data.Orders[0].LineItems = [];
  let lineItem: any = {};

  (lineItem.ProductVariantId = productData?.VariantNumber
    ? productData?.VariantNumber
    : pofData?.ProductVariantId),
    (lineItem.MasterProductId = productData?.MasterProductId
      ? productData?.MasterProductId
      : pofData?.MasterProductId),
    (lineItem.Quantity = 1);
  data.Orders[0].LineItems.push(lineItem);

  if (
    orderTyepId !== orderTypeCode.OTC.id &&
    prescriptionData &&
    !selectedPrescriptionId
  ) {
    data.Orders[0].Prescription.RightSphere =
      prescriptionData?.RightEyeEntity?.Sphere;
    data.Orders[0].Prescription.LeftSphere =
      prescriptionData?.LeftEyeEntity?.Sphere;
    data.Orders[0].Prescription.RightCylinder =
      prescriptionData?.RightEyeEntity?.Cylinder;
    data.Orders[0].Prescription.LeftCylinder =
      prescriptionData?.LeftEyeEntity?.Cylinder;
    data.Orders[0].Prescription.RightAxis =
      prescriptionData?.RightEyeEntity?.Axis;
    data.Orders[0].Prescription.LeftAxis =
      prescriptionData?.LeftEyeEntity?.Axis;
    data.Orders[0].Prescription.RightAdd =
      prescriptionData?.RightEyeEntity?.Add;
    data.Orders[0].Prescription.LeftAdd = prescriptionData?.LeftEyeEntity?.Add;
    data.Orders[0].Prescription.RightMonoPd =
      prescriptionData?.RightEyeEntity?.MonoPd;
    data.Orders[0].Prescription.LeftMonoPd =
      prescriptionData?.LeftEyeEntity?.MonoPd;
    data.Orders[0].Prescription.RightPin =
      prescriptionData?.RightEyeEntity?.PrismInOut;
    data.Orders[0].Prescription.LeftPin =
      prescriptionData?.LeftEyeEntity?.PrismInOut;
    data.Orders[0].Prescription.RightPup =
      prescriptionData?.RightEyeEntity?.PrismUpDown;
    data.Orders[0].Prescription.LeftPup =
      prescriptionData?.LeftEyeEntity?.PrismUpDown;
  } else if (selectedPrescriptionId) {
    data.Orders[0].Prescription.PrescriptionId = selectedPrescriptionId;
  } else {
    data.Orders[0].Prescription = null;
  }

  data.Orders[0].Pof.Id = pofData.Id;
  return data;
};
