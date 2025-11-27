import dayjs from "dayjs";
import dynamic from "next/dynamic";
import React, { useEffect } from "react";

import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { ContactClubTableHeader } from "@/constants/patientOverview.constants";
import { ContactsClubDetailsDTO } from "@/types/overview.types";
import { getPastRedeemedContactsDetails } from "@/service/overview.service";
import {
  DATE_FORMAT,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  AlertColor,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

import style from "./ContactsClub.module.scss";
import ContactClubModal from "./ContactClubModal/ContactClubModal";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const ContactsClub = (props: {
  contactsClubDetails: ContactsClubDetailsDTO | undefined;
  patientId: string;
  loadingLoyaltyClub: boolean;
}) => {
  const [modalOpen, setModalOpen] = React.useState(false);
  const [pastRedeemedContacts, setPastRedeemedContacts] = React.useState<
    ContactsClubDetailsDTO[]
  >([]);
  const [pastRedeemedContactsCount, setPastRedeemedContactsCount] =
    React.useState<number>(0);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);

  const { showSnackBar } = useSnackBar();

  const { contactsClubDetails, loadingLoyaltyClub } = props;

  const getPastRedeemedContacts = async () => {
    const params = tableQueryParams(page, rowsPerPage, null, null);
    getPastRedeemedContactsDetails(props?.patientId, params)
      .then((response) => {
        if (response?.status === 200) {
          setPastRedeemedContacts(response?.data?.Result?.Results);
          setPastRedeemedContactsCount(response?.data?.Result?.RowCount);
        }
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    if (modalOpen) {
      getPastRedeemedContacts();
    }
  }, [page, rowsPerPage, modalOpen]);

  const handleOpen = () => {
    setModalOpen(true);
  };

  return (
    <div className={style.contactsClubContainer}>
      <Box component="div" className={style.contactsClubBox}>
        <div className={style.detailsWrapper}>
          <span className={style.titleContent}>Benefit</span>
          <span className={style.valueContent}>
            {contactsClubDetails?.Benefit}
          </span>
        </div>
        <div className={style.tablewrapper}>
          <TableContainer
            sx={{ overflow: "auto" }}
            className={style.tableContainerSection}
          >
            <Table>
              <TableHead>
                <TableRow className={style.tableRow}>
                  {ContactClubTableHeader.map((header, index) => (
                    <TableCell key={index} className={style.tableHeadContent}>
                      <span className={style.tableHeadText}>{header}</span>
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {contactsClubDetails?.ActivityDate ? (
                  <TableRow className={style.tableRow}>
                    <TableCell className={style.tableRowContent}>
                      {dayjs(contactsClubDetails?.ActivityDate).format(
                        DATE_FORMAT
                      )}
                    </TableCell>
                    <TableCell className={style.tableRowContent}>
                      {contactsClubDetails?.TotalAvailableCount === null
                        ? "Unlimited"
                        : contactsClubDetails?.TotalAvailableCount}
                    </TableCell>
                    <TableCell className={style.tableRowContent}>
                      {contactsClubDetails?.TotalRedeemedCount}
                    </TableCell>
                  </TableRow>
                ) : (
                  !loadingLoyaltyClub && (
                    <LoadingScreen screenType={NO_RECORD_FOUND} />
                  )
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
        <div className={style.redeemClubWrapper}>
          <span className={style.redeemText} onClick={handleOpen}>
            Past Redeemed Contact Clubs
          </span>
        </div>
        <ContactClubModal
          modalOpen={modalOpen}
          setModalOpen={setModalOpen}
          data={pastRedeemedContacts}
          loading={loading}
          dataCount={pastRedeemedContactsCount}
          page={page}
          setPage={setPage}
          rowsPerPage={rowsPerPage}
          setRowsPerPage={setRowsPerPage}
        />
      </Box>
    </div>
  );
};
export default ContactsClub;
