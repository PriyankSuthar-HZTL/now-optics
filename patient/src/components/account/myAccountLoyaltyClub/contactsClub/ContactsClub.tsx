import React, { FunctionComponent } from "react";
import { Box } from "@mui/material";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import style from "./ContactsClub.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "../../../../../../host/src/types/IconSVG.types";
import { ContactClubTableHeader } from "@/constants/account.constants";
import ContactClubModal from "./ContactClubModal/ContactClubModal";
import { ContactsClubDetailsDTO } from "@/types/MyAccount.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  DATE_FORMAT,
  NO_RECORD_FOUND,
  LOADING,
} from "@root/host/src/constants/common.constants";
import dayjs from "dayjs";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const MyAccountContactsClub = ({
  contactsClubDetails,
  patientId,
}: {
  contactsClubDetails: ContactsClubDetailsDTO | null;
  patientId: string;
}) => {
  const loading = useAxiosLoader();
  const [modalOpen, setModalOpen] = React.useState(false);
  const { showSnackBar } = useSnackBar();
  const [showContactsClub, setShowContactsClub] = React.useState(false);

  function handlePastRedeemedModal(): void {
    setModalOpen(true);
  }

  function handleToggle(): void {
    setShowContactsClub(!showContactsClub);
  }

  return (
    <div className={style.contactsClubContainer}>
      <Box component="div" className={style.contactsClubBox}>
        <div className={style.headingWrapper}>
          <span className={style.headingText}>Contacts Club</span>
          <div onClick={() => handleToggle()} className={style.collapseArrow}>
            <IconSVG
              width="11"
              height="12"
              viewBox="0 0 15 12"
              fill="#4d4d4d"
              name="arrow_down"
            />
          </div>
        </div>
        {showContactsClub && (
          <div>
            <div className={style.detailsWrapper}>
              <span className={style.titleContent}>Benefit</span>
              <span className={style.valueContent}>
                {contactsClubDetails?.Benefit}
              </span>
            </div>
            <div className={style.tablewrapper}>
              <TableContainer sx={{ overflow: "auto" }}>
                <Table className={style.contactClubTable}>
                  <TableHead>
                    <TableRow className={style.tableRow}>
                      {ContactClubTableHeader.map((header, index) => (
                        <TableCell
                          key={index}
                          className={style.tableHeadContent}
                        >
                          <span className={style.tableHeadText}>{header}</span>
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {contactsClubDetails && (
                      <TableRow className={style.tableRow}>
                        <TableCell className={style.tableRowContent}>
                          {contactsClubDetails?.ActivityDate &&
                            dayjs(contactsClubDetails?.ActivityDate).format(
                              DATE_FORMAT
                            )}
                        </TableCell>
                        <TableCell className={style.tableRowContent}>
                          {contactsClubDetails?.TotalAvailableCount !== null
                            ? contactsClubDetails.TotalAvailableCount
                            : "Unlimited"}
                        </TableCell>
                        <TableCell className={style.tableRowContent}>
                          {contactsClubDetails?.TotalRedeemedCount}
                        </TableCell>
                      </TableRow>
                    )}
                    {!contactsClubDetails && loading && (
                      <LoadingScreen screenType={LOADING} />
                    )}
                    {!loading && !contactsClubDetails ? (
                      <LoadingScreen screenType={NO_RECORD_FOUND} />
                    ) : null}
                  </TableBody>
                </Table>
              </TableContainer>
            </div>
            <div className={style.redeemClubWrapper}>
              <span
                className={style.redeemText}
                onClick={() => handlePastRedeemedModal()}
              >
                Past Redeemed Contact Clubs
              </span>
            </div>
          </div>
        )}{" "}
        {modalOpen && (
          <ContactClubModal
            modalOpen={modalOpen}
            setModalOpen={setModalOpen}
            patientId={patientId}
          />
        )}
      </Box>
    </div>
  );
};
export default MyAccountContactsClub;
