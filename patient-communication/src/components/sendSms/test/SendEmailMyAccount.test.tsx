import React from "react";
import { render, fireEvent } from "@testing-library/react";
import SendEmailMyAccount from "../SendEmailMyAccount";
import { SendEmailMyAccountProps } from "@/types/patientCommunication.types";
import "@testing-library/jest-dom/extend-expect";

describe("SendEmailMyAccount", () => {
  const initialState: SendEmailMyAccountProps = {
    brands: [{ Description: "One", Id: 1, Code: "FE" }],
    setMyAccount: jest.fn(),
    setScheduling: jest.fn(),
  };
  test("Renders correctly", () => {
    <SendEmailMyAccount {...initialState} />;
  });
  test("displays input boxes for each brand", () => {
    const { getByTestId } = render(<SendEmailMyAccount {...initialState} />);
    const brandInput1 = getByTestId("disabled-0");
    const emailInput1 = getByTestId("emailId-0");
    expect(brandInput1).toBeInTheDocument();
    expect(emailInput1).toBeInTheDocument();
  });
  test("updates the brandData state when all text field value changes", () => {
    const { getByTestId } = render(<SendEmailMyAccount {...initialState} />);
    const emailInput1 = getByTestId("emailId-0");
    fireEvent.change(emailInput1, { target: { value: "new value" } });
    expect(emailInput1).toHaveValue("new value");
    expect(initialState.setMyAccount).toHaveBeenCalledTimes(1);
  });
  test("show the divider when showDivider is true", () => {
    const { getByTestId } = render(
      <SendEmailMyAccount {...initialState} showDivider={true} />
    );
    const divider = getByTestId("divider");
    expect(divider).toBeInTheDocument();
  });
});
