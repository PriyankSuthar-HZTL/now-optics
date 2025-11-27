import { render } from "@testing-library/react";
import { SchedulerCustomFormEditor } from "../SchedulerCustomFormEditor";

describe("SchedulerCustomFormEditor component testing", () => {
  test("testing SchedulerCustomFormEditor", () => {
    render(
      <SchedulerCustomFormEditor
        onChange={jest.fn()}
        onFormReset={jest.fn()}
        allowSubmit
        onSubmit={jest.fn()}
        errors={{}}
        valid={false}
        touched={false}
        visited={false}
        modified={false}
        submitted={false}
        valueGetter={function (name: string) {
          throw new Error("Function not implemented.");
        }}
      />
    );
  });
});
