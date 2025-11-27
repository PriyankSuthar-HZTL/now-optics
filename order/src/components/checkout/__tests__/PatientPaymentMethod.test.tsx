import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import PatientPaymentMethod from "../paymentMethod/patientPaymentMethod/PatientPaymentMethod";
import {
  PATIENT_PAYMENT_METHOD_TYPE,
} from "@/constants/checkout.constants";

test("renders PatientPaymentMethod component without errors", () => {
  render(
    <PatientPaymentMethod
      setPatientPaymentMethod={() => {}}
      patientPaymentMethod={PATIENT_PAYMENT_METHOD_TYPE.CARD}
    />
  );
});

test("selects credit/debit card payment method", () => {
  const setPatientPaymentMethod = jest.fn();
  render(
    <PatientPaymentMethod
      setPatientPaymentMethod={setPatientPaymentMethod}
      patientPaymentMethod={PATIENT_PAYMENT_METHOD_TYPE.PAYPAL}
    />
  );

  const creditDebitCardRadio = screen.getByLabelText("Credit/Debit Card");
  fireEvent.click(creditDebitCardRadio);

  expect(setPatientPaymentMethod).toHaveBeenCalledWith(
    PATIENT_PAYMENT_METHOD_TYPE.CARD
  );
});

test("selects Paypal payment method", () => {
  const setPatientPaymentMethod = jest.fn();
  render(
    <PatientPaymentMethod
      setPatientPaymentMethod={setPatientPaymentMethod}
      patientPaymentMethod={PATIENT_PAYMENT_METHOD_TYPE.CARD}
    />
  );

  const paypalRadio = screen.getByLabelText("Paypal");
  fireEvent.click(paypalRadio);

  expect(setPatientPaymentMethod).toHaveBeenCalledWith(
    PATIENT_PAYMENT_METHOD_TYPE.PAYPAL
  );
});

test("updates selected month value", () => {
  render(
    <PatientPaymentMethod
      setPatientPaymentMethod={() => {}}
      patientPaymentMethod={PATIENT_PAYMENT_METHOD_TYPE.CARD}
    />
  );

  const monthSelect = screen.getByLabelText("Month") as HTMLInputElement;
  fireEvent.change(monthSelect, { target: { value: "02" } });

  expect(monthSelect.value).toBe("02");
});
