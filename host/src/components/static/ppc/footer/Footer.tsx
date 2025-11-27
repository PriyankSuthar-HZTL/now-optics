import { Box } from "@mui/material";
import style from "./Footer.module.scss";
import Image from "next/image";

export const Footer = (props: { aboutTitle: string; aboutSubTitle: string; image: string; heading: string; subHeading: string; }) => {
    return <Box className={style.footerContainer}>
        <Box className={style.contentContainer}>
            <Box className={style.footerAbout}>
                <Box className={style.triangle}></Box>
                <Box className={style.footerAboutText} dangerouslySetInnerHTML={{ __html: props.aboutTitle }} />
                <Box className={style.footerAboutSubText} dangerouslySetInnerHTML={{ __html: props.aboutSubTitle }} />
            </Box>
            <Box className={style.footerContent}>
                <Image height={100} width={100} src={props.image} alt={props.heading} className={style.footerImage} />
                <Box className={style.footerFeatures}>
                    <Box>
                        <Box className={style.footerHeading} dangerouslySetInnerHTML={{ __html: props.heading }} />
                        <Box className={style.footerSubHeading} dangerouslySetInnerHTML={{ __html: props.subHeading }} />
                    </Box>
                </Box>
            </Box>
        </Box>
    </Box>
}