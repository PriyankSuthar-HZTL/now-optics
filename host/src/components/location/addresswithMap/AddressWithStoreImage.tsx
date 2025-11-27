import { useEffect, useState } from "react";

import {
  Grid,
} from "@mui/material";

import style from "./AddressWithImage.module.scss";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { StoreContentDTO, StoreDetailsDTO } from "@/types/store.type";
import {
  BRAND,
  INPUT_MASK,
} from "@root/host/src/constants/common.constants";
import { useAppSelector } from "@root/host/src/store/useStore";
import { PhoneNumber, StoreHoursDTO } from "@root/host/src/types/SideBar.types";
import { useRouter } from "next/router";
import { IMask } from "react-imask";
import Breadcrumb from "@/components/breadcrumb/Breadcrumb";
import { getWeekday } from "@/utils/storeHourFormatter";
import { timezoneConverter } from "@/utils/timezone.utils";
import StoreNameReviewSection from "../storeNameReview/StoreNameReview";
import AddressDetails from "../addressDetails/AddressDetails";

type StoreDTO = {
  selectedStore: StoreDetailsDTO;
  storeDetails: StoreContentDTO | null;
  role: string | null;
  brand?: string;
};

const AddressWithMap = ({
  selectedStore,
  storeDetails,
  role,
}: StoreDTO) => {
  const [statusMessage, setStatusMessage] = useState("Closed");
  const [timing, setTiming] = useState("");

  useEffect(() => {
    if (
      selectedStore &&
      selectedStore.CloseAt &&
      selectedStore.OpenAt &&
      selectedStore.TimeZoneCode
    ) {
      const storeTimezone = timezoneConverter(selectedStore.TimeZoneCode);

      const closeTimeParts = selectedStore.CloseAt.split(":");
      const openTimeParts = selectedStore.OpenAt.split(":");

      const currentTime = new Date();

      const options = { timeZone: storeTimezone };
      const currentTimeInStoreTimezone = new Date(
        currentTime.toLocaleString("en-US", options)
      );
      const storeHour = getWeekday(selectedStore?.WorkingHours);

      const currentDay = currentTimeInStoreTimezone.getDay();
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

      if (storeHour[currentDay] && storeHour[currentDay].status == "CLOSED") {
        setStatusMessage("Closed");
        setTiming("");
      } else if (
        currentTimeInStoreTimezone >= openTime &&
        currentTimeInStoreTimezone <= closeTime
      ) {
        setStatusMessage("Open");
        setTiming(
          ` Closes at ${new Date(
            `2024-01-01T${selectedStore?.CloseAt}`
          ).toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "numeric",
            hour12: true,
          })}`
        );
      } else {
        setStatusMessage("Closed");
        setTiming(
          ` Opens at ${new Date(
            `2024-01-01T${selectedStore?.OpenAt}`
          ).toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "numeric",
            hour12: true,
          })}`
        );
      }
    }
  }, [selectedStore]);


  return (
    <div className={style.mainBox}>
      <Grid container spacing={2} sx={{ display: { xs: "none", md: "block" } }}>
        <Grid item xs={12} sx={{ ml: -2 }}>
          {selectedStore && selectedStore.BrandName ? (
            <Breadcrumb
              links={[
                { label: "Home", href: "/" },
                { label: "All Locations", href: "/schedule-exam" },
                {
                  label:
                    selectedStore.City.charAt(0).toUpperCase() +
                    selectedStore.City.slice(1),
                  href: "/",
                },
              ]}
            />
          ) : null}
        </Grid>
      </Grid>
      {Boolean(selectedStore) ? (
        <>
          <StoreNameReviewSection
            stateCode={selectedStore.StateCode}
            statusMessage={statusMessage}
            storeCloseAt={selectedStore.CloseAt}
            timing={timing}
            webDescription={selectedStore.WebDescription}
            role={role}
            selectedStore={selectedStore}

          />{" "}
          <AddressDetails
            selectedStore={selectedStore}
            storeImageAltText={
              storeDetails?.AboutEyeCareSection.Image?.AltText || ""
            }
            storeImageUrl={
              storeDetails?.AboutEyeCareSection.Image?.ImageUrl || ""
            }
          />
        </>
      ) : null}
    </div>
  );
};

export default AddressWithMap;
