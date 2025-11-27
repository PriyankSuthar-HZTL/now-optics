import React from "react";
import {
  Box,
  Paper,
  Typography,
  Divider,
  Button,
  Tooltip,
  FormControlLabel,
  Checkbox,
  Table,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";
import style from "./MyAccountProfile.module.scss";
import DeleteIcon from "../../../../../assets/Images/icons/deleteIcon.svg";
import { CircularProgressBar } from "../../common/circularProgressBar/CircularProgressBar";
import MyAccountProfileEdit from "./myAccountProfileEdit";
import {
  MyAccountContextDTO,
  MyAccountProfileAddressDTO,
  MyAccountProfileDataDTO,
  MyAccountProfilePropsDTO,
  MyAccountProfileRelationshipsDTO,
} from "../../../types/MyAccount.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { AlertColor } from "@mui/material/Alert";
import MyAccountAddressForm from "../myAccountAddress/myAccountAddress";
import editIcon from "../../../../../assets/Images/icons/editIcon.svg";
import Image from "next/image";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import {
  getMyAccountProfileData,
  getMyAccountRealtionship,
  unlinkPatientRelationShip,
} from "@/service/myAccountProfile.service";
import dayjs from "dayjs";
import {
  DATE_FORMAT,
  DEFAULT_STORE_SUPPORT_NUMBER,
  SNACKBAR_COLOR_TYPE,
  phoneFormatRegex,
} from "@root/host/src/constants/common.constants";
import axios from "axios";
import { useMyAccount } from "../../../contexts/MyAccount/MyAccountContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { useRouter } from "next/router";
import { EmptyScreen } from "@/components/common/myAccountEmptyScreen/EmptyScreen";
import dynamic from "next/dynamic";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { isEnableForTenant } from "@root/host//src/utils/tenant.utils";
import { getDefaultStoreIdFromLocalStorage } from "@root/host/src/utils/common.utils";

const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

function MyAccountProfile({ props }: MyAccountProfilePropsDTO) {
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const [profileDetails, setProfileDetails] =
    React.useState<MyAccountProfileDataDTO>({
      firstName: "-",
      lastName: "-",
      phoneNumber: "-",
      gender: "-",
      email: "-",
      dob: "",
      zipCode: "-",
      profileCompletion: 0,
      secondaryPhoneNumber: "",
      profileToolTip: "",
    });
  const [patientRelationship, setPatientRelationship] = React.useState<
    MyAccountProfileRelationshipsDTO[]
  >([]);
  // NOTE: REMOVED AS PER TICKET IR-1154
  // const [communicationPreferences, setCommunicationPreferences] =
  //   React.useState({ email: false, sms: false });
  const [billingAddress, setBillingAddress] =
    React.useState<MyAccountProfileAddressDTO | null>(null);
  const [shippingAddress, setShippingAddress] =
    React.useState<MyAccountProfileAddressDTO | null>(null);
  const [totalCredits, setTotalCredits] = React.useState(0);

  const userData: MyAccountContextDTO | undefined = useMyAccount();
  const [patientId, setPatientId] = React.useState<string | null>(null);
  const [storeId, setStoreId] = React.useState<string | null>(null);
  const [unlinkRelationModal, setUnlinkRelationModal] = React.useState(false);
  const [Id, setId] = React.useState(0);
  const { showSnackBar } = useSnackBar();
  const router = useRouter();

  function sortAndFilterData(responseData: MyAccountProfileRelationshipsDTO[]) {
    const primaryWithConsent = responseData.filter(
      (entry) => entry.AccountType === "Primary" && entry.IsConsentProvided,
    );
    const secondaryWithConsent = responseData.filter(
      (entry) => entry.AccountType === "Secondary" && entry.IsConsentProvided,
    );
    const primaryWithoutConsent = responseData.filter(
      (entry) => entry.AccountType === "Primary" && !entry.IsConsentProvided,
    );
    const secondaryWithoutConsent = responseData.filter(
      (entry) => entry.AccountType === "Secondary" && !entry.IsConsentProvided,
    );

    const sortedData = (data: MyAccountProfileRelationshipsDTO[]) =>
      data.sort((a, b) => a.Name.localeCompare(b.Name));

    const finalSortedData = sortedData(primaryWithConsent)
      .concat(sortedData(primaryWithoutConsent))
      .concat(sortedData(secondaryWithConsent))
      .concat(sortedData(secondaryWithoutConsent));

    return finalSortedData;
  }

  const getRelationShipList = () => {
    getMyAccountRealtionship(patientId as string)
      .then((res) => {
        const sortedRelations = sortAndFilterData(res.data.Result);
        setPatientRelationship(sortedRelations);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor,
        );
      });
  };
  // NOTE: REMOVED AS PER TICKET [IR-1154] -  1 API CALL FOR COMMUNICATION PREFERENCES
  React.useEffect(() => {
    (async () => {
      if (patientId && !props.editProfile && !props.addressButtonClick) {
        axios
          .all([
            getMyAccountProfileData(patientId),
            getMyAccountRealtionship(patientId),
          ])
          .then((res) => {
            const [profileData, relationship] = res;

            setProfileDetails(() => ({
              firstName: profileData.data.Result.FirstName,
              lastName: profileData.data.Result.LastName,
              phoneNumber:
                profileData.data.Result.PrimaryPhoneNo?.IsdCode +
                " " +
                profileData.data.Result.PrimaryPhoneNo?.PhoneNumber,
              gender: profileData.data.Result.GenderCode
                ? profileData.data.Result.GenderCode === "M"
                  ? "Male"
                  : "Female"
                : "-",
              email: profileData.data.Result.Email,
              dob: profileData.data.Result.Dob,
              zipCode: profileData.data.Result.ZipCode,
              profileToolTip: profileData.data.Result?.ProfileToolTip
                ? profileData.data.Result?.ProfileToolTip
                : "",
              profileCompletion:
                profileData.data.Result.ProfileCompletionPercentage,
              languageCode: profileData.data.Result.PreferredLanguageCode
                ? profileData.data.Result.PreferredLanguageCode
                : "",
              secondaryPhoneNumber:
                profileData.data.Result.SecondaryPhoneNo?.IsdCode &&
                profileData.data.Result.SecondaryPhoneNo?.PhoneNumber
                  ? profileData.data.Result.SecondaryPhoneNo?.IsdCode +
                    " " +
                    profileData.data.Result.SecondaryPhoneNo?.PhoneNumber
                  : "",
            }));
            setTotalCredits(profileData.data.Result.TotalCredit);
            setBillingAddress(() => profileData?.data?.Result?.BillingAddress);
            setShippingAddress(
              () => profileData?.data?.Result?.ShippingAddress,
            );

            const sortedRelations = sortAndFilterData(relationship.data.Result);
            setPatientRelationship(sortedRelations);
          })
          .catch((err) => {
            showSnackBar(
              err.response
                ? err.response.data.Error.Message
                : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor,
            );
          });
      }
    })();
  }, [patientId, props.editProfile, props.addressButtonClick]);

  React.useEffect(() => {
    if (userData && userData?.patientId) {
      setPatientId(userData?.patientId);
    }
  }, [userData]);
  React.useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreId(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id,
      );
    }
  }, [
    typeof window !== "undefined" && localStorage?.getItem("selectedStore"),
    router?.query?.id,
  ]);

  // NOTE: REMOVED AS PER TICKET IR-1154
  // const UpdateCommunicationPref = async (
  //   payload: CommunicationPeferencesDTO
  // ) => {
  //   const token = await fetchRecaptchaToken(
  //     "My_Account_Update_Communication_Preferences"
  //   );
  //   updateMyAccountCommunicationPreferences(patientId as string, payload, token)
  //     .then((res) => {
  //       showSnackBar(
  //         res.data.Message
  //           ? res.data.Message
  //           : "Communication Preferences Updated Successfully",
  //         SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
  //       );
  //     })
  //     .catch((err) => {
  //       showSnackBar(
  //         err.response
  //           ? err.response.data.Error.Message
  //           : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
  //         SNACKBAR_COLOR_TYPE.ERROR as AlertColor
  //       );
  //     });
  // };

  const handleRelationSwitchChange = (
    item: MyAccountProfileRelationshipsDTO,
  ) => {
    if (item?.IsConsentProvided) {
      router.push({
        pathname: "/my-account/my-profile",
        query: { id: item?.RelatedPatientId },
      });
      userData?.setPatientId(item?.RelatedPatientId.toString());
      if (item) {
        props.doctorConsultation.checkPrescriptionData(
          `${item?.RelatedPatientId}`,
          true,
        );
      }
    }
  };
  // NOTE: REMOVED AS PER TICKET IR-1154
  // function handleEmailSwitchChange(
  //   event: React.ChangeEvent<HTMLInputElement>,
  //   type: string
  // ): void {
  //   setCommunicationPreferences({
  //     ...communicationPreferences,
  //     [type]: event.target.checked,
  //   });
  //   if (type === "email") {
  //     const payload = {
  //       PatientId: Number(patientId),
  //       IsAllowedToGetEmail: event.target.checked,
  //     };
  //     UpdateCommunicationPref(payload);
  //   } else if (type === "sms") {
  //     const payload = {
  //       PatientId: Number(patientId),
  //       IsAllowedToGetSmsNotifications: event.target.checked,
  //     };
  //     UpdateCommunicationPref(payload);
  //   }
  // }

  const handleUnlinkRelation = async (Id: number) => {
    const token = await fetchRecaptchaToken("My_Account_Unlink_Relationship");
    unlinkPatientRelationShip(
      {
        relatedToPatient: Id,
        patientId: Number(patientId),
        storeId: storeId ? Number(storeId) : Number(getDefaultStoreIdFromLocalStorage()),
      },
      token,
    )
      .then((res) => {
        getRelationShipList();
        setUnlinkRelationModal(false);
        showSnackBar(
          res.data.Message
            ? res.data.Message
            : "Relationship Unlinked Successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor,
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor,
        );
      });
  };

  return (
    <Box data-testid="account-profile">
      {props.editProfile ? (
        <MyAccountProfileEdit
          profileData={profileDetails}
          patientId={patientId}
          storeId={storeId}
          editProfile={props.editProfile}
          setEditProfile={props.setAccountProfileEdit}
        />
      ) : props.addressButtonClick ? (
        <MyAccountAddressForm
          setAccountMenuItem={props.setAccountMenuItem}
          storeId={storeId}
          patientId={patientId}
          billingAddress={billingAddress}
          shippingAddress={shippingAddress}
          setAddressButtonClick={props.addressButtonClickHandler}
          zipcode={profileDetails.zipCode}
        />
      ) : (
        <Box className={style.myAccountProfileWrapper}>
          <Paper className={style.myAccountProfileCard}>
            <Box className={style.menuItemHeading}>
              <h2
                className="iris_table_heading"
                data-testid="my-account-profile"
              >
                Account Profile
              </h2>
              {userData.editProfileDetails && (
                <Box
                  className={style.edit}
                  data-testid="edit-profile-button"
                  onClick={() => props.setAccountProfileEdit(true)}
                >
                  <Box className={style.edit}>
                    <Image src={editIcon} alt="" width={16} height={16} />
                    <p>Edit</p>
                  </Box>
                </Box>
              )}
            </Box>
            <Box className={style.personalDetails}>
              <Table className={style.personalDetailsTable}>
                <TableBody>
                  <TableRow>
                    <TableCell>First Name</TableCell>
                    <TableCell>{profileDetails.firstName}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Last Name</TableCell>
                    <TableCell>{profileDetails.lastName}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Phone Number</TableCell>
                    <TableCell>
                      {profileDetails.phoneNumber.replace(
                        phoneFormatRegex,
                        "($1) $2-$3",
                      )}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Gender</TableCell>
                    <TableCell>{profileDetails.gender}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Email</TableCell>
                    <TableCell>{profileDetails.email}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>D.O.B</TableCell>
                    <TableCell>
                      {profileDetails.dob
                        ? dayjs(profileDetails.dob).format(DATE_FORMAT)
                        : "-"}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Zip Code</TableCell>
                    <TableCell>{profileDetails.zipCode}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
              <Box className={style.progressBar}>
                {/* Note: Added common hardcoded condition for PEG UI. later we will handle from api. */}
                {isEnableForTenant() && <Box>
                  <CircularProgressBar
                    label={`$${totalCredits}`}
                    title="Credit"
                    value={totalCredits}
                    size={180}
                    thickness={1}
                    className={`${style.circularProgress} ${style.credit}`}
                  />
                </Box>}
                <Tooltip title={profileDetails.profileToolTip} arrow>
                  <Box className={style.profileProgressWrapper}>
                    <CircularProgressBar
                      label={`${profileDetails.profileCompletion || 0}%`}
                      title="Profile Completion"
                      value={profileDetails.profileCompletion || 0}
                      size={180}
                      thickness={1}
                      variant="determinate"
                      className={`${style.circularProgress} ${style.profileCompletion}`}
                    />
                  </Box>
                </Tooltip>
              </Box>
            </Box>
            <Divider />
            <Box className={`${style.wrapper}`}>
              <Box className={style.addressEditWrapper}>
                <h2 className="iris_table_heading">My Address</h2>
                {(billingAddress || shippingAddress) && (
                  <Box className={style.edit}>
                    <Box
                      data-testid="edit-address-button"
                      className={style.edit}
                      onClick={() => props.addressButtonClickHandler(true)}
                    >
                      <Image src={editIcon} alt="" width={16} height={16} />
                      <p>Edit</p>
                    </Box>
                  </Box>
                )}
              </Box>
              <Box>
                {!billingAddress && !shippingAddress && (
                  <Button
                    data-testid="add-address-button"
                    className={style.btnAddAddress}
                    onClick={() => props.addressButtonClickHandler(true)}
                  >
                    Add Address
                  </Button>
                )}
                {(billingAddress || shippingAddress) && (
                  <div>
                    <div className={style.addressWrapper}>
                      <div className={style.shippingAddress}>
                        <p className={style.header}>Shipping Address</p>
                        {shippingAddress && (
                          <div className={style.addressStyles}>
                            <span className={style.address}>
                              {shippingAddress?.AddressLine1}
                            </span>
                            {shippingAddress?.AddressLine2 && (
                              <span className={style.address}>
                                {shippingAddress?.AddressLine2}
                              </span>
                            )}
                            <span className={style.address}>
                              {`${shippingAddress?.City}, ${shippingAddress?.State} ${shippingAddress?.ZipCode}`}
                            </span>
                          </div>
                        )}
                        <div className={style.checkboxContainer}>
                          <FormControlLabel
                            control={
                              <Checkbox
                                checked={true}
                                id="billingCheck"
                                name="billingCheck"
                                color="default"
                                disabled
                              />
                            }
                            label="Default"
                          />
                        </div>
                      </div>

                      <div className={style.billingAddress}>
                        <p className={style.header}>Billing Address</p>
                        {billingAddress && (
                          <div className={style.addressStyles}>
                            <span className={style.address}>
                              {billingAddress?.AddressLine1}
                            </span>
                            {billingAddress?.AddressLine2 && (
                              <span className={style.address}>
                                {billingAddress?.AddressLine2}
                              </span>
                            )}
                            <span className={style.address}>
                              {`${billingAddress?.City}, ${billingAddress?.State} ${billingAddress?.ZipCode}`}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </Box>
            </Box>
            {/* NOTE: REMOVED AS PER TICKET IR-1154 */}
            {/* <Divider />
            <Box className={style.wrapper}>
              <h2 className="iris_table_heading">Communication Preferences</h2>
              <Box className={style.prefrences}>
                <Box>
                  <Typography
                    className={`${style.communication} ${style.reminders}`}
                  >
                    Get Exam reminders, special offers, product updates, and
                    more.
                  </Typography>
                </Box>
                <Box>
                  <Typography
                    className={`${style.communication} ${style.email}`}
                  >
                    Email*{" "}
                    <Switch
                      className="switchMuiRootStyle"
                      name="Email"
                      classes={{
                        track: "trackColor",
                        thumb: "thumbColor",
                      }}
                      checked={communicationPreferences?.email || false}
                      onChange={(event) =>
                        handleEmailSwitchChange(event, "email")
                      }
                    />{" "}
                    {communicationPreferences.email ? "Yes" : "No"}
                  </Typography>
                </Box>
                <Box>
                  <Typography className={`${style.communication} ${style.sms}`}>
                    SMS*{" "}
                    <Switch
                      className="switchMuiRootStyle"
                      name="Sms"
                      aria-label="sms-switch"
                      classes={{
                        track: "trackColor",
                        thumb: "thumbColor",
                      }}
                      data-testid="sms-switch"
                      checked={communicationPreferences.sms || false}
                      onChange={(event) =>
                        handleEmailSwitchChange(event, "sms")
                      }
                    />{" "}
                    {communicationPreferences.sms ? "Yes" : "No"}
                  </Typography>
                </Box>
              </Box>
              <Box>
                <Typography className={style.disclaimer}>
                  *By selecting SMS, I consent to receive marketing calls or
                  texts at this number using an automatic telephone dialing
                  system by, or on behalf of, Stanton Optical. I understand that
                  I do not need to consent to make a purchase. Reply HELP to
                  72465 for help, STOP to 72465 to cancel. Message and data
                  rates may apply. Message frequency varies. Click for Terms of
                  service and privacy policy. Call{" "}
                  {`${DEFAULT_STORE_SUPPORT_NUMBER.SO}`} for support.
                </Typography>
              </Box>
            </Box> */}
            <Divider />
            <Box className={style.wrapper}>
              <Box>
                <h2 className="iris_table_heading">Relationships</h2>
              </Box>
              {patientRelationship.length > 1 && (
                <Box>
                  <Typography
                    className={style.relationshipContent}
                    sx={{ marginTop: "15px" }}
                  >
                    View family members linked to your account below.
                  </Typography>
                </Box>
              )}

              {patientRelationship.length > 0 && (
                <Table className={style.relationShipContainer}>
                  <TableBody>
                    {patientRelationship.map((item, index) => {
                      return (
                        <TableRow
                          key={index}
                          className={style.relationshipList}
                        >
                          <TableCell className={style.name}>
                            <Typography
                              sx={{
                                textDecoration: item?.IsConsentProvided
                                  ? "underline"
                                  : "none",
                              }}
                              className={`${style.relationshipContent} ${
                                item?.IsConsentProvided
                                  ? style.consentProvided
                                  : style.noConsent
                              }`}
                              onClick={() => {
                                handleRelationSwitchChange(item);
                              }}
                            >
                              {item?.Name}
                            </Typography>
                          </TableCell>
                          <TableCell className={style.typeOfRelation}>
                            <Typography className={style.relationshipContent}>
                              {item?.RelationshipName}
                            </Typography>
                          </TableCell>
                          <TableCell className={style.typeOfAccount}>
                            <Typography className={style.relationshipContent}>
                              {item?.AccountType}
                            </Typography>
                          </TableCell>
                          {!router.query.id && (
                            <TableCell className={style.typeOfAccount}>
                              <Tooltip title="Unlink Relationship" arrow>
                                <Image
                                  data-testid={`edit-icon-${item.Id}`}
                                  src={DeleteIcon}
                                  alt="Delete"
                                  height={20}
                                  width={20}
                                  className={style.view}
                                  onClick={() => {
                                    setId(item.RelatedPatientId);
                                    setUnlinkRelationModal(true);
                                  }}
                                />
                              </Tooltip>
                            </TableCell>
                          )}
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              )}
              {patientRelationship.length === 0 && (
                <div className={style.noRelation}>
                  <EmptyScreen message="No Relations Found" actions={false} />
                </div>
              )}
              <Box>
                <Typography className={style.relationshipContent}>
                  To edit/manage your relationships, contact support
                  <a href={`tel:${DEFAULT_STORE_SUPPORT_NUMBER.SO}`}>
                    {` ${DEFAULT_STORE_SUPPORT_NUMBER.SO}.`}
                  </a>
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Box>
      )}
      {unlinkRelationModal && (
        <ConfirmationModal
          content="Are you sure you want to unlink this relation?"
          open={unlinkRelationModal}
          handleClose={() => {
            setUnlinkRelationModal(false);
          }}
          performAction={handleUnlinkRelation}
          Id={Id}
          btnOneText="CANCEL"
          btnTwoText="YES"
        />
      )}
    </Box>
  );
}
export default MyAccountProfile;
