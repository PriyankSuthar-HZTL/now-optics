import { AxiosError } from "axios";
import React, { useEffect, useState } from "react";

import {
  Box,
  Grid,
  Divider,
  Button,
  AlertColor,
  TextField,
  FormControlLabel,
  Checkbox,
  InputLabel,
} from "@mui/material";

import StoreHours from "./StoreHours";
import IconSVG from "../iconsvg/IconSVG";

import style from "./SideBar.module.scss";

import { GetAuthenticatedStoreLocatorGrid } from "../../service/storeLocator.service";

import { STORE_ERROR_MESSAGE } from "../../constants/store.constants";
import {
  APPOINTMENT_SELECT_STORE_ACTION,
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
  validLocationInputPattern,
} from "../../constants/common.constants";

import {
  ChangeStoreDTO,
  DateFormDTO,
  PhoneNumber,
  SchedulerStoreSelectActionTypeDTO,
  StoreAddressType,
  StoreDetailsDTO,
} from "../../types/SideBar.types";
import { useRouter } from "next/router";
import { stringToSlug } from "../../utils/common.utils";
import BackdropLoader from "../backdrop_loader/BackdropLoader";
import { FormSideBarConstant } from "../../constants/SideBarConstants";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

const ChangeStore = ({
  handleClose,
  showSnackBar,
  changeStoreSelectCallBack,
  role,
  allStoreData,
}: ChangeStoreDTO) => {
  const router = useRouter();
  const [pageSize, setPageSize] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [lookupStr, setLookupStr] = useState<string>("");
  const [pressBckSpace, setPressBckSpace] = useState(false);
  const [isOnSiteDoctor, setIsOnsiteDoctor] = React.useState(false);
  const [isNowService, setIsNowService] = React.useState(false);
  const [openLoader, setLoaderOpen] = React.useState(false);
  const [formValues, setFormValues] = React.useState<DateFormDTO>({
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


  const selectStore = (store: StoreAddressType) => {
    if (!!changeStoreSelectCallBack) {
      const { Longitude, Latitude } = store;
      // Typecasitng.
      let storeData: StoreDetailsDTO = {
        ...store,
        Distance: store.Distance as number,
        Latitude: store.Latitude as number,
        Longitude: store.Longitude as number,
        PhoneNumber: store?.PhoneNumber as PhoneNumber[],
        WebDescription: store?.WebDescription as string,
        IsSpeakSpanish: null,
        LandMarks: "",
        StoreOpeningDateTime: "",
        TimeZone: "",
        TimeZoneCode: "",
        TotalCount: 0,
        WorkingHours: [],
      };
      changeStoreSelectCallBack(
        storeData,
        APPOINTMENT_SELECT_STORE_ACTION.RESCHEDULE as SchedulerStoreSelectActionTypeDTO
      );
    } else {
      window.localStorage.setItem("selectedStore", JSON.stringify(store));
    }
  };

  return (
    <>
      <BackdropLoader openLoader={openLoader} />
      <Divider />
      {allStoreData.length ? (
        allStoreData.map((storeAddress) => {
          return (
            <>
              <Grid
                key={storeAddress.Id}
                container
                className={style.yourClosestStoreContainer}
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column-reverse", sm: "row" },
                }}
              >
                <Grid item xs={12} py={2}>
                  <Box sx={{ display: { xs: "block", sm: "none" } }}>
                    {storeAddress.IsOnSiteDoctorAvailable ? (
                      <Box
                        sx={{
                          width: "100%",
                          display: "flex",
                          justifyContent: "flex-end",
                        }}
                      >
                        <Box className={style.defaultAddressSameDay}>
                          <IconSVG
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            fillP="#7B7E7B"
                            name="doctor_onsite"
                          />
                          <Box sx={{ marginLeft: 1 }}>
                            On-site Doctor Available
                          </Box>
                        </Box>
                      </Box>
                    ) : null}
                    <Box
                      mt={2}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        width: "100%",
                      }}
                    >
                      <Box
                        sx={{ width: "100%" }}
                        className={style.changeStoreSelectBtnBox}
                      >
                        <Button
                          variant="contained"
                          className={style.btnColor}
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
                          onClick={(e) => {
                            selectStore(storeAddress);
                            handleClose && handleClose(e);
                          }}
                        >
                          Select
                        </Button>
                      </Box>
                      <Box sx={{ width: "100%" }}>
                        <div
                          role="button"
                          onClick={(event) => {
                            if (Boolean(storeAddress.LocationPageName)) {
                              router.push(
                                {
                                  pathname: `/locations/${stringToSlug(
                                    storeAddress.LocationPageName as string
                                  )}`,
                                  query: {
                                    pid: storeAddress.Id,
                                  },
                                },
                                `/locations/${stringToSlug(
                                  storeAddress.LocationPageName as string
                                )}`
                              );
                              handleClose && handleClose(event);
                            }
                          }}
                          className={style.storeLink}
                        >
                          Store Details
                        </div>
                      </Box>
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Box
                    sx={{ flexDirection: "column" }}
                    className={style.defaultAddressContainer}
                  >
                    <Box>
                      <h2 className={style.defaultAddressHeading}>
                        <span className={style.changeStoreSerialNo}>
                          {storeAddress.StoreNumber.toString()}
                        </span>
                        {storeAddress.WebDescription}
                      </h2>
                      <Box
                        mt={0.5}
                        className={`${style.defaultAddressTiming} ${style.storeChangeTiming}`}
                      >
                        Closed :{" "}
                        {storeAddress?.CloseAt
                          ? `${new Date(
                            `2023-01-01T${storeAddress?.CloseAt}`
                          ).toLocaleTimeString("en-US", {
                            hour: "numeric",
                            minute: "numeric",
                            hour12: true,
                          })}`
                          : "Closed"}
                      </Box>
                      <Box className={style.storeChangeTiming}>
                        <StoreHours storeId={1} />
                      </Box>
                    </Box>
                    {storeAddress.HasSameDayDelivery ? (
                      <Box
                        sx={{ marginTop: 2 }}
                        className={style.defaultAddressSameDay}
                      >
                        <IconSVG
                          width="22"
                          height="16"
                          viewBox="0 0 22 16"
                          fill="none"
                          fillP="#7B7E7B"
                          name="sameDay_delivery_icon"
                        />
                        <Box sx={{ marginLeft: 1 }}>Same Day Pickup</Box>
                      </Box>
                    ) : null}
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Box
                    className={`${style.defaultStoreAddress} ${style.defaultStoreSO}`}
                  >
                    <span className={style.eyeLabCircle}> </span>
                    <Box className={style.brandName}>
                      {storeAddress.BrandName}
                    </Box>
                    {storeAddress.Distance ? (
                      <span className={style.eyelab}></span>
                    ) : null}

                    {storeAddress.Distance ? (
                      <Box>
                        {(
                          Number(storeAddress?.Distance) *
                          0.001 *
                          0.6213712
                        ).toFixed(1)}
                        &nbsp; miles
                      </Box>
                    ) : null}
                  </Box>
                  <Box className={style.changeStoreBtnBox}>
                    <Box>
                      <div
                        role="button"
                        onClick={(event) => {
                          if (Boolean(storeAddress.LocationPageName)) {
                            router.push(
                              {
                                pathname: `/locations/${stringToSlug(
                                  storeAddress.LocationPageName as string
                                )}`,
                                query: {
                                  pid: storeAddress.Id,
                                },
                              },
                              `/locations/${stringToSlug(
                                storeAddress.LocationPageName as string
                              )}`
                            );
                            handleClose && handleClose(event);
                          }
                        }}
                        className={style.storeLink}
                      >
                        Store Details
                      </div>
                    </Box>
                  </Box>
                  <Box className={style.changeStoreSelectBtnBoxWrapper}>
                    <Box className={style.changeStoreSelectBtnBox}>
                      <Button
                        variant="contained"
                        className={style.btnColor}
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
                        onClick={(e) => {
                          handleClose && handleClose(e);
                          selectStore(storeAddress);
                        }}
                      >
                        Select
                      </Button>
                    </Box>
                  </Box>
                  <Box className={style.onSiteDoctorWrapper}>
                    {storeAddress.IsOnSiteDoctorAvailable ? (
                      <Box className={style.defaultAddressSameDay}>
                        <IconSVG
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          fillP="#7B7E7B"
                          name="doctor_onsite"
                        />
                        <Box sx={{ marginLeft: 1 }}>
                          On-site Doctor Available
                        </Box>
                      </Box>
                    ) : null}
                  </Box>
                </Grid>
              </Grid>
              <Divider />
            </>
          );
        })
      ) : (
        <Box className={style.noStoreText}>
          {" "}
          <p>No record found</p>{" "}
        </Box>
      )}
    </>
  );
};

export default ChangeStore;
