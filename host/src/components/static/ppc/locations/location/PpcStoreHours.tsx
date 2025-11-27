import { useState, useEffect } from "react";
import css from "./Location.module.scss";
import IconSVG from "@/components/iconsvg/IconSVG";
import { Box } from "@mui/material";
import StorefrontIcon from "@mui/icons-material/Storefront";
import FlagIcon from '@mui/icons-material/Flag';

// --- CONSTANTS ---
export const statesList = {
  al: "alabama", ak: "alaska", az: "arizona", ar: "arkansas",
  ca: "california", co: "colorado", ct: "connecticut", de: "delaware",
  fl: "florida", ga: "georgia", hi: "hawaii", id: "idaho", il: "illinois",
  in: "indiana", ia: "iowa", ks: "kansas", ky: "kentucky", la: "louisiana",
  me: "maine", md: "maryland", ma: "massachusetts", mi: "michigan",
  mn: "minnesota", ms: "mississippi", mo: "missouri", mt: "montana",
  ne: "nebraska", nv: "nevada", nh: "new hampshire", nj: "new jersey",
  nm: "new mexico", ny: "new york", nc: "north carolina", nd: "north dakota",
  oh: "ohio", ok: "oklahoma", or: "oregon", pa: "pennsylvania",
  ri: "rhode island", sc: "south carolina", sd: "south dakota", tn: "tennessee",
  tx: "texas", ut: "utah", vt: "vermont", va: "virginia", wa: "washington",
  wv: "west virginia", wi: "wisconsin", wy: "wyoming",
};

export enum StoreStatuses {
  OPEN = "Open",
  OPENING_SOON = "Opening Soon",
  CLOSED = "Closed",
  TEMPORARILY_CLOSED = "Temporarily Closed",
  CLOSES_SOON = "Closes Soon",
}

// --- TYPES ---
export interface IHours {
  opensAt: string;
  closesAt: string;
}
export interface IWorkDay {
  name: string;
  abbreviationName?: string;
  hours: IHours | null;
  day?: number;
}
export interface IStore {
  WebDescription: string;
  distance?: number;
  SundayStart: string;
  MondayEnd: string;
  MondayStart: string;
  SundayEnd: string;
  TuesdayStart: string;
  TuesdayEnd: string;
  WednesdayStart: string;
  WednesdayEnd: string;
  ThursdayStart: string;
  ThursdayEnd: string;
  FridayStart: string;
  FridayEnd: string;
  SaturdayStart: string;
  SaturdayEnd: string;
  Latitude: string;
  Longitude: string;
  PosDescription: string;
  AddressLine1: string;
  AddressLine2: string;
  AddressLine3: string;
  City: string;
  State: string;
  PostalCode: string;
  Country: string;
  Phone: string;
  name: string;
  AssociatedStore: string;
  Brand: string;
  CompanyCategory: string;
  County: string;
  MarketingDma: string;
  StoreNumber: string;
  StoreId: string;
  StoreOpeningDate: string;
  StoreType: string;
  Timezone: string;
  phoneNumbers: any;
  webPath: string;
  speakSpanish: boolean;
  bopis: boolean;
  sunbitUrl: string;
  photoUrl: string;
  photoAlt: string;
  sameDay: boolean;
  storeStatus?: string;
}

// --- UTILITIES ---
const DAYS = [
  { name: "Sunday", abbr: "Sun" },
  { name: "Monday", abbr: "Mon" },
  { name: "Tuesday", abbr: "Tue" },
  { name: "Wednesday", abbr: "Wed" },
  { name: "Thursday", abbr: "Thu" },
  { name: "Friday", abbr: "Fri" },
  { name: "Saturday", abbr: "Sat" },
];

const getHour = (time?: string) => (time ? time.slice(0, 5) : null);

export const getHourWithFormat = (t: string) => {
  const [hourStr, minutes = "00"] = t.split(":");
  let hour = +hourStr;
  const suffix = hour >= 12 ? "PM" : "AM";
  hour = hour % 12 || 12;
  return `${hour}:${minutes.padStart(2, "0")} ${suffix}`;
};

const splitTimeValues = (time: string) => time?.split(":") ?? [];
const padHour = (hour: number) => hour.toString().padStart(2, "0");
const reduceHour = (hour: string, diff: number): string => {
  const [h = "00", m = "00"] = splitTimeValues(hour);
  return `${padHour(+h - diff)}:${m}:00`;
};

// --- STORE HOURS LOGIC ---
const getWorkDay = (store: IStore, dayNumber: number): IWorkDay => {
  const { name, abbr } = DAYS[dayNumber] || { name: "Unknown", abbr: "" };
  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const startKey = `${dayNames[dayNumber]}Start` as keyof IStore;
  const endKey = `${dayNames[dayNumber]}End` as keyof IStore;
  console.log("getHour");

  const opensAt = getHour(store[startKey] as string);
  const closesAt = getHour(store[endKey] as string);

  return {
    name,
    abbreviationName: abbr,
    day: dayNumber,
    hours: opensAt && closesAt ? { opensAt, closesAt } : null,
  };
};

const getNextWorkDay = (store: IStore, today: number): IWorkDay => {
  const nextDay = (today + 1) % 7;
  const nextWorkDay = getWorkDay(store, nextDay);
  return !nextWorkDay.hours ? getNextWorkDay(store, nextDay) : nextWorkDay;
};

const checkOpen = (hours: IHours | null, now: string) =>
  hours && now >= `${hours.opensAt}:00` && now < `${hours.closesAt}:00`;

const checkNearlyClosed = (isOpen: boolean, now: string, closeAt: string) =>
  isOpen && reduceHour(closeAt, 1) <= `${now}:00`;

const checkOpeningSoon = (now: string, openAt: string, closeAt: string) =>
  `${now}:00` >= reduceHour(openAt, 1) && `${now}:00` < `${closeAt}:00`;

export const getDateTimeInTimezone = (tz: string) => {
  const tzAbbr = tz.match(/\b(\w)/g)?.join("") ?? tz;
  try {
    const timeZones: Record<string, string> = {
      AST: "America/Anchorage",
      EST: "America/Indiana/Indianapolis",
      CST: "America/Chicago",
      MST: "America/Denver",
      PST: "America/Los_Angeles",
    };
    const offset = timeZones[tzAbbr] || tz;
    return new Date(new Date().toLocaleString("en-US", { timeZone: offset }));
  } catch {
    return new Date();
  }
};

// --- COMPONENT ---
const PPCStoreHours = ({ store }: { store: any }) => {
  const [grandOpeningSoon, setGrandOpeningSoon] = useState(false);
  const [mappedStore, setMappedStore] = useState<IStore | null>(null);

  useEffect(() => {
    if (!store) return;

    setGrandOpeningSoon(
      new Date(store.StoreOpeningDateTime) > new Date() && store.StatusCode === "IA"
    );

    if (store.WorkingHours?.length) {
      const dayKeys = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      const storeData: Partial<IStore> = {};

      dayKeys.forEach((day, i) => {
        storeData[`${day}Start` as keyof IStore] = store.WorkingHours[i]?.OpenAt || "";
        storeData[`${day}End` as keyof IStore] = store.WorkingHours[i]?.CloseAt || "";
      });

      setMappedStore({
        ...storeData,
        WebDescription: store.WebDescription,
        distance: store.Distance,
        Latitude: store.Latitude,
        Longitude: store.Longitude,
        PosDescription: store.WebDescription,
        AddressLine1: store.AddressLine1,
        AddressLine2: store.AddressLine2,
        AddressLine3: store.AddressLine3,
        City: store.City,
        State: store.StateCode,
        PostalCode: store.ZipCode,
        Country: "US",
        Phone: store.PhoneNumber?.[0] || "",
        name: store.City,
        AssociatedStore: store.WebDescription,
        Brand: store.BrandName,
        CompanyCategory: store.WebDescription,
        County: "US",
        MarketingDma: "",
        StoreNumber: store.StoreNumber,
        StoreId: store.Id,
        StoreOpeningDate: store.StoreOpeningDateTime,
        StoreType: "",
        storeStatus: store.StatusCode,
        Timezone: store.TimeZone,
        phoneNumbers: store.PhoneNumber,
        webPath: "",
        speakSpanish: false,
        bopis: false,
        sunbitUrl: "",
        photoUrl: "",
        photoAlt: "",
        sameDay: false,
      } as IStore);
    }
  }, [store]);

  const getLabelClassName = (label: string) => {
    switch (label) {
      case StoreStatuses.OPEN:
        return css.openLabel;
      case StoreStatuses.OPENING_SOON:
        return css.openLabel;
      case StoreStatuses.CLOSES_SOON:
        return css.openingSoonLabel;
      default:
        return css.closedLabel;
    }
  };

  const renderOpeningHours = () => {
    if (!mappedStore) return null;

    const now = getDateTimeInTimezone(mappedStore.Timezone);
    const today = getWorkDay(mappedStore, now.getDay());
    const nowStr = `${now.getHours().toString().padStart(2, "0")}:${now
      .getMinutes()
      .toString()
      .padStart(2, "0")}`;

    let label = StoreStatuses.CLOSED;
    let message = "";

    if (today.hours) {
      const { opensAt, closesAt } = today.hours;
      const isOpen = checkOpen(today.hours, nowStr);
      const isClosingSoon = checkNearlyClosed(isOpen as boolean, nowStr, closesAt);

      if (isClosingSoon) {
        label = StoreStatuses.CLOSES_SOON;
        message = getHourWithFormat(closesAt);
      } else if (isOpen) {
        label = StoreStatuses.OPEN;
        message = `Closes at ${getHourWithFormat(closesAt)}`;
      } else if (checkOpeningSoon(nowStr, opensAt, closesAt)) {
        label = StoreStatuses.OPENING_SOON;
        message = getHourWithFormat(opensAt);
      } else {
        const tooEarly = nowStr < opensAt;
        const nextDay = tooEarly ? today : getNextWorkDay(mappedStore, now.getDay());
        label = StoreStatuses.CLOSED;
        message = nextDay.hours
          ? `Opens at ${getHourWithFormat(nextDay.hours.opensAt)} ${tooEarly ? "" : nextDay.name
          }`
          : StoreStatuses.TEMPORARILY_CLOSED;
      }
    }

    return (
      <>
        <Box className={css.flexBox}>
          <span className={css.iconBox}>
            <StorefrontIcon className={css.storeIcon} />
          </span>
          <div className={`${css.marginTopSmall} ${css.mt13}`}>
            <span className={`${css.hoursText} ${css.cursorPointer}`}>
              <b className={getLabelClassName(label)}>{label}&nbsp;</b> | {message}
            </span>
          </div>
        </Box>
        <Box className={css.flag}>
          {label === StoreStatuses.OPEN ? "NOW OPEN" : label.toUpperCase()}
        </Box>
      </>
    );
  };

  return (
    <>
      {!grandOpeningSoon && renderOpeningHours()}
      {grandOpeningSoon && (
        <div className={css.flexBox}>
          <span className={css.iconBox}>
            <FlagIcon className={css.storeIcon} />
          </span>
          <b className={css.openLabel}>Grand Opening Soon</b>
        </div>
      )}
    </>
  );
};

export default PPCStoreHours;
