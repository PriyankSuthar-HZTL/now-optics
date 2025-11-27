import { DateFormDTO, LocationDTO, SchedulerStoreSelectActionTypeDTO, StoreAddressType, StoreDetailsDTO } from "@root/host/src/types/SideBar.types";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useAppSelector } from "./useStore";
import { getDetails } from "@root/host/src/utils/getSessionData";
import {
  BRAND,
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
  validLocationInputPattern,
} from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@root/host/src/contexts/Snackbar/SnackbarContext";
import useLocationPermission from "./useLocationPermission";
import { useRouter } from "next/router";
import {
  GetAuthenticatedStoreLocatorGrid,
  GetPublicStoreLocatorGrid,
} from "@root/host/src/service/storeLocator.service";
import { STORE_ERROR_MESSAGE } from "@root/host/src/constants/store.constants";
import { AlertColor } from "@mui/material";
import useNonInitialEffect from "./useNonInitialEffect";
import { getLocationFromGoogleAPI } from "@root/host/src/utils/common.utils";
import { FormSideBarConstant } from "@root/host/src/constants/SideBarConstants";

export interface StoreCardProps {
  storeAddress: StoreAddressType;
  isAgent: boolean;
  isAssociate: boolean;
  homeLocation: LocationDTO | null;
  toggleDrawerClicked?: ((event: any) => void);
  handleShippingModeOnStoreChangeForCustomer?: ((store: StoreAddressType) => void);
  handleNewStore?: (() => void);
  hasSameDayDelivery?: boolean;
  handleForceClose?: (() => void);
  closeDrawer?: (event: React.KeyboardEvent | React.MouseEvent) => void
}

export interface FindStoreProps extends Omit<StoreCardProps, "storeAddress"> {
  allStoreAddress: StoreAddressType[];
  storesLoading: boolean;
  showLoadMore: boolean;
  isLocationDenied: boolean;
  notFoundWithinLocation: boolean;
  searchValue: string;
  setSearchValue: (v: string) => void;
  lookupOnClearHandler: (event: React.KeyboardEvent) => void;
  lookupOnClickHandler: (v?: string | undefined) => void;
  handleUseCurrentLocation: () => void;
  handleLoadMore: () => void;
  brandToggleValue: string;
  handleBrandToggleChange: (v: string) => void;
  fromSideBar?: boolean;
  handleFindDiffLocation?: () => void;
  toggleDrawerClicked?: (event: any) => void;
  hasSameDayDelivery?: boolean;
  isNowService?: boolean;
  setIsNowService?: React.Dispatch<React.SetStateAction<boolean>>;
  isOnSiteDoctor?: boolean;
  setIsOnsiteDoctor?: React.Dispatch<React.SetStateAction<boolean>>;
  formValues?: DateFormDTO;
  setFormValues?: React.Dispatch<React.SetStateAction<DateFormDTO>>;
  handleApply?: () => void;
  setPageNumber?: React.Dispatch<React.SetStateAction<number>>;
  handleShippingModeOnStoreChangeForCustomer?: ((store: StoreAddressType) => void);
  handleNewStore?: (() => void);
  userLocation: LocationDTO | null;
  isBookEyeExam?: boolean;
  forceClose?: boolean;
  handleForceClose?: (() => void);
  closeDrawer?: (event: React.KeyboardEvent | React.MouseEvent) => void;
  handleClose?: (event: React.KeyboardEvent | React.MouseEvent) => void;
  showSnackBar?: (message: string, type: AlertColor) => void;
  changeStoreSelectCallBack?: (
    storeData: StoreDetailsDTO,
    actionType: SchedulerStoreSelectActionTypeDTO
  ) => void;
  role?: string | null;
  changeStoreOpen?: boolean;
}


export type AllLocationDTO = {
  id: number;
  name: string;
  coordinates: {
    lat: number;
    lng: number;
  };
};

function useFindStore(changeStoreOpen?: boolean): Omit<FindStoreProps, "brand"> & {
  allLocation: AllLocationDTO[];
} {
  const router = useRouter();
  const { showSnackBar } = useSnackBar();
  const isLocationAllowed = useLocationPermission();
  const search = router?.query?.q ? (router?.query?.q as string) : "";
  const [isSearchFound, setIsSearchFound] = useState(Boolean(search));
  const [allStoreData, setAllStoreData] = useState<StoreAddressType[]>([]);
  const isAgent = useAppSelector((state) => state.cdcView.data.isAgent);

  const [allLocation, setAllLocation] = useState<AllLocationDTO[]>([]);
  const [userLocation, setUserLocation] = useState<LocationDTO | null>(null);
  const [lookupStr, setLookupStr] = useState<string>(search);
  const [pressBckSpace, setPressBckSpace] = useState(false);
  const [pageSize, setPageSize] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [role, setRole] = useState<string | null>(null);
  const [locationTrigger, setLocationTrigger] = useState(false);
  const [searchedText, setSearchedText] = useState<string>("");
  const [homeLocation, setHomeLocation] = useState<LocationDTO | null>(null);
  const [isLoaderFirst, setIsLoaderFirst] = useState(false);
  const [alignment, setAlignment] = useState("");
  const [loading, setLoading] = useState(false);
  const [isPageReady, setIsPageReady] = useState(false);
  const [isMapLoader, setIsMapLoader] = useState(false);
  const [hours, setHours] = useState<any>([]);
  const [brandName, setBrandName] = useState<string>("");
  const [fetchingGeoLocation, setFetchingGeoLocation] = useState(true);
  const [useMyCurrentLocationClicked, setUseMyCurrentLocationClicked] =
    useState(false);
  const [isLocationDenied, setIsLocationDenied] = useState(false);
  const [isNowService, setIsNowService] = useState(false);
  const [isOnSiteDoctor, setIsOnsiteDoctor] = useState(false);

  const [formValues, setFormValues] = useState<DateFormDTO>({
    fromDate: {
      value: null,
      error: false,
      errorMessage: FormSideBarConstant.ERROR_MESSAGE.FROM_DATE,
    },
    toDate: {
      value: null,
      error: false,
      errorMessage: FormSideBarConstant.ERROR_MESSAGE.TO_DATE,
    },
  });

  // Memoize the `memoizedLocation` object to ensure stability
  const memoizedLocation = useMemo(
    () => userLocation,
    [userLocation?.latitude, userLocation?.longitude]
  );
  const isAssociate = useMemo(() => role === USER_TYPE.ASSOCIATE, [role]);

  useEffect(() => {
    const csa = localStorage.getItem("selectedStore");
    const currentStoreAddress = csa
      ? (JSON.parse(csa) as StoreAddressType)
      : null;
    if (search?.trim()) {
      setSearchedText(search);
      setUseMyCurrentLocationClicked(false);
      setLookupStr(search);
      setPageNumber(1);
    } else if (currentStoreAddress) {
      lookupOnClickHandler(currentStoreAddress.StoreNumber + "");
    }
  }, [search]);

  useEffect(() => {
    setBrandName(BRAND.SO);
  }, []);

  useEffect(() => {
    const user = localStorage.getItem("user");
    const userType = user ? JSON.parse(user)?.userType : null;
    if (userType !== USER_TYPE.ASSOCIATE) {
      clearLocationIfPermissionRevoked();
    }
  }, []);

  function clearLocationIfPermissionRevoked() {
    navigator.geolocation.getCurrentPosition(
      () => { },
      (error) => {
        if (error.code === 1) {
          setIsLocationDenied(true);
        }
      }
    );
  }

  const updateLocationData = (
    location: Location | any,
    storeSearchData: any,
    page: number
  ): Promise<void> => {
    return new Promise<void>((resolve) => {
      let homeLocation: any = null;
      if (location) {
        setHomeLocation({
          latitude: location.lat,
          longitude: location.lng,
        });
        homeLocation = {
          id: 102,
          name: lookupStr,
          coordinates: {
            lat: location?.lat || 0,
            lng: location?.lng || 0,
          },
          showIcon: true,
        };
      }

      const locationData = storeSearchData.Result.Results.map(
        (store: StoreAddressType) => ({
          id: store.Id,
          name: store?.WebDescription || "",
          coordinates: {
            lat: store.Latitude || 0,
            lng: store.Longitude || 0,
          },
        })
      );

      const temp = page > 1 ? [...allLocation, ...locationData] : locationData;
      if (homeLocation) {
        temp.unshift(homeLocation);
      }
      setAllLocation(temp);
      const responseData = storeSearchData.Result.Results.length
        ? storeSearchData.Result.Results
        : [];
      setPageSize(storeSearchData.Result.PageCount);
      if (!responseData.length) {
        setIsSearchFound(false);
      }
      resolve();
    });
  };

  const getStoreGridData = async (
    page: number,
    searchTerm?: string,
    filter?: string,
    sort?: boolean,
    locationClicked?: boolean
  ) => {
    if (changeStoreOpen === true ? false : isLocationDenied && !searchTerm) return;
    const lat = memoizedLocation
      ? memoizedLocation?.latitude.toString()
      : undefined;
    const long = memoizedLocation
      ? memoizedLocation?.longitude.toString()
      : undefined;
    const brandName = isAssociate ? filter : undefined;

    if (page === 1) {
      setAllStoreData([]);
    }

    const storeGrid = isAssociate
      ? GetAuthenticatedStoreLocatorGrid
      : GetPublicStoreLocatorGrid;
    if (changeStoreOpen) {
      setAllStoreData([]);
      const store: StoreAddressType = JSON.parse(
        localStorage.getItem("selectedStore") as string
      );

      GetAuthenticatedStoreLocatorGrid(
        page.toString(),
        searchTerm || "",
        undefined,
        store?.Latitude?.toString(),
        store?.Longitude?.toString(),
        true,
        isNowService,
        isOnSiteDoctor,
        true,
        formValues.fromDate.value?.toString() || false,
        formValues.toDate.value?.toString() || false
      )
        .then((response) => {
          const data = response.data;
          setAllStoreData(
            page > 1
              ? [...allStoreData, ...data.Result.Results]
              : data.Result.Results
          );
          setPageSize(data.Result.PageCount);
        })
        .catch((err) => {
          showSnackBar(
            err.message
              ? err.message
              : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
          setLoading(false);
          setIsLoaderFirst(false);
        });
    }
    else if (searchTerm) {
      setLoading(true);
      let location: any = null;
      storeGrid(page.toString(), searchTerm, brandName, null, null, sort, isNowService,
        isOnSiteDoctor,
        changeStoreOpen,
        formValues.fromDate.value?.toString() || false,
        formValues.toDate.value?.toString() || false)
        .then((resp2) => {
          const storeSearchData = resp2.data;
          const responseData = storeSearchData.Result.Results.length
            ? storeSearchData.Result.Results
            : [];
          setAllStoreData(
            page > 1 ? [...allStoreData, ...responseData] : responseData
          );
          setPageSize(storeSearchData.Result.PageCount);
          return updateLocationData(location, storeSearchData, page);
        })
        .then(() => {
          setLoading(false);
          setIsLoaderFirst(false);
        })
        .catch((err) => {
          showSnackBar(
            err.message
              ? err.message
              : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
          setLoading(false);
          setIsLoaderFirst(false);
        });
    } else {
      setLoading(true);
      const storeGrid = isAssociate
        ? GetAuthenticatedStoreLocatorGrid
        : GetPublicStoreLocatorGrid;
      storeGrid(page.toString(), searchTerm, brandName, lat, long, sort, isNowService,
        isOnSiteDoctor,
        changeStoreOpen,
        formValues.fromDate.value?.toString() || false,
        formValues.toDate.value?.toString() || false)
        .then(({ data }) => {
          const locationData = data.Result.Results.map(
            (store: StoreAddressType) => ({
              id: store.Id,
              name: store?.WebDescription || "",
              coordinates: {
                lat: store.Latitude || 0,
                lng: store.Longitude || 0,
              },
            })
          );

          const temp =
            page > 1 ? [...allLocation, ...locationData] : locationData;
          setHomeLocation(memoizedLocation);
          if (!locationClicked) {
            temp.push({
              id: 102,
              name: "Your Location",
              coordinates: {
                lat: memoizedLocation?.latitude,

                lng: memoizedLocation?.longitude,
              },
              showIcon: true,
            });
          } else {
            temp.unshift({
              id: 102,
              name: "Your Location",
              coordinates: {
                lat: memoizedLocation?.latitude,
                lng: memoizedLocation?.longitude,
              },
              showIcon: true,
            });
          }

          setAllLocation(temp);

          const responseData = data.Result.Results.length
            ? data.Result.Results
            : [];
          setAllStoreData(
            page > 1 ? [...allStoreData, ...responseData] : responseData
          );

          setPageSize(data.Result.PageCount);
          if (!responseData.length) {
            setIsSearchFound(false);
          }
        })
        .catch((err) => {
          showSnackBar(
            err.message
              ? err.message
              : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        })
        .finally(() => {
          setLoading(false);
          setIsLoaderFirst(false);
        });
    }
  };

  function lookupOnClearHandler(event: React.KeyboardEvent) {
    if (event.key === "Backspace" && lookupStr.length <= 1) {
      setPressBckSpace(!pressBckSpace);
      setLookupStr("");
    }
  }

  function lookupOnClickHandler(lookupStrNew?: string) {
    if (!lookupStrNew) {
      lookupStrNew = lookupStr;
    } else {
      setLookupStr(lookupStrNew);
    }
    if (lookupStrNew && validLocationInputPattern.test(lookupStrNew)) {
      setPageNumber(1); // Reset page number to 1
      setLocationTrigger(false);
      setSearchedText(lookupStrNew);
      setUseMyCurrentLocationClicked(false);
    } else {
      showSnackBar(
        "Please enter a valid city, state or zip code",
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  }

  const handleUseCurrentLocation = useCallback(() => {
    if (memoizedLocation !== null && !useMyCurrentLocationClicked) {
      setUseMyCurrentLocationClicked(true);
      setLocationTrigger(true);
      setSearchedText("");
      setLookupStr("");
      setIsLoaderFirst(true);
    }
  }, [memoizedLocation, useMyCurrentLocationClicked]);

  const handleChange = useCallback(
    (newAlignment: string) => {
      getStoreGridData(1, lookupStr || "", newAlignment); // Pass 1 because we need the search result starting from 1st page
      setPageNumber(1); // Reset page number to 1
      setAlignment(newAlignment);
      setIsLoaderFirst(true);
    },
    [lookupStr, getStoreGridData]
  );

  const handleSearch = useCallback((v: string) => {
    setLookupStr(v);
    if (v === "") {
      setLookupStr("");
      setPressBckSpace(!pressBckSpace);
    }
  }, []);

  const handleApply = useCallback(() => {
    if (formValues.fromDate.value || formValues.toDate.value) getStoreGridData(1, lookupStr || "", alignment);
  }, [formValues, lookupStr, alignment, getStoreGridData])

  useEffect(() => {
    getDetails().then(function (data) {
      setRole(data?.authData?.userType ? data?.authData?.userType : null);
    });
  }, []);

  const handleLoadMore = useCallback(() => {
    if (pageSize > pageNumber) {
      const brandName = isAssociate ? alignment : undefined;
      getStoreGridData(pageNumber + 1, searchedText, brandName);
      setPageNumber(pageNumber + 1);
    }
  }, [
    pageSize,
    pageNumber,
    isAssociate,
    alignment,
    searchedText,
    getStoreGridData,
    setPageNumber,
  ]);

  const handleFindDiffLocation = useCallback(() => {
    setLookupStr("");
    setSearchedText("");
  }, []);


  useEffect(() => {
    const fetchLocation = async () => {
      const location = await getLocationFromGoogleAPI();
      setIsLocationDenied(location?.denied as boolean);
      if (location?.lat && location?.lng) {
        setUserLocation({
          latitude: location.lat,
          longitude: location.lng,
        });
      } else {
        setUserLocation(null);
      }
      setFetchingGeoLocation(false);
    };
    fetchLocation();
  }, [isLocationAllowed, search]);

  useEffect(() => {
    setIsSearchFound(Boolean(search));
  }, [search]);

  useNonInitialEffect(() => {
    const brandName = isAssociate ? alignment : undefined;
    if (!fetchingGeoLocation) {
      if (memoizedLocation || searchedText || isAssociate) {
        setIsPageReady(true);
        searchedText && setIsLoaderFirst(true);
        if (useMyCurrentLocationClicked) {
          const fetchLocation = async () => {
            const location = await getLocationFromGoogleAPI(true);
            if (location) {
              setUserLocation({
                latitude: location.lat,
                longitude: location.lng,
              });
            }
            getStoreGridData(1, "", brandName, false, true);
          };
          fetchLocation();
        } else {
          setUseMyCurrentLocationClicked(false);
          getStoreGridData(pageNumber, searchedText, brandName);
        }
      } else if (isLocationDenied) {
        setIsPageReady(true);
      }
    }
  }, [
    isSearchFound,
    pressBckSpace,
    isAssociate,
    isNowService,
    isOnSiteDoctor,
    role,
    isAgent,
    searchedText,
    memoizedLocation,
    fetchingGeoLocation,
    useMyCurrentLocationClicked,
  ]);

  return {
    allStoreAddress: allStoreData,
    allLocation,
    isAgent: isAgent ? true : false,
    isAssociate,
    homeLocation,
    storesLoading: loading,
    showLoadMore: pageNumber < pageSize && allStoreData.length ? true : false,
    isLocationDenied,
    notFoundWithinLocation: true,
    brandToggleValue: alignment,
    searchValue: lookupStr,
    setSearchValue: handleSearch,
    lookupOnClearHandler,
    lookupOnClickHandler,
    handleUseCurrentLocation,
    handleLoadMore,
    handleBrandToggleChange: handleChange,
    handleFindDiffLocation,
    isNowService,
    setIsNowService,
    isOnSiteDoctor,
    setIsOnsiteDoctor,
    formValues,
    setFormValues,
    handleApply,
    setPageNumber,
    userLocation
  };
}

export default useFindStore;
