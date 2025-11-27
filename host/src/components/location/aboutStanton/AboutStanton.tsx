import { StoreContentDTO, StoreDetailsDTO } from "@/types/store.type";
import style from "./AboutStanton.module.scss";
import { Typography, Button, AlertColor, Box } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { Fragment, useEffect, useState } from "react";
import RemoveIcon from "@mui/icons-material/Remove";
import Image from "next/image";
import {
  BRAND,
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@/constants/common.constants";
import {
  bookEyeExamHandler,
  handleBookAppointment,
} from "@/utils/common.utils";
import IconSVG from "@/components/iconsvg/IconSVG";
import Link from "next/link";
import { useRouter } from "next/router";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { useAppSelector } from "@/store/useStore";
import PrimaryModal from "@/components/primary_modal/PrimaryModal";

const FaQItem = (props: {
  question: string;
  answer: string;
  index: number;
}) => {
  const { question, answer, index } = props;
  const [isExpanded, setIsExpanded] = useState(index === 0 ? true : false);
  return (
    <div className={style.faqItemWrapper}>
      <div className={style.question}>
        <p className={style.questiontext}>{question}</p>
        {!isExpanded && (
          <AddIcon
            fontSize="small"
            onClick={() => {
              setIsExpanded(true);
            }}
            className={style.addIcon}
          />
        )}
        {isExpanded && (
          <RemoveIcon
            fontSize="small"
            onClick={() => {
              setIsExpanded(false);
            }}
            className={style.addIcon}
          />
        )}
      </div>
      {isExpanded && (
        <div className={style.answer}>
          <p
            className={style.answerContent}
            dangerouslySetInnerHTML={{
              __html: answer,
            }}
          ></p>
        </div>
      )}
    </div>
  );
};

const FeatureItem = (props: {
  heading: string;
  description: string;
  iconUrl: string;
}) => {
  const { heading, description, iconUrl } = props;
  return (
    <div className={style.featureItemWrapper}>
      <Image src={iconUrl} height={75} width={75} alt="featureIcon" />
      <div className={style.description}>
        <h2
          className={style.heading}
          dangerouslySetInnerHTML={{
            __html: heading,
          }}
        />
        <div
          className={style.subText}
          dangerouslySetInnerHTML={{
            __html: description,
          }}
        />{" "}
      </div>
    </div>
  );
};

const ModalContent = ({
  handleOpen,
  content,
}: {
  handleOpen: () => void;
  content: string;
}) => {
  return (
    <div className={style.seeOfferDetailsContent}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "end",
        }}
      >
        <Button onClick={handleOpen}>
          <IconSVG
            width="10"
            height="10"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Typography id="modal-modal-description">{content}</Typography>
    </div>
  );
};

const AboutStanton = (props: {
  storeDetails: StoreContentDTO | null;
  selectedStore: StoreDetailsDTO | null;
  role: string | null;
  brand?: string;
}) => {
  const router = useRouter();
  const { showSnackBar } = useSnackBar();
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState("");

  const { storeDetails, selectedStore, role, brand } = props;
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);
  const handleOpen = (content: string) => {
    setModalOpen(true);
    setModalContent(content);
  };
  // TODO: [ADO-16734] – Temporarily adding this function. It should be handled from the store detail upload in the future.
  const getPromoUrl = (promoText: string): string | undefined => {
    if (promoText.includes("$79")) {
      return "/special-offers/2-for-79-same-day/";
    } else if (promoText.includes("$135")) {
      return "/special-offers/2-for-135-progressives/";
    } else {
      return "/special-offers/bogo/";
    }
  };

  return (
    <div className={style.aboutStantonWrapper}>
      <div className={style.aboutFaqSection}>
        <div className={style.about}>
          {storeDetails?.AboutEyeCareSection && (
            <div
              className={style.title}
              dangerouslySetInnerHTML={{
                __html: storeDetails.AboutEyeCareSection.Heading,
              }}
            ></div>
          )}
          <div>
            {storeDetails?.AboutEyeCareSection.Description ? (
              <Typography
                component="div"
                className={style.des}
                dangerouslySetInnerHTML={{
                  __html: storeDetails?.AboutEyeCareSection.Description,
                }}
              />
            ) : null}
          </div>
        </div>
        <div className={style.faq}>
          {storeDetails?.FAQSection && (
            <div
              className={style.heading}
              dangerouslySetInnerHTML={{
                __html: storeDetails.FAQSection.Heading,
              }}
            ></div>
          )}
          <div className={style.faqsWrapper}>
            {Array.isArray(storeDetails?.FAQSection?.FAQs) &&
              storeDetails.FAQSection.FAQs.length > 0 &&
              storeDetails.FAQSection.FAQs.map((faq, index) => {
                return (
                  <FaQItem
                    key={index}
                    question={faq.Question}
                    answer={faq.Answer}
                    index={index}
                  />
                );
              })}
          </div>
        </div>
      </div>
      <div className={style.featurePromoSection}>
        {isMounted && (
          <div className={style.featureSectionWrapper}>
            {storeDetails?.AboutEyeCareSection.Features.length &&
              storeDetails?.AboutEyeCareSection.Features.map(
                (feature, index) => {
                  return (
                    <Fragment key={index}>
                      <FeatureItem
                        description={feature?.Description}
                        heading={feature?.Heading}
                        iconUrl={feature?.Image?.ImageUrl}
                      />
                    </Fragment>
                  );
                }
              )}
            {role === USER_TYPE.ASSOCIATE ? (
              <Button
                onClick={() => {
                  if (!isCDC) {
                    handleBookAppointment(
                      router,
                      selectedStore?.Id.toString() || ""
                    );
                  } else {
                    showSnackBar(
                      "Please set this store first for appointment",
                      SNACKBAR_COLOR_TYPE.ERROR as AlertColor
                    );
                  }
                }}
                className={`seoBookExamBtn ${style.checkTimesButton}`}
                endIcon={
                  <IconSVG
                    width="8"
                    height="11"
                    viewBox="0 0 10 15"
                    fill="none"
                    name="arrow_right"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                }
              >
                Appointment
              </Button>
            ) : (
              <Link
                href="/book-eye-exam"
                onClick={() => {
                  if (selectedStore) bookEyeExamHandler(router, selectedStore);
                }}
                className={`seoBookExamBtn ${style.checkTimesButton}`}
              >
                {brand === BRAND.MYEYELAB
                  ? "Schedule an eye exam"
                  : "Check Times"}
              </Link>
            )}
          </div>
        )}
        <div className={style.promoOfferWrapper}>
          {storeDetails?.PromotionSection?.Promotions?.length &&
            storeDetails.PromotionSection.Promotions.map((promotion, index) => {
              const url = getPromoUrl(promotion.PromotionalText);
              return (
                <div
                  className={`${style.promoItemWrapper} ${
                    promotion.PromotionalText.toLowerCase().includes(
                      "buy one get one"
                    )
                      ? style.hidePromo
                      : ""
                  }`}
                  key={index}
                >
                  {url ? (
                    <Link
                      className={style.promotionItem}
                      dangerouslySetInnerHTML={{
                        __html: promotion.PromotionalText,
                      }}
                      style={{
                        textDecoration: "none",
                      }}
                      // TODO: [ADO - 16734] hardcoded redirect url for promotion offers change later.
                      href={url}
                    ></Link>
                  ) : (
                    <div
                      className={style.promotionItem}
                      dangerouslySetInnerHTML={{
                        __html: promotion.PromotionalText,
                      }}
                      style={{
                        textDecoration: "none",
                        cursor: "default",
                      }}
                    />
                  )}
                  <p
                    className={style.seeOfferDetails}
                    onClick={() => handleOpen(promotion.Disclaimer)}
                  >
                    *See Offer Details
                  </p>
                </div>
              );
            })}
        </div>
      </div>
      <PrimaryModal
        modalOpen={modalOpen}
        setModalOpen={setModalOpen}
        cstmStyle="storePromoOfferModal"
        modalInner={
          <ModalContent
            handleOpen={() => setModalOpen(false)}
            content={modalContent}
          />
        }
      />
    </div>
  );
};
export default AboutStanton;
