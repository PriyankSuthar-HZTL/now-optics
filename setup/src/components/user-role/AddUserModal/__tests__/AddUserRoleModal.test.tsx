import React from "react";
import { fireEvent, render } from "@testing-library/react";
import AddUserRoleModal from "../AddUserRoleModal";
import { AddUserRoleProp } from "@/types/Permission.types";
import { RoleDataDTO } from "@/types/BaseInput.types";

const rolesMock = {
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

describe("Add user role", () => {
  const props: AddUserRoleProp = {
    setModalOpen: jest.fn(),
    copyUserRoleModalOpen: true,
    handleEditMenuClose: jest.fn(),
    editUserRoleModalOpen: true,
    allRolesData: rolesMock.Result as RoleDataDTO[],
    roleId: 1,
    roleTitle: "HR",
    roleCode: "",
    setRoleId: jest.fn(),
    setRoleTitle: jest.fn(),
    setRoleCode: jest.fn(),
    setIsRoleUpdated: jest.fn(),
    handleViewPermissionClick: jest.fn(),
  };

  it("renders the component correctly", () => {
    render(<AddUserRoleModal {...props} />);
  });

  it("checks the handle change event", async () => {
    const { getByTestId } = render(<AddUserRoleModal {...props} />);

    const codeInput = (await getByTestId("add-user-code").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(codeInput, { target: { value: "3001" } });
    expect(codeInput.value).toBe("3001");

    const nameInput = (await getByTestId("add-user-role-name").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(nameInput, { target: { value: "manager" } });
    expect(nameInput.value).toBe("manager");

    const submitButton = (await getByTestId(
      "update-user-role-submit-button"
    )) as HTMLButtonElement;

    fireEvent.click(submitButton);
  });

  it("Close modal", async () => {
    const { getByTestId } = render(<AddUserRoleModal {...props} />);

    const closeButton = (await getByTestId(
      "add-user-role-modal-close-button"
    )) as HTMLButtonElement;

    fireEvent.click(closeButton);
  });
});
