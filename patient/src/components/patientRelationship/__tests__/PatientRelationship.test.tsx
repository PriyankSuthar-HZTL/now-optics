import * as React from "react";
import "@testing-library/jest-dom";
import { fireEvent, render, waitFor } from "@testing-library/react";
import PatientRelationship from "../PatientRelationship";
import { SnackBarProvider } from "../../../contexts/Snackbar/SnackbarContext";
import axios from "axios";
import { getPatientRelationships } from "@/service/relationships.service";

jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

jest.mock("next/router", () => ({
  useRouter: jest.fn(),
}));

jest.mock("@/service/relationships.service", () => ({
  getPatientRelationships: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: {
        Results: [
          {
            Id: 12,
            RelatedPatientId: 2,
            Name: "lima",
            Relation: "Spouse",
            Date: "2023-05-04T09:47:52.6978458",
          },
          {
            Id: 13,
            RelatedPatientId: 2,
            Name: "aaa",
            Relation: "Father",
            Date: "2023-05-04T09:47:52.6978458",
          },
        ],
        CurrentPage: 1,
        PageCount: 3,
        PageSize: 10,
        RowCount: 21,
      },
      SuccessMessage: "Patient Relationship returned Successfully",
    },
  }),
}));
const props = {
  id: "12",
  Dob: "12",
  Email: "12",
  FirstName: "12",
  LastName: "12",
  PhoneNumber: "12",
  IsdCode: "12",
};
describe("testing", () => {
  it("renders without errors", () => {
    render(
      <SnackBarProvider>
        <PatientRelationship patientData={props} />
      </SnackBarProvider>
    );
  });

  it("calls handlesort ", async () => {
    const { getByTestId } = render(
      <SnackBarProvider>
        <PatientRelationship patientData={props} />
      </SnackBarProvider>
    );
    const column = getByTestId("sort-click-name");
    fireEvent.click(column);
  });

  it("calls handlesort ", async () => {
    const { getByTestId } = render(
      <SnackBarProvider>
        <PatientRelationship patientData={props} />
      </SnackBarProvider>
    );
    const column = getByTestId("sort-click-name");
    fireEvent.click(column);
    fireEvent.click(column);
  });

  it("renders columns without errors", async () => {
    mockedAxios.post.mockResolvedValue({
      data: {
        Result: {
          Results: [
            {
              Id: 12,
              RelatedPatientId: 2,
              Name: "lima",
              Relation: "Spouse",
              Date: "2023-05-04T09:47:52.6978458",
            },
            {
              Id: 13,
              RelatedPatientId: 2,
              Name: "aaa",
              Relation: "Father",
              Date: "2023-05-04T09:47:52.6978458",
            },
          ],
          CurrentPage: 1,
          PageCount: 3,
          PageSize: 10,
          RowCount: 21,
        },
        SuccessMessage: "Patient Relationship returned Successfully",
      },
    });
    const { getByTestId } = render(
      <SnackBarProvider>
        <PatientRelationship patientData={props} />
      </SnackBarProvider>
    );
    await waitFor(() => {
      expect(getPatientRelationships).toHaveBeenCalled();
    });
    waitFor(() => {
      const relatedPatientId = getByTestId("rowData-relatedPatientId-12");
      expect(relatedPatientId).toBeInTheDocument();
      const name = getByTestId("rowData-name-12");
      expect(name).toBeInTheDocument();
      const relation = getByTestId("rowData-relation-12");
      expect(relation).toBeInTheDocument();
      const date = getByTestId("rowData-date-12");
      expect(date).toBeInTheDocument();
    });
  });

  it("renders for catch block", async () => {
    mockedAxios.post.mockRejectedValue({
      response: {
        data: {
          Error: {
            Message: "Error",
          },
        },
      },
    });
    const { getByTestId } = render(
      <SnackBarProvider>
        <PatientRelationship patientData={props} />
      </SnackBarProvider>
    );
    expect(getPatientRelationships).toHaveBeenCalled();
  });

  it("renders columns without errors empty rows", async () => {
    const emptyRows = 5;
    mockedAxios.post.mockResolvedValue({
      data: {
        Result: {
          Results: [],
          CurrentPage: 0,
          PageCount: 0,
          PageSize: 0,
          RowCount: 0,
        },
        SuccessMessage: null,
      },
    });

    const { getByTestId } = render(
      <SnackBarProvider>
        <PatientRelationship patientData={props} />
      </SnackBarProvider>
    );
    waitFor(() => {
      const emptyCell = getByTestId("empty-cell");
      expect(emptyCell).toBeInTheDocument();
    });
  });

  it("delete button click handle", async () => {
    const { getByTestId } = render(
      <SnackBarProvider>
        <PatientRelationship patientData={props} />
      </SnackBarProvider>
    );

    const deleteActionButton = await waitFor(() => {
      return getByTestId("delete-action-12");
    });
    fireEvent.click(deleteActionButton);
    await waitFor(() => {
      const deleteModalComponent = getByTestId("del-modal-comp");
      expect(deleteModalComponent).toBeInTheDocument();
    });
  });

  it("edit button click handle", async () => {
    const { getByTestId } = render(
      <SnackBarProvider>
        <PatientRelationship patientData={props} />
      </SnackBarProvider>
    );

    const editActionButton = await waitFor(() => {
      return getByTestId("edit-action-12");
    });
    fireEvent.click(editActionButton);
  });

  it("add new relation btn click handle", async () => {
    const { getByTestId } = render(
      <SnackBarProvider>
        <PatientRelationship patientData={props} />
      </SnackBarProvider>
    );

    const addNewRelationButton = await waitFor(() => {
      return getByTestId("add-new-relation-btn");
    });
    fireEvent.click(addNewRelationButton);
  });

  it("related patient id click handle", async () => {
    const { getByTestId } = render(
      <SnackBarProvider>
        <PatientRelationship patientData={props} />
      </SnackBarProvider>
    );

    const relatedPatientIdLink = await waitFor(() => {
      return getByTestId("rowData-relatedPatientId-12");
    });
    fireEvent.click(relatedPatientIdLink);
  });
});
