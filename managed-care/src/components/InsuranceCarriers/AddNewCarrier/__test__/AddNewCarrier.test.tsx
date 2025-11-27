import React from "react";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import AddNewCarrier from "../AddNewCarrier";
import { SnackBarProvider } from "../../../../contexts/Snackbar/SnackbarContext";

jest.mock("../../../../service/insuranceCarrier.service.ts", () => ({
  SaveInsuranceCarrier: jest.fn().mockResolvedValue({
    data: {
      successMessage: "Insurance Carrier saved successfully.",
    },
  }),
  GetInsuranceCarrierById: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: {
        Id: 65,
        Code: "QJUTTETw3",
        Description: "Coast to Coast Vision",
        TaxEntity: {
          Id: 5,
          Code: "ST",
          Name: "Test",
        },
        PayerId: "123",
        IsGroupIdMandatory: true,
        IsMemberIdMandatory: true,
        IsEmployerNameMandatory: true,
        IsAuthorizationRequired: true,
        IsVisionCarrier: true,
        ProcessMode: {
          Id: 125,
          Code: "Website",
          Description: "Website",
        },
        Address: {
          Id: 263,
          AddressLine1: "New Street Washington",
          AddressLine2: "sdsad",
          ZipCode: "12345",
        },
        BillingCptCodeIdForNewPatient: {
          Id: 1,
          Code: "CPT-01",
        },
        BillingCptCodeIdForExistingPatient: {
          Id: 1,
          Code: "CPT-01",
        },
        Website: "ctc.com",
        Phones: [
          {
            Id: 77,
            IsdCode: "15",
            PhoneNumber: "8889999999",
            IsPreferred: true,
          },
          {
            Id: 78,
            IsdCode: "19",
            PhoneNumber: "8889999991",
            IsPreferred: false,
          },
        ],
        InsuranceCarrierCompanyCategoryAvailabilities: [
          {
            Id: 2,
            Code: "C",
            Description: "Corporate",
          },
          {
            Id: 3,
            Code: "D",
            Description: "Distribution",
          },
        ],
        InsuranceCarrierStoreAvailabilities: [
          {
            Id: 1,
            Code: "0001",
            Description: "Stanton Optical - Mishawaka",
          },
          {
            Id: 41,
            Code: "00001",
            Description: "Stanton Optical - Michigan",
          },
        ],
        InsuranceCarrierTaxEntityAvailabilities: [
          {
            Id: 6,
            Code: "XT",
            Description: "Test",
          },
          {
            Id: 2,
            Code: "VV",
            Description: "Vision Value LLC",
          },
        ],
        ExpirationType: {
          Id: 159,
          Code: "AllowToSelectDays",
          Description: "Allow to Select Days",
        },
        ExpirationValue: 0,
      },
      SuccessMessage: "Insurance Carrier Fetched Successfully",
    },
  }),
}));

jest.mock("../../../../service/cptCode.service.ts", () => ({
  GetCptCodeSelectOptions: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            Id: 124,
            Code: "Trizetto",
            Description: "Trizetto",
          },
          {
            Id: 125,
            Code: "Website",
            Description: "Website",
          },
        ],
        SuccessMessage: "Look ups get successfully",
      },
    }),
}));

jest.mock("../../../../service/masterSetup.service.ts", () => ({
  GetAllMasterLookUpByLookupType: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            Id: 124,
            Code: "Trizetto",
            Description: "Trizetto",
          },
          {
            Id: 159,
            Code: "Website",
            Description: "Website",
          },
        ],
        SuccessMessage: "Look ups get successfully",
      },
    }),
  GetAllCountryCode: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            IsdCode: "93",
            Id: 1,
            Code: "AFG",
            Description: "Afghanistan",
          },
          {
            IsdCode: "355",
            Id: 2,
            Code: "ALB",
            Description: "Albania",
          },
        ],
        SuccessMessage: "Look ups get successfully",
      },
    }),
}));

jest.mock("../../../../service/storeSetup.service.ts", () => ({
  GetAllTaxEntity: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            Id: 124,
            Code: "Trizetto",
            Description: "Trizetto",
          },
          {
            Id: 125,
            Code: "Website",
            Description: "Website",
          },
        ],
        SuccessMessage: "Look ups get successfully",
      },
    }),
}));

jest.mock("../../../../../../host/src/service/common.service.ts", () => ({
  GetCompanyDropdown: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            Id: 124,
            Code: "Trizetto",
            Description: "Trizetto",
          },
          {
            Id: 125,
            Code: "Website",
            Description: "Website",
          },
        ],
        SuccessMessage: "Look ups get successfully",
      },
    }),
  GetStoreDropdown: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            Id: 124,
            Code: "Trizetto",
            Description: "Trizetto",
          },
          {
            Id: 125,
            Code: "Website",
            Description: "Website",
          },
        ],
        SuccessMessage: "Look ups get successfully",
      },
    }),
}));

describe("Add new carrier", () => {
  const props: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    getInsuranceCarriersData: () => void;
    isCarrierEditMode: boolean;
  } = {
    setModalOpen: jest.fn(),
    isCarrierEditMode: false,
    getInsuranceCarriersData: jest.fn(),
  };

  it("renders the component correctly with api failed", async () => {
    render(
      <SnackBarProvider>
        <AddNewCarrier {...props} />
      </SnackBarProvider>
    );
  });

  it("Fill add fields in add new carrier form with invalid data", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewCarrier {...props} />
        </SnackBarProvider>
      );
    });

    const submitButton = screen.getByTestId(
      "add-new-carrier-submit-button"
    ) as HTMLButtonElement;

    fireEvent.click(submitButton);
  });

  it("renders the component correctly", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewCarrier {...props} />
        </SnackBarProvider>
      );
    });
  });

  it("Fill add fields in add new carrier form", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewCarrier {...props} />
        </SnackBarProvider>
      );
    });

    const codeInput = screen
      .getByTestId("add-new-carrier-code")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(codeInput, { target: { value: "wew" } });
    expect(codeInput.value).toBe("wew");

    const descriptionInput = screen
      .getByTestId("add-new-carrier-description")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(descriptionInput, { target: { value: "we" } });
    expect(descriptionInput.value).toBe("we");

    const payerIDInput = screen
      .getByTestId("add-new-carrier-payer-id")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(payerIDInput, { target: { value: "io" } });
    expect(payerIDInput.value).toBe("io");
    const isGroupIdMandatoryInput = screen
      .getByTestId("is-group-id-mandatory")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(isGroupIdMandatoryInput, { target: { checked: true } });
    expect(isGroupIdMandatoryInput.checked).toBe(true);
    fireEvent.change(isGroupIdMandatoryInput, { target: { checked: false } });
    expect(isGroupIdMandatoryInput.checked).toBe(false);
    fireEvent.click(isGroupIdMandatoryInput);
    const isMemberIdMandatoryInput = screen
      .getByTestId("is-member-id-mandatory")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(isMemberIdMandatoryInput, { target: { checked: true } });
    expect(isMemberIdMandatoryInput.checked).toBe(true);
    const isEmployerNameMandatoryInput = screen
      .getByTestId("is-employer-name-mandatory")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(isEmployerNameMandatoryInput, {
      target: { checked: true },
    });
    expect(isEmployerNameMandatoryInput.checked).toBe(true);
    const isAuthorizationRequiredInput = screen
      .getByTestId("is-authorization-required")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(isAuthorizationRequiredInput, {
      target: { checked: true },
    });
    expect(isAuthorizationRequiredInput.checked).toBe(true);

    const visionCarrierInput = screen
      .getByTestId("vision-carrier")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(visionCarrierInput, {
      target: { checked: true },
    });
    expect(visionCarrierInput.checked).toBe(true);

    const addressLine1Input = screen
      .getByTestId("add-new-carrier-adress-line-1")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(addressLine1Input, {
      target: { value: "RTw" },
    });
    expect(addressLine1Input.value).toBe("RTw");

    const addressLine2Input = screen
      .getByTestId("add-new-carrier-adress-line-2")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(addressLine2Input, {
      target: { value: "RT" },
    });
    expect(addressLine2Input.value).toBe("RT");

    const zipCodeInput = screen
      .getByTestId("add-new-carrier-zip-code")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(zipCodeInput, {
      target: { value: 7845 },
    });
    expect(zipCodeInput.value).toBe("7845");

    const websiteInput = screen
      .getByTestId("add-new-carrier-website")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(websiteInput, {
      target: { value: "pr" },
    });
    expect(websiteInput.value).toBe("pr");

    const mobileNumberInput = screen
      .getAllByTestId("add-new-carrier-mobile-no")[0]
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(mobileNumberInput, {
      target: { value: 158946894 },
    });
    expect(mobileNumberInput.value).toBe("158946894");

    const addPhoneNoButton = screen.getByTestId(
      "add-phone-no-button"
    ) as HTMLInputElement;

    fireEvent.click(addPhoneNoButton);

    const preferredPhoneNoRadio = screen.getAllByTestId(
      "add-new-carrier-preferred-phone-no"
    )[1] as HTMLInputElement;

    fireEvent.click(preferredPhoneNoRadio);

    act(() => {
      const companySelect = screen.getByTestId(
        "add-new-carrier-insurance-carrier-company-select"
      ) as HTMLElement;

      const companySelectInput = companySelect.querySelector(
        "input"
      ) as HTMLInputElement;
      fireEvent.change(companySelectInput, {
        target: { value: "Website" },
      });
      fireEvent.keyDown(companySelect, { key: "ArrowDown" });
      fireEvent.keyDown(companySelect, { key: "Enter" });
    });

    act(() => {
      const storeSelect = screen.getByTestId(
        "add-new-carrier-store-select"
      ) as HTMLElement;

      const storeSelectInput = storeSelect.querySelector(
        "input"
      ) as HTMLInputElement;
      fireEvent.change(storeSelectInput, {
        target: { value: "Website" },
      });
      fireEvent.keyDown(storeSelect, { key: "ArrowDown" });
      fireEvent.keyDown(storeSelect, { key: "Enter" });
    });

    act(() => {
      const TaxEntityAvailabilitySelect = screen.getByTestId(
        "add-new-carrier-tax-entity-availability-select"
      ) as HTMLElement;

      const TaxEntityAvailabilitySelectInput =
        TaxEntityAvailabilitySelect.querySelector("input") as HTMLInputElement;
      fireEvent.change(TaxEntityAvailabilitySelectInput, {
        target: { value: "Website" },
      });
      fireEvent.keyDown(TaxEntityAvailabilitySelect, { key: "ArrowDown" });
      fireEvent.keyDown(TaxEntityAvailabilitySelect, { key: "Enter" });
    });

    const submitButton = screen.getByTestId(
      "add-new-carrier-submit-button"
    ) as HTMLButtonElement;

    fireEvent.click(submitButton);
  });

  it("Close add new carrier form modal", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewCarrier {...props} />
        </SnackBarProvider>
      );
    });

    const closeButton = screen.getByTestId(
      "add-new-carrier-modal-close-button"
    ) as HTMLButtonElement;

    fireEvent.click(closeButton);
  });
});

describe("Edit carrier", () => {
  const propsEdit: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    isCarrierEditMode: boolean;
    editCarrierId: number;
    getInsuranceCarriersData: () => void;
  } = {
    setModalOpen: jest.fn(),
    isCarrierEditMode: true,
    editCarrierId: 1,
    getInsuranceCarriersData: jest.fn(),
  };
  it("renders the component correctly in edit mode", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewCarrier {...propsEdit} />
        </SnackBarProvider>
      );
    });
  });
});
