import { useCallback, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button, Grid } from "@mui/material";
import MapOutlinedIcon from "@mui/icons-material/MapOutlined";
import FormatListBulletedRoundedIcon from "@mui/icons-material/FormatListBulletedRounded";
import { AppEvents } from "@/constants/common.constants";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import useLanguageTranslation from "@/hooks/useLanguageTranslation";
import useFindStore from "@/hooks/useFindStore";
import FindStore from "../FindStore/FindStore";
import CustomMap from "../custommap/CustomMap";
import { FAQ } from "./Faq";
import styles from "./ScheduleExam.module.scss";

const OfferImage = () => (
  <div className={`${styles.offerContainer}`}>
    <Image
      style={{ borderRadius: "25px", width: "100%", height: "auto" }}
      width={600}
      height={600}
      alt=""
      src=""
    />
    <div className={`${styles.btnContainer}`}>
      <Link href="/catalog/eyeglasses/" className={`${styles.offerBtn}`}>
        Shop Glasses
      </Link>
    </div>
  </div>
);

const ScheduleExam = () => {
  useLanguageTranslation();
  const {
    allStoreAddress,
    allLocation,
    isAgent,
    isAssociate,
    homeLocation,
    storesLoading,
    showLoadMore,
    isLocationDenied,
    notFoundWithinLocation,
    brandToggleValue,
    searchValue,
    setSearchValue,
    lookupOnClearHandler,
    lookupOnClickHandler,
    handleUseCurrentLocation,
    handleLoadMore,
    handleBrandToggleChange,
    userLocation,
  } = useFindStore();

  const [showMap, setShowMap] = useState(false);
  const handleMapToggle = useCallback(() => {
    setShowMap((v) => !v);
  }, []);
  const handleNewStore = useCallback(() => {
    window.dispatchEvent(new Event(AppEvents.STORE_CHANGE));
  }, []);

  return (
    <SnackBarProvider>
      <Grid margin={0} className={`${styles.wrapper}`}>
        <div className={`${styles.findStore} ${showMap ? "" : styles.hideMap}`}>
          <FindStore
            allStoreAddress={allStoreAddress}
            storesLoading={storesLoading}
            showLoadMore={showLoadMore}
            isLocationDenied={isLocationDenied}
            notFoundWithinLocation={notFoundWithinLocation}
            searchValue={searchValue}
            setSearchValue={setSearchValue}
            lookupOnClearHandler={lookupOnClearHandler}
            lookupOnClickHandler={lookupOnClickHandler}
            handleUseCurrentLocation={handleUseCurrentLocation}
            handleLoadMore={handleLoadMore}
            isAgent={isAgent}
            isAssociate={isAssociate}
            homeLocation={homeLocation}
            brandToggleValue={brandToggleValue}
            handleBrandToggleChange={handleBrandToggleChange}
            userLocation={userLocation}
            handleNewStore={handleNewStore}
          />
        </div>
        <div
          id="map-section"
          className={`${styles.mapWrapper} ${showMap ? "" : styles.hideMap}`}
        >
          <CustomMap centers={allLocation} />
        </div>
        <div className={`${styles.centerBtn}`}>
          <Button
            onClick={handleMapToggle}
            variant="contained"
            className={`${styles.mapToggle}`}
          >
            {showMap ? (
              <>
                <FormatListBulletedRoundedIcon />
                <span style={{ marginLeft: "0.5rem" }}>List View</span>
              </>
            ) : (
              <>
                <MapOutlinedIcon />
                <span style={{ marginLeft: "0.5rem" }}>Map View</span>
              </>
            )}
          </Button>
        </div>
      </Grid>

      <div className={styles.desktop}>
        <FAQ />
      </div>
    </SnackBarProvider>
  );
};

export default ScheduleExam;
