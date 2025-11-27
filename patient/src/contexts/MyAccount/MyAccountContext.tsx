import React from "react";
import {
  MyAccountContextDTO,
  MyAccountProfileRelationshipsDTO,
} from "@/types/MyAccount.types";
import { getDetails } from "@root/host/src/utils/getSessionData";
import { useRouter } from "next/router";
import { getMyAccountRealtionship } from "@/service/myAccountProfile.service";
import { getDefaultStoreIdFromLocalStorage } from "@root/host/src/utils/common.utils";
const MyAccountContext = React.createContext<MyAccountContextDTO | undefined>(
  undefined
);

const MyAccountProvider = ({ children }: any) => {
  const [patientId, setPatientId] = React.useState("");
  const [storeId, setStoreId] = React.useState(getDefaultStoreIdFromLocalStorage().toString());
  const [userData, setUserData] = React.useState<any>({});
  const [name, setName] = React.useState("");
  const [isPrimaryAccount, setIsPrimaryAccount] = React.useState(false);
  const [isConsentProvided, setIsConsentProvided] = React.useState(false);
  const [editprofileDetails, setEditProfileDetails] = React.useState(false);
  const router = useRouter();
  const value = {
    patientId: patientId,
    storeId: storeId,
    authData: userData,
    setPatientId: setPatientId,
    setStoreId: setStoreId,
    setAuthData: setUserData,
    name: name,
    setName: setName,
    isPrimaryAccount: isPrimaryAccount,
    setIsPrimaryAccount: setIsPrimaryAccount,
    editProfileDetails: editprofileDetails,
  };
  const getloggedInUserData = async () => {
    const loggedInUserData = await getDetails();

    if (!router.query.id) {
      setIsConsentProvided(true);
      setPatientId(loggedInUserData?.authData?.PatientId);
      setUserData(loggedInUserData?.authData);
      setIsPrimaryAccount(true);
      setEditProfileDetails(true);
    } else {
      if (router?.query?.id === loggedInUserData?.authData?.PatientId) {
        setIsConsentProvided(true);
        setPatientId(router?.query?.id as string);
        setUserData(loggedInUserData?.authData);
        setIsPrimaryAccount(true);
        setEditProfileDetails(true);
      } else {
        getMyAccountRealtionship(loggedInUserData?.authData?.PatientId)
          .then((res) => {
            const result = res.data?.Result;
            if (result) {
              const associatedpatient = result.filter(
                (item: MyAccountProfileRelationshipsDTO) =>
                  item?.RelatedPatientId === Number(router?.query?.id)
              );
              if (associatedpatient.length === 0) {
                router.push("/");
              } else {
                setIsConsentProvided(associatedpatient[0]?.IsConsentProvided);
                setPatientId(router?.query?.id as string);
                setName(associatedpatient[0]?.Name);
                setIsPrimaryAccount(
                  associatedpatient[0].AccountType === "Primary" ? true : false
                );
                setUserData(loggedInUserData?.authData);
                setEditProfileDetails(
                  associatedpatient[0]?.PhoneNumber?.PhoneNumber ===
                    loggedInUserData?.authData?.MobileNumber
                    ? true
                    : false
                );
              }
            }
          })
          .catch((err) => {});
      }
    }
  };

  React.useEffect(() => {
    getloggedInUserData();
  }, [router?.query?.id]);

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const updatedUserData = JSON.parse(
        localStorage?.getItem("updatedUser") as string
      );
      const loggedInUserData = JSON.parse(
        localStorage?.getItem("user") as string
      );

      updatedUserData
        ? setName(updatedUserData?.FirstName + " " + updatedUserData?.LastName)
        : setName(
            loggedInUserData?.FirstName + " " + loggedInUserData?.LastName
          );
    }
  }, [
    typeof window !== "undefined" && localStorage?.getItem("updatedUser"),
    typeof window !== "undefined" && localStorage?.getItem("user"),
    router?.query?.id,
  ]);

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      JSON.parse(localStorage.getItem("selectedStore") as string)?.Id
        ? setStoreId(
            JSON.parse(localStorage.getItem("selectedStore") as string)?.Id
          )
        : setStoreId(getDefaultStoreIdFromLocalStorage().toString());
    }
  }, [typeof window !== "undefined" && localStorage.getItem("selectedStore")]);
  return (
    <MyAccountContext.Provider value={value}>
      {children}
    </MyAccountContext.Provider>
  );
};

const useMyAccount = () => {
  const context = React.useContext(MyAccountContext);
  if (context === undefined) {
    throw new Error("useMyAccount must be used within a MyAccountProvider");
  }
  return context;
};

export { MyAccountProvider, useMyAccount };
