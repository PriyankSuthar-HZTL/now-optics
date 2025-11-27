import React from "react";

import "@testing-library/jest-dom";
import { fireEvent, render, waitFor } from "@testing-library/react";
import { archiveNote, deleteNote, getAllNotes } from "@/service/notes.service";

import PatientNotes from "../PatientNotes";

jest.mock("@/service/notes.service", () => ({
  getAllNotes: jest.fn().mockResolvedValue({
    data: {
      Error: null,
      Result: {
        Results: [
          {
            Id: 12,
            PatientId: 2,
            Date: "2023-05-04T09:47:52.6978458",
            OrderNumber: null,
            Category: "Rx Update",
            Summary: "Shipping on hold",
            CreatedBy: "System User",
            UserRole: null,
            ModifiedBy: "Shubham Saxena User",
            IsManualArchiveAllowed: false,
            IsActive: false,
            IsArchived: true,
            IsAlertSet: true,
          },
          {
            Id: 13,
            PatientId: 2,
            Date: "2023-05-04T09:48:28.9321242",
            OrderNumber: null,
            Category: "Rx Update",
            Summary: "Shipping released",
            CreatedBy: "System User",
            UserRole: null,
            ModifiedBy: "Shubham Saxena User",
            IsManualArchiveAllowed: false,
            IsActive: false,
            IsArchived: true,
            IsAlertSet: true,
          },
          {
            Id: 14,
            PatientId: 2,
            Date: "2023-05-08T06:57:24.7386496",
            OrderNumber: null,
            Category: "Sales",
            Summary: "need new Rx",
            CreatedBy: "System User",
            UserRole: null,
            ModifiedBy: "System User",
            IsManualArchiveAllowed: true,
            IsActive: true,
            IsArchived: true,
            IsAlertSet: true,
          },
          {
            Id: 15,
            PatientId: 2,
            Date: "2023-05-08T06:58:34.6556523",
            OrderNumber: null,
            Category: "Rx Update",
            Summary: "error in Rx",
            CreatedBy: "System User",
            UserRole: null,
            ModifiedBy: "System User",
            IsManualArchiveAllowed: false,
            IsActive: true,
            IsArchived: false,
            IsAlertSet: true,
          },
          {
            Id: 16,
            PatientId: 2,
            Date: "2023-05-08T06:58:47.8009834",
            OrderNumber: null,
            Category: "Rx Update",
            Summary: "order on hold",
            CreatedBy: "System User",
            UserRole: null,
            ModifiedBy: "System User",
            IsManualArchiveAllowed: false,
            IsActive: true,
            IsArchived: false,
            IsAlertSet: false,
          },
        ],
        CurrentPage: 1,
        PageCount: 8,
        PageSize: 5,
        RowCount: 36,
      },
      SuccessMessage: "Patient Notes returned Successfully",
    },
  }),
  archiveNote: jest.fn().mockResolvedValue(Promise.resolve()),
  deleteNote: jest.fn().mockResolvedValue(Promise.resolve()),
}));

describe("testing", () => {
  it("renders without errors", () => {
    render(<PatientNotes />);
  });

  it("calls handlesort ", async () => {
    const { getByTestId } = render(<PatientNotes />);
    const column = getByTestId("sort-click-Date");
    fireEvent.click(column);
  });

  it("renders add new note button", async () => {
    const { getByTestId } = render(<PatientNotes />);
    const addNewNoteButton = getByTestId("add-new-note");
    expect(addNewNoteButton).toBeInTheDocument();
  });

  it("renders columns without errors", async () => {
    const { getByTestId } = render(<PatientNotes />);
    const dateColumn = getByTestId("notes-table-Date");
    expect(dateColumn).toBeInTheDocument();
    const orderNumberColumn = getByTestId("notes-table-OrderNumber");
    expect(orderNumberColumn).toBeInTheDocument();
    const categoryColumn = getByTestId("notes-table-Category");
    expect(categoryColumn).toBeInTheDocument();
    const summaryColumn = getByTestId("notes-table-Summary");
    expect(summaryColumn).toBeInTheDocument();
    const createdByColumn = getByTestId("notes-table-CreatedBy");
    expect(createdByColumn).toBeInTheDocument();
    const userRoleColumn = getByTestId("notes-table-UserRole");
    expect(userRoleColumn).toBeInTheDocument();
    const modifiedByColumn = getByTestId("notes-table-ModifiedBy");
    expect(modifiedByColumn).toBeInTheDocument();
    const actionColumn = getByTestId("notes-table-Action");
    expect(actionColumn).toBeInTheDocument();
  });

  it("renders data without errors", async () => {
    const { getByTestId } = render(<PatientNotes />);
    await waitFor(() => {
      const dateColumn = getByTestId("notes-datetime-12");
      expect(dateColumn).toBeInTheDocument();
      const orderNumberColumn = getByTestId("notes-orderNumber-12");
      expect(orderNumberColumn).toBeInTheDocument();
      const categoryColumn = getByTestId("notes-category-12");
      expect(categoryColumn).toBeInTheDocument();
      const summaryColumn = getByTestId("notes-summary-12");
      expect(summaryColumn).toBeInTheDocument();
      const createdByColumn = getByTestId("notes-createdBy-12");
      expect(createdByColumn).toBeInTheDocument();
      const userRoleColumn = getByTestId("notes-userRole-12");
      expect(userRoleColumn).toBeInTheDocument();
      const modifiedByColumn = getByTestId("notes-modifiedBy-12");
      expect(modifiedByColumn).toBeInTheDocument();
    });
  });

  it("opens filter popover when filter icon is clicked", async () => {
    const { getByTestId } = render(<PatientNotes />);
    const filterIconClick = getByTestId("filter-icon-Category");
    fireEvent.click(filterIconClick);
    waitFor(() => {
      const filterPopover = getByTestId("filter-popover");
      expect(filterPopover).toBeInTheDocument();
    });
  });

  it("calls getAllNotes when rendered", async () => {
    render(<PatientNotes />);
    waitFor(() => {
      expect(getAllNotes).toBeCalled();
    });
  });

  it("calls deleteNote on click on delete note icon", async () => {
    const { getByTestId } = render(<PatientNotes />);
    waitFor(() => {
      const deleteIcon = getByTestId("notes-table-delete-icon-12");
      fireEvent.click(deleteIcon);
      expect(deleteNote).toBeCalled();
    });
  });

  it("calls archiveNote on click on delete note icon", async () => {
    const { getByTestId } = render(<PatientNotes />);
    waitFor(() => {
      const archiveIcon = getByTestId("notes-table-archive-icon-12");
      fireEvent.click(archiveIcon);
      expect(archiveNote).toBeCalled();
    });
  });

  it("renders AddNotesModal on click on Add Notes button", async () => {
    const { getByTestId } = render(<PatientNotes />);
    const addNewNoteButton = getByTestId("add-new-note");
    fireEvent.click(addNewNoteButton);
    waitFor(() => {
      const addNotesModal = getByTestId("add-notes-modal");
      expect(addNotesModal).toBeInTheDocument();
    });
  });

  it("renders AddAndViewCommentsModal on click on view comments icon", async () => {
    const { getByTestId } = render(<PatientNotes />);
    waitFor(() => {
      const openCommentsButton = getByTestId(
        "notes-table-openComments-icon-12"
      );
      fireEvent.click(openCommentsButton);
    });
    waitFor(() => {
      const addAndViewCommentsModal = getByTestId(
        "add-and-view-comments-modal"
      );
      expect(addAndViewCommentsModal).toBeInTheDocument();
    });
  });

  it("renders error icon without error", async () => {
    const { getByTestId } = render(<PatientNotes />);
    waitFor(() => {
      const errorIcon = getByTestId("notes-table-error-icon-12");
      expect(errorIcon).toBeInTheDocument();
    });
  });

  it("renders view notes options without error", async () => {
    const { getByTestId } = render(<PatientNotes />);
    const viewNotesOptions = getByTestId("select-view-notes-option");
    expect(viewNotesOptions).toBeInTheDocument();
  });
});
