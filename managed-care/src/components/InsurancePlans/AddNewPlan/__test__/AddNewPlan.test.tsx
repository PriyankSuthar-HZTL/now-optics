import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import AddNewPlan from "../AddNewPlan";
import { InsuranceCarrierDataDTO } from "../../../../types/insuranceCarriers.types";
import { SnackBarProvider } from "../../../../contexts/Snackbar/SnackbarContext";
import "@testing-library/jest-dom/extend-expect";
import {
  SaveInsurancePlan,
} from "../../../../service/insurancePlans.service";

const insuranceCarrierMock = {
  Id: 65,
  Code: "QJUTTETw3",
  CarrierType: "Vision",
  Description: "Coast to Coast Vision",
  IsGroupIdMandatory: true,
  IsMemberIdMandatory: false,
  IsEmployerNameMandatory: true,
  IsAuthorizationRequired: true,
  ProcessMode: "Website",
  BillingCptCodeIdForExistingPatient: "CPT-01",
  BillingCptCodeIdForNewPatient: "CPT-01",
};

jest.mock("../../../../service/insurancePlans.service.ts", () => ({
  SaveInsurancePlan: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        successMessage: "Insurance Plan saved successfully.",
      },
    }),
  GetInsurancePlanById: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Id: 27,
        Code: "dsadsadty",
        Description: "Coast to Coast Vision",
        WebName: "sdfsdfsd",
        IsWebExport: false,
        AllowMoreThanOnePair: false,
        IsDiscounted: false,
        IsGroupIdMandatory: true,
        IsMemberIdMandatory: false,
        IsEmployerNameMandatory: false,
        IsAuthorizationRequired: false,
        MemberIdMinLength: 1,
        MemberIdMaxLength: 2,
        MemberIdMask: "a",
        GroupIdMinLength: null,
        GroupIdMaxLength: null,
        GroupIdMask: null,
        PreAuthorizationNumberMinLength: null,
        PreAuthorizationNumberMaxLength: null,
        PreAuthorizationNumberMask: null,
        IsReferringPhysicianNameMandatory: false,
        IsReferringPhysicianNpiMandatory: false,
        IsAdvancedBeneficiaryNoticeMandatory: false,
        IsSurgeryDateMandatory: false,
        InsuranceCarrier: {
          Id: 68,
          Code: "QJUWLOE",
          Description: "Coast to Coast Vision",
        },
        IsVisionCarrier: true,
        InsurancePlanCompanyCategoryAvailabilities: [
          {
            Id: 3,
            Code: "D",
            Description: "Distribution",
          },
          {
            Id: 2,
            Code: "C",
            Description: "Corporate",
          },
        ],
        InsurancePlanStoreAvailabilities: [
          {
            Id: 32,
            Code: "STORE3",
            Description: "Test",
          },
          {
            Id: 31,
            Code: "STORE2",
            Description: "Test",
          },
        ],
        InsurancePlanTaxEntityAvailabilities: [
          {
            Id: 7,
            Code: "XT",
            Description: "Testupdated",
          },
          {
            Id: 8,
            Code: "TST1",
            Description: "Test",
          },
        ],
      },
    }),
  UpdateInsurancePlan: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        successMessage: "Insurance Plan updated successfully.",
      },
    }),
}));

jest.mock("../../../../service/insuranceCarrier.service.ts", () => ({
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
            Id: 1,
            Code: "test1",
            Description: "test1",
          },
          {
            Id: 2,
            Code: "test2",
            Description: "test2",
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
            Id: 1,
            Code: "test1",
            Description: "test1",
          },
          {
            Id: 2,
            Code: "test2",
            Description: "test2",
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
            Id: 1,
            Code: "test1",
            Description: "test1",
          },
          {
            Id: 2,
            Code: "test2",
            Description: "test2",
          },
        ],
        SuccessMessage: "Look ups get successfully",
      },
    }),
}));

describe("Add new Plan", () => {
  const props: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    insuranceCarrier: InsuranceCarrierDataDTO;
  } = {
    setModalOpen: jest.fn(),
    insuranceCarrier: insuranceCarrierMock,
  };

  const editProps: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    editPlanId?: number;
    isInEditMode?: boolean;
  } = {
    setModalOpen: jest.fn(),
    editPlanId: 1,
    isInEditMode: true,
  };

  it("renders the component correctly when api fail", () => {
    render(
      <SnackBarProvider>
        <AddNewPlan {...props} />
      </SnackBarProvider>
    );
  });

  it("renders the component correctly in edit mode when api fail", () => {
    render(
      <SnackBarProvider>
        <AddNewPlan {...editProps} />
      </SnackBarProvider>
    );
  });

  it("renders the component correctly in edit mode when api success", () => {
    render(
      <SnackBarProvider>
        <AddNewPlan {...editProps} />
      </SnackBarProvider>
    );
  });

  it("renders the component correctly when api success", () => {
    render(
      <SnackBarProvider>
        <AddNewPlan {...props} />
      </SnackBarProvider>
    );
  });

  it("fill all fields of add new plan form", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewPlan {...props} />
        </SnackBarProvider>
      );
    });

    const descriptionInput = screen
      .getByTestId("add-new-plan-description")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(descriptionInput, { target: { value: "ww" } });
    expect(descriptionInput.value).toBe("ww");

    const codeInput = screen
      .getByTestId("add-new-plan-code-text-field")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(codeInput, { target: { value: "wew" } });
    expect(codeInput.value).toBe("wew");

    const webNameInput = screen
      .getByTestId("add-new-plan-web-name-text-field")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(webNameInput, { target: { value: "wew" } });
    expect(webNameInput.value).toBe("wew");

    const isWebExportCheckbox = screen
      .getByTestId("is-web-export-checkbox")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(isWebExportCheckbox, { target: { checked: true } });
    expect(isWebExportCheckbox.checked).toBe(true);

    const allowMoreThanOnePairCheckbox = screen
      .getByTestId("allow-mtop-checkbox")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(allowMoreThanOnePairCheckbox, {
      target: { checked: true },
    });
    expect(allowMoreThanOnePairCheckbox.checked).toBe(true);

    const isDiscountedCheckbox = screen
      .getByTestId("is-discounted-check-box")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(isDiscountedCheckbox, {
      target: { checked: true },
    });
    expect(isDiscountedCheckbox.checked).toBe(true);

    const mandatoryFilesSettingsSameAsCarrierCheckbox = screen
      .getByTestId("mandatory-fssac-checkbox")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(mandatoryFilesSettingsSameAsCarrierCheckbox, {
      target: { checked: true },
    });
    expect(mandatoryFilesSettingsSameAsCarrierCheckbox.checked).toBe(true);

    const isGroupIDMandatoryCheckbox = screen
      .getByTestId("is-group-id-mandatory-checkbox")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(isGroupIDMandatoryCheckbox, {
      target: { checked: true },
    });
    expect(isGroupIDMandatoryCheckbox.checked).toBe(true);

    const isAuthorizationRequiredCheckbox = screen
      .getByTestId("is-authorization-required-checkbox")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(isAuthorizationRequiredCheckbox, {
      target: { checked: true },
    });
    expect(isAuthorizationRequiredCheckbox.checked).toBe(true);

    const isEmployerNameMandatoryCheckbox = screen
      .getByTestId("is-employer-name-mandatory-checkbox")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(isEmployerNameMandatoryCheckbox, {
      target: { checked: true },
    });
    expect(isEmployerNameMandatoryCheckbox.checked).toBe(true);

    const memberIDMinLengthInput = screen
      .getByTestId("add-new-plan-member-id-min-text-field")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(memberIDMinLengthInput, {
      target: { value: 2 },
    });
    expect(memberIDMinLengthInput.value).toBe("2");

    const memberIDMaxLengthInput = screen
      .getByTestId("add-new-plan-member-max-text-field")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(memberIDMaxLengthInput, {
      target: { value: 3 },
    });
    expect(memberIDMaxLengthInput.value).toBe("3");

    const memberIDMaskInput = screen
      .getByTestId("add-new-plan-member-mask-text-field")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(memberIDMaskInput, {
      target: { value: "po" },
    });
    expect(memberIDMaskInput.value).toBe("po");

    const groupIDMinLengthInput = screen
      .getByTestId("add-new-group-id-min-text-field")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(groupIDMinLengthInput, {
      target: { value: 2 },
    });
    expect(groupIDMinLengthInput.value).toBe("2");

    const groupIDMaxLengthInput = screen
      .getByTestId("add-new-plan-group-id-max-text-field")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(groupIDMaxLengthInput, {
      target: { value: 3 },
    });
    expect(groupIDMaxLengthInput.value).toBe("3");

    const groupIDMaskInput = screen
      .getByTestId("add-new-plan-group-id-mask-text-field")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(groupIDMaskInput, {
      target: { value: "pi" },
    });
    expect(groupIDMaskInput.value).toBe("pi");

    const preAuthorizationNumberMinLengthInput = screen
      .getByTestId("pre-auth-min-text-field")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(preAuthorizationNumberMinLengthInput, {
      target: { value: 2 },
    });
    expect(preAuthorizationNumberMinLengthInput.value).toBe("2");

    const preAuthorizationNumberMaxLengthInput = screen
      .getByTestId("pre-auth-max-text-field")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(preAuthorizationNumberMaxLengthInput, {
      target: { value: 3 },
    });
    expect(preAuthorizationNumberMaxLengthInput.value).toBe("3");

    const preAuthorizationNumberMaskInput = screen
      .getByTestId("pre-auth-mask-text-field")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(preAuthorizationNumberMaskInput, {
      target: { value: "pi" },
    });
    expect(preAuthorizationNumberMaskInput.value).toBe("pi");

    const referringPhysicianNameCheckbox = screen
      .getByTestId("reffering-physician-name-checkbox")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(referringPhysicianNameCheckbox, {
      target: { checked: true },
    });
    expect(referringPhysicianNameCheckbox.checked).toBe(true);

    const referringPhysicianNPICheckbox = screen
      .getByTestId("refering-physician-npi-checkbox")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(referringPhysicianNPICheckbox, {
      target: { checked: true },
    });
    expect(referringPhysicianNPICheckbox.checked).toBe(true);

    const advancedBeneficiaryNoticeCheckbox = screen
      .getByTestId("advance-benificiary-notice-checkbox")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(advancedBeneficiaryNoticeCheckbox, {
      target: { checked: true },
    });
    expect(advancedBeneficiaryNoticeCheckbox.checked).toBe(true);

    const surgeryDatesCheckbox = screen
      .getByTestId("is-surgery-dates-checkbox")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(surgeryDatesCheckbox, {
      target: { checked: true },
    });
    expect(surgeryDatesCheckbox.checked).toBe(true);

    const companySelect = screen.getByTestId("company-select");
    const companySelectInput = companySelect.querySelector(
      "input"
    ) as HTMLInputElement;
    fireEvent.change(companySelectInput, {
      target: { value: "test1" },
    });
    fireEvent.click(screen.getByText("test1"));
    expect(companySelect).toHaveTextContent("test1");

    const submitButton = screen.getByTestId(
      "add-new-plan-submit-button"
    ) as HTMLButtonElement;
    fireEvent.click(submitButton);

    fireEvent.click(submitButton);

    expect(SaveInsurancePlan).toHaveBeenCalledTimes(2);
  });

  it("check update plan", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewPlan {...editProps} />
        </SnackBarProvider>
      );
    });

    const submitButton = screen.getByTestId(
      "add-new-plan-submit-button"
    ) as HTMLButtonElement;
    fireEvent.click(submitButton);

    fireEvent.click(submitButton);
  });

  it("fill all fields of add new plan form with invalid data", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewPlan {...props} />
        </SnackBarProvider>
      );
    });

    const submitButton = screen.getByTestId(
      "add-new-plan-submit-button"
    ) as HTMLButtonElement;
    fireEvent.click(submitButton);
  });

  it("check mandatory field settings same as carrier checkbox", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewPlan {...props} />
        </SnackBarProvider>
      );
    });

    const mandatoryFilesSettingsSameAsCarrierCheckbox = screen
      .getByTestId("mandatory-fssac-checkbox")
      .querySelector("input") as HTMLInputElement;
    fireEvent.click(mandatoryFilesSettingsSameAsCarrierCheckbox);
    expect(mandatoryFilesSettingsSameAsCarrierCheckbox.checked).toBe(true);
    const isGroupIDMandatoryCheckbox = screen
      .getByTestId("is-group-id-mandatory-checkbox")
      .querySelector("input") as HTMLInputElement;
    expect(isGroupIDMandatoryCheckbox.checked).toBe(true);

    const isAuthorizationRequiredCheckbox = screen
      .getByTestId("is-authorization-required-checkbox")
      .querySelector("input") as HTMLInputElement;
    expect(isAuthorizationRequiredCheckbox.checked).toBe(true);

    const isEmployerNameMandatoryCheckbox = screen
      .getByTestId("is-employer-name-mandatory-checkbox")
      .querySelector("input") as HTMLInputElement;
    expect(isEmployerNameMandatoryCheckbox.checked).toBe(true);

    fireEvent.click(mandatoryFilesSettingsSameAsCarrierCheckbox);
  });

  it("check referring physician name checkbox", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewPlan {...props} />
        </SnackBarProvider>
      );
    });

    const referringPhysicianNameCheckbox = screen
      .getByTestId("reffering-physician-name-checkbox")
      .querySelector("input") as HTMLInputElement;
    fireEvent.click(referringPhysicianNameCheckbox);
    expect(referringPhysicianNameCheckbox.checked).toBe(true);
    fireEvent.click(referringPhysicianNameCheckbox);
    expect(referringPhysicianNameCheckbox.checked).toBe(false);
  });

  it("check insurance mask", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewPlan {...props} />
        </SnackBarProvider>
      );
    });
    const memberIdMinLengthInput = screen
      .getByTestId("add-new-plan-member-id-min-text-field")
      .querySelector("input") as HTMLInputElement;
    const memberIdMaxLengthInput = screen
      .getByTestId("add-new-plan-member-max-text-field")
      .querySelector("input") as HTMLInputElement;
    const memberIdMaskInput = screen
      .getByTestId("add-new-plan-member-mask-text-field")
      .querySelector("input") as HTMLInputElement;

    const submitButton = screen.getByTestId(
      "add-new-plan-submit-button"
    ) as HTMLButtonElement;

    fireEvent.change(memberIdMinLengthInput, {
      target: { value: -2 },
    });

    fireEvent.click(submitButton);

    fireEvent.change(memberIdMinLengthInput, {
      target: { value: 2 },
    });

    fireEvent.click(submitButton);

    fireEvent.change(memberIdMaxLengthInput, {
      target: { value: -3 },
    });

    fireEvent.click(submitButton);

    fireEvent.change(memberIdMaxLengthInput, {
      target: { value: 3 },
    });

    fireEvent.click(submitButton);

    const groupIDMinLengthInput = screen
      .getByTestId("add-new-group-id-min-text-field")
      .querySelector("input") as HTMLInputElement;
    const groupIDMaxLengthInput = screen
      .getByTestId("add-new-plan-group-id-max-text-field")
      .querySelector("input") as HTMLInputElement;
    const groupIDMaskInput = screen
      .getByTestId("add-new-plan-group-id-mask-text-field")
      .querySelector("input") as HTMLInputElement;

    fireEvent.change(groupIDMinLengthInput, {
      target: { value: -2 },
    });

    fireEvent.click(submitButton);

    fireEvent.change(groupIDMinLengthInput, {
      target: { value: 2 },
    });

    fireEvent.click(submitButton);

    fireEvent.change(groupIDMaxLengthInput, {
      target: { value: -3 },
    });

    fireEvent.click(submitButton);

    fireEvent.change(groupIDMaxLengthInput, {
      target: { value: 3 },
    });

    fireEvent.click(submitButton);

    const preAuthorizationNumberMinLengthInput = screen
      .getByTestId("pre-auth-min-text-field")
      .querySelector("input") as HTMLInputElement;
    const preAuthorizationNumberMaxLengthInput = screen
      .getByTestId("pre-auth-max-text-field")
      .querySelector("input") as HTMLInputElement;

    fireEvent.change(preAuthorizationNumberMinLengthInput, {
      target: { value: -2 },
    });

    fireEvent.click(submitButton);

    fireEvent.change(preAuthorizationNumberMinLengthInput, {
      target: { value: 2 },
    });

    fireEvent.click(submitButton);

    fireEvent.change(preAuthorizationNumberMaxLengthInput, {
      target: { value: -3 },
    });

    fireEvent.click(submitButton);

    fireEvent.change(preAuthorizationNumberMaxLengthInput, {
      target: { value: 3 },
    });

    fireEvent.click(submitButton);
  });
  it("Close add new plan modal", async () => {
    const { getByTestId } = render(<AddNewPlan {...props} />);

    const closeButton = (await getByTestId(
      "add-new-plan-modal-close-button"
    )) as HTMLButtonElement;

    fireEvent.click(closeButton);
  });

  it("submit form with invalid mask data", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewPlan {...props} />
        </SnackBarProvider>
      );
    });

    const descriptionInput = screen
      .getByTestId("add-new-plan-description")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(descriptionInput, { target: { value: "hhg" } });

    const codeInput = screen
      .getByTestId("add-new-plan-code-text-field")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(codeInput, { target: { value: "ttt" } });

    const webNameInput = screen
      .getByTestId("add-new-plan-web-name-text-field")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(webNameInput, { target: { value: "rr" } });

    const submitButton = screen.getByTestId(
      "add-new-plan-submit-button"
    ) as HTMLButtonElement;
    fireEvent.click(submitButton);
  });

  it("submit form with invalid plan data", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <AddNewPlan {...props} />
        </SnackBarProvider>
      );
    });

    const descriptionInput = screen
      .getByTestId("add-new-plan-description")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(descriptionInput, {
      target: {
        value:
          "hhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhg",
      },
    });

    const codeInput = screen
      .getByTestId("add-new-plan-code-text-field")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(codeInput, {
      target: {
        value:
          "hhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhg",
      },
    });

    const webNameInput = screen
      .getByTestId("add-new-plan-web-name-text-field")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(webNameInput, {
      target: {
        value:
          "hhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhghhgyuytsjdhg",
      },
    });

    const submitButton = screen.getByTestId(
      "add-new-plan-submit-button"
    ) as HTMLButtonElement;
    fireEvent.click(submitButton);
  });
});
