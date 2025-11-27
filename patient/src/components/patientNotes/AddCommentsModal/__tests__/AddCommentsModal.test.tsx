import React from "react";

import "@testing-library/jest-dom";
import { fireEvent, render, waitFor } from "@testing-library/react";
import { addNoteComments } from "@/service/notes.service";

import AddCommentsModal from "../AddCommentsModal";

jest.mock("@/service/notes.service", () => ({
  getNoteComments: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: [
        {
          Id: 11,
          PatientNoteId: 14,
          Date: "2023-05-09T08:01:30.3847382",
          CreatedBy: "System User",
          Comment: "Appointment scheduled",
        },
        {
          Id: 12,
          PatientNoteId: 14,
          Date: "2023-05-17T09:18:12.8668132",
          CreatedBy: "System User",
          Comment: "Appointment scheduled",
        },
        {
          Id: 15,
          PatientNoteId: 14,
          Date: "2023-07-28T09:52:38.81741",
          CreatedBy: "Shubham Saxena User",
          Comment: "Test",
        },
        {
          Id: 17,
          PatientNoteId: 14,
          Date: "2023-08-04T07:22:23.7974154",
          CreatedBy: "Shubham Saxena User",
          Comment: "Test Comment",
        },
        {
          Id: 18,
          PatientNoteId: 14,
          Date: "2023-08-04T07:24:14.6142986",
          CreatedBy: "Shubham Saxena User",
          Comment: "Test comment 02",
        },
      ],
      SuccessMessage: "Patient Note Comments returned Successfully",
    },
  }),
  addNoteComments: jest.fn().mockResolvedValue(Promise.resolve()),
}));

describe("testing ", () => {
  it("renders the component correctly when opened", () => {
    const { getByTestId } = render(
      <AddCommentsModal
        currentNoteId={123}
        modalOpen={true}
        setModalOpen={jest.fn()}
      />
    );
    const addNoteHeading = getByTestId("add-note-heading-text");
    expect(addNoteHeading).toBeInTheDocument();
  });

  it("renders the component correctly when not opened", () => {
    const { queryByTestId, getByTestId } = render(
      <AddCommentsModal
        currentNoteId={123}
        modalOpen={false}
        setModalOpen={jest.fn()}
      />
    );
    expect(queryByTestId("add-note-heading-text")).not.toBeInTheDocument();
  });

  it("closes the modal when cross button is clicked", () => {
    const { queryByTestId, getByTestId } = render(
      <AddCommentsModal
        currentNoteId={123}
        modalOpen={true}
        setModalOpen={jest.fn()}
      />
    );
    const crossButton = getByTestId("add-note-cross-button");
    expect(getByTestId("add-note-heading-text")).toBeInTheDocument();
    fireEvent.click(crossButton);
    waitFor(() => {
      expect(queryByTestId("add-note-heading-text")).not.toBeInTheDocument();
    });
  });

  it("renders comments in table", async () => {
    const { getByTestId } = render(
      <AddCommentsModal
        currentNoteId={123}
        modalOpen={true}
        setModalOpen={jest.fn()}
      />
    );
    await waitFor(() => {
      const notesTableDateTime = getByTestId("notes-table-datetime-11");
      expect(notesTableDateTime).toBeInTheDocument();
      const notesTableCreatedBy = getByTestId("notes-table-createdBy-11");
      expect(notesTableCreatedBy).toBeInTheDocument();
      const notesTableComment = getByTestId("notes-table-comment-11");
      expect(notesTableComment).toBeInTheDocument();
    });
  });

  it("calls addNoteComments on adding notes", () => {
    const { getByTestId } = render(
      <AddCommentsModal
        currentNoteId={123}
        modalOpen={true}
        setModalOpen={jest.fn()}
      />
    );
    const notesShowAddCommentsForm = getByTestId(
      "notes-show-add-comments-form"
    );
    fireEvent.click(notesShowAddCommentsForm);
    waitFor(() => {
      const notesSubmitButton = getByTestId("notes-submit-button");
      fireEvent.click(notesSubmitButton);
    });
    waitFor(() => {
      expect(addNoteComments).toBeCalled();
    });
  });
});
