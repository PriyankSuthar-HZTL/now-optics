import { Box, Button } from "@mui/material"
import style from "./Review.module.scss";
import Image from "next/image";

export const Review = (props: { reviewImageUrl: string, reviewText: string, reviewerNameText: string, reviewerLocationText: string, reviewCtaButtonText: string, isVerifiedCustomer: boolean }) => {
    return <>
        <Box className={`${style.reviewContainer} ${style.desktop}`}>
            <Box className={style.reviewImageContainer}>
                <Image height={100} width={100} src={props.reviewImageUrl} alt={props.reviewerNameText} className={style.reviewImage} />
            </Box>
            <Box className={style.reviewContent}>
                <Button className={style.reviewCtaButton}>{props.reviewCtaButtonText}</Button>
                <Box className={style.reviewText} dangerouslySetInnerHTML={{ __html: props.reviewText }}></Box>
                <Box className={style.reviewerInfo}>
                    <Box className={style.reviewerName} dangerouslySetInnerHTML={{ __html: props.reviewerNameText }}></Box>
                    <Box>
                        <span className={style.reviewerLocation} dangerouslySetInnerHTML={{ __html: props.reviewerLocationText }}></span>
                        {props.isVerifiedCustomer && <><span className={style.dot}></span>
                            <span className={style.reviewerLocation}>Verified Customer</span></>}
                    </Box>
                </Box>
            </Box>
        </Box>

        <Box className={`${style.reviewContainer} ${style.mobile}`}>
            <Box className={style.reviewContent}>
                <Button className={style.reviewCtaButton}>{props.reviewCtaButtonText}</Button>
                <Box className={style.reviewText} dangerouslySetInnerHTML={{ __html: props.reviewText }}></Box>
                <Box className={style.reviewerDetails}>
                    <Box className={style.reviewImageContainer}>
                        <Image height={100} width={100} src={props.reviewImageUrl} alt={props.reviewerNameText} className={style.reviewImage} />
                    </Box>
                    <Box className={style.reviewerInfo}>
                        <Box className={style.reviewerName} dangerouslySetInnerHTML={{ __html: props.reviewerNameText }}></Box>
                        <Box className={style.reviewerLocation} dangerouslySetInnerHTML={{ __html: props.reviewerLocationText }}></Box>
                        {props.isVerifiedCustomer && <Box className={style.reviewerLocation}>Verified Customer</Box>}
                    </Box>
                </Box>
            </Box>
        </Box>
    </>
}