import React, { useState } from "react";
import { Box } from "@mui/material";
import Menu from "./myAccountMenu/MyAccountMenu";
import { links, subMenuItems } from "../../constants/account.constants";
import style from "./MyAccount.module.scss";
import MyAccountProfile from "./myAccountProfile/MyAccountProfile";
import MyAccountAppointmentsTable from "./myAccountAppointments/MyAccountAppointments";
import { menuItemConstants } from "../../constants/account.constants";
import MyAccountPrescriptionTable from "./myAccountPrescription/MyAccountPrescription";
import MyAccountVisitSummaryTable from "./myAccountVisitSummary/MyAccountVisitSummary";
import MyAccountOrderHistoryTable from "./myAccountOrderHistory/MyAccountOrderHistory";
import MyAccountLoyaltyClub from "./myAccountLoyaltyClub/MyAccountLoyaltyClub";
import dynamic from "next/dynamic";
import { FunctionComponent } from "react";
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import { MyAccountFavorites } from "./myAccountFavorites/MyAccountFavorites";
import { MyAccountDTO, MyAccountPropsDTO } from "@/types/MyAccount.types";
import { getDetails } from "@root/host/src/utils/getSessionData";
import { MyAccountProvider } from "../../contexts/MyAccount/MyAccountContext";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { useRouter } from "next/router";
import { PatientIntakePageProps } from "@root/host/src/types/Intake.types";
import { MyAccountDoctorConsultation } from "./myAccountDoctorConsultation/MyAccountDoctorConsultation";
import { VisionIntakeRemoteTypes } from "@root/host/src/types/visionIntake.types";
import { MyAccountDoctorNotes } from "./myAccountDoctorNotes/MyAccountDoctorNotes";
import useLanguageTranslation from "@root/host/src/hooks/useLanguageTranslation";

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;
const PatientIntakeMedicalForm = dynamic(() => import("intake/Patient"), {
  ssr: false,
}) as React.FC<PatientIntakePageProps>;

const VisionIntake = dynamic(() => import("host/VisionIntake"), {
  ssr: false,
}) as React.FC<VisionIntakeRemoteTypes>;

function MyAccountNoProvider(props: MyAccountDTO) {
  useLanguageTranslation();
  const router = useRouter();
  const [session, setSession] = useState<any>();
  const patientId = router.query?.id
    ? router.query?.id
    : session?.authData?.PatientId;
  const [editProfile, setEditProfile] = useState<Boolean>(false);
  const [menuItem, setMenuItem] = useState(props.selectedMenuItem);
  const [addressButtonClick, setaddressButtonClick] = useState<Boolean>(false);
  const [name, setName] = useState<string>("");
  const [isPrimaryAccount, setIsPrimaryAccount] = useState<Boolean>(false);

  function setAccountMenuItem(menuItem: string) {
    setMenuItem(menuItem);
    setEditProfile(false);
    setaddressButtonClick(false);
  }

  function setAccountProfileEdit(edit: Boolean) {
    setEditProfile(edit);
  }

  function addressButtonClickHandler(addAddressButtonClicked: Boolean) {
    setaddressButtonClick(addAddressButtonClicked);
  }

  const MyAccountProps: MyAccountPropsDTO = {
    editProfile: editProfile,
    setAccountProfileEdit: setAccountProfileEdit,
    addressButtonClick: addressButtonClick,
    addressButtonClickHandler: addressButtonClickHandler,
    setAccountMenuItem: setAccountMenuItem,
    setName: setName,
    setIsPrimaryAccount: setIsPrimaryAccount,
    doctorConsultation: {
      checkPrescriptionData: props.doctorConsultation.checkPrescriptionData,
      userHasInHousePxs: props.doctorConsultation.userHasInHousePxs,
    },
  };
  const MenuComponents = {
    [menuItemConstants.MY_ACCOUNT_PROFILE]: (
      <MyAccountProfile props={MyAccountProps} />
    ),
    [menuItemConstants.MY_ACCOUNT_APPOINTMENT]: <MyAccountAppointmentsTable />,
    [subMenuItems.MY_ACCOUNT_PRESCRIPTION]: <MyAccountPrescriptionTable />,
    [subMenuItems.MY_ACCOUNT_AFTER_VISIT_SUMMARY]: (
      <MyAccountVisitSummaryTable />
    ),
    [subMenuItems.MY_ACCOUNT_MEDICAL_FORM]: (
      <PatientIntakeMedicalForm patientId={patientId} />
    ),
    [subMenuItems.MY_ACCOUNT_VISION_INTAKE]: (
      <VisionIntake patientId={patientId} viewMode={true} isPatient={true} />
    ),
    [menuItemConstants.MY_ACCOUNT_ORDER_HISTORY]: (
      <MyAccountOrderHistoryTable />
    ),
    [menuItemConstants.MY_ACCOUNT_LOYALTY_CLUB]: <MyAccountLoyaltyClub />,
    [menuItemConstants.MY_ACCOUNT_FAVORITES]: <MyAccountFavorites />,
    [menuItemConstants.MY_ACCOUNT_DOCTOR_CONSULTATION]: (
      <MyAccountDoctorConsultation env={props.env} />
    ),
    [menuItemConstants.MY_ACCOUNT_DOCTOR_NOTES]: <MyAccountDoctorNotes />,
  };

  React.useEffect(() => {
    setMenuItem(props.selectedMenuItem);
  }, [props.selectedMenuItem]);

  React.useEffect(() => {
    setaddressButtonClick(false);
    setEditProfile(false);
  }, [router]);

  React.useEffect(() => {
    (async () => {
      const session = await getDetails();
      setSession(session);
    })();
  }, []);

  return (
    <Box className={style.myAccountWrapper}>
      <Box>
        <Breadcrumb links={links} />
      </Box>
      <Box className={style.myAccountInnerWrapper}>
        <Menu
          menuItems={props.menuItems}
          setMenuItem={setAccountMenuItem}
          menuItem={menuItem}
          name={name}
          setName={setName}
          setAccountProfileEdit={setAccountProfileEdit}
          setaddressButtonClick={setaddressButtonClick}
          isPrimaryAccount={isPrimaryAccount}
          setIsPrimaryAccount={setIsPrimaryAccount}
          userHasInHousePx={props.doctorConsultation.userHasInHousePxs}
        />
        <Box className={style.mappedMenuComponent}>
          {<Box>{MenuComponents[menuItem]}</Box>}
        </Box>
      </Box>
    </Box>
  );
}

function MyAccount(props: MyAccountDTO) {
  const loading = useAxiosLoader();

  return (
    <SnackBarProvider>
      <BackdropLoader openLoader={loading} />
      <MyAccountProvider>
          <MyAccountNoProvider {...props} />
      </MyAccountProvider>
    </SnackBarProvider>
  );
}

export default MyAccount;
