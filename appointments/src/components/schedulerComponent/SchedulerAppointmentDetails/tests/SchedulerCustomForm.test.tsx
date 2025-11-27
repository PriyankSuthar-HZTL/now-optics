import { render } from "@testing-library/react";
import { SchedulerCustomForm } from "../SchedulerCustomForm";
import { SchedulerFormStateChangeEvent } from "@progress/kendo-react-scheduler/dist/npm/components/SchedulerForm";

describe("SchedulerCustomFormEditor component testing", () => {
  test("testing SchedulerCustomFormEditor", () => {
    render(
      <SchedulerCustomForm
        dataItem={undefined}
        onSubmit={function (event: SchedulerFormStateChangeEvent<any>): void {
          throw new Error("Function not implemented.");
        }}
      />
    );
  });
});
