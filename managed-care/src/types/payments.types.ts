export interface PaymentDataDTO {
  claim: string;
  order: string;
  retailPrice: number;
  taxAmount: number;
  contractualAdj: number;
  secondaryDiscount: number;
  patientCopay: number;
  insurancePayment: number;
  writeOff: number;
  refund: number;
  insuranceBalance: number;
  insuranceBilled: number;
  action: boolean;
}

export interface paymentsTableHeaderDTO {
  label: string;
  sorting: boolean;
}
