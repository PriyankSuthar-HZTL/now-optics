import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
jest.mock("@/service/myAccountProfile.service", () => ({
  getMyAccountPrescriptions: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: {
          Results: [
            {
              IsExpired: true,
              Id: 10,
              Date: "2023-07-11T11:49:54.449505",
              ExpirationDate: "2023-12-11T00:00:00",
              RxType: "Eyeglass Rx",
              SourceType: "Outside Rx",
              CanBeEdited: true,
            },
            {
              IsExpired: false,
              Id: 12,
              Date: "2023-07-11T11:57:58.1039879",
              ExpirationDate: "2023-12-11T00:00:00",
              RxType: "Eyeglass Rx",
              SourceType: "Outside Rx",
              CanBeEdited: false,
            },
            {
              IsExpired: false,
              Id: 13,
              Date: "2023-07-11T11:59:06.7333444",
              ExpirationDate: "2023-12-11T00:00:00",
              RxType: "Eyeglass Rx",
              SourceType: "Outside Rx",
              CanBeEdited: false,
            },
            {
              IsExpired: false,
              Id: 14,
              Date: "2023-07-11T12:44:59.1251512",
              ExpirationDate: "2023-08-11T00:00:00",
              RxType: "Eyeglass Rx",
              SourceType: "Outside Rx",
              CanBeEdited: false,
            },
            {
              IsExpired: false,
              Id: 15,
              Date: "2023-07-11T12:46:15.6756517",
              ExpirationDate: "2023-08-11T00:00:00",
              RxType: "Eyeglass Rx",
              SourceType: "Outside Rx",
              CanBeEdited: false,
            },
          ],
          CurrentPage: 1,
          PageCount: 2,
          PageSize: 5,
          RowCount: 9,
        },
        SuccessMessage: "Rx Data Get Successfully",
      },
    })
  ),
}));
jest.mock("next/router", () => ({
  useRouter() {
    return {
      route: "/",
      pathname: "",
      query: "",
      asPath: "",
      push: jest.fn(),
      events: {
        on: jest.fn(),
        off: jest.fn(),
      },
      beforePopState: jest.fn(() => null),
      prefetch: jest.fn(() => null),
    };
  },
}));
jest.mock("@root/host/src/utils/getSessionData", () => ({
  getDetails: jest.fn(() => Promise.resolve({ authData: { PatientId: "2" } })),
}));

import MyAccountPrescriptionTable from "../MyAccountPrescription";
import { MyAccountProvider } from "@/contexts/MyAccount/MyAccountContext";
describe("testing ", () => {
  it("renders the component correctly", async () => {
    const comp = render(
      <MyAccountProvider>
        <MyAccountPrescriptionTable />
      </MyAccountProvider>
    );
    expect(comp).toMatchSnapshot();
    const addPrecriptionButton = screen.getByTestId("add-new-prescription");
    expect(addPrecriptionButton).toBeInTheDocument();
    fireEvent.click(addPrecriptionButton);
    const sortIcon = screen.getByTestId("sort-icon-Date");
    fireEvent.click(sortIcon);
    fireEvent.click(sortIcon);
    expect(sortIcon).toBeInTheDocument();
    const deleteIcon = screen.getByTestId("edit-icon-10");
    fireEvent.click(deleteIcon);
  });
});
