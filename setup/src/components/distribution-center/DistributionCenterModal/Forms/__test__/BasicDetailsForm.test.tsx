import { render } from "@testing-library/react";
import BasicDetailsForm from "../BasicDetailsForm";
import { FormProvider, useForm } from "react-hook-form";

const Wrapper = (props) => {
  const formMethods = useForm<CustomerProfileFormData>();

  return (
    <FormProvider {...formMethods}>
      {props.children}
    </FormProvider>
  );
};

describe("BasicDetailsForm", () => {
  test("Render correctly", () => {
    render(
      <Wrapper>
        <BasicDetailsForm
          closeAcordian={jest.fn()}
          countryCodes={[]}
          inventoryTypes={[]}
          showZipCodeInfo={false}
          cities={[]}
        />
      </Wrapper>
    );
  });
});
