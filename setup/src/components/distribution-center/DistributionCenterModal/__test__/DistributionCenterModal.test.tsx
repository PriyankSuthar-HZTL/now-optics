import { render } from "@testing-library/react";
import DistributionCenterModal from "../DistributionCenterModal";
import { FormProvider, useForm } from "react-hook-form";



const Wrapper: React.FC<any> = (props) => {
  const formMethods = useForm<any>();

  return <FormProvider {...formMethods}>{props.children}</FormProvider>;
};

describe("DistributionCenterModal", () => {
  test("render correctly", () => {
    render(
      <Wrapper>
        <DistributionCenterModal
          handleCloseModal={jest.fn()}
          editMode={false}
        />
      </Wrapper>
    );
  });
});
