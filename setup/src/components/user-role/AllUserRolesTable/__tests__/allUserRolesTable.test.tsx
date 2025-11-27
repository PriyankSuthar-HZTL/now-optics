import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import AllUserRolesTable from "../AllUserRolesTable";
import { GetAllRolesGrid } from "../../../../service/setup.service";
import { rolesDataMock } from "@/mocks/roles.mock";
import { act } from "react-dom/test-utils";

jest.mock("../../../../service/setup.service", () => ({
  GetAllRolesGrid: jest.fn(),
}));

(GetAllRolesGrid as jest.Mock).mockResolvedValue({
  data: {
    Result: {
      Results: rolesDataMock.Result,
      RowCount: 1,
    }
  },
});

describe("AllUserRolesTable", () => {
  test("renders the component correctly", async () => {
    await act(() => render(<AllUserRolesTable />));
  });

  test("Add user role modal open", async () => {
    await act(() => render(<AllUserRolesTable />));

    const openAddUserRoleButton = screen.queryByTestId(
      "add-user-role-modal-open-button"
    );

    fireEvent.click(openAddUserRoleButton!);
  });

  // TODO
  test("Should sort user role table", async () => {
    await act(() => render(<AllUserRolesTable />));
    const sortBtn = screen.queryAllByTestId('sort-click');
    fireEvent.click(sortBtn[0]);
    expect(GetAllRolesGrid).toHaveBeenCalled();
  });

});
