import {
  Fragment,
  SVGProps,
  useCallback,
  useMemo,
  useRef,
  useState,
} from "react";
import { Button, Grid, Skeleton } from "@mui/material";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import MapOutlinedIcon from "@mui/icons-material/MapOutlined";
import FormatListBulletedRoundedIcon from "@mui/icons-material/FormatListBulletedRounded";
import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";
import CallRoundedIcon from "@mui/icons-material/CallRounded";
import {
  APPOINTMENT_SELECT_STORE_ACTION,
  DATE_FORMAT,
  weekdays,
} from "@root/host/src/constants/common.constants";
import {
  StoreAddressType,
  StoreDetailsDTO,
  StoreHoursDTO,
} from "@root/host/src/types/SideBar.types";
import {
  bookEyeExamHandler,
  getPrimaryPhoneNumber,
  stringToSlug,
} from "@root/host/src/utils/common.utils";
import { useRouter } from "next/router";
import { timezoneConverter } from "@root/host/src/utils/timezone.utils";
import { getStoreWorkingHour } from "@root/host/src/service/storeLocator.service";
import dayjs from "dayjs";
import { getWeekday } from "@root/host/src/utils/storeHourFormatter";
import Link from "next/link";
import AddGTMEvent from "@root/host/src/utils/gtmEvent";
import { GA_TAG_EVENTS } from "@root/host/src/constants/google-analytics.constants";
import { isEnableForTenant } from "@root/host/src/utils/tenant.utils";
import { StoreCardProps } from "@root/host/src/hooks/useFindStore";
import CommonPermission from "@root/host/src/constants/common-permission.constants";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import IconSVG from "../iconsvg/IconSVG";
import styles from "./StoreCard.module.scss";

const StoreIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g>
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M17.5 3C17.8105 3 18.1167 3.07229 18.3944 3.21115C18.6721 3.35 18.9137 3.55161 19.1 3.8L21.788 7.384C21.9226 7.56095 21.9944 7.7777 21.992 8H22V9C22.0001 9.97436 21.6445 10.9152 21 11.646V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V11.646C2.35552 10.9152 1.99994 9.97436 2 9V8H2.008C2.00564 7.7777 2.07742 7.56095 2.212 7.384L4.9 3.8C5.08629 3.55161 5.32786 3.35 5.60557 3.21115C5.88328 3.07229 6.18951 3 6.5 3H17.5ZM20 9H16C15.9977 9.51898 16.1972 10.0185 16.5564 10.3932C16.9156 10.7678 17.4063 10.9881 17.9249 11.0075C18.4436 11.027 18.9494 10.8441 19.3357 10.4975C19.722 10.1509 19.9584 9.6677 19.995 9.15L20 9ZM14 9H10C9.99768 9.51898 10.1972 10.0185 10.5564 10.3932C10.9156 10.7678 11.4063 10.9881 11.9249 11.0075C12.4436 11.027 12.9494 10.8441 13.3357 10.4975C13.722 10.1509 13.9584 9.6677 13.995 9.15L14 9ZM8 9H4C3.99768 9.51898 4.19719 10.0185 4.55638 10.3932C4.91557 10.7678 5.40632 10.9881 5.92494 11.0075C6.44356 11.027 6.94945 10.8441 7.33572 10.4975C7.72199 10.1509 7.9584 9.6677 7.995 9.15L8 9Z"
      />
    </g>
  </svg>
);

const ResponsiveFlexList = ({ items }: { items: Array<string> }) => {
  return (
    <div className={styles.tags}>
      {items.slice(0, 3).map((item, index) => (
        <Fragment key={index}>
          <span className={styles.text}>{item}</span>
          {index < items.length - 1 && <span className={styles.dot}>•</span>}
        </Fragment>
      ))}
    </div>
  );
};

const getWorkingHour = async (storeId: number) => {
  try {
    const { data } = await getStoreWorkingHour(
      storeId.toString(),
      dayjs().format(DATE_FORMAT)
    );

    return data?.Result || [];
  } catch {
    return [];
  }
};

function StoreHours({
  storeStatus,
  openTimeValue,
  storeId,
}: {
  storeStatus: string;
  openTimeValue: string;
  storeId: number;
}) {
  const [show, setShow] = useState(false);
  const datafetched = useRef(false);
  const [hours, setHours] = useState<StoreHoursDTO[]>([]);
  const [loadingWorkingHour, setLoadingWorkingHour] = useState(false);

  const fetchWorkingHours = useCallback(async () => {
    if (!loadingWorkingHour) {
      setLoadingWorkingHour(true);
      const res = await getWorkingHour(storeId);
      datafetched.current = true;
      const hours = getWeekday(res);
      setHours(hours);
      setLoadingWorkingHour(false);
    }
  }, [storeId, loadingWorkingHour]);

  const toggle = useCallback(() => {
    if (datafetched.current) {
      setShow((v) => !v);
    } else {
      setShow(true);
      fetchWorkingHours();
    }
  }, [fetchWorkingHours, hours, show]);

  return (
    <>
      <Grid
        container
        flexWrap={"nowrap"}
        marginTop={1}
        marginBottom={2}
        justifyContent={"start"}
        alignItems={"center"}
        gap={1}
        tabIndex={0}
        style={{ cursor: "pointer" }}
        onClick={toggle}
      >
        <StoreIcon className={`${styles.svgFill}`} />
        <span className={`${styles.lightFont}`}>
          <strong>{storeStatus}</strong>
        </span>
        {openTimeValue ? (
          <>
            <span className={`${styles.lightFont}`}>{"|"}</span>
            <span className={`${styles.lightFont}`}>{openTimeValue}</span>
          </>
        ) : (
          <></>
        )}
        <ArrowForwardIosRoundedIcon
          className={`${styles.arrow} ${show ? styles.active : ""}`}
        />
      </Grid>
      {show && (
        <Grid marginY={2} paddingLeft={4.75}>
          {loadingWorkingHour
            ? weekdays.map((day) => {
                return (
                  <Grid
                    key={day}
                    container
                    marginY={1}
                    flexWrap={"nowrap"}
                    gap={4}
                  >
                    <Skeleton variant="text" width={32} height={19} />
                    <Skeleton variant="text" width={130} height={19} />
                  </Grid>
                );
              })
            : hours.length
            ? hours.map((value) => {
                return (
                  <Grid
                    key={value.day}
                    container
                    marginY={1}
                    flexWrap={"nowrap"}
                    gap={2}
                  >
                    <strong style={{ minWidth: "40px" }}>{value.day}</strong>
                    <span>{value.status}</span>
                  </Grid>
                );
              })
            : weekdays.map((day) => {
                return (
                  <Grid
                    key={day}
                    container
                    marginY={1}
                    flexWrap={"nowrap"}
                    gap={4}
                  >
                    <strong>{day}</strong>
                    <span>{"CLOSED"}</span>
                  </Grid>
                );
              })}
        </Grid>
      )}
    </>
  );
}

function StoreCard({
  storeAddress,
  isAgent,
  isAssociate,
  homeLocation,
  toggleDrawerClicked,
  handleNewStore,
  handleShippingModeOnStoreChangeForCustomer,
  hasSameDayDelivery,
  handleForceClose,
  closeDrawer,
}: StoreCardProps) {
  const router = useRouter();

  const [createAppintmentPermisison] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [CommonPermission.APPOINTMENTS.CREATE_POS_APPOINTMENT],
    })
  ) as boolean[];

  const isOpeningSoon = useMemo(() => {
    return new Date(storeAddress.StoreOpeningDateTime || "") > new Date()
      ? true
      : false;
  }, [storeAddress]);

  const tagsList = useMemo(() => {
    const list: Array<string> = [];

    if (storeAddress.IsDryEyeExamEnabled) {
      list.push("Dry Eye Therapy");
    }
    if (storeAddress.IsSpeakSpanish) {
      list.push("Hablamos Español");
    }
    if (storeAddress.HasSameDayDelivery) {
      list.push("Same Day Service");
    }

    return list;
  }, [storeAddress]);

  const { storeStatus, openTimeValue } = useMemo(() => {
    let storeStatus = "Closed";
    let openTimeValue = "";
    if (
      storeAddress.CloseAt &&
      storeAddress.OpenAt &&
      storeAddress.TimeZoneCode
    ) {
      const storeTimezone = timezoneConverter(storeAddress.TimeZoneCode);

      const closeTimeParts = storeAddress.CloseAt.split(":");
      const openTimeParts = storeAddress.OpenAt.split(":");

      const currentTime = new Date();

      const options = { timeZone: storeTimezone };
      const currentTimeInStoreTimezone = new Date(
        currentTime.toLocaleString("en-US", options)
      );

      const openTime = new Date();
      openTime.setHours(
        parseInt(openTimeParts[0], 10),
        parseInt(openTimeParts[1], 10),
        parseInt(openTimeParts[2], 10)
      );
      openTime.toLocaleString("en-US", options);

      const closeTime = new Date();
      closeTime.setHours(
        parseInt(closeTimeParts[0], 10),
        parseInt(closeTimeParts[1], 10),
        parseInt(closeTimeParts[2], 10)
      );
      closeTime.toLocaleString("en-US", options);

      if (
        currentTimeInStoreTimezone >= openTime &&
        currentTimeInStoreTimezone <= closeTime
      ) {
        const formattedTime = new Date(
          `2024-01-01T${storeAddress?.CloseAt}`
        ).toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "numeric",
          hour12: true,
        });
        storeStatus = `Open`;
        openTimeValue = `Closes at ${formattedTime}`;
      } else {
        const formattedTime = new Date(
          `2024-01-01T${storeAddress?.OpenAt}`
        ).toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "numeric",
          hour12: true,
        });
        storeStatus = `Closed`;
        openTimeValue = `Opens at ${formattedTime}`;
      }
    }

    return { storeStatus, openTimeValue };
  }, [storeAddress]);

  const handleSetStore = useCallback(
    (event: React.MouseEvent<Element, MouseEvent>, store: StoreAddressType) => {
      if (hasSameDayDelivery) {
        handleShippingModeOnStoreChangeForCustomer &&
          handleShippingModeOnStoreChangeForCustomer(store);
      } else {
        window.localStorage.setItem("selectedStore", JSON.stringify(store));
        handleNewStore && handleNewStore();
        handleForceClose && handleForceClose();
        closeDrawer && closeDrawer(event);
      }
    },
    [
      hasSameDayDelivery,
      handleShippingModeOnStoreChangeForCustomer,
      handleNewStore,
      handleForceClose,
      closeDrawer,
    ]
  );

  const handleBookAppointment = useCallback(
    (event: React.MouseEvent<Element, MouseEvent>, store: StoreAddressType) => {
      router.push(
        {
          pathname: `/appointments/`,
          query: {
            actionType: APPOINTMENT_SELECT_STORE_ACTION.CREATE,
            storeIdToLoad: store?.Id,
          },
        },
        `/appointments/`
      );
      handleSetStore(event, store);
    },
    [router, handleSetStore]
  );

  const handleGetDirection = useCallback(() => {
    const startLocation = `${homeLocation?.latitude},${homeLocation?.longitude}`;
    const targetLocation = `${storeAddress?.Latitude},${storeAddress?.Longitude}`;
    const url = `https://www.google.com/maps/dir/?api=1&origin=${startLocation}&destination=${targetLocation}`;
    window.open(url, "_blank");
  }, [storeAddress, homeLocation]);

  return (
    <Grid className={`${styles.card}`}>
      {/* Opening Soon */}
      {isOpeningSoon && (
        <Grid container flexWrap={"nowrap"} justifyContent={"start"}>
          <div className={`${styles.openingSoonLabel}`}>Opening Soon</div>
        </Grid>
      )}
      {/* Store Name */}
      <Grid
        container
        flexWrap={"nowrap"}
        marginY={2}
        justifyContent={"space-between"}
        alignItems={"baseline"}
      >
        <div className={`${styles.storeName}`}>
          {isAssociate && !isAgent
            ? storeAddress?.WebDescription
              ? `${storeAddress.StoreNumber} - ${storeAddress?.WebDescription} `
              : storeAddress.StoreNumber
            : storeAddress?.WebDescription || ""}
        </div>
        <div className={`${styles.lightFont}`}>
          {storeAddress.Distance
            ? `${parseFloat(
                (Number(storeAddress?.Distance) * 0.001 * 0.6213712).toFixed(
                  Number(storeAddress?.Distance) % 1 === 0 ? 0 : 1
                )
              ).toLocaleString("en-US")} mi`
            : ""}
        </div>
      </Grid>
      {/* Location */}
      <Grid
        container
        flexWrap={"nowrap"}
        marginTop={2}
        marginBottom={1}
        justifyContent={"start"}
        alignItems={"center"}
        gap={1}
      >
        <LocationOnRoundedIcon className={`${styles.svgFill}`} />
        <span className={`${styles.lightFont}`}>
          {storeAddress.AddressLine1},&nbsp;
          {storeAddress.City},&nbsp;
          {storeAddress.StateCode}&nbsp;
          {storeAddress.ZipCode}
        </span>
      </Grid>
      {/* Store Open Status */}
      {!isOpeningSoon && (
        <StoreHours
          storeStatus={storeStatus}
          openTimeValue={openTimeValue}
          storeId={storeAddress.Id}
        />
      )}
      {/* store Phone number in case of associate */}
      {isAssociate &&
      !isAgent &&
      storeAddress?.PhoneNumber &&
      storeAddress?.PhoneNumber.length ? (
        <Grid
          container
          flexWrap={"nowrap"}
          marginTop={2}
          marginBottom={1}
          justifyContent={"start"}
          alignItems={"center"}
          gap={1}
        >
          <CallRoundedIcon className={`${styles.svgFill}`} />
          <a href={`tel:${getPrimaryPhoneNumber(storeAddress.PhoneNumber)}`}>
            <span className={`${styles.lightFont}`}>
              {getPrimaryPhoneNumber(storeAddress.PhoneNumber)}
            </span>
          </a>
        </Grid>
      ) : null}
      {/* Normal Buttons */}
      <Grid container flexWrap={"nowrap"} marginY={2} gap={4}>
        {storeAddress.Latitude && storeAddress.Longitude ? (
          <Button
            className={`${styles.normalButton}`}
            onClick={handleGetDirection}
          >
            <MapOutlinedIcon />
            <span>Get Directions</span>
          </Button>
        ) : (
          <></>
        )}
        {storeAddress?.LocationPageName && isEnableForTenant() ? (
          <Link
            className={`${styles.normalButton}`}
            href={`/locations/${stringToSlug(
              storeAddress?.LocationPageName as string
            )}`}
            passHref
            onClick={(event) => {
              toggleDrawerClicked && toggleDrawerClicked(event);
              AddGTMEvent({
                event: GA_TAG_EVENTS.GOOGLE_MAP_API_CALL,
                [GA_TAG_EVENTS.MAPS_API_SEARCH_ORIGIN]: "header",
                [GA_TAG_EVENTS.MAPS_API_SEARCH_TERM]:
                  storeAddress.WebDescription,
              });
            }}
          >
            <FormatListBulletedRoundedIcon />
            <span>Store Details</span>
          </Link>
        ) : (
          <></>
        )}
      </Grid>
      {/* Primary Buttons */}
      <div className={`${styles.primaryBtnContainer}`}>
        {!isAgent && isAssociate ? (
          <Button
            className={`${styles.primaryButton}`}
            onClick={(event) => {
              handleSetStore(event, storeAddress);
            }}
            endIcon={
              <IconSVG
                width="8"
                height="11"
                viewBox="0 0 10 15"
                fill="none"
                name="arrow_right"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            }
          >
            Set as my Store
          </Button>
        ) : storeAddress?.PhoneNumber && storeAddress?.PhoneNumber.length ? (
          <a
            href={`tel:${getPrimaryPhoneNumber(storeAddress.PhoneNumber)}`}
            className={`${styles.primaryButton}`}
          >
            <CallRoundedIcon />
            <span>{getPrimaryPhoneNumber(storeAddress.PhoneNumber)}</span>
          </a>
        ) : (
          <></>
        )}
        {isAssociate && !isAgent ? (
          createAppintmentPermisison ? (
            <button
              className={`${styles.primaryButton}`}
              disabled={isAgent}
              onClick={(event) => {
                handleBookAppointment(event, storeAddress);
              }}
            >
              Book Appointment
            </button>
          ) : (
            <></>
          )
        ) : (
          <button
            className={`${styles.primaryButton}`}
            disabled={isAgent}
            onClick={(event) => {
              bookEyeExamHandler(router, storeAddress as StoreDetailsDTO);
              toggleDrawerClicked && toggleDrawerClicked(event);
              closeDrawer && closeDrawer(event);
            }}
          >
            Book Eye Exam
          </button>
        )}
      </div>
      {/* Tags */}
      {tagsList.length ? (
        <Grid
          container
          flexWrap={"nowrap"}
          justifyContent={"start"}
          marginTop={2}
        >
          <ResponsiveFlexList items={tagsList} />
        </Grid>
      ) : (
        <></>
      )}
    </Grid>
  );
}

export default StoreCard;
