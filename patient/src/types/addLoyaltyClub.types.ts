export interface AddLoyaltyClubModalPropsTypes {
  isVisible: boolean;
  toggle: () => void;
  patientId: string;
  canAddLoyaltyClub?: boolean;
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface LoyaltyListDataType {
  Code: string;
  Description: string;
  FinalPrice: number;
  MasterProductId: number;
  ProductVariantId: number;
  RetailPrice: number;
  VariantNumber: string;
  LoyaltyAttachType: string;
}

export interface LoyaltyClubOrderGroupDataType {
  CancellationStatus: string;
  DispenseStatus: string;
  Id: number;
  IsContainsInsuredOrder: boolean;
  IsPaymentDue: boolean;
  OrderGroupId: number;
  OrderStatus: string;
  OrderType: [];
  PaidAmount: number;
  Payment: string;
  ProcessedDate: string;
  RefundAmount: number;
  StoreId: number;
  StoreNumber: string;
  TotalAmount: number;
  MaxRetailPrice: number;
  OrderId: number;
  OrderNumber: string;
}

export interface LoyaltyClubOrderDataType {
  Id: number;
  IsPaymentDue: boolean;
  LensOrderId: number;
  MaxRetailPrice: number;
  OrderGroupId: number;
  OrderNumber: string;
  OrderType: string;
  ProcessedDate: string;
  StoreId: number;
  StoreNumber: string;
  TotalAmount: number;
  OrderId: number;
}
