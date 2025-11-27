import React, { useEffect, useState } from "react";
import AddressWithMap from "./addresswithMap/AddressWithStoreImage";
import style from "./Store.module.scss";
import { StoreContentDTO, StoreDetailsDTO } from "@/types/store.type";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import { useRouter } from "next/router";
import AddGTMEvent from "@root/host/src/utils/gtmEvent";
import { GA_TAG_EVENTS } from "@root/host/src/constants/google-analytics.constants";
import { getDetails } from "@root/host/src/utils/getSessionData";
import {
  COLOR_KEYS,
  COLOR_ROOT_NAMES,
  MYEYELAB_COLOR,
} from "@root/host/src/constants/color.constants";
import { BRAND } from "@/constants/common.constants";
import AboutStanton from "./aboutStanton/AboutStanton";
import NearByStores from "./nearbyStores/NearbyStores";
import CustomerReview from "./customerReview/CustomerReview";

type StoreDTO = {
  pid: string;
  storeData?: StoreContentDTO;
  brand?: string | undefined;
  selectedStoreData: StoreDetailsDTO | null;
};

function StoreDetails({ pid, storeData, brand, selectedStoreData }: StoreDTO) {
  const router = useRouter();

  const [selectedStore, setSelectedStore] = useState<StoreDetailsDTO | null>(
    selectedStoreData || null
  );
  const [storeDetails, setStoreDetails] = useState<StoreContentDTO | null>(
    storeData || null
  );
  const [selectedBrand, setSelectedBrand] = useState("SO");
  const [role, setRole] = useState<string | null>(null);
  function getUserData() {
    return getDetails().then(function (data) {
      setRole(data?.authData?.userType ? data?.authData?.userType : null);
    });
  }
  useEffect(() => {
    getUserData();
  }, []);

  // TODO - Will be removed later, temporarily used to show one MYEYELAB Store in SO Website
  useEffect(() => {
    if (typeof window !== "undefined") {
      const currentRoute = router.asPath;
      const storePageDiv = document.getElementById("store_page");
      // setPageLoading(false);
      if (storePageDiv && currentRoute.includes("bowling-green")) {
        storePageDiv.classList.add(BRAND.MYEYELAB);
        COLOR_ROOT_NAMES.map((rootName: string, index: number) => {
          const colorKey = COLOR_KEYS[index];
          storePageDiv.style.setProperty(rootName, MYEYELAB_COLOR[colorKey]);
        });
      } else {
        setSelectedBrand("SO");
        storePageDiv?.classList.remove(BRAND.SO);
        storePageDiv?.classList.remove(BRAND.MYEYELAB);
        COLOR_ROOT_NAMES.map((rootName: string) => {
          storePageDiv?.style.removeProperty(rootName);
        });
      }
    }
  }, [router.asPath]);

  useEffect(() => {
    if (selectedStore) {
      if (selectedStore?.StoreNumber == "7054") {
        setSelectedBrand(BRAND.MYEYELAB);
      }
      AddGTMEvent({
        event: GA_TAG_EVENTS.STORE_VISIT,
        [GA_TAG_EVENTS.STORE_ID]: selectedStore?.Id,
        [GA_TAG_EVENTS.STORE_ADDRESS]:
          selectedStore?.AddressLine1 +
          " " +
          selectedStore?.City +
          " " +
          selectedStore?.StateCode +
          " " +
          selectedStore?.ZipCode,
        [GA_TAG_EVENTS.STORE_NAME]: selectedStore?.WebDescription,
      });
    }
  }, [selectedStore]);

  return (
    <SnackBarProvider>
      <div className={style.storeDetailWrapper}>
        <div>
          {selectedStore && (
            <AddressWithMap
              selectedStore={selectedStore}
              storeDetails={storeDetails}
              brand={selectedBrand === BRAND.MYEYELAB ? BRAND.MYEYELAB : brand}
              role={role}
            />
          )}
        </div>
        <div>
          <AboutStanton
            selectedStore={selectedStore}
            storeDetails={storeDetails}
            brand={selectedBrand === BRAND.MYEYELAB ? BRAND.MYEYELAB : brand}
            role={role}
          />
        </div>
        <div className={style.storeReviewWrapper}>
          <NearByStores
            selectedStore={selectedStore}
            storeDetails={storeDetails}
            role={role}
            />
          <CustomerReview
            storeDetails={storeDetails}
            />
        </div>
      </div>
    </SnackBarProvider>
  );
}

export default StoreDetails;
