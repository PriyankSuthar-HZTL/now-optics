import { render } from "@testing-library/react";
import TextFieldBox from "../TextFieldBox";
import { FormProvider, useForm } from "react-hook-form";

const Wrapper = (props) => {
  const formMethods = useForm<CustomerProfileFormData>();

  return (
    <FormProvider {...formMethods}>
      {props.children}
    </FormProvider>
  );
};

describe("TextFieldBox", () => {
  test("Render correctly", () => {
    render(<Wrapper><TextFieldBox label={""} placeholder={""} formKey={'Name'} /></Wrapper>);
  });
});
