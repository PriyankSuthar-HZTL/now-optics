import {
  AlertColor,
  Autocomplete,
  Box,
  Button,
  CircularProgress,
  Divider,
  Grid,
  Modal,
  TextField,
  debounce,
} from "@mui/material";
import styles from "./PatientSearchByPhoneModal.module.scss";
import {
  PatientSearchByPhoneModalProps,
  PatientSearchDatatype,
} from "@/types/Cart.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { FunctionComponent, useEffect } from "react";
import {
  DEBOUNCE_TIME,
  INPUT_MASK,
  NUMBER_OF_SEARCH_RECORD,
  SNACKBAR_COLOR_TYPE
} from "@root/host/src/constants/common.constants";
import Image from "next/image";
import React from "react";
import searchIcon from "@root/assets/Images/icons/searchIcon.svg";
import dayjs from "dayjs";
import { GetPatientSearchData } from "@root/host/src/service/search.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { IMask } from "react-imask";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const PatientSearchByPhoneModal = (props: PatientSearchByPhoneModalProps) => {
  const {
    isVisible,
    toggle,
    addPromotionInCart,
    referAFriendPatientId,
    setReferAFriendPatientId,
    codeApplied,
  } = props;

  const handleClose = () => toggle();
  const [allPatientsData, setAllPatientsData] = React.useState<
    PatientSearchDatatype[]
  >([]);
  const [open, setOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const { showSnackBar } = useSnackBar();
  const [inputValue, setInputValue] = React.useState("");

  const getSearchDataOfPatient = debounce(async (searchTerm: string) => {
    setAllPatientsData([]);
    await GetPatientSearchData(searchTerm, NUMBER_OF_SEARCH_RECORD)
      .then(({ data }) => {
        if (data && data.Result) {
          setAllPatientsData(data.Result);
        }
        setLoading(false);
      })
      .catch((error) => {
        setLoading(false);
        showSnackBar(
          error.response
            ? error.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  }, DEBOUNCE_TIME);

  const handlePatientSelectForAddRelation = (
    e: React.MouseEvent<HTMLLIElement, MouseEvent>,
    option: PatientSearchDatatype
  ) => {
    e.stopPropagation();
    setReferAFriendPatientId(option.Id.toString());
  };

  useEffect(() => {
    if (referAFriendPatientId) {
      addPromotionInCart(codeApplied);
    }
  }, [referAFriendPatientId]);
  const [formattedInputValue, setFormattedInputValue] = React.useState("");

  const maskedMobile = IMask.createMask({
    mask: INPUT_MASK.MOBILE_NUMBER,
  });
  const getMaskedPhoneNumber = (phoneNumber: string) => {
    maskedMobile.resolve(phoneNumber);
    return maskedMobile.value;
  };
  const formatPhoneNumber = (input: string) => {
    const cleanedInput = input.replace(/\D/g, '');
    let formattedValue = '';
    for (let i = 0; i < cleanedInput.length; i++) {
      if (i === 0) {
        formattedValue = `(${cleanedInput[i]}`;
      } else if (i === 3) {
        formattedValue += `) ${cleanedInput[i]}`;
      } else if (i === 6) {
        formattedValue += `-${cleanedInput[i]}`;
      } else {
        formattedValue += cleanedInput[i];
      }
    }
    return formattedValue;
  };
  return (
    <Modal
      open={isVisible}
      onClose={toggle}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div className={styles.innerContainer}>
        <div
          className={styles.closeIconWrapper}
          onClick={handleClose}
          data-testid="close-icon"
        >
          <IconSVG
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="#4d4d4d"
            name="modal_cross"
          />
        </div>
        <div className={styles.modalHeading}>
          <span className={styles.headingText}>To Refer a Friend,</span>
          <span className={styles.headingText}>
            search the patient with their mobile number
          </span>
        </div>
        <Box className={`${styles.searchSection}`}>
          <Autocomplete
            options={allPatientsData}
            sx={{ width: "100%" }}
            open={open}
            onOpen={() => {
              setOpen(true);
            }}
            onClose={() => {
              setOpen(false);
            }}
            inputValue={formattedInputValue}
            data-testid="autocomplete-search"
            noOptionsText={"No Records Found"}
            loading={loading}
            filterOptions={(options, state) => options}
            getOptionLabel={(option) => option.PhoneNumber.PhoneNumber}
            onInputChange={(event, newInputValue, reason) => {
              if (reason === "input") {
                if (newInputValue.length >= 15) {
                  return
                }
                const cleanedInput = newInputValue.replace(/\D/g, '');
                setFormattedInputValue(formatPhoneNumber(newInputValue));
                if (cleanedInput.length === 10) {
                  getSearchDataOfPatient(cleanedInput);
                }
              }
            }}
            renderOption={(props, option) => (
              <div key={option.Id}>
                <Box
                  component="li"
                  className={styles.searchOption}
                  key={option.Id}
                  data-testid="search-option-dropdown"
                  onClick={(e) => {
                    setOpen(false);
                    handlePatientSelectForAddRelation(e, option);
                  }}
                >
                  <Grid container spacing={2}>
                    <Grid item xs={9}>
                      <Box className={styles.optionText}>
                        <div className={styles.nameSection}>
                          <span
                            className={styles.namePart}
                          >{`${option.FirstName} ${option.LastName} - #${option.Id}`}</span>

                          <span
                            className={styles.emailPart}
                          >{`${option.Email} | ${getMaskedPhoneNumber(option.PhoneNumber.PhoneNumber)}`}</span>
                        </div>
                      </Box>
                    </Grid>
                    <Grid item xs={3}>
                      <Box className={styles.optionText}>
                        <span className={styles.emailPart}>
                          DOB: {dayjs(option.Dob).format("MM/DD/YYYY")}
                        </span>
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
                <Divider className={styles.lineColor} />
              </div>
            )}
            renderTags={() => null}
            renderInput={(params) => (
              <Box className={styles.searchWithSelect}>
                <span className={styles.searchSelect}>Search Patient</span>
                <TextField
                  value={formattedInputValue}
                  onChange={(e) => {
                    if (e.target.value.length >= 15) {
                      return
                    }
                    setFormattedInputValue(formatPhoneNumber(e.target.value));
                  }}
                  {...params}
                  placeholder="Phone"
                  InputProps={{
                    ...params.InputProps,
                    endAdornment: (
                      <React.Fragment>
                        {loading ? (
                          <CircularProgress
                            color="inherit"
                            size={14}
                            sx={{ marginRight: "10px" }}
                          />
                        ) : null}
                        <Image
                          src={searchIcon}
                          width={14}
                          height={15}
                          alt="search-icon"
                          style={{ marginRight: "-20px" }}
                        />
                      </React.Fragment>
                    ),
                  }}
                />
              </Box>
            )}
          />
        </Box>
        <div className={styles.closeBtnWrapper}>
          <Button className={styles.closeButton} onClick={handleClose}>
            Close
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default PatientSearchByPhoneModal;
