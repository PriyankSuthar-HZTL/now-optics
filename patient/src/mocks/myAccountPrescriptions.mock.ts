import { MyAccountPrescriptionType } from "@/types/MyAccount.types";

export const MyAccountPrescriptions: Array<MyAccountPrescriptionType> = [
  {
    IsExpired: true,
    Id: 10,
    Date: "2023-07-11T11:49:54.449505",
    ExpirationDate: "2023-12-11T00:00:00",
    RxType: "Eyeglass Rx",
    SourceType: "Outside Rx",
    CanBeEdited: true,
    PatientPaperCaptureId: 1,
    IsSpectacleRx: true,
  },
  {
    IsExpired: false,
    Id: 12,
    Date: "2023-07-11T11:57:58.1039879",
    ExpirationDate: "2023-12-11T00:00:00",
    RxType: "Eyeglass Rx",
    SourceType: "Outside Rx",
    CanBeEdited: false,
    PatientPaperCaptureId: 1,
    IsSpectacleRx: true,
  },
  {
    IsExpired: false,
    Id: 13,
    Date: "2023-07-11T11:59:06.7333444",
    ExpirationDate: "2023-12-11T00:00:00",
    RxType: "Eyeglass Rx",
    SourceType: "Outside Rx",
    CanBeEdited: false,
    PatientPaperCaptureId: 1,
    IsSpectacleRx: true,
  },
];
