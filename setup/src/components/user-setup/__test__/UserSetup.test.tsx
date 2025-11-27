import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import UserSetup from "../UserSetup";
import { DeleteUser, GetAllUserSetupDataWithGrid } from "../../../service/user.service";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";


jest.mock("../../../service/user.service.ts", () => ({
  GetAllUserSetupDataWithGrid: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: {
          Results: [
            {
              Email: "iris@stantonoptical.com",
              FirstName: "System",
              Id: 1,
              IsAfterSaleDiscountAllowed: true,
              IsLocked: false,
              IsPresaleDiscountAllowed: true,
              LastName: "User",
              MiddleName: null,
              PayrollId: "1",
              UserTypeId: 1,
              UserTypeName: "Admin"
            },
            {
              Email: "iris.admin@stantonoptical.com",
              FirstName: "Admin",
              Id: 2,
              IsAfterSaleDiscountAllowed: true,
              IsLocked: true,
              IsPresaleDiscountAllowed: true,
              LastName: "User",
              MiddleName: null,
              PayrollId: "1",
              UserTypeId: 1,
              UserTypeName: "Admin"
            },
            {
              Email: "irisdoctor@stantonoptical.com",
              FirstName: "Doctor",
              Id: 4,
              IsAfterSaleDiscountAllowed: true,
              IsLocked: false,
              IsPresaleDiscountAllowed: true,
              LastName: "Uncle",
              MiddleName: null,
              PayrollId: "1",
              UserTypeId: 1,
              UserTypeName: "Admin"
            },
            {
              Email: "aysingh@nowoptics.com",
              FirstName: "Ayush",
              Id: 5,
              IsAfterSaleDiscountAllowed: true,
              IsLocked: false,
              IsPresaleDiscountAllowed: true,
              LastName: "User",
              MiddleName: null,
              PayrollId: "1",
              UserTypeId: 1,
              UserTypeName: "Admin"
            },
            {
              Email: "smajhi@nowoptics.com ",
              FirstName: "Sanjib",
              Id: 6,
              IsAfterSaleDiscountAllowed: true,
              IsLocked: false,
              IsPresaleDiscountAllowed: true,
              LastName: "User",
              MiddleName: null,
              PayrollId: "1",
              UserTypeId: 1,
              UserTypeName: "Admin"
            }
          ],
          CurrentPage: 1,
          PageCount: 5,
          PageSize: 10,
          RowCount: 49
        },
        SuccessMessage: "Users get successfully."
      }
    }),
    DeleteUser: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: null,
        SuccessMessage: "User deleted successfully."
      }
    })
}));

describe("User Setup", () => {
  it("render component correctly when api fail", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <UserSetup />
        </SnackBarProvider>
      );
    });
  });

  it("render component correctly when api success", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <UserSetup />
        </SnackBarProvider>
      );
    });

    expect(GetAllUserSetupDataWithGrid).toHaveBeenCalledTimes(2);

    const tableCellFirstName = screen.getAllByTestId("table-cell-first-name")[0];
    expect(tableCellFirstName).toBeInTheDocument();
    expect(tableCellFirstName).toHaveTextContent("System");

    const tableCellLastName = screen.getAllByTestId(
      "table-cell-last-name"
    )[0];
    expect(tableCellLastName).toBeInTheDocument();
    expect(tableCellLastName).toHaveTextContent("User");

    const tableCellEmail = screen.getAllByTestId(
      "table-cell-email"
    )[0];
    expect(tableCellEmail).toBeInTheDocument();
    expect(tableCellEmail).toHaveTextContent("iris@stantonoptical.com");

    const tableCellPayRollId = screen.getAllByTestId(
      "table-cell-pay-roll-id"
    )[0];
    expect(tableCellPayRollId).toBeInTheDocument();
    expect(tableCellPayRollId).toHaveTextContent("1");

    const tableCellUserType = screen.getAllByTestId(
      "table-cell-user-type"
    )[0];
    expect(tableCellUserType).toBeInTheDocument();
    expect(tableCellUserType).toHaveTextContent("Admin");
  });

  it("Add new user modal open", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <UserSetup />
        </SnackBarProvider>
      );
    });

    const openButton = screen.getByTestId("add-new-store-modal-open-button") as HTMLButtonElement;
    fireEvent.click(openButton);
  })

  it("Check Code sort button", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <UserSetup />
        </SnackBarProvider>
      );
    });
    const sortButton = screen.getByTestId(
      "sort-button-FirstName"
    ) as HTMLButtonElement;
    fireEvent.click(sortButton);
    fireEvent.click(sortButton);
  });

  it("Check reload button", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <UserSetup />
        </SnackBarProvider>
      );
    });
    const reloadButton = screen.getByTestId(
      "reload-button"
    ) as HTMLButtonElement;
    fireEvent.click(reloadButton);
  });

  it("Check View deactivated user in user setup table", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <UserSetup />
        </SnackBarProvider>
      );
    });
    const viewDeactivatedUsersCheckBox = screen.getByTestId(
      "view-deactivated-users-checkbox"
    ) as HTMLButtonElement;
    fireEvent.click(viewDeactivatedUsersCheckBox);
    fireEvent.click(viewDeactivatedUsersCheckBox);
  });

  it('Open delete modal', async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <UserSetup />
        </SnackBarProvider>
      );
    });
    const deleteButton = screen.getAllByTestId(
      "delete-button"
    )[0] as HTMLButtonElement;
    act(() => {
      fireEvent.click(deleteButton);
    })
    waitFor(() => {
      const element = screen.getByTestId("delete-modal");
      expect(element).toBeInTheDocument();
      const cancelButton = screen.getByRole("button", { name: /CANCEL/i });
      expect(cancelButton).toBeInTheDocument();
      act(() => {
        fireEvent.click(cancelButton);
      })
      expect(element).not.toBeInTheDocument();
    })
  });

  it('Delete user', async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <UserSetup />
        </SnackBarProvider>
      );
    });
    const deleteButton = screen.getAllByTestId(
      "delete-button"
    )[0] as HTMLButtonElement;
    act(() => {
      fireEvent.click(deleteButton);
    })
    waitFor(() => {
      const element = screen.getByTestId("delete-modal");
      expect(element).toBeInTheDocument();
      const deleteButton = screen.getByRole("button", { name: /DELETE/i });
      expect(deleteButton).toBeInTheDocument();
      act(() => {
        fireEvent.click(deleteButton);
      })
      expect(DeleteUser).toHaveBeenCalledTimes(1);
    })
  });
});
