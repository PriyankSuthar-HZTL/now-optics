import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import PatientFile from "../PatientFile";
import { SnackBarProvider } from "../../../../contexts/Snackbar/SnackbarContext";

jest.mock("../../../../../../host/src/service/search.service.ts", () => ({
  GetAdvancedSearchData: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            Id: 2,
            FirstName: "Johnx",
            LastName: "Doe",
            Email: "kkadu@nowoptics.com",
            PhoneNumber: {
              IsdCode: "+91",
              PhoneNumber: "9999999999",
            },
            Dob: "2008-09-12T00:00:00",
          },
        ],
        SuccessMessage: "Data Found",
      },
    }),
}));

describe("Patient File ", () => {
  const props: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    patientId: string;
  } = {
    setModalOpen: jest.fn(),
    patientId: "2",
  };

  it("patient file render correctly when api fail", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <PatientFile {...props} />
        </SnackBarProvider>
      )
    );
  });

  it("patient file render correctly", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <PatientFile {...props} />
        </SnackBarProvider>
      )
    );
  });

  it("check close button", async () => {
    await waitFor(() =>
      render(
        <SnackBarProvider>
          <PatientFile {...props} />
        </SnackBarProvider>
      )
    );

    const closeButton = screen.getByTestId("close-button");
    fireEvent.click(closeButton);
  });
});
