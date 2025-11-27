import React from "react";
import { render, fireEvent } from "@testing-library/react";

import { DeviceMockDTO } from "@/types/Store.types";

import EditDeviceModal from "../EditDeviceModal";
import { deviceMockData } from "@/mocks/device.mock";

describe("testing edit device modal", () => { 
  const props: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    deviceData: DeviceMockDTO;
  } = {
    setModalOpen: jest.fn(),
    deviceData: deviceMockData[0],
  };
  const data = deviceMockData[0].SerialNumber;
  it("renders the component correctly", () => {
    render(
      <EditDeviceModal
        setModalOpen={function (value: React.SetStateAction<boolean>): void {
          throw new Error("Function not implemented.");
        }}
        deviceData={deviceMockData[0]}
      />
    );
  });

  it("check default radio button", () => {
    const { getByTestId } = render(<EditDeviceModal {...props} />);
    const defaultRadio = getByTestId("default-radio-button").querySelector("input") as HTMLInputElement;
    fireEvent.click(defaultRadio);
    expect(defaultRadio.checked).toBe(true);
  });

  it("check default refund radio button", () => {
    const { getByTestId } = render(<EditDeviceModal {...props} />);
    const defaultRadioForRefund = getByTestId("default-for-refund-radio-button").querySelector("input") as HTMLInputElement;
    fireEvent.click(defaultRadioForRefund);
    expect(defaultRadioForRefund.checked).toBe(true);
  });

  it("submit form with valid data", () => {
    const { getByTestId } = render(<EditDeviceModal {...props} />);

    const serialInput = (getByTestId(
      "device-serial-number"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(serialInput, { target: { value: "C030UQ91060222" } });

    const terminalInput = (getByTestId(
      "device-terminal-id"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(terminalInput, { target: { value: "1254" } });

    const submitButton = getByTestId(
      "edit-device-submit-button"
    );

    fireEvent.submit(submitButton);
  });

  it("submit form with invalid data", () => {
    const { getByTestId } = render(<EditDeviceModal {...props} />);

    const serialInput = (getByTestId(
      "device-serial-number"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(serialInput, { target: { value: "" } });

    const terminalInput = (getByTestId(
      "device-terminal-id"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(terminalInput, { target: { value: "" } });

    const submitButton = getByTestId(
      "edit-device-submit-button"
    );

    fireEvent.submit(submitButton);
  });

  it("remove default checked", async () => {
    const { getByTestId } = render(<EditDeviceModal {...props} />);

    const removeDefaultChecked = (await getByTestId(
      "remove-default"
    )) as HTMLAnchorElement;
    fireEvent.click(removeDefaultChecked);
  });

  it("Close modal", async () => {
    const { getByTestId } = render(<EditDeviceModal {...props} />);

    const closeButton = (await getByTestId(
      "edit-device-modal-close-button"
    )) as HTMLButtonElement;

    fireEvent.click(closeButton);
  });
});
