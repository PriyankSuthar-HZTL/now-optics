import { AlertColor, Button, TextField } from "@mui/material";
import style from "./CartPromotion.module.scss";
import {
    AppEvents,
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  AppliedPromotionDataType,
  CartData,
  CartOrder,
  RemovePromotionPayloadType,
} from "@/types/Cart.types";
import { orderCategoryCode } from "@/constants/productDetail.constants";
import { useEffect, useState } from "react";
import ClearIcon from "@mui/icons-material/Clear";
import i18n from "@root/host/src/language/i18n";
import dynamic from "next/dynamic";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import InsuranceBenefitModal from "@/components/insurance/InsuranceBenefitModal";
import AddPromoCodeModal from "@/components/common/addPromoCodeModal/AddPromoCodeModal";
import StoreSpecialPrmotionModal from "./storeSpecialPromotionModal/StoreSpecialPromotionModal";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  addPromotion,
  getAppliedPromotionsOnCartForPatientAndGuest,
  removePromotion,
} from "@/service/order.service";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import { GA_TAG_EVENTS } from "@root/host/src/constants/google-analytics.constants";
import AddGTMEvent from "@root/host/src/utils/gtmEvent";
const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const PromoCart = ({
  cartData,
  userData,
  setCartData,
  getCartDetails,
  isAgent,
}: {
  cartData: CartData | null;
  userData: any;
  setCartData: React.Dispatch<React.SetStateAction<CartData | null>>;
  getCartDetails: (isContactQtyChange?: boolean) => void;
  isAgent: boolean;
}) => {
  const { showSnackBar } = useSnackBar();
  const { fetchRecaptchaToken } = useRecaptchaToken();

  const [openInsuranceModal, setOpenInsuranceModal] = useState<boolean>(false);
  const [promotionCode, setPromotionCode] = useState<string>("");
  const [availablePromotionModal, setAvailablePromotionModal] =
    useState<boolean>(false);
  const [inStoreSpecialPromotionModal, setInStoreSpecialPromotionModal] =
    useState<boolean>(false);
  const [promotionCodeValid, setPromotionCodeValid] = useState<boolean>(false);
  const [appliedPromotion, setAppliedPromotion] =
    useState<AppliedPromotionDataType[]>();
  const cartOrdersWithoutShipping =
    cartData?.CartOrders &&
    cartData?.CartOrders?.filter((item: CartOrder) => {
      return item?.IsShippingOrder !== true;
    });

  const newcartOrders =
    cartOrdersWithoutShipping &&
    cartOrdersWithoutShipping?.filter((item: CartOrder) => {
      return item?.IsEyeWearProtectionPlan !== true;
    });

  const disableAvailablePromotion = () => {
    return (
      cartData?.OrderCategoryCode === orderCategoryCode.REMAKE ||
      cartData?.OrderCategoryCode === orderCategoryCode.EXCHANGE
    );
  };
  const handleCloseInsuranceModal = (refetchRequred: boolean = false) => {
    setOpenInsuranceModal(false);
    if (refetchRequred) getCartDetails();
  };
  const addPromotionInCart = async () => {
    /* select_promotion */
    const token = await fetchRecaptchaToken("Add_promotion");
    addPromotion(
      cartData?.Id as string,
      promotionCode,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      token
    )
      .then((res) => {
        setCartData(res.data.Result);
        showSnackBar(
          res.data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleApplyPromotion = () => {
    if (promotionCode.length > 0) {
      addPromotionInCart();
    }
  };

  const handleRemovePromoCode = () => {
    removeSelectedPromotion();
  };

  const removeSelectedPromotion = async () => {
    const payload: RemovePromotionPayloadType = {
      CartId: Number(cartData?.Id),
      Code: appliedPromotion ? (appliedPromotion[0]?.Code as string) : "",
      PromotionUniqueCode: appliedPromotion
        ? (appliedPromotion[0]?.PromotionUniqueCodeUsed as string)
        : "",
    };
    const captchaToken = await fetchRecaptchaToken("Remove_Promotion");
    removePromotion(payload, captchaToken as string)
      .then((res) => {
        setPromotionCodeValid(false);
        setPromotionCode("");

        setCartData && setCartData(res.data.Result);
        showSnackBar(
          res.data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

    const getAppliedPromotionsForPatientAndGuest = (cartId: string) => {
      getAppliedPromotionsOnCartForPatientAndGuest(cartId as string)
        .then((res) => {
          if (res?.data?.Result?.length > 0) {
            setPromotionCodeValid(true);
            setPromotionCode(
              res?.data?.Result[0]?.PromotionUniqueCodeUsed
                ? res?.data?.Result[0]?.PromotionUniqueCodeUsed
                : res.data.Result[0]?.Code
            );
            setAppliedPromotion(res?.data?.Result);
            AddGTMEvent({
              event: GA_TAG_EVENTS.PROMO_APPLIED,
              [GA_TAG_EVENTS.PROMO_CODE]: res?.data?.Result[0]?.Code,
            });
          } else {
            setPromotionCodeValid(false);
            setPromotionCode("");
            setAppliedPromotion([]);
          }
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    };
  
    useEffect(() => {
      if (userData?.userType !== USER_TYPE.ASSOCIATE && cartData?.Id) {
        getAppliedPromotionsForPatientAndGuest(cartData?.Id as string);
      }
    }, [cartData]);
  
    useEffect(() => {
      window.addEventListener(AppEvents.GET_PROMOTIONS_FOR_CL_QTY_CHNG, () => {
        cartData?.Id  && getAppliedPromotionsForPatientAndGuest(cartData?.Id as string);
      });
  
      return () => {
        window.removeEventListener(
          AppEvents.GET_PROMOTIONS_FOR_CL_QTY_CHNG,
          () => {}
        );
      };
    }, []);
  

  return (
    <div className={style.promoCart}>
      {newcartOrders && newcartOrders?.length > 0 && !isAgent ? (
        userData?.userType === USER_TYPE.ASSOCIATE ? (
          <div className={style.promotionInsuranceWrapper}>
            <Button
              className={
                disableAvailablePromotion()
                  ? style.addInsuranceButtonDisabled
                  : style.addInsuranceButton
              }
              onClick={() => setAvailablePromotionModal(true)}
              disabled={disableAvailablePromotion()}
            >
              AVAILABLE PROMOTIONS
            </Button>
            <Button
              className={style.addInsuranceButton}
              onClick={() => setInStoreSpecialPromotionModal(true)}
            >
              IN STORE SPECIAL PROMOTIONS
            </Button>
            <Button
              className={style.addInsuranceButton}
              data-testid="add-insurance-button"
              onClick={() => setOpenInsuranceModal(true)}
            >
              APPLY INSURANCE
            </Button>
          </div>
        ) : (
          <div className={style.inputBox}>
            <TextField
              placeholder={i18n.t("CART.ENTER_PROMO")}
              value={promotionCode}
              onChange={(e) => setPromotionCode(e.target.value)}
              className={style.textInput}
              disabled={promotionCodeValid}
            />
            {promotionCodeValid && (
              <div
                style={{ cursor: "pointer", marginRight: "10px" }}
                onClick={handleRemovePromoCode}
              >
                <ClearIcon />
              </div>
            )}
            <Button
              className={`${style.applyButton} ${
                promotionCodeValid ? style.applyButtonDisabled : ""
              }`}
              onClick={handleApplyPromotion}
              data-testid="promocode-apply-button"
              disabled={promotionCodeValid}
            >
              {!promotionCodeValid
                ? i18n.t("CART.APPLY")
                : i18n.t("CART.APPLIED")}
            </Button>
          </div>
        )
      ) : null}
      {openInsuranceModal && (
        <div data-testid="add-insurance-modal">
          <PrimaryModal
            modalOpen={openInsuranceModal}
            setModalOpen={setOpenInsuranceModal}
            modalInner={
              <InsuranceBenefitModal
                handleClose={handleCloseInsuranceModal}
                cartId={cartData?.Id as string}
              />
            }
            preventBackdropClick={true}
            cstmStyle={"orderInsuranceModal"}
          />
        </div>
      )}
      {availablePromotionModal && (
        <AddPromoCodeModal
          toggle={() => {
            setAvailablePromotionModal(!availablePromotionModal);
          }}
          isVisible={availablePromotionModal}
          cartId={cartData?.Id as string}
          setCartData={setCartData}
          cartData={cartData}
          userType={userData?.userType as string}
          handleDisplaySnackbar={showSnackBar}
        />
      )}
      {inStoreSpecialPromotionModal && (
        <div data-testid="add-insurance-modal">
          <PrimaryModal
            modalOpen={inStoreSpecialPromotionModal}
            setModalOpen={setInStoreSpecialPromotionModal}
            modalInner={
              <StoreSpecialPrmotionModal
                setInStoreSpecialPromotionModal={
                  setInStoreSpecialPromotionModal
                }
                cartId={cartData?.Id as string}
                setCartData={setCartData}
                cartData={cartData}
                userType={userData?.userType as string}
              />
            }
            cstmStyle={"openPromtionModal"}
          />
        </div>
      )}
    </div>
  );
};

export default PromoCart;
