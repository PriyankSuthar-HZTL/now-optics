import dayjs from "dayjs";

export const isOver18 = (dob: dayjs.Dayjs) => {
  const currentDate = dayjs();
  const birthDate = dayjs(dob);
  const age = currentDate.diff(birthDate, "year");
  return age >= 18;
};
