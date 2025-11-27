import { fireEvent, render, screen } from "@testing-library/react";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import DeleteRuleCard from "../DeleteDoctorInformationCard";
import { AddUserTableContentDTO } from "../../../../../../types/userSetup.types";
// TODO: delete error case issue from backend side. i will update this once backend issue resolved.
// jest.mock("delete doctor license", () => ({
//   DeleteDoctorLicenseApi: jest
//     .fn()
//     .mockRejectedValueOnce({
//       data: {
//         Error: {
//           Code: "Setup_User_InvalidDoctorLicenseId",
//           Description: "Please provide valid doctor license id.",
//           Message: "Please provide valid doctor license id.",
//           ResolvingHelpText: "Please provide valid doctor license id.",
//         },
//         Result: null,
//         SuccessMessage: null,
//       },
//     })
//     .mockResolvedValue({
//       data: {
//         Error: null,
//         Result: {
//           ruleId: 61,
//         },
//         SuccessMessage: "Rule Deleted Successfully",
//       },
//     }),
// }));

describe("DeleteCard add", () => {
  const props: {
    id: number | string,
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>,
    getAddUpdateStatus: string,
    getDoctorInformation: AddUserTableContentDTO[]
    setDoctorInformation: React.Dispatch<React.SetStateAction<AddUserTableContentDTO[]>>,
  } = {
    id: 0,
    setModalOpen: jest.fn(),
    getAddUpdateStatus: "add",
    getDoctorInformation: [],
    setDoctorInformation: jest.fn(),
  };
  it("should render correctly", () => {
    render(
      <SnackBarProvider>
        <DeleteRuleCard {...props} />
      </SnackBarProvider>
    );
  });

  it("check cancel button", () => {
    render(
      <SnackBarProvider>
        <DeleteRuleCard {...props} />
      </SnackBarProvider>
    );

    const cancelButton = screen.getByTestId("rule-delete-modal-close-button");

    fireEvent.click(cancelButton);
  });

 
  it("check delete operation success condition", () => {
    render(
      <SnackBarProvider>
        <DeleteRuleCard {...props} />
      </SnackBarProvider>
    );

    const deleteButton = screen.getByTestId("rule-delete-modal-delete-button");

    fireEvent.click(deleteButton);

    
  });
});

describe("DeleteCard update", () => {
  const props: {
    id: number | string,
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>,
    getAddUpdateStatus: string,
    getDoctorInformation: AddUserTableContentDTO[]
    setDoctorInformation: React.Dispatch<React.SetStateAction<AddUserTableContentDTO[]>>,
  } = {
    id: 0,
    setModalOpen: jest.fn(),
    getAddUpdateStatus: "update",
    getDoctorInformation: [],
    setDoctorInformation: jest.fn(),
  };
  it("should render correctly", () => {
    render(
      <SnackBarProvider>
        <DeleteRuleCard {...props} />
      </SnackBarProvider>
    );
  });

  it("check cancel button", () => {
    render(
      <SnackBarProvider>
        <DeleteRuleCard {...props} />
      </SnackBarProvider>
    );

    const cancelButton = screen.getByTestId("rule-delete-modal-close-button");

    fireEvent.click(cancelButton);
  });

  it("check delete button when api fail", () => {
    render(
      <SnackBarProvider>
        <DeleteRuleCard {...props} />
      </SnackBarProvider>
    );

    const deleteButton = screen.getByTestId("rule-delete-modal-delete-button");

    fireEvent.click(deleteButton);
  });

  it("check delete operation success condition", () => {
    render(
      <SnackBarProvider>
        <DeleteRuleCard {...props} />
      </SnackBarProvider>
    );

    const deleteButton = screen.getByTestId("rule-delete-modal-delete-button");

    fireEvent.click(deleteButton);

    
  });
});
