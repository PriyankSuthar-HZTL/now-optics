import { CUSTOMER_REVIEW_SLIDER_SETTING } from "@/constants/ImageSlider.constants";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import circleProfile from "../../../../../assets/Images/icons/subway_admin.svg";
import IconSVG from "../../iconsvg/IconSVG";
import style from "./CustomerReview.module.scss";
import { StoreContentDTO } from "@/types/store.type";

const CustomerReviewItem = (props: {
  reviewText: string;
  authorImage: string;
  authorName: string;
  city: string;
  state: string;
  rating: number;
}) => {
  const { authorImage, authorName, city, rating, reviewText, state } = props;
  return (
    <div className={style.reviewItem}>
      <div className={style.author}>
        {authorImage ? (
          <Image
            src={authorImage}
            height={135}
            width={141}
            alt={authorName}
            className={style.authorImage}
          />
        ) : (
          <Image src={circleProfile} alt={authorName} width={80} height={80} />
        )}
      </div>
      <div className={style.content}>
        <p
          className={style.reviewText}
          style={{
            display: "-webkit-box",
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            WebkitLineClamp: 8,
          }}
        >
          {reviewText}
        </p>
        <div className={style.starWrapper}>
          {[...Array(rating)].map((elementInArray, index) => (
            <Box key={index}>
              <IconSVG
                width="24"
                height="24"
                viewBox="0 0 13 16"
                fill="none"
                fillP={"var(--primary-color)"}
                name="star_special"
              />
            </Box>
          ))}
        </div>
        <p className={style.authorName}>{authorName}</p>
        <p className={style.location}>
          {city},&nbsp;{state}
        </p>
      </div>
    </div>
  );
};

const CustomerReviewSlider = (props: {
  storeDetails: StoreContentDTO | null;
}) => {
  const reviews = props.storeDetails?.ReviewSection?.Reviews;
  const settings = CUSTOMER_REVIEW_SLIDER_SETTING;

  return (
    <div className={style.carouselContainer}>
      <Slider
        {...settings}
        prevArrow={<></>}
        nextArrow={<></>}
        lazyLoad="ondemand"
        appendDots={(dots) => (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ul className={style.dotsLi}>{dots}</ul>
          </Box>
        )}
      >
        {Array.isArray(reviews) && reviews.length > 0 &&
          reviews.map((review, index: number) => {
            return (
              <div key={index} className={style.slideWrapper}>
                <CustomerReviewItem
                  authorImage={review.AuthorImage}
                  authorName={review.AuthorName}
                  city={review.City}
                  rating={review.Rating}
                  reviewText={review.Text}
                  state={review.State}
                />
              </div>
            );
          })}
      </Slider>
    </div>
  );
};

export default CustomerReviewSlider;
