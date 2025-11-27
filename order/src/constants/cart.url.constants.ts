export const BASE_URL_REST_API = process.env.NEXT_PUBLIC_BASE_URL + "/";

export const cartUrlConstants = {
  GET_CUSTOMER_CART_DETAIL: BASE_URL_REST_API + "order/customer/{0}/cart",
  GET_CUSTOMER_CART_DETAIL_BY_ASSOCIATE: BASE_URL_REST_API + "order/cart/{0}",
  ADD_TO_CART_PATIENT: BASE_URL_REST_API + "order/customer/cart",
  DELETE_CART_ITEM_PATIENT: BASE_URL_REST_API + "order/customer/cart/{0}/{1}",
  DELETE_CART_ITEM_ASSOCIATE: BASE_URL_REST_API + "order/cart/{0}/{1}",
  GET_CART_lOYALTY_CLUB: BASE_URL_REST_API + "/order/products/loyalty/{0}/{1}",
  GET_LOYALTY_CLUB_DETAILS:
    BASE_URL_REST_API + "order/patientOverview/LoyaltyClubDetails/{0}",
  REDEEM_LOYALTY_CLUB: BASE_URL_REST_API + "/order/redeemLoyaltyClub/cart/{0}",
  CONTACT_ADD_QUANTITY_ASSOCIATE:
    BASE_URL_REST_API + "order/cart/addquantity/{0}/{1}/{2}",
  CONTACT_ADD_QUANTITY_PATIENT:
    BASE_URL_REST_API + "order/customer/cart/addquantity/{0}/{1}/{2}",
  ADD_TO_CART_GUEST: BASE_URL_REST_API + "order/guest/cart",
  GET_CUSTOMER_CART_DETAIL_BY_GUEST: BASE_URL_REST_API + "order/guest/cart/{0}",
  DELETE_CART_ITEM_GUEST: BASE_URL_REST_API + "order/guest/cart/{0}/{1}",
  CONTACT_ADD_QUANTITY_GUEST:
    BASE_URL_REST_API + "order/guest/cart/addquantity/{0}/{1}/{2}",
  DUPLICATE_CART_ORDER: BASE_URL_REST_API + "order/cart/duplicateOrder/{0}/{1}",
  GET_STOCK_COUNT: BASE_URL_REST_API + "inventory/products/stock/{0}",
  UPDATE_POF_CART:
    BASE_URL_REST_API + "order/cart/togglePofOnHold/{cartId}/{orderId}",
  REMOVE_APPLIED_LOYALTY_CLUB:
    BASE_URL_REST_API + "order/loyaltyClubs/cart/{0}",
  VALIDATE_CART_BEFORE_CHECKOUT:
    BASE_URL_REST_API + "order/orderCart/ValidateCartCheckout/{0}",
  GET_MY_ACCOUNT_LOYALTY_CLUB_DETAILS_PATIENT:
    BASE_URL_REST_API + "order/myAccount/LoyaltyClubDetails/{0}",
  REDEEM_LOYALTY_CLUB_FOR_PATIENT:
    BASE_URL_REST_API + "order/customer/cart/redeemLoyaltyClub/{0}/{1}",
  REMOVE_APPLIED_LOYALTY_CLUB_PATIENT:
    BASE_URL_REST_API + "order/customer/{0}/loyaltyClubs",
  GET_LOYALTY_CLUB_CART_POPUP_USER:
    BASE_URL_REST_API + "order/loyaltyClubCartPopup/{0}/{1}",
  GET_LOYALTY_CLUB_CART_POPUP_PATIENT:
    BASE_URL_REST_API + "order/customer/loyaltyClubCartPopup/{0}/{1}",
  UPDATE_LOYALTY_CLUB_CART_POPUP_USER: BASE_URL_REST_API + "order/cart/{0}",
  UPDATE_LOYALTY_CLUB_CART_POPUP_PATIENT:
    BASE_URL_REST_API + "order/customer/cart/{0}",
  UPDATE_MEASUREMENTS:
    BASE_URL_REST_API + "order/UpdateMeasurementsInCartOrder/{0}/{1}",
  GET_2ND_PAIR_CART_POPUP_PATIENT:
    BASE_URL_REST_API + "order/Get2NdPairPopUpTextContentForPatient",
  GET_2ND_PAIR_CART_POPUP_GUEST:
    BASE_URL_REST_API + "order/Get2NdPairPopUpTextContentForGuest",
  UPDATE_2ND_PAIR_CART_POPUP_PATIENT:
    BASE_URL_REST_API + "order/UpdateShow2NdPairPopUpPatient/{0}",
  UPDATE_2ND_PAIR_CART_POPUP_GUEST:
    BASE_URL_REST_API + "order/UpdateShow2NdPairPopUpForGuest/{0}",
  GET_AUTOSHIP_FREQUENCIES:
    BASE_URL_REST_API + "inventory/easyReOrder/frequency",
  UPDATE_AUTOSHIP_FREQUENCY_GUEST:
    BASE_URL_REST_API + "order/cart/guest/easyReOrder/subscriptions",
  UPDATE_AUTOSHIP_FREQUENCY_PATIENT:
    BASE_URL_REST_API + "order/cart/patient/easyReOrder/subscriptions",
  UPDATE_AUTOSHIP_FREQUENCY_ASSOCIATE:
    BASE_URL_REST_API + "order/cart/associate/easyReOrder/subscriptions",
};
