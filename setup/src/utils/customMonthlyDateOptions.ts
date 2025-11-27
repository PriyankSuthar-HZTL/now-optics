import { MonthlyOptionDTO } from "../types/scheduler.types";
import dayjs, { Dayjs } from "dayjs";

const weekDaysArray = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const numberToTextArr = ["first", "second", "third", "fourth", "fifth"];

export const repeatMonthlyOption = (givenDate?: string) => {
  let date = dayjs(new Date());
  if (!!givenDate && dayjs(givenDate).isValid()) {
    date = dayjs(givenDate);
  }
  let monthlyOption: MonthlyOptionDTO[] = [];
  let firstOption = `Monthly on day ${date.date()}`;
  monthlyOption.push({
    monthDateValue: date.date(),
    name: firstOption,
    id: 1,
  });
  let secondOption = "";
  let day = date.day();
  let nthDay: string | number = "";
  let temp = date.date() / 7;
  let remain = date.date() % 7;
  // TODO: May be required in future
  // if (temp > 4) {
  //   nthDay = "last";
  //   secondOption = `Monthly on ${nthDay} ${weekDaysArray[day]} `;
  //   monthlyOption.push({
  //     monthDateValue: date.date(),
  //     name: secondOption,
  //     id: 2,
  //   });
  // }

  // if (temp <= 4) {
  //   temp = Math.floor(temp);
  //   let newDate = date.add(7, "day");
  //   if (date.month() === newDate.month()) {
  //     nthDay = temp + (remain > 0 ? 1 : 0);
  //     secondOption = `Monthly on ${numberToTextArr[Number(nthDay) - 1]} ${
  //       weekDaysArray[day]
  //     } `;
  //   } else {
  //     secondOption = `Monthly on last ${weekDaysArray[day]} `;
  //   }

  //   monthlyOption.push({
  //     monthDateValue: date.date(),
  //     name: secondOption,
  //     id: 2,
  //   });
  // }

  return monthlyOption;
};

export const compareTime = (d1: Dayjs, d2: Dayjs, operator: string) => {
  if (!!d1 && !!d2 && !!operator && d1.isValid() && d2.isValid()) {
    const hour1 = d1.hour();
    const min1 = d1.minute();
    const hour2 = d2.hour();
    const min2 = d2.minute();
    const t1 = hour1 * 60 + min1;
    const t2 = hour2 * 60 + min2;

    switch (operator) {
      case "<":
        // code block
        return t1 < t2;
        break;
      case "<=":
        // code block
        return t1 <= t2;
        break;
      case ">=":
        // code block
        return t1 >= t2;
        break;
      case ">":
        // code block
        return t1 > t2;
        break;
      default:
      // code block
    }
  }
  return false;
};
