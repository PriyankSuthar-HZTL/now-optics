import { AxiosError } from "axios";
import dayjs from "dayjs";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  AlertColor,
  Box,
  Grid,
} from "@mui/material";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";

import { useSnackBar } from "../../contexts/Snackbar/SnackbarContext";
import IconSVG from "../iconsvg/IconSVG";

import style from "./SideBar.module.scss";

import {
  ClosestStoreDTO,
  LocationDTO,
  StoreAddressType,
  StoreHoursDTO,
} from "../../types/SideBar.types";

import storeHours from "../../../../assets/Images/icons/storeHours.svg";

import {
  getStoreWorkingHour,
  GetUserStoreDetailsByName,
} from "../../service/storeLocator.service";

import { STORE_HOURS } from "../../constants/SideBarConstants";
import {
  DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
  weekdays,
} from "../../constants/common.constants";
import { STORE_ERROR_MESSAGE } from "../../constants/store.constants";
import { useRouter } from "next/router";
import {
  stringToSlug,
  getLocationFromGoogleAPI,
  getPrimaryPhoneNumber,
} from "../../utils/common.utils";
import { getWeekday } from "../../utils/storeHourFormatter";
import { timezoneConverter } from "../../utils/timezone.utils";
import ShowBrandStore from "../showBrandStore/ShowBrandStore";
import StoreTiming from "../skeleton_loader/SelectStore/StoreTiming";
import useNonInitialEffect from "@root/host/src/hooks/useNonInitialEffect";
import StoreSkeleton from "../skeleton_loader/SelectStore/StoreSkeleton";
import useLocationPermission from "@root/host/src/hooks/useLocationPermission";
import { useAppSelector } from "@root/host/src/store/useStore";
import earthIcon from "@root/assets/Images/icons/earth.svg";
import { ImageUrlConstants } from "../../constants/image.url.constants";
import { getTenantDetails, isEnableForTenant } from "@root/host/src/utils/tenant.utils";
import StoreCard from "../StoreCard/StoreCard";

const YourClosestStore = ({
  setShowStores,
  handleClose,
  handleShippingModeOnStoreChangeForCustomer,
  homeLocation,
  isAssociate,
  handleFindDiffLocation
}: ClosestStoreDTO) => {
  const isAgent = useAppSelector((state) => state.cdcView.data.isAgent);
  const { showSnackBar } = useSnackBar();
  const router = useRouter();
  const isLocationAllowed = useLocationPermission();
  const [storeData, setStoreData] = useState<StoreAddressType | null>(null);
  const [storeHour, setStoreHour] = useState<StoreHoursDTO[]>([]);
  const [statusMessage, setStatusMessage] = useState("Closed");
  const [openLoader, setLoaderOpen] = React.useState(true);
  const [userLocation, setUserLocation] = useState<LocationDTO | null>({
    latitude: 0,
    longitude: 0,
  });
  const memoizedLocation = useMemo(
    () => userLocation,
    [userLocation?.latitude, userLocation?.longitude]
  );
  const [storeDetailsLoading, setStoreDetailsLoading] = useState(true);

  useEffect(() => {
    const fetchLocation = async () => {
      const location = await getLocationFromGoogleAPI();
      if (location) {
        setUserLocation({
          latitude: location.lat,
          longitude: location.lng,
        });
      } else {
        setUserLocation(null);
      }
    };
    fetchLocation();
  }, []);

  const getStoreDetailsByName = async (slug: string) => {
    if (slug) {
      setStoreDetailsLoading(true);
      const lat = memoizedLocation
        ? memoizedLocation?.latitude?.toString()
        : undefined;
      const long = memoizedLocation
        ? memoizedLocation?.longitude?.toString()
        : undefined;

      await GetUserStoreDetailsByName(
        slug,
        dayjs().format(DATE_FORMAT),
        lat,
        long
      )
        .then(({ data }) => {
          setStoreData(data?.Result);
        })
        .catch((err) => {
          showSnackBar(
            err?.response
              ? err?.response?.data?.Error?.Description
              : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        })
        .finally(() => {
          setStoreDetailsLoading(false);
        });
    }
  };

  useNonInitialEffect(() => {
    const selectedStore = JSON.parse(
      localStorage.getItem("selectedStore") as string
    );

    if (selectedStore) {
      if (Boolean(selectedStore.LocationPageName)) {
        getStoreDetailsByName(selectedStore.LocationPageName);
      } else {
        setStoreData(selectedStore);
        setStoreDetailsLoading(false);
      }
    }
  }, [memoizedLocation]);

  useEffect(() => {
    if (storeData) {
      handleShippingModeOnStoreChangeForCustomer &&
        handleShippingModeOnStoreChangeForCustomer(
          storeData as StoreAddressType
        );
    }
  }, [storeData]);

  return (
    <Box>
      {
        storeDetailsLoading ? (
          <StoreSkeleton />
        ) : (
          <div style={{ marginTop: "24px" }}>
            <StoreCard
              key={storeData?.Id}
              storeAddress={storeData as StoreAddressType}
              isAgent={isAgent}
              isAssociate={isAssociate}
              homeLocation={homeLocation}
            />
            <Box className={style.centerBtn}>
              <Button
                variant="contained"
                className={style.drawerActionBtn}
                onClick={() => {
                  setShowStores(true)
                  handleFindDiffLocation && handleFindDiffLocation()
                }}
              >
                FIND A DIFFERENT LOCATION
              </Button>
            </Box>
          </div>
        )}
    </Box>
  );
};

export default YourClosestStore;
