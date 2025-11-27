import { render, screen } from "@testing-library/react";
import PendingReseduleModal from "../PendingReseduleModal";

jest.mock("../../../../service/appointments.service", () => ({
  getPendingRescheduleGrid: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: {
          Results: [
            {
              Id: 2,
              AppointmentTime: "2023-09-28T10:30:00",
              PatientName: "kima g kima g",
              Reference: "0001",
              PhoneNumber: "7083356049",
              AppointmentType: "Eye Exam",
              OnSiteDoctor: true,
              ReasonForInHouseDoctorVisit: null,
            },
            {
              Id: 4,
              AppointmentTime: "2023-10-08T12:28:31.59",
              PatientName: "kima g kima g",
              Reference: "0001",
              PhoneNumber: "7083356049",
              AppointmentType: "Eye Exam",
              OnSiteDoctor: true,
              ReasonForInHouseDoctorVisit: "Age Restriction",
            },
            {
              Id: 5,
              AppointmentTime: "2023-10-09T12:28:31.59",
              PatientName: "kima g kima g",
              Reference: "0001",
              PhoneNumber: "7083356049",
              AppointmentType: "string",
              OnSiteDoctor: true,
              ReasonForInHouseDoctorVisit: null,
            },
            {
              Id: 6,
              AppointmentTime: "2023-10-10T12:28:31.59",
              PatientName: "kima g kima g",
              Reference: "0001",
              PhoneNumber: "7083356049",
              AppointmentType: "Eye Exam",
              OnSiteDoctor: true,
              ReasonForInHouseDoctorVisit: null,
            },
            {
              Id: 8,
              AppointmentTime: "2023-10-15T12:28:31.59",
              PatientName: "kima g kima g",
              Reference: "0001",
              PhoneNumber: "7083356049",
              AppointmentType: "Eye Exam",
              OnSiteDoctor: true,
              ReasonForInHouseDoctorVisit: null,
            },
            {
              Id: 9,
              AppointmentTime: "2023-10-15T12:28:31.59",
              PatientName: "kima g kima g",
              Reference: "0001",
              PhoneNumber: "7083356049",
              AppointmentType: "Eye Exam",
              OnSiteDoctor: true,
              ReasonForInHouseDoctorVisit: null,
            },
            {
              Id: 16,
              AppointmentTime: "2023-10-15T12:28:31.59",
              PatientName: "kima g kima g",
              Reference: "0001",
              PhoneNumber: "7083356049",
              AppointmentType: "Eye Exam",
              OnSiteDoctor: true,
              ReasonForInHouseDoctorVisit: null,
            },
            {
              Id: 20,
              AppointmentTime: "2023-10-15T12:28:31.59",
              PatientName: "kima g kima g",
              Reference: "0001",
              PhoneNumber: "7083356049",
              AppointmentType: "Eye Exam",
              OnSiteDoctor: true,
              ReasonForInHouseDoctorVisit: null,
            },
            {
              Id: 38,
              AppointmentTime: "2023-10-15T12:28:31.59",
              PatientName: "kima g kima g",
              Reference: "0001",
              PhoneNumber: "7083356049",
              AppointmentType: "Eye Exam",
              OnSiteDoctor: true,
              ReasonForInHouseDoctorVisit: null,
            },
            {
              Id: 42,
              AppointmentTime: "2023-10-15T12:28:31.59",
              PatientName: "kima g kima g",
              Reference: "0001",
              PhoneNumber: "7083356049",
              AppointmentType: "Eye Exam",
              OnSiteDoctor: true,
              ReasonForInHouseDoctorVisit: null,
            },
          ],
          CurrentPage: 1,
          PageCount: 3,
          PageSize: 10,
          RowCount: 25,
        },
        SuccessMessage: "Ok Object",
      },
    })
  ),
}));

describe("PendingReseduleModal component test", () => {
  it("It will test if PendingReseduleModal has been rendered", () => {
    const open = true;
    render(<PendingReseduleModal open={open} handleClose={jest.fn()} />);
    const heading = screen.getByText("Pending Reschedule");
    expect(heading).toBeTruthy();
  });
});
