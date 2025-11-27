import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import PayInformationModal from "../PayInformationModal";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";

jest.mock("../../../../../../service/payInformation.service", () => ({
  GetMasterLoopupByType: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: [
          {
            Id: 420,
            Code: "01",
            Description: "MRS",
          },
          {
            Id: 421,
            Code: "03",
            Description: "1099",
          },
          {
            Id: 422,
            Code: "04",
            Description: "W2",
          },
        ],
        SuccessMessage: "Look ups get successfully",
      },
    })
  ),
  AddPayInformationApi: jest.fn(() => Promise.resolve({
    data: {
      "Error": null,
      "Result": null,
      "SuccessMessage": "Doctor's pay info saved successfully."
    }
  })),
}));

describe("PayInformationModal", () => {
  test("renders the component", () => {
    render(
      <SnackBarProvider>
        <PayInformationModal
          action="add"
          handleClose={() => { }}
          payinformationArray={[]}
          setPayinformationArray={() => { }}
          prefilledFormData={null}
          Id={0}
          doctorId={0}
        />
      </SnackBarProvider>
    );

  });

  test("renders the component with update test", () => {
    render(
      <SnackBarProvider>
        <PayInformationModal
          action="update"
          handleClose={() => { }}
          payinformationArray={[]}
          setPayinformationArray={() => { }}
          prefilledFormData={null}
          Id={0}
          doctorId={107}
        />
      </SnackBarProvider>
    );

  });

  test("calls handleClose when close button is clicked", () => {
    const handleCloseMock = jest.fn();
    render(
      <SnackBarProvider>
        <PayInformationModal
          action="add"
          handleClose={handleCloseMock}
          payinformationArray={[]}
          setPayinformationArray={() => { }}
          prefilledFormData={null}
          Id={0}
          doctorId={0}
        />
      </SnackBarProvider>
    );

    const closeButton = screen.getByTestId("add-new-rule-modal-close-button");
    fireEvent.click(closeButton);

    expect(handleCloseMock).toHaveBeenCalledTimes(1);
  });

  test("checks the handle change function", async () => {
    const handleClose = jest.fn();
    const { getByTestId } = render(
      <SnackBarProvider>
        <PayInformationModal
          action="add"
          handleClose={handleClose}
          payinformationArray={[]}
          setPayinformationArray={() => { }}
          prefilledFormData={null}
          Id={0}
          doctorId={0}
        />
      </SnackBarProvider>
    );
    const department = (await getByTestId("department-select").querySelector(
      "input"
    )) as HTMLInputElement;
  });

  test("clicks the handleSave", () => {
    const setPayinformationArray = jest.fn();
    const handleClose = jest.fn();
    render(
      <SnackBarProvider>
        <PayInformationModal
          action="add"
          handleClose={handleClose}
          payinformationArray={[]}
          setPayinformationArray={setPayinformationArray}
          prefilledFormData={null}
          Id={0}
          doctorId={0}
        />
      </SnackBarProvider>
    );
    const button = screen.getByTestId("save-btn");
    act(() => {
      fireEvent.click(button);
    });

  });

  test("handles input change", async () => {
    const setPayinformationArray = jest.fn();
    const handleClose = jest.fn();

    const { getByTestId } = render(
      <SnackBarProvider>
        <PayInformationModal
          action="add"
          handleClose={handleClose}
          payinformationArray={[]}
          setPayinformationArray={setPayinformationArray}
          prefilledFormData={null}
          Id={0}
          doctorId={0}
        />
      </SnackBarProvider>
    );
    const payRateTypeInput = (await getByTestId("input-payRate").querySelector(
      "input"
    )) as HTMLInputElement;
    const bonusRatePerExamInput = (await getByTestId(
      "input-bonusRatePerExam"
    ).querySelector("input")) as HTMLInputElement;
    const bonusExamLimitInput = (await getByTestId(
      "input-bonusExamLimit"
    ).querySelector("input")) as HTMLInputElement;
    const mrsExamAuditRateInput = (await getByTestId(
      "input-mrsexamPayRate"
    ).querySelector("input")) as HTMLInputElement;

    const expirationDate = (await getByTestId("startDate")) as HTMLInputElement;
    fireEvent.change(expirationDate, { target: { value: "02/08/2023" } });
    expect(expirationDate.value).toBe("02/08/2023");
    fireEvent.change(payRateTypeInput, { target: { value: '231' } });
    fireEvent.change(bonusRatePerExamInput, { target: { value: '21' } });
    fireEvent.change(bonusExamLimitInput, { target: { value: '91' } });
    fireEvent.change(mrsExamAuditRateInput, { target: { value: '901' } });

    const btnSave = screen.getByTestId("save-btn") as HTMLInputElement;
    fireEvent.click(btnSave);
  });

  test("handles input change update add", async () => {
    const setPayinformationArray = jest.fn();
    const handleClose = jest.fn();

    const { getByTestId } = render(
      <SnackBarProvider>
        <PayInformationModal
          action="update"
          handleClose={handleClose}
          payinformationArray={[]}
          setPayinformationArray={setPayinformationArray}
          prefilledFormData={null}
          Id={0}
          doctorId={107}
        />
      </SnackBarProvider>
    );
    const payRateTypeInput = (await getByTestId("input-payRate").querySelector(
      "input"
    )) as HTMLInputElement;
    const bonusRatePerExamInput = (await getByTestId(
      "input-bonusRatePerExam"
    ).querySelector("input")) as HTMLInputElement;
    const bonusExamLimitInput = (await getByTestId(
      "input-bonusExamLimit"
    ).querySelector("input")) as HTMLInputElement;
    const mrsExamAuditRateInput = (await getByTestId(
      "input-mrsexamPayRate"
    ).querySelector("input")) as HTMLInputElement;

    const expirationDate = (await getByTestId("startDate")) as HTMLInputElement;
    fireEvent.change(expirationDate, { target: { value: "02/08/2023" } });
    expect(expirationDate.value).toBe("02/08/2023");
    fireEvent.change(payRateTypeInput, { target: { value: '231' } });
    fireEvent.change(bonusRatePerExamInput, { target: { value: '21' } });
    fireEvent.change(bonusExamLimitInput, { target: { value: '91' } });
    fireEvent.change(mrsExamAuditRateInput, { target: { value: '901' } });

    const btnSave = screen.getByTestId("save-btn") as HTMLInputElement;
    fireEvent.click(btnSave);
  });

  //TODO: ADD TEST CASE For UPDATE
});
