import React from "react";
import '@testing-library/jest-dom'
import { render, screen } from "@testing-library/react";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import UserRoleTabPannel from "../UserRole";

describe("UserRole", () => {
  // test("renders breadcrumb component with correct links", () => {
  //   render(
  //     <SnackBarProvider>
  //       <UserRoleTabPannel />
  //     </SnackBarProvider>
  //   );

  //   // const breadcrumb = screen.getByTestId("breadcrumb");
  //   // expect(breadcrumb).toBeInTheDocument();

  //   const homeLink = screen.getByText("Home");
  //   expect(homeLink).toBeInTheDocument();

  //   const userSetupLink = screen.getByText("User Setup and Permission");
  //   expect(userSetupLink).toBeInTheDocument();
  // });

  test("renders heading text with correct value", () => {
    render(
      <SnackBarProvider>
        <UserRoleTabPannel />
      </SnackBarProvider>
    );

    const headingText = screen.getByTestId("heading-text");
    expect(headingText).toHaveTextContent("User Setup and Permission");
  });

  test("renders user roles table component", () => {
    render(
      <SnackBarProvider>
        <UserRoleTabPannel />
      </SnackBarProvider>
    );

    const userRolesTable = screen.getByTestId("user-roles-table");
    expect(userRolesTable).toBeInTheDocument();
  });
});
