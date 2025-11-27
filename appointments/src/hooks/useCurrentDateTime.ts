import { SideBarContext } from "../context/SideBarStateContext";
import dayjs, { Dayjs } from "dayjs";
import { useCallback, useContext, useEffect, useState } from "react";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import { timezoneConverter } from "../../../host/src/utils/timezone.utils";
dayjs.extend(utc);
dayjs.extend(timezone);
const useCurrentDateTime = () => {
  const [currentDateTime, setcurrentDateTime] = useState<Dayjs | null>(null);
  const { storeData } = useContext(SideBarContext);
  useEffect(() => {
    if (!!storeData?.TimeZoneCode) {
      setcurrentDateTime(dayjs(new Date()).tz(timezoneConverter(storeData?.TimeZoneCode as string)));
    }
  }, [storeData?.TimeZoneCode]);

  const convertDateTimeToStoreTimeZone = useCallback(
    (dateTime: Dayjs) => {
      return dayjs(dateTime).tz(timezoneConverter(storeData?.TimeZoneCode as string));
    },
    [storeData?.TimeZoneCode]
  );

  return { currentDateTime, convertDateTimeToStoreTimeZone };
};

export default useCurrentDateTime;
