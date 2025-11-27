import React from "react";
import { render } from "@testing-library/react";
import { UpdateProfilePropsDTO } from "@/types/MyAccount.types";
import { UpdateProfileConfirmation } from "../UpdateConfirmationModal";
describe("testing ", () => {
  const props: UpdateProfilePropsDTO = {
    setProfileUpdateModal: jest.fn(),
    profileUpdateModal: true,
  };

  it("renders the component correctly", () => {
    render(<UpdateProfileConfirmation props={props} />);
  });
});
