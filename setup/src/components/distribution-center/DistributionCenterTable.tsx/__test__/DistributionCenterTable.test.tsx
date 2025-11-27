import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import { DistributionResponseMockDTO } from "@/mocks/distribution-center.mock";
import {
  Distribution,
  DistributionTableProp,
} from "@/types/DistributionCenter.types";
import DistributionCenterTable from "../DistributionCenterTable";
import { fireEvent, render, screen } from "@testing-library/react";


const handleSort = jest.fn();
const setAnchorElMock = jest.fn();
const setFilterStateValueMock = jest.fn();
const handleDeleteMock = jest.fn()

const props: DistributionTableProp = {
  data: DistributionResponseMockDTO.Results as Distribution[],
  handleSort: handleSort,
  filterOptions: [],
  setFilterOptions: jest.fn(),
  filterStateValues: {
    tableHeader: "",
    filterOpertor: "",
    filterTextValue: "",
  },
  setFilterStateValues: setFilterStateValueMock,
  setAnchorEl: setAnchorElMock,
  deletedOnly: false,
  handleDeleteDC: handleDeleteMock
};

describe("DistributionCenterTable", () => {
  test("Render correctly", async () => {
    render(
      <SnackBarProvider>
        <DistributionCenterTable {...props} />
      </SnackBarProvider>
    );
  });

  test("Display all the distribution data", async () => {
    render(
      <SnackBarProvider>
        <DistributionCenterTable {...props} />
      </SnackBarProvider>
    );
    const tablerow = screen.getAllByTestId("dc-row");
    expect(tablerow.length).toBe(3);
  });

  test("Trigger sort event", () => {
    render(
      <SnackBarProvider>
        <DistributionCenterTable {...props} />
      </SnackBarProvider>
    );
    const sortButtons = screen.getAllByTestId('sort-click');
    fireEvent.click(sortButtons[0]);
    expect(handleSort).toHaveBeenCalled()
  });

  test("Trigger Filter Event", () => {
    render(
      <SnackBarProvider>
        <DistributionCenterTable {...props} />
      </SnackBarProvider>
    );
    const filterButtons = screen.getAllByTestId('filter-click');
    fireEvent.click(filterButtons[0]);
    expect(setFilterStateValueMock).toHaveBeenCalled();
    expect(setAnchorElMock).toHaveBeenCalled();
  });
  
  test("Check delete action", async () => {
    render(
      <SnackBarProvider>
        <DistributionCenterTable {...props} />
      </SnackBarProvider>
    );
    const deleteBtn = screen.getAllByTestId('delete-icon-btn');
    fireEvent.click(deleteBtn[0]);
  });

});
