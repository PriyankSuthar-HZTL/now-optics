import { StoreContentDTO, StoreDetailsDTO } from "@/types/store.type";
import style from "./nearByStores.module.scss";
import { useEffect, useState } from "react";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { GetPublicStoreLocatorGridForLocation } from "@/service/storeLocator.service";
import { STORE_ERROR_MESSAGE } from "@/constants/store.constants";
import { SNACKBAR_COLOR_TYPE, USER_TYPE } from "@/constants/common.constants";
import { AlertColor } from "@mui/material";
import StoreCard from "@/components/StoreCard/StoreCard";
import useFindStore from "@/hooks/useFindStore";
const NearByStores = (props: {
  storeDetails: StoreContentDTO | null;
  selectedStore: StoreDetailsDTO | null;
  role: string | null;
}) => {
  const { storeDetails, selectedStore, role } = props;
  const { showSnackBar } = useSnackBar();
  const [nearByStore, setNearByStore] = useState<StoreDetailsDTO[]>([]);
  const { isAgent, isAssociate, homeLocation, allStoreAddress } =
    useFindStore();
  useEffect(() => {
    if (selectedStore?.Latitude && selectedStore?.Longitude)
      GetPublicStoreLocatorGridForLocation(
        "1",
        "",
        "",
        selectedStore.Latitude.toString(),
        selectedStore.Longitude.toString(),
        5
      )
        .then((response) => {
          const data = response?.data?.Result.Results;
          const filterData = data.filter(
            (item: StoreDetailsDTO) => item.Id !== selectedStore.Id
          );
          setNearByStore(filterData);
        })
        .catch((err) => {
          showSnackBar(
            err?.response
              ? err?.response?.data?.Error?.Description
              : STORE_ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
  }, []);

  return (
    <div className={style.nearByStoresWrapper}>
      {storeDetails?.NearBySection && (
        <div
          className={style.nearbyHeading}
          dangerouslySetInnerHTML={{
            __html: `${storeDetails?.NearBySection.Heading}`,
          }}
        ></div>
      )}
      <div className={style.nearByStoreWrapper}>
        {nearByStore?.length > 0 &&
          nearByStore.slice(0, 3).map((item, index) => {
            return (
              <div className={style.cardItem} key={item.Id || index}>
                <StoreCard
                  storeAddress={item}
                  isAssociate={isAssociate}
                  homeLocation={homeLocation}
                  isAgent={isAgent}
                />
              </div>
            );
          })}
      </div>
    </div>
  );
};
export default NearByStores;
