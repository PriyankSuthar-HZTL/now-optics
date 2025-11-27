import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import AddressForm from "../addressForm/AddressForm";
import "@testing-library/jest-dom/extend-expect";
import { USER_TYPE as userTypeConstants } from "@root/host/src/constants/common.constants";

describe("AddressForm", () => {
  it("should render the form fields correctly", () => {
    render(<AddressForm userType="customer" shipTo="toAddress" />);

    expect(screen.getByPlaceholderText("Name")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Date of birth")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Address line 1")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Address line 2")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Number")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Apartment number")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Zipcode")).toBeInTheDocument();
  });

  it("should handle input changes correctly", () => {
    render(<AddressForm userType="customer" shipTo="toAddress" />);

    const nameInput = screen.getByPlaceholderText("Name") as HTMLInputElement;
    const dobInput = screen.getByPlaceholderText(
      "Date of birth"
    ) as HTMLInputElement;
    const address1 = screen.getByPlaceholderText(
      "Address line 1"
    ) as HTMLInputElement;
    const address2 = screen.getByPlaceholderText(
      "Address line 2"
    ) as HTMLInputElement;
    const number = screen.getByPlaceholderText("Number") as HTMLInputElement;
    const apartment = screen.getByPlaceholderText(
      "Apartment number"
    ) as HTMLInputElement;
    const email = screen.getByPlaceholderText("Email") as HTMLInputElement;
    const zip = screen.getByPlaceholderText("Zipcode") as HTMLInputElement;

    fireEvent.change(nameInput, { target: { value: "John Doe" } });
    fireEvent.change(dobInput, { target: { value: "1990-01-01" } });
    fireEvent.change(address1, { target: { value: "abc" } });
    fireEvent.change(address2, { target: { value: "def" } });
    fireEvent.change(number, { target: { value: "123456" } });
    fireEvent.change(apartment, { target: { value: "apartment" } });
    fireEvent.change(email, { target: { value: "one@gmail.com" } });
    fireEvent.change(zip, { target: { value: "110011" } });

    expect(nameInput.value).toBe("John Doe");
    expect(dobInput.value).toBe("1990-01-01");
    expect(address1.value).toBe("abc");
    expect(address2.value).toBe("def");
    expect(number.value).toBe("123456");
    expect(apartment.value).toBe("apartment");
    expect(email.value).toBe("one@gmail.com");
    expect(zip.value).toBe("110011");
  });

  it("should handle gender selection correctly", () => {
    render(<AddressForm userType="customer" shipTo="toAddress" />);

    const maleRadioButton = screen.getByAltText("radio-button-female");
    const femaleRadioButton = screen.getByAltText("radio-button-female");

    fireEvent.click(maleRadioButton);
    fireEvent.click(femaleRadioButton);
  });

  it("should toggle billing address correctly", () => {
    render(
      <AddressForm userType={userTypeConstants.PATIENT} shipTo="toAddress" />
    );

    const checkbox = screen.getByAltText("open-billing-address-checkbox");

    fireEvent.click(checkbox);

    const billingAddressInputs = screen.getByTestId(
      "billing-address-container"
    );

    expect(billingAddressInputs).toBeInTheDocument();
    fireEvent.click(checkbox);
  });

  it("should render associate view with top toggle option", () => {
    render(
      <AddressForm userType={userTypeConstants.ASSOCIATE} shipTo="toAddress" />
    );
    expect(screen.getByTestId("associate-address-toggle")).toBeInTheDocument();
  });
});
