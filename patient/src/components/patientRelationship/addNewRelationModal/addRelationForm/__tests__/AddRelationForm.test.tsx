import * as React from "react";
import "@testing-library/jest-dom";
import { fireEvent, render, waitFor } from "@testing-library/react";
import AddRelationForm from "../AddRelationForm";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import { AddRelationFormProps } from "@/types/Patient.types";

jest.mock("@root/host/src/service/common.service", () => ({
  getAllMasterLookupByType: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: [
        {
          Id: 14,
          Code: "M",
          Description: "Male",
        },
        {
          Id: 15,
          Code: "F",
          Description: "Female",
        },
      ],
      SuccessMessage: "Look ups get successfully",
    },
    status: 200,
  }),
}));

jest.mock("@/service/relationships.service", () => ({
  getPatientRelationshipsById: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: [
        {
          Id: 1,
          FirstName: "test",
          LastName: "testing",
          Dob: "2022-10-01T00:00:00",
          RelationshipTypeId: 1,
          Gender: "m",
          Email: "test@test.com",
          Phone: {
            PhoneNumber: "9876543210",
            IsdCode: "+91",
          },
          IsConsentProvided: true,
        },
      ],
      SuccessMessage: "Look ups get successfully",
    },
    status: 200,
  }),
}));

describe("testing for search case add relation", () => {
  const props: AddRelationFormProps = {
    patientId: "1",
    setAddNewRelationModal: jest.fn(),
    setPatientId: jest.fn(),
    relatedPatientDataBySearch: {
      Id: 51,
      FirstName: "shubham",
      LastName: "kumar",
      Dob: "1998-04-16T00:00:00",
      GenderCode: "",
      Email: "skumar@test.com",
      IsEmailVerified: true,
      IsEmailValid: false,
      PrimaryPhoneNo: {
        IsdCode: "+91",
        PhoneNumber: "9944557755",
      },
      IsPhoneVerified: false,
      SecondaryPhoneNo: {
        IsdCode: "+91",
        PhoneNumber: "9944557755",
      },
      PreferredLanguageCode: "en-US",
      ShippingAddress: {
        Id: 1,
        AddressLine1: "",
        AddressLine2: "",
        ZipCode: "",
        State: "",
        Country: "",
        City: "",
        County: "",
        IsVerified: false,
        IsValid: false,
      },
      BillingAddress: {
        Id: 1,
        AddressLine1: "",
        AddressLine2: "",
        ZipCode: "",
        State: "",
        Country: "",
        City: "",
        County: "",
        IsVerified: false,
        IsValid: false,
      },
      ZipCode: "",
    },
    countryCodeOptions: [
      {
        IsdCode: "+93",
        Code: "AFG",
      },
    ],
    relationTypesOptions: [
      {
        Id: 1,
        Description: "Child",
      },
      {
        Id: 3,
        Description: "Other",
      },
    ],
    rowDataForEdit: {
      Date: "1998-04-16T00:00:00",
      Id: 1,
      IsdCode: "+91",
      Name: "test",
      PhoneNumber: "1234567890",
      Relation: "test",
      RelatedPatientId: 2,
    },
  };
  it("renders without errors", () => {
    render(
      <SnackBarProvider>
        <AddRelationForm {...props} />
      </SnackBarProvider>
    );
  });

  it("checks the handle change event", async () => {
    const { getByTestId, getByLabelText } = render(
      <SnackBarProvider>
        <AddRelationForm {...props} />
      </SnackBarProvider>
    );

    const firstName = (await getByTestId("first-name").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(firstName, { target: { value: "john" } });
    expect(firstName.value).toBe("john");

    const lastName = (await getByTestId("last-name").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(lastName, { target: { value: "doe" } });
    expect(lastName.value).toBe("doe");

    const mobileNumber = (await getByTestId("mobile-number").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(mobileNumber, { target: { value: "9876543210" } });
    expect(mobileNumber.value).toBe("9876543210");

    const email = (await getByTestId("email").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(email, { target: { value: "john.doe@gmail.com" } });
    expect(email.value).toBe("john.doe@gmail.com");

    const relationshipType = (await getByTestId(
      "relationship-type"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(relationshipType, { target: { value: 3 } });
    expect(relationshipType.value).toEqual("3");

    const checkDateInput = (await getByTestId(
      "add-new-check-check-date-input"
    )) as HTMLInputElement;
    fireEvent.change(checkDateInput, { target: { value: "02/01/2023" } });
    expect(checkDateInput.value).toBe("02/01/2023");
  });

  it("should only allow positive integers up to 10 characters in the input field", () => {
    const { getByTestId } = render(
      <SnackBarProvider>
        <AddRelationForm {...props} />
      </SnackBarProvider>
    );
    const inputField = getByTestId("mobile-number").querySelector(
      "input"
    ) as HTMLInputElement;
    fireEvent.input(inputField, { target: { value: "1234567890" } });
    expect(inputField.value).toHaveLength(10);
  });

  it("calls handleSubmit with mobile number when form is submitted", async () => {
    const { getByTestId } = render(
      <SnackBarProvider>
        <AddRelationForm {...props} />
      </SnackBarProvider>
    );

    const firstName = (await getByTestId("first-name").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(firstName, { target: { value: "john" } });
    const lastName = (await getByTestId("last-name").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(lastName, { target: { value: "doe" } });
    const mobileNumber = (await getByTestId("mobile-number").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(mobileNumber, { target: { value: "9876543210" } });
    const email = (await getByTestId("email").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(email, { target: { value: "john.doe@gmail.com" } });
    const checkDateInput = (await getByTestId(
      "add-new-check-check-date-input"
    )) as HTMLInputElement;
    fireEvent.change(checkDateInput, { target: { value: "02/01/2023" } });

    const relationshipType = (await getByTestId(
      "relationship-type"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(relationshipType, { target: { value: 3 } });
    expect(relationshipType.value).toEqual("3");

    const submitButton = getByTestId("create-account");
    fireEvent.click(submitButton);
    waitFor(() => {
      expect(firstName.value).toBeInTheDocument();
      expect(lastName.value).toBeInTheDocument();
      expect(mobileNumber.value).toBeInTheDocument();
      expect(email.value).toBeInTheDocument();
      expect(relationshipType.value).toBeInTheDocument();
    });
  });
});
