import { actionsBySubmenuMock } from "@/mocks/permission.mock";
import { SubmenuActionsDataDTO } from "@/types/BaseInput.types";
import { PermissionActionTableDTO } from "@/types/Permission.types";
import { fireEvent, render, screen } from "@testing-library/react";
import PermissionActionTable from "../PermissionActionsTable";

const props: PermissionActionTableDTO = {
  data: actionsBySubmenuMock as SubmenuActionsDataDTO[],
  submenuId: 2,
  updatePermission: jest.fn(),
  permissionDisabled: false
};

describe("PermissionActionTable", () => {
  test("render correctly", () => {
    render(<PermissionActionTable {...props} />);
  });

  test("display all the actions data", () => {
    render(<PermissionActionTable {...props} />);

    const actionTableRows = screen.queryAllByTestId("action-table-row");

    expect(actionTableRows.length).toBe(3);
  });
  
  test("should select an action for user role", () => {

    render(<PermissionActionTable {...props} />);

    const checkBoxes: HTMLInputElement[] = screen.getAllByRole('checkbox');

    fireEvent.click(checkBoxes[0]);

    const checkedCheckBoxes: HTMLInputElement[] = screen.getAllByRole('checkbox');

    expect(checkedCheckBoxes[0].checked).toBe(true);

    
  });

});
