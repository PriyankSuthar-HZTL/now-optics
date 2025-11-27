import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Section } from "@/types/home.types";
import style from "./BannerSlider.module.scss";
import LeftContentBanner from "@/components/home/leftContentBanner/leftContentBanner";

const BannerSlider = (props: { data: Section[] }) => {
    const settings = {
        arrows: false,
        autoplay: true,
        dots: true,
    };

    const [sliderIndex, setSliderIndex] = useState(1);

    const slides = props.data as Section[];

    return (
        <Slider
            {...settings}
            className="ppcCarouselContainer"
            beforeChange={(index: number) => setSliderIndex(index)}
        >
            {slides &&
                slides.map((slide: Section, index: number) => {
                    return (
                        <LeftContentBanner
                            isPpc={true}
                            sliderIndex={sliderIndex}
                            key={index}
                            pageData={slide}
                        />
                    );
                })}
        </Slider>
    );
};

export default BannerSlider;
