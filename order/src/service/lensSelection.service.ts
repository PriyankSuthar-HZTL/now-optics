import axios from 'axios';
import { OrderUrlConstants } from '@/constants/order.url.constants';
import { HeaderConfig } from '../../../host/src/config/headerConfig';
import { getVooToolData } from '@/utils/cart.utils';

export const loadStepperData = (storeId: string) => {
  return axios.get(
    OrderUrlConstants.FETCH_STEPPER_DATA.replace('{0}', storeId),
    HeaderConfig()
  );
};

export const loadStepData = (
  stepId: string,
  payload?: any,
  masterProductIds?: number[],
  bundleItemIds?: number[],
  selectedItemVariantId?: string | number,
  rxId?: number | null,
  rxOverrideTypeId?: number | null,
  IsPatientView: boolean = false,
  storeId: number | null = null,
  isSingleVisionBundle: boolean = false,
  isAgentView?: boolean
) => {
  let url = OrderUrlConstants.FETCH_LENS_STEP_DATA.replace('{0}', stepId);
  if (payload) {
    const payloadKeys = Object.keys(payload);
    if (payloadKeys.length > 0) {
      const queryString = payloadKeys
        .map(
          (key) =>
            `${encodeURIComponent(key)}=${encodeURIComponent(payload[key])}`
        )
        .join('&');

      url += `?${queryString}`;
    }
  }
  if (masterProductIds && masterProductIds.length > 0) {
    url += `&SelectedMasterProductIdsCsv=${masterProductIds.join(',')}`;
  }
  if (bundleItemIds && bundleItemIds.length > 0) {
    url += `&SelectedLensSelectionBundleItemIdsCsv=${bundleItemIds.join(',')}`;
  }
  if (selectedItemVariantId) {
    url += `&SelectedProductVariantIdsCsv=${selectedItemVariantId}`;
  }
  url += `&rxId=${rxId ?? null}`;
  url += `&rxOverrideTypeId=${rxOverrideTypeId ?? null}`;
  url += `&IsPatientView=${IsPatientView}`;
  url += `&SelectedStoreId=${storeId}`;
  //voTool mapping
  const vooToolData = getVooToolData(isSingleVisionBundle);
  url += `&LeftEyeProgressive=${vooToolData.LeftEyeProgressive}`;
  url += `&RightEyeProgressive=${vooToolData.RightEyeProgressive}`;
  url += `&LeftEyeBiFocal=${vooToolData.LeftEyeBiFocal}`;
  url += `&RightEyeBiFocal=${vooToolData.RightEyeBiFocal}`;
  url += `&RightPd=${vooToolData.RightPd}`;
  url += `&LeftPd=${vooToolData.LeftPd}`;
  //Pof mapping
  const pofVariantId = localStorage.getItem('POFFrameVariantId');
  if (pofVariantId) {
    url += `&POFFrameVariantId=${pofVariantId}`;
  } else {
    const pofFrameData = JSON.parse(
      localStorage.getItem('pofFrameData') || '{}'
    );
    if (pofFrameData && pofFrameData?.POFEyeSize) {
      url += `&POFEyeSize=${pofFrameData?.POFEyeSize}`;
      url += `&POFBridge=${pofFrameData?.POFBridge}`;
      url += `&POFTemple=${pofFrameData?.POFTemple}`;
      url += `&POFVerticalLensHeight=${pofFrameData?.POFVerticalLensHeight}`;
      url += `&POFFrameMountId=${pofFrameData?.POFFrameMountId}`;
    }
  }
  //validateRx
  const validateRx = sessionStorage.getItem('ValidateRx');
  url += `&ValidateRx=${validateRx ? false : true}`;
  //edit order params
  const editOrderData = JSON.parse(
    localStorage.getItem("editProductData") || "{}"
  );
  if (editOrderData && editOrderData?.orderId) {
    url += `&OrderId=${editOrderData?.orderId}`;
  }
  if(editOrderData && editOrderData?.cartId){
    url += `&CartId=${editOrderData?.cartId}`;
  }
  if(isAgentView){
    url += `&IsAgentView=${isAgentView}`;
  }
  return axios.get(url, HeaderConfig());
};

export const getAllAvailablePromotion = (
  payload: any,
  gReCaptchaToken?: string | null
) => {
  return axios.post(OrderUrlConstants.GET_ALL_AVAILABLE_PROMOTION, payload, {
    headers: {
      ...HeaderConfig().headers,
      RecaptchaToken: gReCaptchaToken,
    },
  });
};
