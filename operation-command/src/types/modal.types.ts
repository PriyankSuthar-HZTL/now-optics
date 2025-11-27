export interface TransferToDTO {
  Description: string;
  DistributionNumber: string;
  Id: number;
}
export interface MasterLookUpDTO {
  Description: string;
  Code: string;
  Id: number;
}

export interface DestinationDataDTO {
  DcDescription: string;
  DcId: number;
  LabDescription: string;
  LabId: number;
}
export interface SelectedDestinationDTO {
  DcId: number;
  LabId: number;
}

export type SelectedOrderDTO = {
  Id: number;
  OrderNumber: string;
  OrderTypeCode: string;
  PatientId: number;
  StoreId: number;
  CurrentOrderStatusCodeId?: number;
  CurrentOrderStatusRemark?: string;
  StatusCode: string;
  StatusName: string | null;
};

export interface StatusUpdateModalDTO {
  handleOpen: () => void;
  handleLoading: (loading: boolean) => void;
  selectedOrder: SelectedOrderDTO | null;
  handleHistory: () => void;
  handleReload: () => void;
  handleShowMsg: (msg: string, err: boolean) => void;
}

export interface StatusHistoryModalDTO {
  handleOpen: () => void;
  handleLoading: (loading: boolean) => void;
  selectedOrder: SelectedOrderDTO | null;
  handleShowMsg: (msg: string, err: boolean) => void;
}

export interface ImageCaptureModalDTO {
  handleOpen: (open: boolean) => void;
  selectedOrder: SelectedOrderDTO;
  handleLoading: (loading: boolean) => void;
  handleClose: () => void;
  handleSetId: (id: string[]) => void;
  handleShowMsg: (msg: string, err: boolean) => void;
  handleOnSuccess: () => void;
}
