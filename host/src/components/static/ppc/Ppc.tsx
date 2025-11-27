import { useEffect, useState } from "react";
import BannerSlider from "./banner-slider/BannerSlider"
import { EyeExamTable } from "./eye-exam/EyeExam";
import { EyeExamSectionData, FaqSectionData, getBannerSectionData, getEyeExamSectionData, getFaqSectionData, GetPPCPageStoreData, PPCPageProps, setPPC_PHONE_NUMBER } from "@/service/ppc.service";
import { Box, Button, Modal } from "@mui/material";
import style from "./Ppc.module.scss";
import { Review } from "./review/Review";
import ProductSection from "@/components/home/productSection/productSection";
import { FAQ } from "./faq/Faq";
import { Footer } from "./footer/Footer";
import { COLOR_ROOT_NAMES, COLOR_KEYS, MYEYELAB_COLOR } from "@/constants/color.constants";
import IconSVG from "@/components/iconsvg/IconSVG";
import { useRouter } from "next/router";
import { Locations } from "./locations/Locations";
import { getLocationFromGoogleAPI } from "@/utils/common.utils";

const PpcComponent = (props: { data: PPCPageProps }) => {
    const router = useRouter();
    const [stores, setStores] = useState([]);
    const [bannerSectionData, setBannerSectionData] = useState([]);
    const [eyeExamSectionData, setEyeExamSectionData] = useState<EyeExamSectionData>();
    const [faqSectionData, setFaqSectionData] = useState<FaqSectionData>();
    const [showModal, setShowModal] = useState(true);

    const handleClose = () => {
        setShowModal(false);
    };

    const getStores = async () => {
        const location = await getLocationFromGoogleAPI();
        await GetPPCPageStoreData(props.data.brand as string, props.data.dmaCode as string, router.asPath.replace("/ppc/", "ppc/").replace("/social/", "social/"), location)
            .then(data => { setStores(data.data.Result) })
            .catch(err => { console.error("Error while fetching PPC stores data:", err) });
    }

    const getSelectedType = () => {
        switch (props.data.pageType.toLocaleLowerCase()) {
            case "contacts":
                return "Contacts";
            case "eyeglasses":
                return "Eyeglasses";
            default:
                return "Eyeglasses";
        }
    }

    useEffect(() => {
        setBannerSectionData(getBannerSectionData(props.data.pageData.Description) as []);
        setEyeExamSectionData(getEyeExamSectionData(props.data.pageData.Description) as EyeExamSectionData);
        setFaqSectionData(getFaqSectionData(props.data.pageData.Description) as FaqSectionData);
        setPPC_PHONE_NUMBER(props.data.pageData.Phone);
    }, [props.data.pageData.Description]);

    useEffect(() => { getStores() }, []);


    // TODO - Will be removed later, temporarily used to show one MYEYELAB Store in SO Website
    useEffect(() => {
        if (typeof window !== "undefined") {
            const slug: any = router.query.slug;
            const ppcPageDiv = document.getElementById("ppc_page") || document.getElementById("social_page");
            if (ppcPageDiv && slug[0] == "bowling-green") {
                COLOR_ROOT_NAMES.map((rootName: string, index: number) => {
                    const colorKey = COLOR_KEYS[index];
                    ppcPageDiv.style.setProperty(
                        rootName,
                        MYEYELAB_COLOR[colorKey]
                    );
                });
            } else {
                COLOR_ROOT_NAMES.map((rootName: string) => {
                    ppcPageDiv?.style.removeProperty(
                        rootName
                    );
                });
            }
        }
    }, []);

    return <Box className={style.ppcNewContainer}>
        {bannerSectionData && <BannerSlider data={bannerSectionData} />}
        {stores && <Locations
            brand={props.data.brand as string}
            locationData={stores}
            locationFinderSubheading={props.data.pageData.Description.LocationFinderSubheading}
            locationFinderHeading={props.data.pageData.Description.LocationFinderHeading}
            locationFinderButtonText={props.data.pageData.Description.LocationFinderButtonText}
            locationCardHeading={props.data.pageData.Description.LocationCardHeading}
            buttonText={props.data.pageData.Description.ButtonText} />}
        {eyeExamSectionData && <EyeExamTable eyeExamSectionData={eyeExamSectionData as EyeExamSectionData} />}

        <Review
            reviewImageUrl={props.data.pageData.Description.ReviewImageUrl1}
            reviewText={props.data.pageData.Description.ReviewText1}
            reviewerNameText={props.data.pageData.Description.ReviewerNameText1}
            reviewerLocationText={props.data.pageData.Description.ReviewerLocationText1}
            reviewCtaButtonText={props.data.pageData.Description.ReviewCtaButtonText1}
            isVerifiedCustomer={props.data.pageData.Description.IsVerifiedCustomer1}
        />

        <Box className={style.productSectionWrapper}>
            <ProductSection hideShopNow={true} selectedAlignment={getSelectedType()} />
        </Box>

        {faqSectionData && <FAQ heading={faqSectionData.heading} faqs={faqSectionData.faqs} />}

        <Review
            reviewImageUrl={props.data.pageData.Description.ReviewImageUrl2}
            reviewText={props.data.pageData.Description.ReviewText2}
            reviewerNameText={props.data.pageData.Description.ReviewerNameText2}
            reviewerLocationText={props.data.pageData.Description.ReviewerLocationText2}
            reviewCtaButtonText={props.data.pageData.Description.ReviewCtaButtonText2}
            isVerifiedCustomer={props.data.pageData.Description.IsVerifiedCustomer2}
        />

        <Footer
            aboutTitle={props.data.pageData.Description.AboutStantonTitle}
            aboutSubTitle={props.data.pageData.Description.AboutStantonSubTitle}
            image={props.data.pageData.Description.FooterImage}
            heading={props.data.pageData.Description.FooterFeatureHeading}
            subHeading={props.data.pageData.Description.FooterFeatureSubHeading}
        />

        <Modal open={showModal} onClose={handleClose}>
            <Box className={style.modalWrapper}>
                <Box className={style.modalHeader}>
                    <Button
                        className={style.crossBtn}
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
                <Box className={style.modalBody} style={{ backgroundImage: `url(${props.data.pageData.Description.StanPopupImageUrl})` }}>
                    <Box className={style.content}>
                        <Box className={style.box1} dangerouslySetInnerHTML={{ __html: props.data.pageData.Description.StanPopupSubtitle }} ></Box>
                        <Box className={style.box2} dangerouslySetInnerHTML={{ __html: props.data.pageData.Description.StanPopupTitle }} ></Box>
                        <Box className={style.box3} dangerouslySetInnerHTML={{ __html: props.data.pageData.Description.StanPopupSecondaryText }} ></Box>
                        <Button className={style.ctaButton}>{props.data.pageData.Description.StanPopupCtaText}</Button>
                    </Box>
                </Box>
            </Box>
        </Modal>
    </Box>
}

export default PpcComponent;