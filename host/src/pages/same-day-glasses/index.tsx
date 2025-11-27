import { NextPage } from "next";
import { useTranslation } from "react-i18next";
import { Hero } from "@/components/static/same-day-glasses/hero";
import { OurLab } from "@/components/static/same-day-glasses/our-lab";
import { GlassesSteps } from "@/components/static/same-day-glasses/glasses-steps";
import { ReviewsSlider } from "@/components/static/same-day-glasses/reviews-slider";
import Head from "next/head";

const SameDayGlassesPage: NextPage = (): JSX.Element => {
  const { t } = useTranslation();

  return (
    <>
      <Head>
        <title>{t("SAME_DAY_GLASSES.METATITLE")}</title>
        <meta
          name="description"
          content={t("SAME_DAY_GLASSES.METADESCRIPTION")}
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main>
        <Hero />
        <OurLab />
        <GlassesSteps />
        <ReviewsSlider />
      </main>
    </>
  );
};

export default SameDayGlassesPage;
