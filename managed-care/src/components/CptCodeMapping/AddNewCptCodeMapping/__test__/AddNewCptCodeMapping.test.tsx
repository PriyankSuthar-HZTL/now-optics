import { act, fireEvent, render } from "@testing-library/react";
import AddNewCptCodeMapping from "../AddNewCptCodeMapping";

describe("Add new CPT code mapping", () => {
  const props: { setModalOpen: React.Dispatch<React.SetStateAction<boolean>> } =
    {
      setModalOpen: jest.fn(),
    };

  it("render the component correctly", () => {
    render(<AddNewCptCodeMapping {...props} />);
  });

  it("insert data in all fields of add cpt code mapping form", async () => {
    const { getByTestId } = render(<AddNewCptCodeMapping {...props} />);

    const crrier = (await getByTestId(
      "add-new-cpt-code-mapping-carrier-select"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(crrier, { target: { value: "carrier-1" } });
    expect(crrier.value).toBe("carrier-1");

    const plan = (await getByTestId(
      "add-new-cpt-code-mapping-plan-select"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(plan, { target: { value: "plan-1" } });
    expect(plan.value).toBe("plan-1");

    const cptCode = (await getByTestId(
      "add-new-cpt-code-mapping-cpt-code-select"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(cptCode, { target: { value: "cptCode-1" } });
    expect(cptCode.value).toBe("cptCode-1");

    await act(async () => {
      const billingModifier = getByTestId(
        "add-new-cpt-code-mapping-billing-modifier-select"
      ) as HTMLElement;

      const billingModifierInput = billingModifier.querySelector(
        "input"
      ) as HTMLInputElement;
      fireEvent.change(billingModifierInput, {
        target: { value: "billingModifier-1" },
      });
      fireEvent.keyDown(billingModifier, { key: "ArrowDown" });
      fireEvent.keyDown(billingModifier, { key: "Enter" });

      expect(billingModifierInput.value).toBe("billingModifier-1");
    });

    const allowanceType = (await getByTestId(
      "add-new-cpt-code-mapping-allowance-type-select"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(allowanceType, { target: { value: "allowanceType-1" } });
    expect(allowanceType.value).toBe("allowanceType-1");

    const allowance = (await getByTestId(
      "add-new-cpt-code-mapping-allowance-input"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(allowance, { target: { value: 78 } });
    expect(allowance.value).toBe("78");

    const additonalAllowance = (await getByTestId(
      "add-new-cpt-code-mapping-additional-allowance-input"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(additonalAllowance, {
      target: { value: 98 },
    });
    expect(additonalAllowance.value).toBe("98");

    const patientOutOfPocket = (await getByTestId(
      "add-new-cpt-code-mapping-patient-out-of-pocket-input"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(patientOutOfPocket, {
      target: { value: 56 },
    });
    expect(patientOutOfPocket.value).toBe("56");

    const patientOutOfPocketPercentage = (await getByTestId(
      "add-new-cpt-code-mapping-patient-out-of-pocket-percentage-input"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(patientOutOfPocketPercentage, {
      target: { value: 65 },
    });
    expect(patientOutOfPocketPercentage.value).toBe("65");

    const insurancePayment = (await getByTestId(
      "add-new-cpt-code-mapping-insurance-payment-input"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(insurancePayment, {
      target: { value: 45 },
    });
    expect(insurancePayment.value).toBe("45");

    const insurancePaymentPercentage = (await getByTestId(
      "add-new-cpt-code-mapping-insurance-payment-percentage-input"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(insurancePaymentPercentage, {
      target: { value: 43 },
    });
    expect(insurancePaymentPercentage.value).toBe("43");

    const contractualWriteoff = (await getByTestId(
      "add-new-cpt-code-mapping-contractual-writeoff-input"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(contractualWriteoff, {
      target: { value: 23 },
    });
    expect(contractualWriteoff.value).toBe("23");

    const promptToEnterAllowance = (await getByTestId(
      "add-new-cpt-code-mapping-prompt-to-enter-allowance-checkbox"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(promptToEnterAllowance, { target: { checked: true } });
    expect(promptToEnterAllowance.checked).toBe(true);

    const doNotBillElectronically = (await getByTestId(
      "add-new-cpt-code-mapping-do-not-bill-electronically-checkbox"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(doNotBillElectronically, { target: { checked: true } });
    expect(doNotBillElectronically.checked).toBe(true);

    const remainingContractualWriteOff = (await getByTestId(
      "add-new-cpt-code-mapping-remaining-contractual-writeoff-checkbox"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(remainingContractualWriteOff, {
      target: { checked: true },
    });
    expect(remainingContractualWriteOff.checked).toBe(true);

    const applicableForAndAboveAge = (await getByTestId(
      "add-new-cpt-code-mapping-applicable-for-and-above-age-input"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(applicableForAndAboveAge, { target: { value: 12 } });
    expect(applicableForAndAboveAge.value).toBe("12");

    const contactLensGroup = (await getByTestId(
      "add-new-cpt-code-mapping-contact-lens-group-select"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(contactLensGroup, {
      target: { value: "contactLensGroup-1" },
    });
    expect(contactLensGroup.value).toBe("contactLensGroup-1");

    const noOfClBoxes = (await getByTestId(
      "add-new-cpt-code-mapping-no-of-cl-boxes-input"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(noOfClBoxes, { target: { value: 10 } });
    expect(noOfClBoxes.value).toBe("10");

    const forStandAloneExam = (await getByTestId(
      "add-new-cpt-code-mapping-for-standalone-exam-checkbox"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(forStandAloneExam, { target: { checked: true } });
    expect(forStandAloneExam.checked).toBe(true);
  });

  it("submit add new cpt code mapping form with valid data", async () => {
    const { getByTestId } = render(<AddNewCptCodeMapping {...props} />);

    const crrier = getByTestId(
      "add-new-cpt-code-mapping-carrier-select"
    ).querySelector("input") as HTMLInputElement;
    fireEvent.change(crrier, { target: { value: "carrier-1" } });

    const plan = getByTestId(
      "add-new-cpt-code-mapping-plan-select"
    ).querySelector("input") as HTMLInputElement;
    fireEvent.change(plan, { target: { value: "plan-1" } });

    const cptCode = getByTestId(
      "add-new-cpt-code-mapping-cpt-code-select"
    ).querySelector("input") as HTMLInputElement;
    fireEvent.change(cptCode, { target: { value: "cptCode-1" } });

    act(() => {
      const billingModifier = getByTestId(
        "add-new-cpt-code-mapping-billing-modifier-select"
      ) as HTMLElement;

      const billingModifierInput = billingModifier.querySelector(
        "input"
      ) as HTMLInputElement;
      fireEvent.change(billingModifierInput, {
        target: { value: "billingModifier-1" },
      });
      fireEvent.keyDown(billingModifier, { key: "ArrowDown" });
      fireEvent.keyDown(billingModifier, { key: "Enter" });
    });

    const allowanceType = getByTestId(
      "add-new-cpt-code-mapping-allowance-type-select"
    ).querySelector("input") as HTMLInputElement;
    fireEvent.change(allowanceType, { target: { value: "allowanceType-1" } });

    const allowance = getByTestId(
      "add-new-cpt-code-mapping-allowance-input"
    ).querySelector("input") as HTMLInputElement;
    fireEvent.change(allowance, { target: { value: 78 } });

    const additonalAllowance = getByTestId(
      "add-new-cpt-code-mapping-additional-allowance-input"
    ).querySelector("input") as HTMLInputElement;
    fireEvent.change(additonalAllowance, {
      target: { value: 98 },
    });

    const patientOutOfPocket = getByTestId(
      "add-new-cpt-code-mapping-patient-out-of-pocket-input"
    ).querySelector("input") as HTMLInputElement;
    fireEvent.change(patientOutOfPocket, {
      target: { value: 56 },
    });

    const patientOutOfPocketPercentage = getByTestId(
      "add-new-cpt-code-mapping-patient-out-of-pocket-percentage-input"
    ).querySelector("input") as HTMLInputElement;
    fireEvent.change(patientOutOfPocketPercentage, {
      target: { value: 65 },
    });

    const insurancePayment = getByTestId(
      "add-new-cpt-code-mapping-insurance-payment-input"
    ).querySelector("input") as HTMLInputElement;
    fireEvent.change(insurancePayment, {
      target: { value: 45 },
    });

    const insurancePaymentPercentage = getByTestId(
      "add-new-cpt-code-mapping-insurance-payment-percentage-input"
    ).querySelector("input") as HTMLInputElement;
    fireEvent.change(insurancePaymentPercentage, {
      target: { value: 43 },
    });

    const contractualWriteoff = getByTestId(
      "add-new-cpt-code-mapping-contractual-writeoff-input"
    ).querySelector("input") as HTMLInputElement;
    fireEvent.change(contractualWriteoff, {
      target: { value: 23 },
    });

    const promptToEnterAllowance = getByTestId(
      "add-new-cpt-code-mapping-prompt-to-enter-allowance-checkbox"
    ).querySelector("input") as HTMLInputElement;
    fireEvent.change(promptToEnterAllowance, { target: { checked: true } });

    const doNotBillElectronically = getByTestId(
      "add-new-cpt-code-mapping-do-not-bill-electronically-checkbox"
    ).querySelector("input") as HTMLInputElement;
    fireEvent.change(doNotBillElectronically, { target: { checked: true } });

    const remainingContractualWriteOff = getByTestId(
      "add-new-cpt-code-mapping-remaining-contractual-writeoff-checkbox"
    ).querySelector("input") as HTMLInputElement;
    fireEvent.change(remainingContractualWriteOff, {
      target: { checked: true },
    });

    const applicableForAndAboveAge = getByTestId(
      "add-new-cpt-code-mapping-applicable-for-and-above-age-input"
    ).querySelector("input") as HTMLInputElement;
    fireEvent.change(applicableForAndAboveAge, { target: { value: 12 } });

    const contactLensGroup = getByTestId(
      "add-new-cpt-code-mapping-contact-lens-group-select"
    ).querySelector("input") as HTMLInputElement;
    fireEvent.change(contactLensGroup, {
      target: { value: "contactLensGroup-1" },
    });

    const noOfClBoxes = getByTestId(
      "add-new-cpt-code-mapping-no-of-cl-boxes-input"
    ).querySelector("input") as HTMLInputElement;
    fireEvent.change(noOfClBoxes, { target: { value: 10 } });

    const forStandAloneExam = getByTestId(
      "add-new-cpt-code-mapping-for-standalone-exam-checkbox"
    ).querySelector("input") as HTMLInputElement;
    fireEvent.change(forStandAloneExam, { target: { checked: true } });

    const submitButton = getByTestId("add-new-cpt-code-mapping-submit-button");
    fireEvent.click(submitButton);
  }, 15000);

  it("submit ad cpt code mapping form with invalid data", async () => {
    const { getByTestId } = render(<AddNewCptCodeMapping {...props} />);

    const crrier = (await getByTestId(
      "add-new-cpt-code-mapping-carrier-select"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(crrier, { target: { value: "" } });

    const plan = (await getByTestId(
      "add-new-cpt-code-mapping-plan-select"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(plan, { target: { value: "" } });

    const cptCode = (await getByTestId(
      "add-new-cpt-code-mapping-cpt-code-select"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(cptCode, { target: { value: "" } });

    const allowanceType = (await getByTestId(
      "add-new-cpt-code-mapping-allowance-type-select"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(allowanceType, { target: { value: "" } });

    const allowance = (await getByTestId(
      "add-new-cpt-code-mapping-allowance-input"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(allowance, { target: { value: undefined } });

    const additonalAllowance = (await getByTestId(
      "add-new-cpt-code-mapping-additional-allowance-input"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(additonalAllowance, {
      target: { value: undefined },
    });

    const patientOutOfPocket = (await getByTestId(
      "add-new-cpt-code-mapping-patient-out-of-pocket-input"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(patientOutOfPocket, {
      target: { value: undefined },
    });

    const patientOutOfPocketPercentage = (await getByTestId(
      "add-new-cpt-code-mapping-patient-out-of-pocket-percentage-input"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(patientOutOfPocketPercentage, {
      target: { value: undefined },
    });

    const insurancePayment = (await getByTestId(
      "add-new-cpt-code-mapping-insurance-payment-input"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(insurancePayment, {
      target: { value: undefined },
    });

    const insurancePaymentPercentage = (await getByTestId(
      "add-new-cpt-code-mapping-insurance-payment-percentage-input"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(insurancePaymentPercentage, {
      target: { value: undefined },
    });

    const contractualWriteoff = (await getByTestId(
      "add-new-cpt-code-mapping-contractual-writeoff-input"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(contractualWriteoff, {
      target: { value: undefined },
    });

    const promptToEnterAllowance = (await getByTestId(
      "add-new-cpt-code-mapping-prompt-to-enter-allowance-checkbox"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(promptToEnterAllowance, {
      target: { checked: undefined },
    });

    const doNotBillElectronically = (await getByTestId(
      "add-new-cpt-code-mapping-do-not-bill-electronically-checkbox"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(doNotBillElectronically, {
      target: { checked: undefined },
    });

    const remainingContractualWriteOff = (await getByTestId(
      "add-new-cpt-code-mapping-remaining-contractual-writeoff-checkbox"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(remainingContractualWriteOff, {
      target: { checked: undefined },
    });

    const applicableForAndAboveAge = (await getByTestId(
      "add-new-cpt-code-mapping-applicable-for-and-above-age-input"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(applicableForAndAboveAge, {
      target: { value: undefined },
    });

    const contactLensGroup = (await getByTestId(
      "add-new-cpt-code-mapping-contact-lens-group-select"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(contactLensGroup, {
      target: { value: "" },
    });

    const noOfClBoxes = (await getByTestId(
      "add-new-cpt-code-mapping-no-of-cl-boxes-input"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(noOfClBoxes, { target: { value: undefined } });

    const forStandAloneExam = (await getByTestId(
      "add-new-cpt-code-mapping-for-standalone-exam-checkbox"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(forStandAloneExam, { target: { checked: undefined } });

    const submitButton = await getByTestId(
      "add-new-cpt-code-mapping-submit-button"
    );
    await act(async () => {
      fireEvent.click(submitButton);
    });
  });

  it("change checkbox value", async () => {
    const { getByTestId } = render(<AddNewCptCodeMapping {...props} />);

    const promptToEnterAllowance = (await getByTestId(
      "add-new-cpt-code-mapping-prompt-to-enter-allowance-checkbox"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.click(promptToEnterAllowance);
  });

  it("close modal", async () => {
    const { getByTestId } = render(<AddNewCptCodeMapping {...props} />);

    const closeButton = await getByTestId(
      "add-new-cpt-code-mapping-modal-close-button"
    );

    await act(async () => {
      fireEvent.click(closeButton);
    });
  });

  it("Billing modifier multiple select select max 3 options ", async () => {
    const { getByTestId } = render(<AddNewCptCodeMapping {...props} />);

    await act(async () => {
      const billingModifier = getByTestId(
        "add-new-cpt-code-mapping-billing-modifier-select"
      ) as HTMLElement;

      const billingModifierInput = billingModifier.querySelector(
        "input"
      ) as HTMLInputElement;
      fireEvent.change(billingModifierInput, {
        target: { value: "billingModifier-1" },
      });
      fireEvent.keyDown(billingModifier, { key: "ArrowDown" });
      fireEvent.keyDown(billingModifier, { key: "Enter" });

      fireEvent.change(billingModifierInput, {
        target: { value: "billingModifier-2" },
      });

      fireEvent.keyDown(billingModifier, { key: "ArrowDown" });
      fireEvent.keyDown(billingModifier, { key: "Enter" });

      fireEvent.change(billingModifierInput, {
        target: { value: "billingModifier-3" },
      });

      fireEvent.keyDown(billingModifier, { key: "ArrowDown" });
      fireEvent.keyDown(billingModifier, { key: "Enter" });

      fireEvent.change(billingModifierInput, {
        target: { value: "billingModifier-4" },
      });

      fireEvent.keyDown(billingModifier, { key: "ArrowDown" });
      fireEvent.keyDown(billingModifier, { key: "Enter" });

      expect(billingModifierInput.value).toBe("billingModifier-4");
    });
  }, 10000);
});
