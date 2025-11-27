import React from "react";
import dayjs from "dayjs";

import "@testing-library/jest-dom";
import { addNewNote } from "@/service/notes.service";
import { fireEvent, render, waitFor } from "@testing-library/react";

import AddNotesModal from "../AddNotesModal";

jest.mock("@/service/notes.service", () => ({
  addNewNote: jest.fn().mockResolvedValue(Promise.resolve()),
}));

describe("testing ", () => {
  it("renders the component correctly when opened", () => {
    const { getByTestId } = render(
      <AddNotesModal
        modalOpen={true}
        setModalOpen={jest.fn()}
        patientId={2}
        getNotes={jest.fn()}
      />
    );
    const addNoteHeading = getByTestId("add-note-heading-text");
    expect(addNoteHeading).toBeInTheDocument();
  });

  it("renders the component correctly when not opened", () => {
    const { queryByTestId } = render(
      <AddNotesModal
        modalOpen={false}
        setModalOpen={jest.fn()}
        patientId={2}
        getNotes={jest.fn()}
      />
    );
    expect(queryByTestId("add-note-heading-text")).not.toBeInTheDocument();
  });

  it("closes the modal when cross button is clicked", () => {
    const { queryByTestId, getByTestId } = render(
      <AddNotesModal
        modalOpen={true}
        setModalOpen={jest.fn()}
        patientId={2}
        getNotes={jest.fn()}
      />
    );
    const crossButton = getByTestId("add-note-cross-button");
    expect(getByTestId("add-note-heading-text")).toBeInTheDocument();
    fireEvent.click(crossButton);
    waitFor(() => {
      expect(queryByTestId("add-note-heading-text")).not.toBeInTheDocument();
    });
  });

  it("calls addNewNote on adding notes", () => {
    const { getByTestId } = render(
      <AddNotesModal
        modalOpen={true}
        setModalOpen={jest.fn()}
        patientId={2}
        getNotes={jest.fn()}
      />
    );
    const addNotesSubmitButton = getByTestId("add-note-submit-button");
    fireEvent.click(addNotesSubmitButton);
    waitFor(() => {
      expect(addNewNote).toBeCalled();
    });
  });

  it("renders current date and time without error", () => {
    const { getByTestId } = render(
      <AddNotesModal
        modalOpen={true}
        setModalOpen={jest.fn()}
        patientId={2}
        getNotes={jest.fn()}
      />
    );
    waitFor(() => {
      const addNotesDateTimePicker = getByTestId("add-notes-date-time-picker");
      expect(addNotesDateTimePicker).toContain(dayjs());
    });
  });

  it("renders the component correctly when form has errors", async () => {
    jest.mock("react-hook-form", () => ({
      ...jest.requireActual("react-hook-form"),
      useForm: () => ({
        handleSubmit: () => jest.fn(),
        register: jest.fn(),
        control: {
          register: jest.fn(),
          unregister: jest.fn(),
          getFieldState: jest.fn(),
          _names: {
            array: new Set("test"),
            mount: new Set("test"),
            unMount: new Set("test"),
            watch: new Set("test"),
            focus: "test",
            watchAll: false,
          },
          _subjects: {
            watch: jest.fn(),
            array: jest.fn(),
            state: jest.fn(),
          },
          _getWatch: jest.fn(),
          _formValues: ["test"],
          _defaultValues: ["test"],
        },
        getValues: () => {
          return [];
        },
        setValue: () => jest.fn(),
        formState: jest.fn().mockResolvedValue({
          errors: {
            note: {
              message: "Note is required",
              type: "required",
            },
            categorty: {
              message: "Category is required",
              type: "required",
            },
          },
        }),
        watch: () => jest.fn(),
      }),
      Controller: () => [],
      useSubscribe: () => ({
        r: { current: { subject: { subscribe: () => jest.fn() } } },
      }),
    }));

    const { getByTestId } = render(
      <AddNotesModal
        modalOpen={true}
        setModalOpen={jest.fn()}
        patientId={2}
        getNotes={jest.fn()}
      />
    );

    await waitFor(() => {
      const addNotesSubmitButton = getByTestId("add-note-submit-button");
      fireEvent.click(addNotesSubmitButton);
    });

    await waitFor(() => {
      const noteFieldError = getByTestId("add-notes-form-error-note");
      expect(noteFieldError).toBeInTheDocument();
      const categoryFieldError = getByTestId("add-notes-form-error-category");
      expect(categoryFieldError).toBeInTheDocument();
    });
  });
});
