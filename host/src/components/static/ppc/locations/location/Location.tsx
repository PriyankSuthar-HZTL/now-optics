import { Box, Card } from "@mui/material";
import style from "./Location.module.scss";
import Link from "next/link";
import Image from "next/image";
import eyeIcon from "../../../../../../../assets/Images/icons/eye(eyeExam).svg";
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneAndroidIcon from '@mui/icons-material/PhoneAndroid';
import { getPrimaryPhoneNumber } from "@/utils/common.utils";
import PPCStoreHours, { statesList } from "./PpcStoreHours";
import { BRAND } from "@/constants/common.constants";
import { useMemo } from "react";

export const Location = (props: { location: any, brand: string }) => {
    const getRedirectUrl = () => {
        if (props.location) {
            if (props.brand === BRAND.MYEYELAB)
                return "/book-eye-exam/?id=" + props.location.StoreNumber + "&redirectedfrom=myeyelab";
            return "/book-eye-exam/?id=" + props.location.StoreNumber;
        } else {
            return "/book-eye-exam/";
        }
    }

    const tagsList = useMemo(() => {
        const list: Array<string> = [];

        if (props.location.IsDryEyeExamEnabled) {
            list.push("Dry Eye Therapy");
        }
        if (props.location.IsSpeakSpanish) {
            list.push("Hablamos Español");
        }
        if (props.location.HasSameDayDelivery) {
            list.push("Same Day Service");
        }

        return list;
    }, [props.location]);

    return (
        <Card className={style.locationContainer}>
            <Box className={style.contentSection}>
                <Box className={style.flexBox}>
                    <span className={style.iconBox}></span>
                    <span className={style.title}>{props.location.WebDescription}</span>
                    {props.location.Distance && <span className={style.miles}>{Number(props.location.Distance).toFixed(0)}&nbsp;mi</span>}
                </Box>
                <Box className={style.flexBox}>
                    <span className={style.iconBox}>
                        <LocationOnIcon className={style.locationIcon} />
                    </span>
                    <span>{props.location.AddressLine1}<br />
                        {props.location.City}, {statesList[props.location.StateCode.toLowerCase() as keyof typeof statesList]} {props.location.ZipCode}</span>
                </Box>
                <PPCStoreHours store={props.location} />
                {getPrimaryPhoneNumber(props.location.PhoneNumber) && <Box className={style.flexBox}>
                    <span className={style.iconBox}>
                        <PhoneAndroidIcon className={style.phoneIcon} />
                    </span>
                    <Link href="#">{getPrimaryPhoneNumber(props.location.PhoneNumber)}</Link>
                </Box>}
                {tagsList.length > 0 && <Box className={`${style.flexBox} ${style.dryEye}`}>
                    <span className={style.iconBox}>
                        <Image
                            src={eyeIcon}
                            width={14}
                            height={15}
                            alt="eye-icon"
                        />
                    </span>
                    {tagsList.length > 0 && <span>{tagsList.join(" • ")}</span>}
                </Box>}
            </Box>
            <Box className={style.buttonSection}>
                <Link href={getRedirectUrl()}>BOOK NOW</Link>
            </Box>
        </Card>
    )
}