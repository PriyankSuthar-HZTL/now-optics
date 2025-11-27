import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import SendSms from "../SendSms";

describe("SendSms", () => {
  it("renders without errors", () => {
    const setSendSmsDataMock = jest.fn();
    const sendSmsData = {
      smsContent: { value: "", error: "" },
      smsContentTwo: { value: "", error: "" },
      smsVariable: [],
      smsVariableTwo: [],
    };

    render(
      <SendSms
        sendSmsData={sendSmsData}
        setSendSmsData={setSendSmsDataMock}
        list={[]}
      />
    );
  });

  it("all text area work fine", () => {
    const setSendSmsDataMock = jest.fn();
    const sendSmsData = {
      smsContent: { value: "", error: "" },
      smsContentTwo: { value: "", error: "" },
      smsVariable: [],
      smsVariableTwo: [],
    };

    const { getAllByPlaceholderText } = render(
      <SendSms
        sendSmsData={sendSmsData}
        setSendSmsData={setSendSmsDataMock}
        list={[]}
      />
    );
    const textAreas = getAllByPlaceholderText(
      "Hello <<1>>, Please access your account here <<2>>."
    );
    fireEvent.change(textAreas[0], { target: { value: "Option 1" } });
    fireEvent.change(textAreas[1], { target: { value: "Option 2" } });
  });
  it("handles change of SMS Content input", () => {
    const setSendSmsDataMock = jest.fn();
    const sendSmsData = {
      smsContent: { value: "", error: "" },
      smsContentTwo: { value: "", error: "" },
      smsVariable: [],
      smsVariableTwo: [],
    };

    render(
      <SendSms
        sendSmsData={sendSmsData}
        setSendSmsData={setSendSmsDataMock}
        list={[]}
      />
    );

    const smsContentInput = screen.getByLabelText("SMS Content");
    fireEvent.change(smsContentInput, {
      target: { value: "Hello, this is a test SMS." },
    });

    expect(setSendSmsDataMock).toHaveBeenCalledTimes(1);
    expect(setSendSmsDataMock).toHaveBeenCalledWith(expect.any(Function));
  });
  it("handles change of SMS Variable", async () => {
    const setSendSmsDataMock = jest.fn();
    const sendSmsData = {
      smsContent: { value: "", error: "" },
      smsContentTwo: { value: "", error: "" },
      smsVariable: [],
      smsVariableTwo: [],
    };

    render(
      <SendSms
        sendSmsData={sendSmsData}
        setSendSmsData={setSendSmsDataMock}
        list={[]}
      />
    );

    const selectedSmsVariables = [{ value: "Var1" }, { value: "Var2" }];
    const multiSelectDropdown = screen.getAllByTestId("multi-select");
    for (let i = 0; i < multiSelectDropdown.length; i++) {
      const input = (await multiSelectDropdown[i].querySelector(
        "input"
      )) as HTMLInputElement;

      fireEvent.change(input, {
        target: { value: "Option 1" },
      });
      fireEvent.keyDown(input, { key: "ArrowDown" });
      fireEvent.keyDown(input, { key: "Enter" });
    }

    expect(setSendSmsDataMock).toHaveBeenCalledTimes(1);
    expect(setSendSmsDataMock).toHaveBeenCalledWith(expect.any(Function));
  });
  it("showBorder displays border", () => {
    const setSendSmsDataMock = jest.fn();
    const sendSmsData = {
      smsContent: { value: "", error: "" },
      smsContentTwo: { value: "", error: "" },
      smsVariable: [],
      smsVariableTwo: [],
    };

    render(
      <SendSms
        sendSmsData={sendSmsData}
        setSendSmsData={setSendSmsDataMock}
        list={[]}
        showDivider={true}
      />
    );

    const border = screen.getByTestId("divider");
    expect(border).toBeInTheDocument();
  });
});
