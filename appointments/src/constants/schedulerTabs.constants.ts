import { SchedulerTabsDTO } from "../types/appointments.types";

export const SchedulerTabsConstants: SchedulerTabsDTO = {
  ariaLebelBy: "day-breakup",
  tabs: [
    {
      label: "Full Day",
      index: 0,
    },
    {
      label: "Morning",
      index: 1,
    },
    {
      label: "Afternoon",
      index: 2,
    },
    {
      label: "Evening",
      index: 3,
    },
  ],
};
