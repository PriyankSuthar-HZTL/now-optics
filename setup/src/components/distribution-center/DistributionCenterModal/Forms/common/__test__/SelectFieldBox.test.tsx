import { render } from "@testing-library/react";
import SelectFieldBox from "../SelectFieldBox";
import { FormProvider, useForm } from "react-hook-form";

const Wrapper = (props) => {
  const formMethods = useForm<CustomerProfileFormData>();

  return <FormProvider {...formMethods}>{props.children}</FormProvider>;
};

describe("SelectFieldBox", () => {
  test("Render correctly", () => {
    render(
      <Wrapper>
        <SelectFieldBox
          label={""}
          placeholder={""}
          options={[]}
          formKey={"Address.CountryCode"}
        />
      </Wrapper>
    );
  });
});
