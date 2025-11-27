import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import style from "./ContactLensCalculator.module.scss";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import dynamic from "next/dynamic";
import { AlertColor, Box } from "@mui/material";
import { useEffect, useState } from "react";
import {
  ContactLensDataDTO,
  SupplyDTO,
} from "@/types/contactLensCalculator.types";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import ProductCalculatorTable from "./productCalculatorTable/ProductCalculatorTable";
import SupplyTableWithRebate from "./supplyTableWithRebate/SupplyTableWithRebate";
import { getCLRebateDetails } from "@/service/contactLensCalculator.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as React.FunctionComponent<{ openLoader: boolean }>;

const ContactLensCalculator = () => {
  const isLoading = useAxiosLoader();
  const [isDataLoading, setIsDataLoading] = useState(false);
  const { showSnackBar } = useSnackBar();
  const [storeId, setStoreId] = useState<string | null>(null);
  const [eyeData, setEyeData] = useState<ContactLensDataDTO>({
    rightEye: null,
    leftEye: null,
  });
  const [selectedProduct, setSelectedProduct] = useState<any>({
    rightEyeProduct: eyeData.rightEye?.Product || {},
    leftEyeProduct: eyeData.leftEye?.Product || {},
  });

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreId(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      );
    }
  }, [typeof window !== "undefined" && localStorage.getItem("selectedStore")]);

  useEffect(() => {
    if (!eyeData.rightEye && !eyeData.leftEye) return;

    const sortBoxPriceSupplies = (eyeData: any) => ({
      ...eyeData,
      BoxPriceSupplies: eyeData?.BoxPriceSupplies
        ? [...eyeData.BoxPriceSupplies].sort(
            (a, b) => (b.Supply ?? 0) - (a.Supply ?? 0)
          )
        : [],
    });

    const sortedRightEyeData = eyeData.rightEye
      ? sortBoxPriceSupplies(eyeData.rightEye)
      : null;

    const sortedLeftEyeData = eyeData.leftEye
      ? sortBoxPriceSupplies(eyeData.leftEye)
      : null;

    setEyeData((prevState) => {
      const newEyeData = {
        rightEye: sortedRightEyeData,
        leftEye: sortedLeftEyeData,
      };

      return JSON.stringify(prevState) === JSON.stringify(newEyeData)
        ? prevState
        : newEyeData;
    });
  }, [eyeData.leftEye, eyeData.rightEye]);

  useEffect(() => {
    if (selectedProduct.rightEyeProduct?.Id && storeId) {
      const payload = {
        SubBrandId: selectedProduct.rightEyeProduct.Id,
        StoreId: storeId,
      };
      getCLRebateData("rightEye", payload);
    }
  }, [selectedProduct.rightEyeProduct]);

  useEffect(() => {
    if (selectedProduct.leftEyeProduct?.Id && storeId) {
      const payload = {
        SubBrandId: selectedProduct.leftEyeProduct.Id,
        StoreId: storeId,
      };
      getCLRebateData("leftEye", payload);
    }
  }, [selectedProduct.leftEyeProduct]);

  const getCLRebateData = async (eye: string, payload: any) => {
    setIsDataLoading(true);
    getCLRebateDetails(payload)
      .then((response) => {
        setIsDataLoading(false);
        if (eye === "rightEye") {
          setEyeData({
            ...eyeData,
            rightEye: response.data.Result,
          });
        } else if (eye === "leftEye") {
          setEyeData({
            ...eyeData,
            leftEye: response.data.Result,
          });
        }
      })
      .catch((err) => {
        setIsDataLoading(false);
        resetEyeData(eye);
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const resetEyeData = (eye: string) => {
    if (eye === "rightEye") {
      setEyeData({
        ...eyeData,
        rightEye: null,
      });
    } else if (eye === "leftEye") {
      setEyeData({
        ...eyeData,
        leftEye: null,
      });
    }
  };

  return (
    <div className={`cardSection ${style.calculatorWrapper}`}>
      <BackdropLoader openLoader={isLoading || isDataLoading} />
      <div className={style.selectText}>
        <span className={`${style.heading}`}>
          Select the product for each eye to calculate customer savings.
        </span>
      </div>
      <div className={style.calculatorContainer}>
        <ProductCalculatorTable
          rightEyeData={eyeData.rightEye}
          leftEyeData={eyeData.leftEye}
          setEyeData={setEyeData}
          selectedProduct={selectedProduct}
          setSelectedProduct={setSelectedProduct}
          resetEyeData={resetEyeData}
        />
        <Box
          className={style.supplyTableWithRebateSection}
          sx={{
            display: "flex",
            flexDirection: {
              xs: "column",
              sm: "column",
              md: "column",
              lg: "row",
            },
          }}
        >
          <SupplyTableWithRebate
            headingText="Annual Supply"
            tableProps="AnnualSupply"
            rightEyeData={eyeData.rightEye?.AnnualSupply as SupplyDTO}
            leftEyeData={eyeData.leftEye?.AnnualSupply as SupplyDTO}
          />
          <SupplyTableWithRebate
            headingText="6 Month Supply"
            tableProps="SixMonthsSupply"
            rightEyeData={eyeData.rightEye?.SixMonthsSupply as SupplyDTO}
            leftEyeData={eyeData.leftEye?.SixMonthsSupply as SupplyDTO}
          />
        </Box>
      </div>
      <div className={style.enrollText}>
        <span className={style.exclusiveText}>
          Enroll in Contacts Club to receive next year&apos;s FREE Contact Lens
          Exam & 50% Off Eyeglasses
        </span>
      </div>
    </div>
  );
};

export default ContactLensCalculator;
