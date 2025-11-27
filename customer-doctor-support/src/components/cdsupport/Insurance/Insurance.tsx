import React from 'react'
import { Box } from '@mui/system'
import CheckBoxOutlinedIcon from '@mui/icons-material/CheckBoxOutlined'
import { insuranceDTO, selectedInsuranceDTO } from '../../../types/five9.type'
import styles from './Insurance.module.scss'
import style from '../Five9.module.scss'


function Insurance({ getSelectedInsurance }: insuranceDTO) {
    return (
        <Box
            className={`${style.main} cardSection ${style.boxContainer}`}
            sx={{ marginRight: "20px" }}
        >
            <div className={styles.contentHeading}>Accepted Insurances</div>
            <div className={styles.insuranceSubHeading}>
                *Out of Network Insurances Accepted in ALL Stores: VSP, EYEMED
                and MEDLIFE*
            </div>
            <div className={styles.insuranceList}>
                {getSelectedInsurance && getSelectedInsurance.length > 0 ? (
                    getSelectedInsurance.map((item: selectedInsuranceDTO) => {
                        return (
                            <div key={item.Id}>
                                <div className={styles.insuranceName}>
                                    <CheckBoxOutlinedIcon className={styles.icon20} />
                                    {item.Description}
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <div className={styles.contentHeading}>
                        No Insurance Found
                    </div>
                )}
            </div>
        </Box>
    )
}

export default Insurance