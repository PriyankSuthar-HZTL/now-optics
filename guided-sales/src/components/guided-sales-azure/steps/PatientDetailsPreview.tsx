import { Box, Button, Grid, Link, Modal, Tooltip } from '@mui/material'
import { phoneFormatRegex, phoneFormatReplaceValue } from '@root/host/src/constants/common.constants'
import React, { FunctionComponent, useEffect, useState } from 'react'
import style from './../GuidedAgent.module.scss';
import { selectPatientDataTypes } from '@root/host/src/types/selectPatientAssociateModal.types';
import { useAppDispatch } from '@root/host/src/store/useStore';
import useAxiosLoader from "@root/host/src/hooks/useAxiosLoader";
import dynamic from 'next/dynamic';
import { UPDATE_AGENT_DATA } from '@root/host/src/store/reducer/GuidedSaleReducer';
import { FETCH_SEARCH_ADVANCED_DATA } from '@root/host/src/store/reducer/searchAdvancedReducer';
import { ImageUrlConstants } from "@root/host/src/constants/image.url.constants";
const BackdropLoader = dynamic(() => import("Host/BackdropLoader"), {
    ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const SelectPatientComponent = dynamic(() => import("Host/SelectPatientInput"), {
    ssr: false,
}) as FunctionComponent<any>;
interface Props {
    patientData: {
        patientId: string;
        patientName: string;
        email: string;
        phone: string;
    },
    multipleSearch: boolean,
    setMinimize: () => void
}

function PatientDetailsPreview({ patientData, multipleSearch, setMinimize }: Props) {
    const loading = useAxiosLoader();
    const [openPatientSearchModel, setOpenPatientSearchModel] = useState(false)
    const [userInput, setUserInput] = useState<string>("");
    const handleUserInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        setUserInput(value);
    };
    const [selectPatientData, setSelectPatientData] = useState<
        selectPatientDataTypes[] | null
    >(null);
    const [selectedPatient, setSelectedPatient] =
        useState<selectPatientDataTypes | null>(null);
    const dispatch = useAppDispatch();
    const handleContinueClick = () => {
        if (selectedPatient) {
            dispatch(UPDATE_AGENT_DATA(selectedPatient))
            localStorage.setItem("isContinueShopping", 'true')
            localStorage.setItem("CurrentSelectedPatient", JSON.stringify(selectedPatient))
            setOpenPatientSearchModel(false)
            dispatch(
                FETCH_SEARCH_ADVANCED_DATA({
                    Id: "",
                    UserFirstName: "",
                    Email: "",
                    PhoneNumber: "",
                })
            );
        }
    };

    useEffect(() => {
        if (multipleSearch) {
            dispatch(
                FETCH_SEARCH_ADVANCED_DATA({
                    Id: patientData?.patientId,
                    UserFirstName: patientData.patientName,
                    Email: patientData.email,
                    PhoneNumber: patientData.phone
                })
            )
        }
    }, [multipleSearch]);

    return (
        <>
            <div className={style.voToolAction}>
                <Button aria-label="close-icon-button" onClick={setMinimize} className={style.miniMizeIconButton}>
                    <img
                        src={ImageUrlConstants.AI_CHATBOT.MINIMIZE_ICON}
                        alt="Minimize"
                        className={style.minimizeIcon}
                    />
                </Button>
                <div className={style.patientData}>
                    <Grid container spacing={1}>
                        <Grid item xs={6}>
                            <Box className={style.items}>
                                <Box className={style.label}>Name</Box>
                                <Box className={style.value}>
                                    <Tooltip
                                        title={
                                            patientData.patientName
                                        }
                                        PopperProps={{ style: { zIndex: 2000 } }}
                                        arrow
                                        placement="top"
                                    >
                                        <Box className={style.overFlowContent}>
                                            {patientData.patientName}
                                        </Box>
                                    </Tooltip>
                                </Box>
                            </Box>
                        </Grid>
                        <Grid item xs={6}>
                            <Box className={style.items}>
                                <Box className={style.label}>ID</Box>
                                <Box className={style.value}>
                                    {
                                        patientData.patientId ? <> <Tooltip
                                            title={patientData.patientId || ''}
                                            PopperProps={{ style: { zIndex: 2000 } }}
                                            arrow
                                            placement="top"
                                        >
                                            <Box className={style.overFlowContent}>
                                                {patientData.patientId}
                                            </Box>
                                        </Tooltip></> :
                                            <Link
                                                component="button"
                                                variant="body2"
                                                onClick={() => {
                                                    setOpenPatientSearchModel(true)
                                                }}
                                            >
                                                {multipleSearch ? 'Multiple' : 'New'}
                                            </Link>
                                    }
                                </Box>
                            </Box>
                        </Grid>
                        <Grid item xs={6}>
                            <Box className={style.items}>
                                <Box className={style.label}>Email</Box>
                                <Box className={style.value}>
                                    <Tooltip
                                        title={patientData.email}
                                        PopperProps={{ style: { zIndex: 2000 } }}
                                        arrow
                                        placement="top"
                                    >
                                        <Box className={style.overFlowContent}>
                                            {patientData.email}
                                        </Box>
                                    </Tooltip>
                                </Box>
                            </Box>
                        </Grid>
                        <Grid item xs={6}>
                            <Box className={style.items}>
                                <Box className={style.label}>Phone Number</Box>
                                <Box className={style.value}>
                                    <Tooltip
                                        title={
                                            patientData.phone.replace(
                                                phoneFormatRegex,
                                                phoneFormatReplaceValue
                                            )
                                        }
                                        PopperProps={{ style: { zIndex: 2000 } }}
                                        arrow
                                        placement="top"
                                    >
                                        <Box className={style.overFlowContent}>
                                            {patientData.phone.replace(
                                                phoneFormatRegex,
                                                phoneFormatReplaceValue
                                            )}
                                        </Box>
                                    </Tooltip>
                                </Box>
                            </Box>
                        </Grid>
                    </Grid>
                </div>
            </div>
            <Modal
                open={openPatientSearchModel}
                onClose={() => setOpenPatientSearchModel(false)}
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <>
                    <BackdropLoader openLoader={loading} />
                    <SelectPatientComponent
                        toggle={() => setOpenPatientSearchModel(false)}
                        userInput={userInput}
                        handleUserInput={handleUserInput}
                        selectPatientData={selectPatientData}
                        selectedPatient={selectedPatient}
                        setSelectedPatient={setSelectedPatient}
                        handleContinueClick={handleContinueClick}
                        loadAdvanceSearch={multipleSearch}
                    />
                </>
            </Modal>
        </>
    )
}

export default PatientDetailsPreview


