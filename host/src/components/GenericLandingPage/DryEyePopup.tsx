import { useCallback, useRef, useState } from "react";
import { useRouter } from "next/router";
import { Button, Grid } from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { LPContentArray } from "@/constants/lpConstants/dryEyeScreening.constant";
import { USER_TYPE } from "@/constants/common.constants";
import { GetPublicStoreLocatorGrid } from "@/service/storeLocator.service";
import {
  bookEyeExamHandler,
  getLocationFromStorageOrNativeOrAPI,
} from "@/utils/common.utils";
import { StoreAddressType, StoreDetailsDTO } from "@/types/SideBar.types";
import PrimaryModal from "../primary_modal/PrimaryModal";
import styles from "./GenericLandingPage.module.scss";

function DryEyePopup({ contentValue }: { contentValue: LPContentArray }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const [view, setView] = useState(
    null as null | "SelectedStoreNoDryEye" | "NoStoreFound" | "ListStores"
  );
  const [allStoreData, setAllStoreData] = useState<StoreAddressType[]>([]);
  const locationData = useRef({ lat: null, lng: null });

  const selectedStore = useCallback(() => {
    try {
      return JSON.parse(localStorage.getItem("selectedStore") ?? "");
    } catch {
      return null;
    }
  }, []);

  const getStores = useCallback(async () => {
    try {
      const { data } = await GetPublicStoreLocatorGrid(
        "1",
        undefined,
        undefined,
        locationData.current.lat,
        locationData.current.lng,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        true
      );
      const responseData = data.Result.Results.length
        ? data.Result.Results
        : [];

      return responseData;
    } catch (error) {
      return allStoreData;
    }
  }, [allStoreData]);

  const handleClick = useCallback(async () => {
    const store = selectedStore();
    const user = localStorage.getItem("user");
    const userType = user ? JSON.parse(user)?.userType : null;

    if (store?.IsDryEyeExamEnabled || userType === USER_TYPE.ASSOCIATE) {
      router.push(contentValue.anchorLink ?? "");
    } else if (store?.Id) {
      setView("SelectedStoreNoDryEye");
      setShow(true);
    } else {
      setLoading(true);
      const location = await getLocationFromStorageOrNativeOrAPI();
      if (location.lat && location.lng) {
        locationData.current = location;
        setAllStoreData([]);
        getStores().then((v) => {
          if (v.length === 1) {
            bookEyeExamHandler(router, v[0] as StoreDetailsDTO);
          } else if (v.length === 0) {
            setLoading(false);
            setView("NoStoreFound");
            setShow(true);
          } else {
            setAllStoreData(v);
            setLoading(false);
            setView("ListStores");
            setShow(true);
          }
        });
      } else {
        setLoading(false);
        setView("NoStoreFound");
        setShow(true);
      }
    }
  }, [contentValue, router, getStores]);

  return (
    <>
      <Button
        className={`${styles.redirect}`}
        aria-label={contentValue.value}
        tabIndex={0}
        onClick={handleClick}
      >
        <span>{contentValue.value}</span>
      </Button>
      <PrimaryModal
        modalOpen={show}
        setModalOpen={(v) => {
          setShow(v);
          if (v === false) {
            setView(null);
          }
        }}
        modalInner={
          <div className={`${styles.modalContainer}`}>
            <Grid container justifyContent={"end"} alignItems={"center"}>
              <button
                className={`${styles.closeButton}`}
                onClick={() => {
                  setShow(false);
                  setView(null);
                }}
              >
                <CloseRoundedIcon />
              </button>
            </Grid>
            <div className={`${styles.heading}`}>
              <h2>
                {view === "ListStores"
                  ? `Choose a Store for Dry Eye Screening`
                  : view === "NoStoreFound"
                  ? `Dry Eye Screening Unavailable Nearby`
                  : `The selected store does not offer Dry Eye Screenings.`}
              </h2>
              <p>
                {view === "ListStores"
                  ? `We found multiple stores near you that offer Dry Eye Screening. Please select one to continue.`
                  : view === "NoStoreFound"
                  ? `Sorry based on your location, there are no nearby stores offering Dry Eye Screenings.`
                  : `If you click CONTINUE, you will proceed to book a standard Eye Exam.`}
              </p>
            </div>
            {allStoreData.length ? (
              <div className={`${styles.storeContainer}`}>
                {allStoreData.map((v, i) => {
                  return (
                    <div
                      key={v.Id}
                      className={`${styles.store} ${
                        i === 0 ? styles.active : ""
                      }`}
                      onClick={() => {
                        bookEyeExamHandler(router, v);
                      }}
                    >
                      <p>
                        <strong>{v.WebDescription ?? ""}</strong>
                      </p>
                      <p>
                        {v.AddressLine1},&nbsp;
                        {v.City},&nbsp;
                        {v.StateCode}&nbsp;
                        {v.ZipCode}
                      </p>
                    </div>
                  );
                })}
              </div>
            ) : (
              <></>
            )}
            <Grid
              container
              justifyContent={"center"}
              alignItems={"center"}
              gap={2}
              marginTop={5}
            >
              <a
                href={`tel:(877) 518-5788}`}
                className={`${styles.tertiaryButton}`}
              >
                CONTACT US
              </a>
              <button
                className={`${styles.primaryButton}`}
                onClick={() => {
                  if (view === "ListStores" && allStoreData.length) {
                    bookEyeExamHandler(router, allStoreData[0]);
                  } else {
                    router.push(contentValue.anchorLink ?? "");
                  }
                }}
              >
                CONTINUE
              </button>
            </Grid>
          </div>
        }
      />
    </>
  );
}

export default DryEyePopup;
