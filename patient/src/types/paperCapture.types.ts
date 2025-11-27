export interface PapercaptureDetailsType {
  BlobFile: {
    ContentType: string;
    EnableRangeProcessing: boolean;
    EntityTag?: string;
    FileContents: string;
    FileDownloadName: string;
    LastModified?: string;
  };
  Category: string;
  CategoryId: number;
  Id: number;
  Remark: string;
  SubCategory: string;
  SubCategoryId: number;
}

export interface UpdatePaperCapturePayloadType {
  Id: number;
  SubCategory: number;
  Remark: string;
}

export interface UpdatePaperCaptureType {
  category: number;
  subCategory: number;
  remark: string;
}
export interface PaperCaptureUploadModalFormDTO {
  category: {
    value: string | number;
    error: boolean;
    errorMessage: string;
  };
  subCategory: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  remark: {
    value: string;
    error: boolean;
    errorMessage?: string;
  };
}

export interface PaperCaptureFormDTO {
  category: number;
  subCategory: number;
  remark: string;
}

export interface ImageCaptureModalDTO {
  imageFile: File | null;
  setImageFile?: React.Dispatch<React.SetStateAction<File | null>>;
  handleOpen: (open: boolean) => void;
  handleClose: () => void;
  cameraStarted: boolean;
  setCameraStarted: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface PaperCaptureModalDTO {
  patientId: string;
  setModalOpen: React.Dispatch<React.SetStateAction<{ id: null | string }>>;
  id: number;
  isEditible: boolean;
  setIsEditible: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
  getPapers?: () => Promise<void>;
  editShow: boolean;
  category: string;
  subCategory: string;
  isOCC?: boolean;
}
