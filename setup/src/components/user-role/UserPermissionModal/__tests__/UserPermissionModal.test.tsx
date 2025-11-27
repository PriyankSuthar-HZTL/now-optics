import React from "react";
import { fireEvent, render } from "@testing-library/react";

import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import { rolesDataMock } from "@/mocks/roles.mock";
import UserPermissionModal from "../UserPermissionModal";
import { UserPermissionModalProp } from "@/types/Permission.types";
import { RoleDataDTO } from "@/types/BaseInput.types";


const props: UserPermissionModalProp = {
  setModalOpen: jest.fn(),
  permissionModalMode: true,
  setPermissionModalMode: jest.fn(),
  allRolesData: rolesDataMock.Result as RoleDataDTO[] ,
  roleId: 1,
  roleTitle: "HR",
};

describe("UserPermissionModal", () => {
  it("renders the component correctly", () => {
    render(<SnackBarProvider>
      <UserPermissionModal {...props} />
      </SnackBarProvider>
    );
  });
  it("Close modal", async () => {
    const { getByTestId } = render(<SnackBarProvider><UserPermissionModal {...props} /></SnackBarProvider>);

    const closeButton = (await getByTestId(
      "add-permission-modal-close-button"
    )) as HTMLButtonElement;

    fireEvent.click(closeButton);
  });
});
