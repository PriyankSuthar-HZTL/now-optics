
jest.mock("@/service/storeLocator.service", () => ({
  GetAllWebSchedulerVisibleAppointmentTypes: jest.fn().mockResolvedValue({
    data: {
      Result: [
        {
          Id: 1,
          Name: "Eye Exam",
          IsVisibleOnWebScheduler: true,
          IsRevenue: false,
        },
        {
          Id: 7,
          Name: "Eye Exam Appointment",
          IsVisibleOnWebScheduler: true,
          IsRevenue: null,
        },
      ],
      SuccessMessage: "Appointment types get successfully",
    },
  }),
}));

describe("LeftSideOfBEE component", () => {});
