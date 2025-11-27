import { useEffect } from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Grid,
  IconButton,
  InputLabel,
  TextField,
} from "@mui/material";
import CachedRoundedIcon from "@mui/icons-material/CachedRounded";
import StoreCard from "../StoreCard/StoreCard";
import Image from "next/image";
import { FindStoreProps } from "@root/host/src/hooks/useFindStore";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import serachIcon from "@root/assets/Images/icons/searchIcon.svg";
import StoreCardSkeleton from "../StoreCard/StoreCardSkeleton";
import styles from "./FindStore.module.scss";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { FormSideBarConstant } from "@root/host/src/constants/SideBarConstants";
import ChangeStore from "../sidebar/ChangeStore";
import { ShowSnackBar } from "../sidebar/SideBar";

interface StoreSearchProps {
  searchValue: FindStoreProps["searchValue"];
  setSearchValue: FindStoreProps["setSearchValue"];
  lookupOnClearHandler: FindStoreProps["lookupOnClearHandler"];
  lookupOnClickHandler: FindStoreProps["lookupOnClickHandler"];
}

function StoreSearch({
  searchValue,
  setSearchValue,
  lookupOnClearHandler,
  lookupOnClickHandler,
}: StoreSearchProps) {
  return (
    <TextField
      placeholder="Enter City, State Or Zip Code"
      fullWidth={true}
      value={searchValue}
      onChange={(e) => {
        setSearchValue(e.target.value);
      }}
      onKeyUp={(e) => {
        if (e.key === "Enter") {
          (e.target as any).blur();
          lookupOnClickHandler();
        }
      }}
      onKeyDown={lookupOnClearHandler}
      style={{ marginRight: "1.5rem", width: "calc(100% - 1.5rem)" }}
      InputProps={{
        componentsProps: {
          root: { className: styles.search },
          input: {
            autoCapitalize: "none",
            onTouchStart: (e) => e.preventDefault(),
          },
        },
        endAdornment: (
          <IconButton
            sx={{ margin: "0px 0px 0px 0px", padding: "0px" }}
            onClick={() => {
              lookupOnClickHandler();
            }}
          >
            <Image src={serachIcon} width={14} height={15} alt="search-icon" />
          </IconButton>
        ),
      }}
    />
  );
}

function FindStore({
  searchValue,
  setSearchValue,
  lookupOnClearHandler,
  lookupOnClickHandler,
  allStoreAddress,
  storesLoading,
  showLoadMore,
  isLocationDenied,
  notFoundWithinLocation,
  handleUseCurrentLocation,
  handleLoadMore,
  isAgent,
  isAssociate,
  homeLocation,
  userLocation,
  brandToggleValue,
  handleBrandToggleChange,
  children,
  fromSideBar,
  toggleDrawerClicked,
  isNowService,
  setIsNowService,
  isOnSiteDoctor,
  setIsOnsiteDoctor,
  formValues,
  setFormValues,
  handleApply,
  setPageNumber,
  hasSameDayDelivery,
  handleNewStore,
  handleShippingModeOnStoreChangeForCustomer,
  isBookEyeExam,
  forceClose,
  handleForceClose,
  closeDrawer,
  changeStoreOpen,
  changeStoreSelectCallBack,
  handleClose,
  role,
  showSnackBar,
}: FindStoreProps & { children?: React.ReactNode }) {
  useEffect(() => {
    setFormValues &&
      setFormValues({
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
    setIsNowService && setIsNowService(false);
    setIsOnsiteDoctor && setIsOnsiteDoctor(false);
  }, []);

  return (
    <Grid
      container
      flexWrap={"nowrap"}
      flexDirection={"column"}
      className={`${styles.findStore} ${fromSideBar ? styles.findStoreForSideBar : ""
        }`}
      data-find-store-styles
    >
      <Grid
        container
        flexWrap={"nowrap"}
        flexDirection={"column"}
        gap={1.75}
        marginTop={fromSideBar ? "6px" : 2}
      >
        {!fromSideBar && <h1 className={`${styles.heading}`}>Find Store</h1>}
        {!isLocationDenied &&
          userLocation?.latitude &&
          userLocation?.longitude && (
            <Grid
              container
              marginLeft={3}
              justifyContent={"start"}
              alignItems={"center"}
            >
              <Button
                className={`${styles.normalButton}`}
                onClick={handleUseCurrentLocation}
              >
                <PlaceOutlinedIcon />
                <span>Use Current Location</span>
              </Button>
            </Grid>
          )}
        <StoreSearch
          searchValue={searchValue}
          setSearchValue={setSearchValue}
          lookupOnClearHandler={lookupOnClearHandler}
          lookupOnClickHandler={lookupOnClickHandler}
        />
      </Grid>

      {isAssociate && !isAgent && (
        <Grid container className={styles.lookupSearch}>
          <Grid item xs={9} sm={8}>
            <Box className={styles.flexBox}>
              <Box className={styles.marginR}>
                <InputLabel
                  className={styles.inputLabel}
                  htmlFor="fromOrderDate"
                >
                  From Date
                </InputLabel>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DesktopDatePicker
                    minDate={dayjs()}
                    maxDate={
                      formValues?.toDate.value != null
                        ? dayjs(formValues.toDate.value)
                        : null
                    }
                    className={`${styles.textInput} ${styles.width}`}
                    value={formValues?.fromDate.value}
                    onChange={(newValue) => {
                      let _isvalid = dayjs(newValue).isValid();
                      let _errMsg = FormSideBarConstant.ERROR_MESSAGE.FROM_DATE;
                      if (!_isvalid) {
                        _errMsg =
                          FormSideBarConstant.ERROR_MESSAGE.INVALID_FROM_DATE;
                      } else if (
                        dayjs(newValue).isAfter(formValues?.toDate.value)
                      ) {
                        _errMsg =
                          FormSideBarConstant.ERROR_MESSAGE.INVALID_FROM_DATE;
                        _isvalid = false;
                      }
                      formValues &&
                        setFormValues &&
                        setFormValues({
                          ...formValues,
                          fromDate: {
                            value: newValue,
                            error: !_isvalid,
                            errorMessage: _errMsg,
                          },
                        });
                    }}
                    slotProps={{
                      textField: {
                        size: "small",
                        inputProps: {
                          "data-testid": "fromDateTestid",
                        },
                        error: formValues?.fromDate.error,
                        helperText:
                          formValues?.fromDate.error &&
                          formValues.fromDate.errorMessage,
                        // InputProps: {
                        //   endAdornment: (
                        //     <IconSVG
                        //       width="24"
                        //       height="24"
                        //       viewBox="0 0 24 24"
                        //       fill="black"
                        //       name="calendar_new_icon"
                        //     />
                        //   ),
                        // },
                      },
                    }}
                  />
                </LocalizationProvider>
              </Box>

              <Box className={styles.marginL}>
                <InputLabel className={styles.inputLabel} htmlFor="toOrderDate">
                  To Date
                </InputLabel>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DesktopDatePicker
                    disabled={formValues?.fromDate.value === null}
                    minDate={formValues?.fromDate.value}
                    maxDate={dayjs(formValues?.fromDate.value).add(2, "year")}
                    className={`${styles.textInput} ${styles.width}`}
                    value={formValues?.toDate.value}
                    onChange={(newValue) => {
                      let _isvalid = dayjs(newValue).isValid();
                      let _errMsg = FormSideBarConstant.ERROR_MESSAGE.TO_DATE;
                      if (!_isvalid) {
                        _errMsg =
                          FormSideBarConstant.ERROR_MESSAGE.INVALID_TO_DATE;
                        _isvalid = false;
                      } else if (
                        dayjs(newValue).isBefore(formValues?.fromDate.value)
                      ) {
                        _errMsg =
                          FormSideBarConstant.ERROR_MESSAGE.INVALID_TO_DATE;
                        _isvalid = false;
                      }
                      formValues &&
                        setFormValues &&
                        setFormValues({
                          ...formValues,
                          toDate: {
                            value: newValue,
                            error: !_isvalid,
                            errorMessage: _errMsg,
                          },
                        });
                    }}
                    slotProps={{
                      textField: {
                        size: "small",
                        inputProps: {
                          "data-testid": "toDateTestid",
                        },
                        error: formValues?.toDate.error,
                        helperText:
                          formValues?.toDate.error &&
                          formValues.toDate.errorMessage,
                        // InputProps: {
                        //   endAdornment: (
                        //     <IconSVG
                        //       width="24"
                        //       height="24"
                        //       viewBox="0 0 24 24"
                        //       fill="black"
                        //       name="calendar_new_icon"
                        //     />
                        //   ),
                        // },
                      },
                    }}
                  />
                </LocalizationProvider>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={3} sm={4}>
            <Box className={styles.height}>
              <div></div>
              <Button
                disabled={formValues?.fromDate.value === null}
                className={`${styles.lookupBtn} ${styles.btnapply}`}
                onClick={handleApply}
                data-testid="ApplyButton"
              >
                {" Apply "}
              </Button>
            </Box>
          </Grid>
        </Grid>
      )}
      {isAssociate && !isAgent ? (
        <Box className={styles.checkBoxWrapper}>
          <FormControlLabel
            className={styles.checkBoxController}
            control={
              <Checkbox
                className={styles.checkBox}
                checked={isNowService}
                value={isNowService}
                onChange={(e) => {
                  if (!isNowService || !e.target.checked) {
                    setPageNumber && setPageNumber(1);
                  }
                  setIsNowService && setIsNowService(e.target.checked);
                }}
              />
            }
            label={
              <span className={styles.checkBoxLabelText}>Is Now Service</span>
            }
          />
          <FormControlLabel
            className={styles.checkBoxController}
            control={
              <Checkbox
                className={styles.checkBox}
                checked={isOnSiteDoctor}
                value={isOnSiteDoctor}
                onChange={(e) => {
                  if (!isOnSiteDoctor || !e.target.checked) {
                    setPageNumber && setPageNumber(1);
                  }
                  setIsOnsiteDoctor && setIsOnsiteDoctor(e.target.checked);
                }}
              />
            }
            label={
              <span className={styles.checkBoxLabelText}>
                Is On Site Doctor
              </span>
            }
          />
        </Box>
      ) : null}
      {forceClose && !isBookEyeExam ? (
        <Box mt={2}>
          <span className={styles.baMessage}>
            {" "}
            You&apos;re accessing the application from an external location.
            Please pick a store to continue.
          </span>
        </Box>
      ) : null}
      {!changeStoreOpen && !storesLoading && isLocationDenied && allStoreAddress.length === 0 ? (
        <Box className={styles.noStoreText}>
          To use current location, update your browser settings to allow
          location and then refresh page.
        </Box>
      ) : !changeStoreOpen && !storesLoading &&
        ((notFoundWithinLocation && allStoreAddress.length === 0) ||
          allStoreAddress.length === 0) ? (
        <Box className={styles.noStoreText}>
          No stores found within 50-miles, please search using zip code or city
          to try again.
        </Box>
      ) : (
        <></>
      )}
      <Grid
        container
        flexWrap={"nowrap"}
        flexDirection={"column"}
        className={`${styles.storecontainer} ${allStoreAddress.length <= 1 ? styles.noScroll : ""
          } ${fromSideBar && isAssociate && !isAgent
            ? styles.storecontainerForSideBarFromAssociate
            : fromSideBar
              ? styles.storecontainerForSideBar
              : ""
          }`}
        data-store-container-styles
      >
        {changeStoreOpen ?
          <ChangeStore
            changeStoreSelectCallBack={changeStoreSelectCallBack}
            handleClose={handleClose}
            showSnackBar={showSnackBar as ShowSnackBar}
            role={role}
            allStoreData={allStoreAddress}
          />
          : allStoreAddress.map((storeAddress) => {
            return (
              <StoreCard
                key={storeAddress.Id}
                storeAddress={storeAddress}
                isAgent={isAgent}
                isAssociate={isAssociate}
                homeLocation={homeLocation}
                toggleDrawerClicked={toggleDrawerClicked}
                hasSameDayDelivery={hasSameDayDelivery}
                handleShippingModeOnStoreChangeForCustomer={
                  handleShippingModeOnStoreChangeForCustomer
                }
                handleNewStore={handleNewStore}
                handleForceClose={handleForceClose}
                closeDrawer={closeDrawer}
              />
            );
          })}
        {storesLoading ? (
          <>
            <StoreCardSkeleton />
            <StoreCardSkeleton />
            <StoreCardSkeleton />
          </>
        ) : (
          <></>
        )}
        {!storesLoading && showLoadMore && (
          <Box className={`${styles.centerBtn}`}>
            <Button
              onClick={handleLoadMore}
              variant="contained"
              className={`${styles.loadMoreBtn}`}
            >
              <CachedRoundedIcon />
              <span>LOAD MORE</span>
            </Button>
          </Box>
        )}

        {children}
      </Grid>
    </Grid>
  );
}

export default FindStore;
