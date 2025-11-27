import { actionsBySubmenuMock, subMenuDataMock } from "@/mocks/permission.mock";
import { GetAllActionsByRoleAndSubMenu } from "@/service/setup.service";
import React from "react";
import PermissionChildTable from "../PermissionChildTable";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { PermissionChildTableDTO } from "@/types/Permission.types";
import { SubmenuDataDTO } from "@/types/BaseInput.types";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";

const props: PermissionChildTableDTO = {
  data: subMenuDataMock.Result as SubmenuDataDTO[],
  roleId: 2,
  menuId: 23,
  updatePermission: jest.fn(),
  permissionDisabled: false
};

jest.mock("../../../../../service/setup.service", () => ({
  GetAllActionsByRoleAndSubMenu: jest.fn(),
}));

describe("PermissionChildTable", () => {
  test("render correctly", async () => {
    render(<PermissionChildTable {...props} />);
  });

  test("should display all submenu data", async () => {
    render(<PermissionChildTable {...props} />);

    const subMenuRows = screen.getAllByTestId("submenu-table-row");
    expect(subMenuRows.length).toBe(3);
  });

  test("should expand and display submenu action data", async () => {
    (GetAllActionsByRoleAndSubMenu as jest.Mock).mockResolvedValue({
      data: { Result: actionsBySubmenuMock },
    });
    render(<PermissionChildTable {...props} />);
    const expanButtons = await screen.findAllByTestId("expand-menu-btn");
    fireEvent.click(expanButtons[0]);

    await waitFor(() => {
      expect(GetAllActionsByRoleAndSubMenu).toHaveBeenCalled();
    });
  });

  test("should expand and display submenu child data", async () => {
    (GetAllActionsByRoleAndSubMenu as jest.Mock).mockResolvedValue({
      data: { Result: actionsBySubmenuMock },
    });
    render(<PermissionChildTable {...props} />);
    const expanButtons = await screen.findAllByTestId("expand-menu-btn");
    fireEvent.click(expanButtons[1]);

    await waitFor(() => {
      expect(GetAllActionsByRoleAndSubMenu).toHaveBeenCalled();
    });
  });

  test("failed display submenu action data", async () => {
    (GetAllActionsByRoleAndSubMenu as jest.Mock).mockRejectedValue({});
    render(
      <SnackBarProvider>
        <PermissionChildTable {...props} />
      </SnackBarProvider>
    );
    const expanButtons = await screen.findAllByTestId("expand-menu-btn");
    fireEvent.click(expanButtons[0]);

    await waitFor(() => {
      expect(GetAllActionsByRoleAndSubMenu).toHaveBeenCalled();
    });
  });

  test("Should select all submenu actions", async () => {
    render(
      <SnackBarProvider>
        <PermissionChildTable {...props} />
      </SnackBarProvider>
    );
    const checkBoxes = await screen.queryAllByRole("checkbox");
    fireEvent.click(checkBoxes[0]);

    await waitFor(() => {
      const checkedCheckBoxes: HTMLInputElement[] =
        screen.queryAllByRole("checkbox");
      expect(checkedCheckBoxes[0].checked).toBeFalsy();
    });
  });
});
