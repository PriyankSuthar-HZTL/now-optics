export const updateActionToRole = {
  actionsList: [
    {
      actionId: 7,
      HasPermission: true,
    },
  ],
  roleId: 1,
};

export const menuDataMock = {
  Error: null,
  Result: [
    {
      Id: 1,
      Name: "Setup",
      ParentMenuId: null,
      Description: "Setup",
      HasFullAccess: true,
      HasPartialAccess: false,
      HasNestedChild: true,
      HasPermission: true,
    },
    {
      Id: 5,
      Name: "AdminSetup",
      ParentMenuId: null,
      Description: "AdminSetup",
      HasFullAccess: false,
      HasPartialAccess: true,
      HasNestedChild: true,
      HasPermission: false,
    },
    {
      Id: 7,
      Name: "Inventory",
      ParentMenuId: null,
      Description: "Inventory",
      HasFullAccess: false,
      HasPartialAccess: false,
      HasNestedChild: true,
      HasPermission: false,
    },
  ],
  SuccessMessage: "Menus get successfully for this role id",
};

export const subMenuDataMock = {
  Error: null,
  Result: [
    {
      Id: 2,
      Name: "Order Setup",
      ParentMenuId: 1,
      Description: "Order Setup",
      HasFullAccess: true,
      HasPartialAccess: false,
      HasNestedChild: false,
      HasPermission: true,
    },
    {
      Id: 3,
      Name: "Logs",
      ParentMenuId: 5,
      Description: "Logs",
      HasFullAccess: false,
      HasPartialAccess: true,
      HasNestedChild: true,
      HasPermission: true,
    },
    {
      Id: 4,
      Name: "Patient Setup",
      ParentMenuId: 1,
      Description: "Patient Setup",
      HasFullAccess: false,
      HasPartialAccess: false,
      HasNestedChild: false,
      HasPermission: false,
    },
  ],
  SuccessMessage: "Sub menus by role and menu fetched successfully",
};

export const rolesMock = {
  Error: null,
  Result: [
    {
      Id: 9,
      Code: "CC",
      Description: "Call Center",
    },
    {
      Id: 1,
      Code: "HR",
      Description: "HR",
    },
    {
      Id: 4,
      Code: "MGMT",
      Description: "Management",
    },
    {
      Id: 5,
      Code: "OP",
      Description: "Optometrist",
    },
    {
      Id: 2,
      Code: "Test",
      Description: "Test",
    },
    {
      Id: 8,
      Code: "test-r",
      Description: "rol",
    },
    {
      Id: 3,
      Code: "TR",
      Description: "TR",
    },
    {
      Id: 6,
      Code: "VO",
      Description: "VirtualOptician",
    },
  ],
  SuccessMessage: "Roles get successfully",
};

export const actionsBySubmenuMock = [
    {
      Id: 7,
      Code: "PatientFile_GetPatientCommunicationPreference",
      SubMenuId: 2,
      Description:
        "It will return all communication preference for given type and patient",
      HasPermission: true,
      DependentActions: [],
    },
    {
      Id: 35,
      Code: "PatientFile/GetNote",
      SubMenuId: 2,
      Description: "It will return the patient note.",
      HasPermission: true,
      DependentActions: [
        {
          Id: 31,
          Code: "PatientFile/DeleteNote",
          Description: "It will delete the patient note.",
        },
      ],
    },
    {
      Id: 360,
      Code: "Inventory_SaveCycleCount",
      SubMenuId: 2,
      Description: "Save the Cycle Count for a store",
      HasPermission: true,
      DependentActions: [],
    },
  ]
