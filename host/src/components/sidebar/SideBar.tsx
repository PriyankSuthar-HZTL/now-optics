import * as React from "react";

import IconButton from "@mui/material/IconButton";
import { Container, Divider, Drawer, Box, AlertColor } from "@mui/material";

import IconSVG from "../iconsvg/IconSVG";
import SelectAStore from "./SelectAStore";
import YourClosestStore from "./YourClosestStore";

import style from "./SideBar.module.scss";

import {
  YOUR_CLOSEST_STORE_CONSTANTS,
  Find_STORE_CONSTANTS,
} from "../../constants/SideBarConstants";
import ChangeStore from "./ChangeStore";
import { getDetails } from "../../utils/getSessionData";
import { AppEvents, USER_TYPE } from "../../constants/common.constants";
import {
  SchedulerStoreSelectActionTypeDTO,
  StoreAddressType,
  StoreDetailsDTO,
} from "../../types/SideBar.types";
import { useAppSelector } from "@root/host/src/store/useStore";
import { useRouter } from "next/router";
import FindStore from "../FindStore/FindStore";
import useFindStore from "@root/host/src/hooks/useFindStore";
import Image from "next/image";
import crossIcon from "@root/assets/Images/icons/crossBlackIcon.svg";

export type Anchor = "top" | "left" | "bottom" | "right";
export type Props = {
  anchor: Anchor;
  sideBarOC: boolean;
  setSideBarOC: () => void;
  changeStoreOpen: boolean;
  showSnackBar?: (message: string, type: AlertColor) => void;
  handleNewStore?: () => void;
  forceClose?: boolean;
  handleForceClose?: () => void;
  openSelectStore?: boolean;
  changeStoreSelectCallBack?: (
    storeData: StoreDetailsDTO,
    actionType: SchedulerStoreSelectActionTypeDTO
  ) => void;
  handleCloseTrigger?: (isSetStore: boolean) => void;
  brandName?: string;
  hasSameDayDelivery?: boolean;
  handleShippingModeOnStoreChangeForCustomer?: (
    store: StoreAddressType
  ) => void;
  isBookEyeExam?: boolean;
};

export type ShowSnackBar = (message: string, type: AlertColor) => void;

// TODO: Added new props (changeStoreOpen, showSnackBar) for selecting the store.

export default function SideBar({
  anchor,
  sideBarOC,
  setSideBarOC,
  changeStoreOpen,
  showSnackBar,
  handleNewStore,
  forceClose,
  handleForceClose,
  openSelectStore = false,
  changeStoreSelectCallBack,
  handleCloseTrigger,
  brandName,
  hasSameDayDelivery,
  handleShippingModeOnStoreChangeForCustomer,
  isBookEyeExam,
}: Props) {
  const isAgent = useAppSelector((state) => state.cdcView.data.isAgent);
  const [sideBarStatus, setSideBarStatus] = React.useState({
    top: false,
    left: false,
    bottom: false,
    right: false,
  });
  const [role, setRole] = React.useState<string | null>(null);
  const [showStores, setShowStores] = React.useState(true);
  const router = useRouter();
  const [defaultStoreData, setDefaultStoreData] =
    React.useState<StoreAddressType | null>(null);

  const {
    allStoreAddress,
    allLocation,
    // isAgent,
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
    handleFindDiffLocation,
    isNowService,
    setIsNowService,
    isOnSiteDoctor,
    setIsOnsiteDoctor,
    formValues,
    setFormValues,
    handleApply,
    setPageNumber,
    userLocation,
  } = useFindStore(changeStoreOpen);

  React.useEffect(() => {
    if (allStoreAddress.length === 0) {
      setDefaultStoreData(null);
    } else {
      setDefaultStoreData(allStoreAddress[0]);
    }
  }, [allStoreAddress]);

  React.useEffect(() => {
    if (
      Boolean(localStorage.getItem("selectedStore")) &&
      localStorage.getItem("selectedStore") !== "null"
    ) {
      setShowStores(false);
    } else {
      setShowStores(true);
    }
  }, [sideBarStatus[anchor]]);

  React.useEffect(() => {
    if (sideBarOC) {
      const _sideBarStatus = { ...sideBarStatus };
      _sideBarStatus[anchor] = sideBarOC;
      setSideBarStatus(_sideBarStatus);
    }
  }, [sideBarOC]);

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  function getUserData() {
    return getDetails().then(function (data) {
      setRole(data?.authData?.userType ? data?.authData?.userType : null);
    });
  }
  React.useEffect(() => {
    getUserData();
  }, [sideBarOC]);
  const toggleDrawer =
    (anchor: Anchor, open: boolean) =>
      (event: React.KeyboardEvent | React.MouseEvent) => {
        if (!Boolean(forceClose)) {
          if (
            event.type === "keydown" &&
            ((event as React.KeyboardEvent).key === "Tab" ||
              (event as React.KeyboardEvent).key === "Shift")
          ) {
            return;
          }
          if (anchor === "left" && open === false) {
            setSideBarOC();
            handleCloseTrigger && handleCloseTrigger(false);
          }
          setSideBarStatus({ ...sideBarStatus, [anchor]: open });
        }
      };

  const toggleDrawerClicked = (event: any) => {
    const storeDetails = localStorage.getItem("selectedStore");
    if (isBookEyeExam && storeDetails) {
      toggleDrawer(anchor, false)(event);
    } else if (isBookEyeExam && !defaultStoreData && !storeDetails) {
      router.push("/");
    } else if (isBookEyeExam && defaultStoreData && !storeDetails) {
      window.localStorage.setItem(
        "selectedStore",
        JSON.stringify(defaultStoreData)
      );
      handleNewStoreChange();
      toggleDrawer(anchor, false)(event);
    } else {
      toggleDrawer(anchor, false)(event);
    }
  };

  const closeDrawer =
    (anchor: Anchor, open: boolean) =>
      (event: React.KeyboardEvent | React.MouseEvent) => {
        if (
          event.type === "keydown" &&
          ((event as React.KeyboardEvent).key === "Tab" ||
            (event as React.KeyboardEvent).key === "Shift")
        ) {
          return;
        }
        if (anchor === "left" && open === false) {
          setSideBarOC();
          handleCloseTrigger && handleCloseTrigger(true);
        }
        setSideBarStatus({ ...sideBarStatus, [anchor]: open });
      };

  const handleNewStoreChange = () => {
    window.dispatchEvent(new Event(AppEvents.STORE_CHANGE));
    if (handleNewStore) {
      handleNewStore();
    }
  };

  React.useEffect(() => {
    handleFindDiffLocation && handleFindDiffLocation();
  }, [openSelectStore])

  React.useEffect(() => {
    if (setIsNowService && hasSameDayDelivery) setIsNowService(hasSameDayDelivery)
  }, [hasSameDayDelivery])




  const list = (anchor: Anchor) => (
    <Box px={4} className={style.sidebarContainer} role="presentation">
      <Box className={style.sidebarHeader}>
        {!Boolean(forceClose) ? (
          <IconButton style={{ padding: 0 }} onClick={(e: any) => toggleDrawerClicked(e)}>
            <Image src={crossIcon} width={24} height={24} alt="close-icon" />
          </IconButton>
        ) : null}
      </Box>

      <>
        <Box className={style.headerDrawer}>
          {changeStoreOpen ?
            <h2
              className={style.yourClosestStoreHeading}
              role="heading"
              aria-label="Change Store"
              tabIndex={0}
            >
              Change Store
            </h2>
            : ((role !== USER_TYPE.ASSOCIATE || isAgent) && !showStores && !openSelectStore) ? (
              <h2
                className={style.yourClosestStoreHeading}
                role="heading"
                aria-label={Find_STORE_CONSTANTS.HEADING}
                tabIndex={0}
              >
                {YOUR_CLOSEST_STORE_CONSTANTS.HEADING}
              </h2>
            ) : (
              <h2
                className={style.yourClosestStoreHeading}
                role="heading"
                aria-label={Find_STORE_CONSTANTS.HEADING}
                tabIndex={0}
              >
                {Find_STORE_CONSTANTS.HEADING}
              </h2>
            )}
        </Box>
        {((role !== USER_TYPE.ASSOCIATE || isAgent) && !showStores && !openSelectStore) ? (
          <YourClosestStore
            setShowStores={(value: boolean) => setShowStores(value)}
            handleClose={toggleDrawer(anchor, false)}
            handleShippingModeOnStoreChangeForCustomer={
              handleShippingModeOnStoreChangeForCustomer
            }
            isAssociate={isAssociate}
            homeLocation={homeLocation}
            handleFindDiffLocation={handleFindDiffLocation}
          />) :
          (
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
              fromSideBar={true}
              toggleDrawerClicked={toggleDrawerClicked}
              isNowService={isNowService}
              setIsNowService={setIsNowService}
              isOnSiteDoctor={isOnSiteDoctor}
              setIsOnsiteDoctor={setIsOnsiteDoctor}
              formValues={formValues}
              setFormValues={setFormValues}
              handleApply={handleApply}
              setPageNumber={setPageNumber}
              hasSameDayDelivery={hasSameDayDelivery}
              handleShippingModeOnStoreChangeForCustomer={handleShippingModeOnStoreChangeForCustomer}
              handleNewStore={handleNewStoreChange}
              userLocation={userLocation}
              isBookEyeExam={isBookEyeExam}
              forceClose={forceClose}
              handleForceClose={handleForceClose}
              closeDrawer={closeDrawer(anchor, false)}
              changeStoreSelectCallBack={changeStoreSelectCallBack}
              handleClose={toggleDrawer(anchor, false)}
              showSnackBar={showSnackBar as ShowSnackBar}
              role={role}
              changeStoreOpen={changeStoreOpen}
            >
            </FindStore>
          )}
      </>
    </Box>
  );

  return (
    <React.Fragment key={anchor}>
      <Drawer
        anchor={anchor}
        open={sideBarStatus[anchor]}
        onClose={(e: any) => toggleDrawerClicked(e)}
      >
        <Container className={style.sideBarDrawerContainer}>{list(anchor)}</Container>
      </Drawer>
    </React.Fragment>
  );
}
