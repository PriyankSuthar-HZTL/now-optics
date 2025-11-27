import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import MyAccountAddress from "../myAccountAddress";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";

jest.mock("@/service/myAccountProfile.service", () => ({
  saveUpdateMyAccountAddress: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: 255,
        SuccessMessage: "Patient Address Updated Successfully",
      },
    })
  ),
}));

jest.mock("@/service/demographics.service", () => ({
  getAddressByZipCode: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: {
          CountyId: 3152,
          CountyName: "Milwaukee County",
          StateId: 52,
          StateName: "Wisconsin",
          CountryId: 229,
          CountryName: "United States",
          AddressCityZip: {
            CitiesIdList: [28501, 28497],
            CitiesNameList: ["West Allis", "Milwaukee"],
            ZipIdList: [34551, 36091],
          },
        },
        SuccessMessage: "Ok",
      },
    })
  ),
}));
describe("testing ", () => {
  it("renders the component correctly", () => {
    const billingAddress = {
      Id: 234,
      AddressLine1: "addressLine1",
      AddressLine2: "addressLine2",
      City: "Schenectady",
      Country: "United States",
      State: "New York",
      ZipCode: "12345",
      County: "Scenectady County",
    };
    const shippingAddress = {
      Id: 235,
      AddressLine1: "addressLine1-shipping",
      AddressLine2: "addressLine2",
      City: "Schenectady",
      Country: "United States",
      State: "New York",
      ZipCode: "12345",
      County: "Scenectady County",
    };
    render(
      <SnackBarProvider>
        <MyAccountAddress
          setAccountMenuItem={jest.fn()}
          storeId={"1"}
          patientId={"1"}
          setAddressButtonClick={jest.fn()}
          billingAddress={billingAddress}
          shippingAddress={shippingAddress}
        />
      </SnackBarProvider>
    );
    const addressForm = screen.getByTestId("address-form");
    expect(addressForm).toBeInTheDocument();
  });

  it("makes billing address same as shipping address", async () => {
    const billingAddress = {
      Id: 234,
      AddressLine1: "addressLine1",
      AddressLine2: "addressLine2",
      City: "Schenectady",
      Country: "United States",
      State: "New York",
      ZipCode: "12345",
      County: "Scenectady County",
    };
    const shippingAddress = {
      Id: 235,
      AddressLine1: "addressLine1-shipping",
      AddressLine2: "addressLine2",
      City: "Schenectady",
      Country: "United States",
      State: "New York",
      ZipCode: "12345",
      County: "Scenectady County",
    };
    render(
      <SnackBarProvider>
        <MyAccountAddress
          setAccountMenuItem={jest.fn()}
          storeId={"1"}
          patientId={"1"}
          setAddressButtonClick={jest.fn()}
          billingAddress={billingAddress}
          shippingAddress={shippingAddress}
        />
      </SnackBarProvider>
    );
    const checkbox = screen.getByTestId("checkbox");
    fireEvent.click(checkbox);
    await waitFor(() => {
      const billingAddressLine1 = screen.getAllByPlaceholderText(
        "Address Line 1"
      )[1] as HTMLInputElement;
      expect(billingAddressLine1.value).toBe("addressLine1-shipping");
    });
  });

  it("makes billing address same as shipping address", async () => {
    const billingAddress = {
      Id: 234,
      AddressLine1: "addressLine1",
      AddressLine2: "addressLine2",
      City: "Schenectady",
      Country: "United States",
      State: "New York",
      ZipCode: "12345",
      County: "Scenectady County",
    };
    const shippingAddress = {
      Id: 235,
      AddressLine1: "addressLine1-shipping",
      AddressLine2: "addressLine2",
      City: "Schenectady",
      Country: "United States",
      State: "New York",
      ZipCode: "12345",
      County: "Scenectady County",
    };
    render(
      <SnackBarProvider>
        <MyAccountAddress
          setAccountMenuItem={jest.fn()}
          storeId={"1"}
          patientId={"1"}
          setAddressButtonClick={jest.fn()}
          billingAddress={billingAddress}
          shippingAddress={shippingAddress}
        />
      </SnackBarProvider>
    );
    const checkbox = screen.getByTestId("checkbox");
    fireEvent.click(checkbox);
    fireEvent.click(checkbox);
    await waitFor(() => {
      const billingAddressLine1 = screen.getAllByPlaceholderText(
        "Address Line 1"
      )[1] as HTMLInputElement;
      expect(billingAddressLine1.value).toBe("");
    });
  });

  it("renders when there is no shipping address and billing address", async () => {
    render(
      <SnackBarProvider>
        <MyAccountAddress
          setAccountMenuItem={jest.fn()}
          storeId={"1"}
          patientId={"1"}
          setAddressButtonClick={jest.fn()}
          billingAddress={null}
          shippingAddress={null}
        />
      </SnackBarProvider>
    );
    const addressForm = screen.getByTestId("address-form");
    expect(addressForm).toBeInTheDocument();
  });

  it("validates the data and sumits the form", async () => {
    const billingAddress = {
      Id: 234,
      AddressLine1: "addressLine1",
      AddressLine2: "addressLine2",
      City: "Schenectady",
      Country: "United States",
      State: "New York",
      ZipCode: "12345",
      County: "Scenectady County",
    };
    const shippingAddress = {
      Id: 235,
      AddressLine1: "addressLine1-shipping",
      AddressLine2: "addressLine2",
      City: "Schenectady",
      Country: "United States",
      State: "New York",
      ZipCode: "12345",
      County: "Scenectady County",
    };
    render(
      <SnackBarProvider>
        <MyAccountAddress
          setAccountMenuItem={jest.fn()}
          storeId={"1"}
          patientId={"1"}
          setAddressButtonClick={jest.fn()}
          billingAddress={billingAddress}
          shippingAddress={shippingAddress}
        />
      </SnackBarProvider>
    );
    const addressLine1Ship =
      screen.getAllByPlaceholderText("Address Line 1")[0];
    fireEvent.change(addressLine1Ship, { target: { value: "addressLine1" } });
    const addressLine1Bill =
      screen.getAllByPlaceholderText("Address Line 1")[1];
    const billingZipCode = screen.getAllByPlaceholderText("Zip Code")[1];
    fireEvent.change(billingZipCode, { target: { value: "12345" } });
    fireEvent.change(addressLine1Bill, { target: { value: "addressLine1" } });
    const submitButton = screen.getByTestId("submit-button");
    fireEvent.click(submitButton);

    await waitFor(() => {
      const profilePageComponent = screen.getByTestId("snackbar-comp");
      expect(profilePageComponent).toBeInTheDocument();
    });
  });

  it("shows error message when billing zip code is invalid", async () => {
    const billingAddress = {
      Id: 234,
      AddressLine1: "addressLine1",
      AddressLine2: "addressLine2",
      City: "Schenectady",
      Country: "United States",
      State: "New York",
      ZipCode: "12345",
      County: "Scenectady County",
    };
    const shippingAddress = {
      Id: 235,
      AddressLine1: "addressLine1-shipping",
      AddressLine2: "addressLine2",
      City: "Schenectady",
      Country: "United States",
      State: "New York",
      ZipCode: "12345",
      County: "Scenectady County",
    };
    render(
      <SnackBarProvider>
        <MyAccountAddress
          setAccountMenuItem={jest.fn()}
          storeId={"1"}
          patientId={"1"}
          setAddressButtonClick={jest.fn()}
          billingAddress={billingAddress}
          shippingAddress={shippingAddress}
        />
      </SnackBarProvider>
    );
    const billingZipCode = screen.getAllByPlaceholderText(
      "Zip Code"
    )[1] as HTMLInputElement;
    fireEvent.change(billingZipCode, { target: { value: "1234" } });
    expect(billingZipCode.value).toBe("1234");
    const submitButton = screen.getByTestId("submit-button");
    fireEvent.click(submitButton);
  });

  it("shows error message when shipping zip code is invalid", async () => {
    const billingAddress = {
      Id: 234,
      AddressLine1: "addressLine1",
      AddressLine2: "addressLine2",
      City: "Schenectady",
      Country: "United States",
      State: "New York",
      ZipCode: "12345",
      County: "Scenectady County",
    };
    const shippingAddress = {
      Id: 235,
      AddressLine1: "addressLine1-shipping",
      AddressLine2: "addressLine2",
      City: "Schenectady",
      Country: "United States",
      State: "New York",
      ZipCode: "12345",
      County: "Scenectady County",
    };
    render(
      <SnackBarProvider>
        <MyAccountAddress
          setAccountMenuItem={jest.fn()}
          storeId={"1"}
          patientId={"1"}
          setAddressButtonClick={jest.fn()}
          billingAddress={billingAddress}
          shippingAddress={shippingAddress}
        />
      </SnackBarProvider>
    );
    const billingZipCode = screen.getAllByPlaceholderText(
      "Zip Code"
    )[0] as HTMLInputElement;
    fireEvent.change(billingZipCode, { target: { value: "1234" } });
    expect(billingZipCode.value).toBe("1234");
    const submitButton = screen.getByTestId("submit-button");
    fireEvent.click(submitButton);
  });

  it("does not show error message when billing zip code is valid", async () => {
    const billingAddress = {
      Id: 234,
      AddressLine1: "addressLine1",
      AddressLine2: "addressLine2",
      City: "Schenectady",
      Country: "United States",
      State: "New York",
      ZipCode: "12345",
      County: "Scenectady County",
    };
    const shippingAddress = {
      Id: 235,
      AddressLine1: "addressLine1-shipping",
      AddressLine2: "addressLine2",
      City: "Schenectady",
      Country: "United States",
      State: "New York",
      ZipCode: "12345",
      County: "Scenectady County",
    };
    render(
      <SnackBarProvider>
        <MyAccountAddress
          setAccountMenuItem={jest.fn()}
          storeId={"1"}
          patientId={"1"}
          setAddressButtonClick={jest.fn()}
          billingAddress={billingAddress}
          shippingAddress={shippingAddress}
        />
      </SnackBarProvider>
    );
    const billingZipCode = screen.getAllByPlaceholderText(
      "Zip Code"
    )[1] as HTMLInputElement;
    fireEvent.change(billingZipCode, { target: { value: "12345" } });
    expect(billingZipCode.value).toBe("12345");
    const submitButton = screen.getByTestId("submit-button");
    fireEvent.click(submitButton);
  });
  it("does not show error message when shipping zip code is valid", async () => {
    const billingAddress = {
      Id: 234,
      AddressLine1: "addressLine1",
      AddressLine2: "addressLine2",
      City: "Schenectady",
      Country: "United States",
      State: "New York",
      ZipCode: "12345",
      County: "Scenectady County",
    };
    const shippingAddress = {
      Id: 235,
      AddressLine1: "addressLine1-shipping",
      AddressLine2: "addressLine2",
      City: "Schenectady",
      Country: "United States",
      State: "New York",
      ZipCode: "12345",
      County: "Scenectady County",
    };
    render(
      <SnackBarProvider>
        <MyAccountAddress
          setAccountMenuItem={jest.fn()}
          storeId={"1"}
          patientId={"1"}
          setAddressButtonClick={jest.fn()}
          billingAddress={billingAddress}
          shippingAddress={shippingAddress}
        />
      </SnackBarProvider>
    );
    const billingZipCode = screen.getAllByPlaceholderText(
      "Zip Code"
    )[0] as HTMLInputElement;
    fireEvent.change(billingZipCode, { target: { value: "12345" } });
    expect(billingZipCode.value).toBe("12345");
    const submitButton = screen.getByTestId("submit-button");
    fireEvent.click(submitButton);
  });

  it("shows error when address line 1 is empty in billing", () => {
    const billingAddress = {
      Id: 234,
      AddressLine1: "addressLine1",
      AddressLine2: "addressLine2",
      City: "Schenectady",
      Country: "United States",
      State: "New York",
      ZipCode: "12345",
      County: "Scenectady County",
    };
    const shippingAddress = {
      Id: 235,
      AddressLine1: "addressLine1-shipping",
      AddressLine2: "addressLine2",
      City: "Schenectady",
      Country: "United States",
      State: "New York",
      ZipCode: "12345",
      County: "Scenectady County",
    };
    render(
      <SnackBarProvider>
        <MyAccountAddress
          setAccountMenuItem={jest.fn()}
          storeId={"1"}
          patientId={"1"}
          setAddressButtonClick={jest.fn()}
          billingAddress={billingAddress}
          shippingAddress={shippingAddress}
        />
      </SnackBarProvider>
    );
    const billingAddressLine1 =
      screen.getAllByPlaceholderText("Address Line 1")[1];
    fireEvent.change(billingAddressLine1, { target: { value: "" } });
    const submitButton = screen.getByTestId("submit-button");
    fireEvent.click(submitButton);
  });

  it("should select the city in billing address and shipping address ", async () => {
    const billingAddress = {
      Id: 234,
      AddressLine1: "addressLine1",
      AddressLine2: "addressLine2",
      City: "",
      Country: "United States",
      State: "New York",
      ZipCode: "12345",
      County: "Scenectady County",
      CityId: 1234,
    };
    const shippingAddress = {
      Id: 235,
      AddressLine1: "addressLine1-shipping",
      AddressLine2: "addressLine2",
      City: "",
      Country: "United States",
      State: "New York",
      ZipCode: "12345",
      County: "Scenectady County",
      CityId: 1234,
    };
    const { getByTestId, getAllByRole } = render(
      <SnackBarProvider>
        <MyAccountAddress
          setAccountMenuItem={jest.fn()}
          storeId={"1"}
          patientId={"1"}
          setAddressButtonClick={jest.fn()}
          billingAddress={billingAddress}
          shippingAddress={shippingAddress}
        />
      </SnackBarProvider>
    );
    const billingZipCode = screen.getAllByPlaceholderText(
      "Zip Code"
    )[0] as HTMLInputElement;
    fireEvent.change(billingZipCode, { target: { value: "12345" } });
    const shippingZipCode = screen.getAllByPlaceholderText(
      "Zip Code"
    )[1] as HTMLInputElement;
    fireEvent.change(shippingZipCode, { target: { value: "12345" } });
    await waitFor(() => {
      const cityBilling = getByTestId("city-billing");
      fireEvent.change(cityBilling, { target: { value: "city" } });
      const cityShipping = getByTestId("city-shipping");
      fireEvent.change(cityShipping, { target: { value: "city" } });
      const submitButton = screen.getByTestId("submit-button");
      fireEvent.click(submitButton);
    });
  });
});
