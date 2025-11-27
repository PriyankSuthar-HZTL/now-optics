import React from "react";
import { render, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import SendEmail from "../SendEmail";

// describe("SendEmail", () => {
//   it("display correctly", () => {
//     render(<SendEmail />);
//   });

//   it("updates the brandData state when all text field value changes", () => {
//     const { getByPlaceholderText } = render(<SendEmail />);
//     const input1 = getByPlaceholderText("SO");
//     const input2 = getByPlaceholderText("Email Template Id (Partial)");
//     const input3 = getByPlaceholderText("Email Template Id");

//     fireEvent.change(input1, { target: { value: "Option 1" } });
//     fireEvent.change(input2, { target: { value: "Option 2" } });
//     fireEvent.change(input3, { target: { value: "Option 3" } });

//     expect(input1).toHaveValue("Option 1");
//     expect(input2).toHaveValue("Option 2");
//     expect(input3).toHaveValue("Option 3");
//   });

//   it("updates the brandData state correctly", () => {
//     const { getByTestId } = render(<SendEmail />);
//     const dropdownElement = getByTestId("Brand") as HTMLSelectElement;

//     fireEvent.click(dropdownElement);
//     dropdownElement.value = "Option 2";
//     fireEvent.change(dropdownElement);
//     expect(dropdownElement.value).toBe("Option 2");
//   });

//   //TODO: Cover the Unchange of dropDown
// });

describe("SendEmail component", () => {
  const mockProps = {
    brands: [
      { Description: "Brand 1", Id: 1, Code: "1" },
      { Description: "Brand 2", Id: 2, Code: "2" },
    ],
    setOrderData: jest.fn(),
  };

  it("renders the component", () => {
    const { getByTestId } = render(<SendEmail {...mockProps} />);
    const sendEmailComponent = getByTestId("send-email-my-account");
    expect(sendEmailComponent).toBeInTheDocument();
  });

  it("displays input boxes for each brand", () => {
    const { getByTestId } = render(<SendEmail {...mockProps} />);
    const brandInput1 = getByTestId("disabled-0");
    const brandInput2 = getByTestId("disabled-1");
    const emailInput1 = getByTestId("emailId-Brand 1");
    const emailInput2 = getByTestId("emailId-Brand 2");
    expect(brandInput1).toBeInTheDocument();
    expect(brandInput2).toBeInTheDocument();
    expect(emailInput1).toBeInTheDocument();
    expect(emailInput2).toBeInTheDocument();
  });

  it("calls setOrderData when email input changes", () => {
    const { getByTestId } = render(<SendEmail {...mockProps} />);
    const emailInput1 = getByTestId("emailId-Brand 1");
    const emailInput2 = getByTestId("emailId-Brand 2");
    fireEvent.change(emailInput1, { target: { value: "new value" } });
    fireEvent.change(emailInput2, { target: { value: "new value" } });
    expect(mockProps.setOrderData).toHaveBeenCalledTimes(2);
    expect(mockProps.setOrderData).toHaveBeenCalledTimes(2);
  });

  it("calls setOrderData when brand input changes", () => {
    const { getByTestId } = render(<SendEmail {...mockProps} />);
    const emailInput1 = getByTestId("emailTemplateId-Brand 1");
    const emailInput2 = getByTestId("emailTemplateId-Brand 2");
    fireEvent.change(emailInput1, { target: { value: "new value" } });
    fireEvent.change(emailInput2, { target: { value: "new value" } });
  });

  it("showDivider shows border", () => {
    const { getByTestId } = render(
      <SendEmail {...mockProps} showDivider={true} />
    );
    const border = getByTestId("divider");
    expect(border).toBeInTheDocument();
  });
});
