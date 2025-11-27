import { TableHeaderOptions } from "@/types/BaseInput.types";

export const UserTypeTableHeader: TableHeaderOptions[] = [
    {
      id: "Code",
      name: "Code",
      isSort: true,
      isFilter: true,
      type: "string",
    },
    {
      id: "Description",
      name: "Description",
      isSort: true,
      isFilter: true,
      type: "string",
    },
    {
      id: "Roles",
      name: "Roles",
      isSort: false,
      isFilter: false,
      type: "string",
    },
    {
      id: "IsCdcuser",
      name: "Is CDC View",
      isSort: true,
      isFilter: true,
      type: "boolean",
    },
    {
      id: "Action",
      name: "Action",
      isSort: false,
      isFilter: false,
      type: "string",
    },
  ];

  export const UserTypeConstants = {
    ARCHIVE_USER_TYPE: 'Are you sure you want to activate this user type?',
    ERROR: {
      CODE: "Please enter user code",
      DESCRIPTION: "Please enter description",
      ROLES: "Please enter roles",
      IS_CDC_USER: "Please select is cdc view",
      INVALID_CODE: "Please enter a valid code",
      UserTypeMaskFieldMappings: "Please enter mask field mapping"
    },
    PLACEHOLDER: {
      CODE: "Enter user code",
      DESCRIPTION: "Enter description",
      ROLES: "Enter roles",
      
    },
  }
  