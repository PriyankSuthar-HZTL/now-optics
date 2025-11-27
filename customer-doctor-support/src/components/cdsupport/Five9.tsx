import React, { useState, useEffect } from "react";
import {
  Grid,
  Autocomplete,
  TextField,
  Button,
  AlertColor,
  FormHelperText,
} from "@mui/material";
import styles from "./five9.module.scss";

import InfoIcon from "@mui/icons-material/Info";
import FileCopyIcon from "@mui/icons-material/FileCopy";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import LinkIcon from "@mui/icons-material/Link";

import Image from "next/image";
import {
  five9DTO,
  selectedStoreDTO,
  selectedInsuranceDTO,
  storeDataDTO,
  insuranceDataDTO,
  storeLocationDTO,
  priceListTblDTO,
  zipCodeDTO,
} from "@/types/five9.type";
import { currentTime } from "@/utils/date.utils";
import {
  DEFAULT_BG_COLOR,
  DEFAULT_COLOR,
  LOGO_IMG,
} from "@/constants/five9.constants";

import pList from "../../../../assets/Images/icons/plist.svg";

import {
  getStoreDataApi,
  getStoreLocatorDataApi,
  getZipCodeDataApi,
  getOpeningScriptDataApi,
  getInsuranceDataApi,
  getStoreNoteDataApi,
  getPriceListTableDataApi,
} from "@/service/five9.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  SNACKBAR_COLOR_TYPE,
  isZipcodeValidRegex,
} from "../../../../host/src/constants/common.constants";
import { ERROR_MESSAGE } from "../../../../host/src/constants/auth.constants";

import Information from "./Information/Information";
import Insurance from "./Insurance/Insurance";
import PriceList from "./PriceList/PriceList";
import StoreInformation from "./storeInformation/StoreInformation";

const Five9 = (props: five9DTO) => {
  const [storeCodeProps, setStoreCodeProps] = useState<string>("");
  const [getStoreData, setStoreData] = useState<Array<storeDataDTO>>([]);
  const [getActive, setActive] = useState<string>("info");
  const [getSelectedStore, setSelectedStore] =
    useState<selectedStoreDTO | null>(null);
  const [getSelectedData, setSelectedData] = useState<storeLocationDTO | null>(
    null
  );
  const [getSelectedInsurance, setSelectedInsurance] =
    useState<Array<selectedInsuranceDTO> | null>(null);
  const [getStoreCode, setStoreCode] = useState<string>("");
  const [getStoreCodeTouch, setStoreCodeTouch] = useState<boolean>(false);
  const [getZipCode, setZipCode] = useState<zipCodeDTO>({
    value: "",
    error: false,
    errorMessage: ERROR_MESSAGE.ZIP_CODE,
  });
  const [getOpeningScriptData, setOpeningScriptData] = useState<string>("");
  const [getStoreNote, setStoreNote] = useState<insuranceDataDTO | null>(null);
  const [getCopyUrl, setCopyUrl] = useState<boolean>(false);
  const [getPriceListTblData, setPriceListTblData] = useState<
    Array<priceListTblDTO>
  >([]);
  const { showSnackBar } = useSnackBar();

  useEffect(() => {
    if (getSelectedStore !== null) {
      getStoreData?.map(
        (item: { Code: string; Description: string; Id: number }) => {
          if (item.Id === getSelectedStore.id) {
            setStoreCodeProps(item.Code);
          }
        }
      );
    }
  }, [getSelectedStore]);

  useEffect(() => {
    if (getStoreDataApi && getStoreCode !== "" && getStoreCode.length > 2) {
      getStoreDataApi(getStoreCode, props.DNIS)
        .then((res) => {
          setStoreData(res.data.Result);
          const storeData = res.data.Result.map(
            (item: { Code: string; Description: string; Id: number }) => {
              return {
                label: item.Code + " - " + item.Description,
                id: item.Id,
              };
            }
          );
          if (getStoreCodeTouch === false) {
            setSelectedStore(storeData[0] !== undefined ? storeData[0] : null);
          }
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  }, [getStoreCode, props.DNIS]);

  useEffect(() => {
    const fetchData = async () => {
      if (
        getZipCodeDataApi &&
        getZipCode.value !== "" &&
        getZipCode.value.length > 4 &&
        getZipCode.error === false
      ) {
        getZipCodeDataApi(getZipCode.value, null)
          .then((res) => {
            let _storeData = [];
            _storeData = res.data.Result.Results.map((item: storeLocationDTO) => {
              let _item = {
                Id: item.Id,
                Code: item.StoreNumber,
                Description: item.BrandName + " - " + item.WebDescription,
              };
              return _item;
            });
            setStoreData(_storeData);
          })
          .catch((err) => {
            showSnackBar(
              err.response
                ? err?.response?.data?.Error?.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
          });
      } else if (getZipCode.error) {
        setStoreData([]);
        setActive("info");
        setSelectedStore(null);
        setSelectedData(null);
        setOpeningScriptData("");
        setStoreNote(null);
        setSelectedInsurance(null);
        setPriceListTblData([]);
      }

    };
    fetchData();
  }, [getZipCode]);

  useEffect(() => {
    if (getSelectedStore !== null) {
      getStoreLocatorDataApi(getSelectedStore.id)
        .then((res) => {
          setSelectedData(res.data.Result);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
      getOpeningScriptDataApi(getSelectedStore.id)
        .then((res) => {
          setOpeningScriptData(res.data.Result);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });

      getStoreNoteDataApi(getSelectedStore.id)
        .then((res) => {
          setStoreNote(res.data.Result);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  }, [getSelectedStore]);

  useEffect(() => {
    if (
      getSelectedInsurance === null &&
      getSelectedStore !== null &&
      getActive === "insurances"
    ) {
      getInsuranceDataApi(getSelectedStore.id)
        .then((res) => {
          setSelectedInsurance(res.data.Result);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }

    if (
      getActive === "priceList" &&
      getSelectedData?.StoreNumber !== "" &&
      getSelectedData?.StoreNumber !== undefined
    ) {
      getPriceListTableDataApi(getSelectedData.StoreNumber)
        .then((res: any) => {
          setPriceListTblData(res.data.Result);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  }, [getActive, getSelectedData]);

  const getStoreWith4Digit = (storeId: string) => {
    let _storeId: string = storeId?.toString();
    switch (_storeId?.length) {
      case 1:
        _storeId = "000" + _storeId;
        break;
      case 2:
        _storeId = "00" + _storeId;
        break;
      case 3:
        _storeId = "0" + _storeId;
        break;
    }
    return _storeId;
  };

  useEffect(() => {
    let _storeId: string = getStoreWith4Digit(props?.storeId?.toString());
    setStoreCode(
      _storeId !== undefined && _storeId !== null && _storeId !== ""
        ? _storeId.toString()
        : ""
    );
  }, [props.storeId]);

  const copyToClipboard = () => {
    setTimeout(() => {
      setCopyUrl(false);
    }, 2000);
    setCopyUrl(true);
    navigator?.clipboard?.writeText(window.location.href);
  };

  const zipCodeChangeHandler = (value: string) => {
    let _getZipCode = { ...getZipCode };
    if (!isZipcodeValidRegex.test(value as string) && value !== "") {
      _getZipCode.errorMessage = ERROR_MESSAGE.INVALID_ZIPCODE;
      _getZipCode.error = true;
      _getZipCode.value = value;
    } else {
      _getZipCode.error = false;
      _getZipCode.value = value;
    }

    setZipCode(_getZipCode);
  };

  return (
    <div
      data-testid="five9-id"
      className={styles.mainBox}
      style={{
        background:
          getStoreNote !== null && getStoreNote?.Five9BackgroundColor !== null
            ? getStoreNote?.Five9BackgroundColor
            : DEFAULT_COLOR,
      }}
    >
      <Grid container spacing={1} className={`${styles.mainContainer} `}>
        <Grid
          xs={2}
          sm={2}
          md={1}
          lg={1}
          className={`${styles.menu} ${styles.containerPadding}`}
          sx={{
            backgroundColor:
              getStoreNote !== null &&
              getStoreNote?.Five9BackgroundColor !== null
                ? getStoreNote?.Five9BackgroundColor
                : DEFAULT_BG_COLOR,
          }}
        >
          <div className={styles.menuContainer}>
            {getSelectedStore !== null && (
              <div className={styles.time}>
                <div>
                  {getSelectedData && currentTime(getSelectedData.TimeZoneCode)}
                </div>
                <div>
                  {getSelectedData && "(" + getSelectedData.TimeZoneCode + ")"}
                </div>
              </div>
            )}
            <div
              className={`${styles.menutab} ${
                getActive === "info" ? styles.active : ""
              }`}
              onClick={() => setActive("info")}
            >
              <InfoIcon className={styles.icon48} />
              <div className={styles.menuItem}>Info</div>
            </div>
            {getSelectedStore !== null && (
              <div
                data-testid="insurance-id"
                className={`${styles.menutab} ${
                  getActive === "insurances" ? styles.active : ""
                }`}
                onClick={() => setActive("insurances")}
              >
                <FileCopyIcon className={styles.icon48} />
                <div className={styles.menuItem}>Insurances</div>
              </div>
            )}
            {getSelectedStore !== null && (
              <a
                className={`${styles.menutab} ${styles.paddingTop3} ${
                  getActive === "priceList" ? styles.active : ""
                }`}
                onClick={() => setActive("priceList")}
              >
                <Image
                  src={pList}
                  alt="price-list"
                  width={48}
                  height={48}
                  className={styles.icon48}
                />

                <div className={styles.menuItem}>Price List</div>
              </a>
            )}
          </div>
        </Grid>
        <Grid
          item
          xs={9}
          sm={9}
          md={7}
          lg={7}
          className={`${styles.scriptContainer} ${styles.containerPadding}`}
        >
          <div className={styles.contentForm}>
            <Autocomplete
              disablePortal
              data-testid="autocomplete"
              options={getStoreData.map(
                (item: { Code: string; Description: string; Id: number }) => {
                  return {
                    label: "#" + item.Code + " - " + item.Description,
                    id: item.Id,
                  };
                }
              )}
              value={getSelectedStore}
              className={styles.autoComp}
              onChange={(event, newValue) => {
                if (newValue === null) {
                  setActive("info");
                  setSelectedStore(null);
                  setSelectedData(null);
                  setOpeningScriptData("");
                  setStoreNote(null);
                  setSelectedInsurance(null);
                }
                setSelectedStore(newValue);
              }}
              renderOption={(props, option, { selected }) => {
                return (
                  <li {...props}>
                    <span className={styles.multiselectListItem}>
                      {option.label}
                    </span>
                  </li>
                );
              }}
              renderInput={(params) => (
                <TextField
                  data-testid="store-code"
                  className={styles.autoCompText}
                  {...params}
                  onChange={(e) => {
                    setStoreCode(e.target.value);
                    setSelectedStore(null);
                    setStoreCodeTouch(true);
                  }}
                  placeholder="Select Store"
                  size="small"
                />
              )}
            />
            <div>
              <TextField
                data-testid="zip-code"
                id="outlined-basic"
                placeholder="ZIP Code"
                variant="outlined"
                className={styles.autoCompZip}
                onChange={(e) =>
                  zipCodeChangeHandler(e.target.value.replace(/[^0-9]/gi, ""))
                }
                value={getZipCode.value}
                size="small"
                error={getZipCode.error}
              />

              <FormHelperText className={styles.errorHelperText}>
                {getZipCode.error && getZipCode.errorMessage}
              </FormHelperText>
            </div>

            <div className={`${styles.contentCopy}`}>
              <Button
                data-testid="copy-url"
                name="Copy URL"
                onClick={copyToClipboard}
                className={styles.btnCopy}
                size="small"
              >
                {" "}
                <LinkIcon className={styles.copyURL} />
                <span className={styles.btnText}> Copy URL</span>
              </Button>
              {getCopyUrl && (
                <CheckCircleOutlineIcon className={styles.copiedIcon} />
              )}
            </div>
            <div className={`${styles.contentCopy}`}>
              <a
                data-testid="book-appointment-test"
                target={"_blank"}
                href={
                  "/appointments?" +
                  "store_number=" +
                  getStoreWith4Digit(storeCodeProps?.toString()) +
                  "&cust_ph=" +
                  props?.custph?.toString() +
                  "&call_id=" +
                  props?.call_id?.toString()
                }
                className={styles.bookAppointment}
              >
                <span className={styles.btnText}> Book Appointment</span>
              </a>
            </div>
          </div>
          {getActive === "info" ? (
            <Information
              getOpeningScriptData={getOpeningScriptData}
              getStoreNote={getStoreNote}
              getSelectedData={getSelectedData}
              getCopyCallId={getCopyUrl}
              call_id={props.call_id}
            />
          ) : (
            ""
          )}
          {getActive === "insurances" ? (
            <Insurance getSelectedInsurance={getSelectedInsurance} />
          ) : (
            ""
          )}
          {getActive === "priceList" ? (
            <PriceList getPriceListTblData={getPriceListTblData} />
          ) : (
            ""
          )}
        </Grid>
        <Grid
          item
          xs={11}
          sm={11}
          md={3}
          lg={3}
          className={`${styles.containerPadding} ${styles.extraMargin}`}
          sx={{
            background:
              getStoreNote !== null &&
              getStoreNote?.Five9BackgroundColor !== null
                ? getStoreNote?.Five9BackgroundColor
                : DEFAULT_COLOR,
          }}
        >
          <div className={styles.logoImg}>
            <Image
              src={
                getStoreNote !== null &&
                getStoreNote?.Five9BackgroundColor === "#f4f4f4"
                  ? LOGO_IMG[0]
                  : LOGO_IMG[1]
              }
              width={140}
              height={40}
              alt="Opticall_logo_black_gray"
            />
          </div>

          {getSelectedData && (
            <div>
              <StoreInformation getSelectedData={getSelectedData} />
            </div>
          )}
        </Grid>
      </Grid>
    </div>
  );
};

export default Five9;
