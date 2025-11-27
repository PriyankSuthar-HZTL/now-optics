import { Box, Button } from "@mui/material";
import style from "./PatientFile.module.scss";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { GetAdvancedSearchData } from "../../../../../host/src/service/search.service";
import { useSnackBar } from "../../../contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import { useEffect, useState } from "react";
import { PatientDataTabPanelDTO } from "../../../../../patient/src/types/Patient.types";
import { AdvancedSearchFormPayloadType } from "../../../../../host/src/types/AdvancedSearchForm.types";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const PatientTabPanel = dynamic(() => import("patient/PatientTabPanel"), {
  ssr: false,
}) as React.FunctionComponent<{
  patientData: PatientDataTabPanelDTO;
  value: number;
  setValue: React.Dispatch<React.SetStateAction<number>>;
}>;

const PatientFile = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  patientId: string;
}) => {
  const { patientId, setModalOpen } = props;
  const { showSnackBar } = useSnackBar();
  const [patientData, setPatientData] = useState<PatientDataTabPanelDTO>();
  const [tabIndex, setTabIndex] = useState<number>(0);

  const getPatientData = async (patientId: string) => {
    const payload: AdvancedSearchFormPayloadType = {
      Id: patientId,
      FirstName: null,
      LastName: null,
      Dob: null,
      Email: null,
      PhoneNumber: {
        isdcode: "",
        phonenumber: null,
      },
    };
    await GetAdvancedSearchData(payload)
      .then((res) => {
        const { Result } = res.data;

        setPatientData({
          id: Result[0]?.Id,
          FirstName: Result[0]?.FirstName,
          LastName: Result[0]?.LastName,
          Dob: Result[0]?.Dob,
          Email: Result[0]?.Email,
          PhoneNumber: Result[0]?.PhoneNumber,
          IsdCode: Result[0]?.IsdCode,
        });
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleClose = () => {
    setModalOpen(false);
  };

  useEffect(() => {
    getPatientData(patientId);
  }, []);

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Button
          className={style.crossBtn}
          data-testid="close-button"
          onClick={handleClose}
        >
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box className={style.patientFileWrapper}>
        <Box className={style.patientFileContainer}>
          <PatientTabPanel
            patientData={patientData!}
            value={tabIndex}
            setValue={setTabIndex}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default PatientFile;
