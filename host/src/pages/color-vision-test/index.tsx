import { NextPage } from "next";
import Head from "next/head";
import { useTranslation } from "react-i18next";
import { ColorVisionTest } from "@/components/static/color-vision-test";

const ColorVisionTestPage: NextPage = (): JSX.Element => {
  const { t } = useTranslation();
  return (
    <>
      <Head>
        <title>{t(`PAGE_TITLE.COLOR_VISION_TEST`)}</title>
        <meta
          name="description"
          content="Check out our color blindness online test to get insights about your vision's health. It's fast and easy, take the test now!"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main>
        <ColorVisionTest />
      </main>
    </>
  );
};

export default ColorVisionTestPage;
