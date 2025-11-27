import { render } from "@testing-library/react";
import Address from "..";

describe("Address", () => {
  it("renders Address Component", () => {
    const patientAddressValues = {
      shippingAddress: {
        addressLine1: "",
        addressLine2: "",
        city: "",
        country: "",
        county: "",
        isValid: false,
        isVerified: false,
        state: "",
        zipCode: "",
      },
      billingAddress: {
        addressLine1: "",
        addressLine2: "",
        city: "",
        country: "",
        county: "",
        isValid: false,
        isVerified: false,
        state: "",
        zipCode: "",
      },
    };
    const onUpdateAddress = jest.fn();
    const zipCodeDetails = {};
    const setZipCodeDetails = jest.fn();
    const billShippingAddress = false;
    const setBillShippingAddress = jest.fn();

    render(
      <Address
        defaultValues={patientAddressValues}
        onSubmit={onUpdateAddress}
        zipCodeDetails={zipCodeDetails}
        setZipCodeDetails={setZipCodeDetails}
        billShippingAddress={billShippingAddress}
        setBillShippingAddress={setBillShippingAddress}
      />
    );
  });
});
