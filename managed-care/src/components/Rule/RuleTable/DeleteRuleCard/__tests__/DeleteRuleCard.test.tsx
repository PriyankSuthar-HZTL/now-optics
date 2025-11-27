import { fireEvent, render, screen } from "@testing-library/react";
import { SnackBarProvider } from "../../../../../contexts/Snackbar/SnackbarContext";
import DeleteRuleCard from "../DeleteRuleCard";
import { DeleteRule } from "../../../../../service/rule.service";

jest.mock("../../../../../service/rule.service", () => ({
  DeleteRule: jest
    .fn()
    .mockRejectedValueOnce({
      data: {
        Error: {
          Description: "Rule Id Not Found",
          Code: "Setup_ManagedCare_RuleIdNotFound",
          Message: "Rule Id Not Found",
          ResolvingHelpText: "Rule Id Not Found",
        },
        Result: null,
        SuccessMessage: null,
      },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: {
          ruleId: 61,
        },
        SuccessMessage: "Rule Deleted Successfully",
      },
    }),
}));

const props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  id: number;
} = {
  setModalOpen: jest.fn(),
  id: 0,
};

describe("DeleteRuleCard", () => {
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

    expect(DeleteRule).toBeCalledTimes(2);
  });
});
