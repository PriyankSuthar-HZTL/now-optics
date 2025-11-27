import * as React from "react";
import "@testing-library/jest-dom";
import { fireEvent, render, waitFor } from "@testing-library/react";
import AddNewRelationModal from "../AddNewRelationModal";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import { AddNewRelationProps } from "@/types/Patient.types";
import { GetPatientSearchData } from "@root/host/src/service/search.service";
import axios from "axios";

jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

jest.mock("@root/host/src/service/common.service", () => ({
  getAllMasterSetupByType: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: [
        {
          IsdCode: "+93",
          Id: 1,
          Code: "AFG",
          Description: "Afghanistan",
        },
        {
          IsdCode: "+355",
          Id: 2,
          Code: "ALB",
          Description: "Albania",
        },
      ],
      SuccessMessage: "Country details get successfully",
    },
    status: 200,
  }),
  GetAllRelationshipsTypes: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: [
        {
          Id: 1,
          Code: null,
          Description: "Child",
        },
        {
          Id: 3,
          Code: null,
          Description: "Other",
        },
      ],
      SuccessMessage: "Relationship type get successfully",
    },
  }),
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
  }),
}));

jest.mock("@root/host/src/service/search.service", () => ({
  GetPatientSearchData: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: [
        {
          Id: 85,
          FirstName: "test",
          LastName: "testing",
          Email: "test@nowoptics.com",
          PhoneNumber: {
            IsdCode: "+91",
            PhoneNumber: "1234567890",
          },
          Dob: "2022-10-01T00:00:00",
        },
        {
          Id: 534,
          FirstName: "Test",
          LastName: "Patient",
          Email: "Processor1@vroozi.com",
          PhoneNumber: {
            IsdCode: "+91",
            PhoneNumber: "3455433456",
          },
          Dob: "1998-12-31T00:00:00",
        },
      ],
      SuccessMessage: "Data Found",
    },
  }),
}));

jest.mock("@/service/demographics.service", () => ({
  getPatient: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: {
        Id: 542,
        FirstName: "test",
        LastName: "name",
        Dob: "2003-08-04T00:00:00",
        GenderCode: "M",
        Email: "t@n.com",
        IsEmailVerified: true,
        IsEmailValid: false,
        PrimaryPhoneNo: {
          IsdCode: "+91",
          PhoneNumber: "9646535476",
        },
        IsPhoneVerified: false,
        SecondaryPhoneNo: null,
        PreferredLanguageCode: "en-US",
        ZipCode: "12345",
        ShippingAddress: null,
        BillingAddress: null,
      },
      SuccessMessage: "Patient Demographic Information Returned Successfully",
    },
  }),
}));

describe("testing", () => {
  const props: AddNewRelationProps = {
    patientId: "1",
    setAddNewRelationModal: jest.fn(),
    setPatientId: jest.fn(),
    setRelatedPatientDataBySearch: jest.fn(),
  };

  const propsForEdit: AddNewRelationProps = {
    patientId: "1",
    setAddNewRelationModal: jest.fn(),
    setPatientId: jest.fn(),
    setRelatedPatientDataBySearch: jest.fn(),
    rowDataForEdit: {
      Date: "12/03/1990",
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
        <AddNewRelationModal {...props} />
      </SnackBarProvider>
    );
  });

  it("renders for auto complete box input change", async () => {
    const { getByTestId } = await render(
      <SnackBarProvider>
        <AddNewRelationModal {...props} />
      </SnackBarProvider>
    );

    const autocompleteSearchBox = await waitFor(
      () =>
        getByTestId("autocomplete-search").querySelector(
          "input"
        ) as HTMLInputElement
    );
    fireEvent.change(autocompleteSearchBox, { target: { value: "test" } });
    await waitFor(() => {
      expect(GetPatientSearchData).toHaveBeenCalled();
    });
  });

  it("renders for add new patient button click", async () => {
    const { getByTestId } = await render(
      <SnackBarProvider>
        <AddNewRelationModal {...props} />
      </SnackBarProvider>
    );

    const addNewPatientBtn = await waitFor(() =>
      getByTestId("add-new-patient-btn")
    );
    fireEvent.click(addNewPatientBtn);
  });

  it("renders for edit patient true case", async () => {
    const { getByTestId } = await render(
      <SnackBarProvider>
        <AddNewRelationModal {...propsForEdit} />
      </SnackBarProvider>
    );

    await waitFor(() => {
      const addNewRelationComp = getByTestId("add-relation-form-comp");
      expect(addNewRelationComp).toBeInTheDocument();
    });
  });

  it("renders for handle close icon click", async () => {
    const { getByTestId } = await render(
      <SnackBarProvider>
        <AddNewRelationModal {...props} />
      </SnackBarProvider>
    );

    await waitFor(() => {
      const closeIconClick = getByTestId("close-icon");
      fireEvent.click(closeIconClick);
    });
  });
});

describe("testing for edit patient", () => {
  const props: AddNewRelationProps = {
    patientId: "1",
    setAddNewRelationModal: jest.fn(),
    setPatientId: jest.fn(),
    setRelatedPatientDataBySearch: jest.fn(),
  };
  test("renders for handlePatientSelectForAddRelation click", async () => {
    const { getByTestId } = await render(
      <SnackBarProvider>
        <AddNewRelationModal {...props} />
      </SnackBarProvider>
    );

    const autocompleteSearchBox = await waitFor(
      () =>
        getByTestId("autocomplete-search").querySelector(
          "input"
        ) as HTMLInputElement
    );
    fireEvent.change(autocompleteSearchBox, { target: { value: "test" } });
    const searchOptionSelect = await waitFor(() => {
      return getByTestId("search-option-dropdown");
    });
    fireEvent.click(searchOptionSelect);
  });
});
