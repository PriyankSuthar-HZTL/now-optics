import {
  MenuDataDTO,
  SubmenuActionsDataDTO,
  SubmenuDataDTO,
  TableBodyOptions,
} from "@/types/BaseInput.types";

export const UserSetupTableBody: TableBodyOptions[] = [
  { id: 1, userRole: "Store Manager", code: 3001 },
];

export const MenuDataBody: MenuDataDTO[] = [
  {
    Id: 1,
    Name: "Setup",
    ParentMenuId: null,
    Description: "Setup",
    HasFullAccess: false,
    HasPartialAccess: true,
    HasNestedChild: true,
    HasPermission: false,
  },
];

export const submenuData: SubmenuDataDTO[] = [
  {
    Id: 2,
    Name: "Order Setup",
    ParentMenuId: 1,
    Description: "Order Setup",
    HasFullAccess: false,
    HasPartialAccess: false,
    HasNestedChild: false,
    HasPermission: false,
  },
  {
    Id: 3,
    Name: "Logs",
    ParentMenuId: 1,
    Description: "Logs",
    HasFullAccess: false,
    HasPartialAccess: false,
    HasNestedChild: false,
    HasPermission: false,
  },
  {
    Id: 4,
    Name: "Patient Setup",
    ParentMenuId: 1,
    Description: "Patient Setup",
    HasFullAccess: false,
    HasPartialAccess: false,
    HasNestedChild: true,
    HasPermission: false,
  },
];

export const submenuActionsData: SubmenuActionsDataDTO[] = [
  {
    Id: 35,
    Code: "PatientFile/GetNote",
    SubMenuId: 1,
    Route: "Note/{patientNoteId}",
    Description: "It will return the patient note.",
    HasPermission: false,
    DependentActions: [
      {
        Id: 31,
        Code: "PatientFile/DeleteNote",
        Route: "Note/{patientNoteId}",
        Description: "It will delete the patient note.",
      },
    ],
  },
  {
    Id: 7,
    Code: "PatientFile_GetPatientCommunicationPreference",
    SubMenuId: 4,
    Route: "Patient/{patientId}/CommunicationPerformance/{typeId}",
    Description:
      "It will return all communication preference for given type and patient",
    HasPermission: false,
    DependentActions: [],
  },
];
