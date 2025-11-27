export type RXIOrderDTO = {
  Id: number;
  OrderId: number;
  OrderNumber: string;
  ProcessRxidate: string;
  ProcessedCount: number;
  IsPofHold: boolean;
  IsTraceDataPending: boolean;
  TraceEyeSize: null | any;
  TraceBridge: null | any;
  TraceVerticalLensHeight: null | any;
  TraceEffectiveDiameter: null | any;
  TracePath: null | any;
  SendRxiactualDate: string | null;
  SendRxiapproxDate: string | null;
  LocationName: string | null;
  CurrentOrderStatus: string;
  Remark:string | null;
  CreatedByStoreNumber: string;
};

export type AddNewRXILogPayloadDTO = {
  orderId: number;
};
