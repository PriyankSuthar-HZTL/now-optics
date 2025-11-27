import { render } from "@testing-library/react";
import LabForm from "../LabForm";
import { FormProvider, useForm } from "react-hook-form";
const Wrapper = (props) => {
  const formMethods = useForm<CustomerProfileFormData>();

  return <FormProvider {...formMethods}>{props.children}</FormProvider>;
};

describe("LabForm", () => {
  test("Render correctly", () => {
    render(
      <Wrapper>
        <LabForm closeAcordian={jest.fn()} labTypes={[]} />
      </Wrapper>
    );
  });
});
