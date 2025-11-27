import React from "react";
import { render, fireEvent } from "@testing-library/react";
import SendSmsMyAccount from "../SendSmsMyAccount";
import { SendSmsMyAccountProps } from "@/types/patientCommunication.types";
import "@testing-library/jest-dom/extend-expect";

describe("SendSmsMyAccount", () => {
  const mockData: SendSmsMyAccountProps = {
    myAccountSendSms: {
      smsContent: {
        value: "",
        error: "",
      },
      smsVariables: [],
    },
    setMyAccountSendSms: jest.fn(),
    smsVariables: [],
  };

  test("Renders correctly", () => {
    render(<SendSmsMyAccount {...mockData} />);
  });
  test("updates myAccountSendSms state when multiselect dropdown value changes", async () => {
    const { getAllByTestId } = render(<SendSmsMyAccount {...mockData} />);
    const allAutoComplete = await getAllByTestId("multi-select");
    for (let i = 0; i < allAutoComplete.length; i++) {
      const input = (await allAutoComplete[i].querySelector(
        "input"
      )) as HTMLInputElement;
      expect(input).toBeInTheDocument();
      fireEvent.change(input, {
        target: { value: "Option 1" },
      });
      fireEvent.keyDown(input, { key: "ArrowDown" });
      fireEvent.keyDown(input, { key: "Enter" });
    }
  });

  test("updates myAccountSendSms state when textarea value changes", () => {
    const { getByTestId } = render(<SendSmsMyAccount {...mockData} />);
    const textarea = getByTestId("smsContent");
    fireEvent.change(textarea, { target: { value: "New SMS content" } });
    expect(mockData.setMyAccountSendSms).toHaveBeenCalledTimes(1);
  });

  test("show the divider when showDivider is true", () => {
    const { getByTestId } = render(
      <SendSmsMyAccount {...mockData} showDivider={true} />
    );
    const divider = getByTestId("divider");
    expect(divider).toBeInTheDocument();
  });
});
