import { VariantItem, ProductItem } from "@/types/catalog.type";
import { VTOImage } from "@/types/vto.types";
import { ImageUrlConstants } from "@root/host/src/constants/image.url.constants";

export const WOMAN_BACKGROUND_STEP_1: VTOImage = {
  src: ImageUrlConstants.VTO.WOMAN_BACKGROUND_STEP_1,
  dimensions: {
    width: 1043,
    height: 428,
  },
};
export const VTO_STEP_1_IMAGE: VTOImage = {
  src: ImageUrlConstants.VTO.VTO_STEP_1_IMAGE,
  dimensions: {
    width: 27,
    height: 26,
  },
};
export const VTO_STEP_2_IMAGE: VTOImage = {
  src: ImageUrlConstants.VTO.VTO_STEP_2_IMAGE,
  dimensions: {
    width: 27,
    height: 26,
  },
};
export const VTO_STEP_3_IMAGE: VTOImage = {
  src: ImageUrlConstants.VTO.VTO_STEP_3_IMAGE,
  dimensions: {
    width: 27,
    height: 26,
  },
};

export const VTO_FRAME_FACE: VTOImage = {
  src: ImageUrlConstants.VTO.VTO_FRAME_FACE,
  dimensions: {
    width: 313,
    height: 414,
  },
};

export const VTO_FACEBOOK_SHARE: VTOImage = {
  src: ImageUrlConstants.VTO.VTO_FACEBOOK_SHARE,
  dimensions: {
    width: 26,
    height: 26,
  },
};

export const VTO_INSTAGRAM_SHARE: VTOImage = {
  src: ImageUrlConstants.VTO.VTO_INSTAGRAM_SHARE,
  dimensions: {
    width: 26,
    height: 26,
  },
};

const VTO_PRODUCT_VARIANT_DEFAULT: VariantItem = {
  SellStartDate: "",
  bridge: 0,
  color: "",
  eye_size: 0,
  gender: [],
  id: "",
  images: [],
  material: "",
  modelnumber: "",
  ourPrice: 0,
  price: 0,
  shape: "",
  sku: "",
  title: "",
  vTitle: "",
  variantId: "",
  variantNumber: "",
  categoryPath:[],
  brand: []
};

export const VTO_PRODUCT_DEFAULT: ProductItem = {
  uniqueId: "",
  variants: [
    {
      ...VTO_PRODUCT_VARIANT_DEFAULT,
    },
  ],
};

export const INSTAGRAM_SHARE_CAPTION_COPY = "Check this cool glasses!";
