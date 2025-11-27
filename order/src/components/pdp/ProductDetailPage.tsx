import { ProductViewProps } from "@/types/productView.types";
import GetBreadCrumbObj from "@/utils/productDetailsBreadCrumb.util";
import {
  BreadcrumbProps,
  BreadcrumbLink,
} from "@root/host/src/types/Breadcrumb.types";
import dynamic from "next/dynamic";
import styles from "./ProductDetailPage.module.scss";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { useEffect, useState } from "react";
import { ProductDetailType } from "@/types/ProductDetail.types";
import { useRouter } from "next/router";
import ProductDetails from "./productDetails/ProductDetails";
import {
  AppEvents,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import { getProductDetail } from "@/service/order.service";
import { getProductDetailPagePayloadForGTM } from "@/utils/gtm.utils";
import AddGTMEvent from "@root/host/src/utils/gtmEvent";
import {
  GA_TAG_EVENTS,
  GA_TAG_VARIABLE_PRODUCT,
} from "@root/host/src/constants/google-analytics.constants";
import {
  getGuestCartData,
  getPatientCartData,
  onSubmitScarabEvent,
} from "@root/host/src/utils/scarabController.utils";
import { getDetails } from "@root/host/src/utils/getSessionData";
import { IUnbxd } from "@root/host/src/types/unbxd.type";
import { getUnbxd } from "@root/host/src/utils/unbxdController.utils";
import Box from "@mui/material/Box";
import { removeVooToolData } from "@/utils/cart.utils";
import { clearPofData } from "@/utils/common.utils";
import { selectPatientDataTypes } from "@root/host/src/types/selectPatientAssociateModal.types";
import { Skeleton } from "@mui/material";
import BreadCrumb_Skeleton from "../skeleton_loader/BreadCrumb/BreadCrumb_Skeleton";
import { trackPDPProductView } from "@/utils/pdp.utils";
import ProductDetailsSkeleton from "@root/host/src/components/skeleton_loader/pdp/ProductDetailsSkeleton";
import {
  getDefaultStoreIdFromLocalStorage,
  getDefaultStoreNumberFromLocalStorage,
} from "@root/host/src/utils/common.utils";
import RecommendedProductCarousel from "../common/recommendedProductsCarousel/RecommendedProductsCarousel";

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as React.FunctionComponent<{ openLoader: boolean }>;

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
  loading: () => <BreadCrumb_Skeleton />,
}) as React.FunctionComponent<BreadcrumbProps>;

const PageNotFound = dynamic(() => import("host/PageNotFound"), {
  ssr: false,
}) as any;

const ProductDetailPage: React.FC<ProductViewProps> = (props) => {
  const router = useRouter();
  const loading = useAxiosLoader();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [productData, setProductData] = useState<ProductDetailType | null>(
    null
  );
  const [productLoaded, setProductLoaded] = useState<boolean>(false);
  const [id, setId] = useState<string>("");
  const [userType, setUserType] = useState<string | undefined>();
  const [userId, setUserId] = useState<string | undefined>();
  const [selectedStore, setSelectedStore] = useState<string>("");
  const [storeNumber, setStoreNumber] = useState<number>(
    Number(getDefaultStoreNumberFromLocalStorage())
  );
  const [selectedPatient, setSelectedPatient] =
    useState<selectPatientDataTypes | null>(null);
  const [prescriptionPatientId, setPrescriptionPatientId] =
    useState<string>("");
  const [idForRecommendedProducts, setIdForRecommendedProducts] = useState<
    string[] | []
  >([]);

  useEffect(() => {
    if (router.isReady && router?.query?.slug) {
      const slugElements = (router?.query?.slug as string)?.split("-");
      setId(slugElements[0]);
    }
  }, [router.isReady, router.query]);

  async function getData() {
    const data = await getDetails();
    setUserType(data?.authData?.userType);
    setUserId(data?.authData?.PatientId);
  }

  useEffect(() => {
    getData();
    window.addEventListener(AppEvents.LOGIN_SUCCESS, () => {
      getData();
    });
    return () => {
      window.removeEventListener(AppEvents.LOGIN_SUCCESS, () => {});
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // ✅ Set selected store info/ selected patient / prescription ID
    try {
      const selectedStore = localStorage.getItem("selectedStore");
      if (selectedStore) {
        setSelectedStore(JSON.parse(selectedStore)?.Id);
        setStoreNumber(JSON.parse(selectedStore)?.StoreNumber);
      } else {
        setSelectedStore(getDefaultStoreIdFromLocalStorage().toString());
      }

      const currentPatient = localStorage.getItem("CurrentSelectedPatient");
      if (currentPatient) {
        setPrescriptionPatientId(JSON.parse(currentPatient)?.Id);
      }

      const user = localStorage.getItem("user");
      if (userType === USER_TYPE.PATIENT && user) {
        setSelectedPatient(JSON.parse(user));
      }
    } catch (e) {
      console.error("Error parsing patient/user:", e);
    }

    // ✅ Track Unbxd product view
    trackPDPProductView(props.productDetails, userType);
  }, [
    userType,
    props.productDetails,
    typeof window !== "undefined" &&
    localStorage.getItem("CurrentSelectedPatient"),
  ]);

  useEffect(() => {
    if (props.productDetails) {
      let item = getProductDetailPagePayloadForGTM(props.productDetails);

      AddGTMEvent({
        event: GA_TAG_EVENTS.VIEW_ITEM,
        [GA_TAG_VARIABLE_PRODUCT]: { items: [item] },
      });
    }
  }, [props.productDetails]);

  const ScarabEvtProductTrigger = () => {
    if (userType !== USER_TYPE.ASSOCIATE) {
      if (productData) {
        onSubmitScarabEvent(
          `view`,
          (productData?.FrameDetail?.VariantNumber.toString() as string) ||
          (productData?.ContactLensDetail?.Model.toString() as string) ||
          (productData?.OtcDetail?.Model.toString() as string) ||
          undefined
        );
        getDetails().then(function (data) {
          if (!data) {
            getGuestCartData(router);
          } else if (data.authData.userType === USER_TYPE.PATIENT) {
            getPatientCartData(data.authData, router);
          }
        });
      }
    }
  };

  useEffect(() => {
    removeVooToolData();
    localStorage.removeItem("VoPatientPaperCaptureIDs");
    localStorage.removeItem("addNewPrescriptionData");
    localStorage.removeItem("selectedPrescriptionGridItem");
    clearPofData();
  }, []);

  const unbxdTrackOrder = (payload: any) => {
    const Unbxd: IUnbxd | null = getUnbxd();
    if (Unbxd && typeof Unbxd.track === "function") {
      Unbxd.track("addToCart", payload);
    } else {
      console.error("unbxdAnalytics.js is not loaded!");
    }
  };

  useEffect(() => {
    if (props.productDetails) {
      setProductData(props.productDetails);
      localStorage.setItem(
        "viewProductData",
        JSON.stringify(props.productDetails)
      );
    } else if (
      id &&
      !props.productDetails &&
      userType &&
      userType === USER_TYPE.ASSOCIATE
    ) {
      getProduct();
    }
    ScarabEvtProductTrigger();
  }, [userType, id, props.productDetails]);

  // API to get product Details for the selected product
  const getProduct = () => {
    let storeNumber: any = getDefaultStoreNumberFromLocalStorage();
    const storeDetails = localStorage?.getItem("selectedStore");
    if (userType === USER_TYPE.ASSOCIATE && storeDetails) {
      storeNumber = JSON.parse(
        localStorage?.getItem("selectedStore") as string
      )?.StoreNumber;
    }
    setIsLoading(true);
    const orderId = router?.query?.ParentOrderId as string;
    getProductDetail(id, storeNumber, userType, orderId)
      .then((res) => {
        let item = getProductDetailPagePayloadForGTM(res?.data?.Result);
        AddGTMEvent({
          event: GA_TAG_EVENTS.VIEW_ITEM,
          [GA_TAG_VARIABLE_PRODUCT]: { items: [item] },
        });
        setProductData(res?.data.Result);
        localStorage.setItem(
          "viewProductData",
          JSON.stringify(res?.data.Result)
        );
        setIsLoading(false);
      })
      .catch((err) => {
        setIsLoading(false);
        setProductLoaded(true);
      });
  };

  useEffect(() => {
    if (productData) {
      if (
        productData.FrameDetail &&
        productData?.FrameDetail?.MasterProductId
      ) {
        setIdForRecommendedProducts([
          productData?.FrameDetail?.MasterProductId.toString(),
        ]);
      } else if (productData.ContactLensDetail) {
        setIdForRecommendedProducts([
          `${productData.ContactLensDetail.SubBrandId}_1`,
        ]);
      } else if (productData.OtcDetail) {
        setIdForRecommendedProducts([
          productData?.OtcDetail?.MasterProductId.toString(),
        ]);
      }
    }
  }, [productData]);

  return (
    <>
      <Box className={styles.productDetailPage}>
        {!productLoaded && !productData && <ProductDetailsSkeleton />}
        {productData ? (
          <Box>
            {GetBreadCrumbObj(productData, router.pathname) ? (
              <Breadcrumb
                key={"pdp-breadCrumb"}
                links={
                  GetBreadCrumbObj(
                    productData,
                    router.pathname
                  ) as BreadcrumbLink[]
                }
              ></Breadcrumb>
            ) : (
              <Skeleton variant="text" width={300} height={24} />
            )}
            {/* // PRODUCT DETAILS SECTION */}
            <Box className={styles.productDetailContainer}>
              <ProductDetails
                isLoading={isLoading || loading}
                productData={productData}
                userType={userType}
                userId={userId}
                id={id}
                setIsLoading={setIsLoading}
                unbxdTrackOrder={unbxdTrackOrder}
                selectedStore={selectedStore}
                storeNumber={storeNumber}
                selectedPatient={selectedPatient}
                setSelectedPatient={setSelectedPatient}
                prescriptionPatientId={prescriptionPatientId}
              />
            </Box>
          </Box>
        ) : (
          <Box>
            {/* // PRODUCT NOT FOUND SECTION */}
            {productLoaded && <PageNotFound />}
          </Box>
        )}
        {idForRecommendedProducts.length > 0 && (
          <RecommendedProductCarousel
            pageType={"PRODUCT"}
            ids={idForRecommendedProducts}
          />
        )}
      </Box>
    </>
  );
};

export default ProductDetailPage;
