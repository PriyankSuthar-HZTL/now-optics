import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import PermissionTable from "../PermissionTable";
import { PermissionTableDTO } from "@/types/Permission.types";
import { rolesDataMock } from "@/mocks/roles.mock";
import { RoleDataDTO } from "@/types/BaseInput.types";
import { menuDataMock, subMenuDataMock } from "@/mocks/permission.mock";
import {
  GetAllMenusByRole,
  GetSubMenusByMenuAndRole,
  UpdatePermission,
} from "@/service/setup.service";
import { act } from "react-dom/test-utils";
import "@testing-library/jest-dom";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";

const props: PermissionTableDTO = {
  handleClose: jest.fn(),
  permissionModalMode: 'EDIT',
  roleId: 88,
  allRolesData: rolesDataMock.Result as RoleDataDTO[],
  permissionDisabled: false,
  handleEdit: jest.fn()
};

jest.mock("../../../../service/setup.service", () => ({
  GetAllMenusByRole: jest.fn(),
  GetSubMenusByMenuAndRole: jest.fn(),
  UpdatePermission: jest.fn(),
}));

describe("PermissionTable", () => {
  test("Should render correctly", async () => {
    (GetAllMenusByRole as jest.Mock).mockResolvedValue({ data: menuDataMock });
    await act(async () => render(<PermissionTable {...props} />));
  });

  test("should display add permission button based on modal type", async () => {
    (GetAllMenusByRole as jest.Mock).mockResolvedValue({ data: menuDataMock });
    await act(async () =>
      render(<PermissionTable {...props}  />)
    );
    const addButton = screen.getByTestId("permission-setup-update-button");
    expect(addButton).toBeInTheDocument();
  });

  test("Should display all the permission menu data in the table", async () => {
    (GetAllMenusByRole as jest.Mock).mockResolvedValue({ data: menuDataMock });
    await act(async () => render(<PermissionTable {...props} />));
    const permissionTableRow = await screen.queryAllByTestId("permission-row");
    expect(permissionTableRow.length).toBe(3);
    expect(GetAllMenusByRole).toHaveBeenCalled();
  });

  test("Failed to display all the permission menu data in the table", async () => {
    (GetAllMenusByRole as jest.Mock).mockRejectedValue({});
    await act(async () =>
      render(
        <SnackBarProvider>
          <PermissionTable {...props} />
        </SnackBarProvider>
      )
    );
    const permissionTableRow = await screen.queryAllByTestId("permission-row");
    expect(permissionTableRow.length).toBe(0);
    expect(GetAllMenusByRole).toHaveBeenCalled();
  });

  test("Should expand the menu and display submenu", async () => {
    (GetAllMenusByRole as jest.Mock).mockResolvedValue({ data: menuDataMock });
    (GetSubMenusByMenuAndRole as jest.Mock).mockResolvedValue({
      data: subMenuDataMock,
    });
    await act(async () =>
      render(
        <SnackBarProvider>
          <PermissionTable {...props} />
        </SnackBarProvider>
      )
    );

    const expanButtons = await screen.findAllByTestId("expand-menu-btn");
    fireEvent.click(expanButtons[0]);
    expect(GetSubMenusByMenuAndRole).toHaveBeenCalled();
  });

  test("Failed to get all submenu data", async () => {
    (GetAllMenusByRole as jest.Mock).mockResolvedValue({ data: menuDataMock });
    (GetSubMenusByMenuAndRole as jest.Mock).mockRejectedValue({});
    await act(async () =>
      render(
        <SnackBarProvider>
          <PermissionTable {...props} />
        </SnackBarProvider>
      )
    );

    const expanButtons = await screen.findAllByTestId("expand-menu-btn");
    fireEvent.click(expanButtons[0]);
    expect(GetSubMenusByMenuAndRole).toHaveBeenCalled();
  });

  test("select all permission for a role", async () => {
    (GetAllMenusByRole as jest.Mock).mockResolvedValue({ data: menuDataMock });
    (GetSubMenusByMenuAndRole as jest.Mock).mockResolvedValue({
      data: subMenuDataMock,
    });
    await act(async () =>
      render(
        <SnackBarProvider>
          <PermissionTable {...props} />
        </SnackBarProvider>
      )
    );

    const checkBoxes = await screen.queryAllByRole("checkbox");
    fireEvent.click(checkBoxes[0]);

    await waitFor(() => {
      const checkedCheckBoxes: HTMLInputElement[] =
        screen.queryAllByRole("checkbox");
      expect(checkedCheckBoxes[0].checked).toBeFalsy();
    });
  });

  test("Should update permission data", async () => {
    (GetAllMenusByRole as jest.Mock).mockResolvedValue({ data: menuDataMock });
    (UpdatePermission as jest.Mock).mockResolvedValue({ data: {} });
    (GetSubMenusByMenuAndRole as jest.Mock).mockResolvedValue({
      data: subMenuDataMock,
    });
    await act(async () =>
      render(
        <SnackBarProvider>
          <PermissionTable {...props} />
        </SnackBarProvider>
      )
    );
    const addButton = screen.getByTestId("permission-setup-update-button");
    const expanButtons = await screen.findAllByTestId("expand-menu-btn");
    fireEvent.click(expanButtons[0]);
    waitFor(() => {
      fireEvent.click(addButton);
      expect(UpdatePermission).toHaveBeenCalled();
    });
  });
  test("Failed to update permission data", async () => {
    (UpdatePermission as jest.Mock).mockRejectedValue({ data: {} });
    await act(async () =>
      render(
        <SnackBarProvider>
          <PermissionTable {...props} />
        </SnackBarProvider>
      )
    );
    const addButton = screen.getByTestId("permission-setup-update-button");
    waitFor(() => {
      fireEvent.click(addButton);
      expect(UpdatePermission).toHaveBeenCalled();
    });
  });
});
