import { render } from "@testing-library/react";
import AppointmentModal from "../AppointmentModal";

describe("AppointmentModal component test", () => {
  test("AppointmentModal test", () => {
    render(
      <AppointmentModal
        open={true}
        handleClose={jest.fn()}
        modalHeading={"testing modal"}
        modalConent={<h1>Hello</h1>}
        footerContent={<p>footer contentt</p>}
      />
    );
  });
});
