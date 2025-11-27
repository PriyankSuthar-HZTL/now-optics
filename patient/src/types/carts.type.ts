export interface CartType {
  BalanceDue: number;
  CartStatus: string;
  ContainsOrdersCreatedByMRS: boolean;
  CreatedOn: string;
  Id: number;
  OrderId: number;
  OrderType: string;
  ShippingMode: string;
  Store: string;
}

export interface DeleteItemFromTableProps {
  deleteModalOpen: boolean;
  setDeleteModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onOk: () => Promise<void>;
}

export interface SaveCartsPayloadType {
  Id: number;
  PatientId: number;
  CreatedForStoreId: number;
  CreatedByStoreId: number;
  OrderCategoryId: number;
  Orders: [
    {
      Id: string;
      OrderTypeId: number;
      ShippingModeId: number;
      LineItems: [
        {
          ProductVariantId: number;
          Quantity: number;
        }
      ];
      Prescription: {
        RightSphere: number;
        LeftSphere: number;
      };
      POF: {
        ManufacturerId: number;
        ProductName: string;
        EyeSize: number;
        FrameTypeId: number;
        Bridge: number;
        VerticalLensHeight: number;
        EffectiveDiameter: number;
        FrameMaterialId: number;
        Temple: number;
        FrameMountId: number;
        Color: string;
        POFImageFileId: number;
        IsHoldPOF: boolean;
      };
    }
  ];
}
