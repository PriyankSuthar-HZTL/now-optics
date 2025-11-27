//INFO: To load specific filter page wise we need to use this object inside getStaticProps

import { ICatalogPage } from "../types/catalog.types";
import { getTenantDetails } from "@root/host/src/utils/tenant.utils";
import { ImageUrlConstants } from "./image.url.constants";

//INFO: This is used to preselect filters on page load
export const facetKeyMappingWithPathName = {
  CATALOG_EYEGLASSES: `p=categoryPath:"Glasses>Eyeglasses"&filter=vHasHisResImage:true`,
  CATALOG_MEN_EYEGLASSES: `p=categoryPath:"Glasses>Eyeglasses>Men"&filter=vHasHisResImage:true`,
  CATALOG_WOMEN_EYEGLASSES: `p=categoryPath:"Glasses>Eyeglasses>Women"&filter=vHasHisResImage:true`,
  CATALOG_YOUTH_EYEGLASSES: `p=categoryPath:"Glasses>Eyeglasses>Kids"&filter=vHasHisResImage:true`,
  CATALOG_SUNGLASSES: `p=categoryPath:"Glasses>Sunglasses"&filter=vHasHisResImage:true`,
  CATALOG_MEN_SUNGLASSES: `p=categoryPath:"Glasses>Sunglasses>Men"&filter=vHasHisResImage:true`,
  CATALOG_WOMEN_SUNGLASSES: `p=categoryPath:"Glasses>Sunglasses>Women"&filter=vHasHisResImage:true`,
  CATALOG_DAILY_CONTACTS: `p=categoryPath:"Contacts>Daily"`,
  CATALOG_MONTHLY_CONTACTS: `p=categoryPath:"Contacts>Monthly"`,
  CATALOG_BIWEEKLY_CONTACTS: `p=categoryPath:"Contacts>Biweekly"`,
  CATALOG_CONTACTS: `p=categoryPath:"Contacts"`,
  CATALOG_VISION_SUPPLEMENTS: `p=categoryPath:"EyeHealth>VisionSupplimnets"`,
  CATALOG_EYECARE_PRODUCTS: `p=categoryPath:"EyeHealth>EyeCareProducts"`,
  CATALOG_ALLEYEHEALTH_PRODUCTS: `p=categoryPath:"Easyreorder>Eyehealth>Alleyehealth"`,
  CATALOG_SAFETY_FRAMES: `p=categoryPath:"Glasses>Eyeglasses>SafetyFrame"&filter=vHasHisResImage:true`,
  CATALOG_COMPUTER_GLASSES: `p=categoryPath:"Glasses>Eyeglasses>ComputerGlasses"`,
  EYEGLASSES_UNDER_50: `p=categoryPath:"eyeglasses>glasses-under-50"&filter=vHasHisResImage:true`,
  EYEGLASSES_METAL_FRAMES: `p=categoryPath:"eyeglasses>metal-frames"&filter=vHasHisResImage:true`,
  EYEGLASSES_PLASTIC_FRAMES: `p=categoryPath:"eyeglasses>plastic-frames"&filter=vHasHisResImage:true`,
  EYEGLASSES_RIMLESS_FRAMES: `p=categoryPath:"eyeglasses>rimless-frames"&filter=vHasHisResImage:true`,
  EYEGLASSES_CAT_EYE_FRAMES: `p=categoryPath:"eyeglasses>cat-eye-frames"&filter=vHasHisResImage:true`,
  EYEGLASSES_ROUND_FRAMES: `p=categoryPath:"eyeglasses>round-frames"&filter=vHasHisResImage:true`,
  EYEGLASSES_OVAL_FRAMES: `p=categoryPath:"eyeglasses>oval-frames"&filter=vHasHisResImage:true`,
  EYEGLASSES_RECTANGLE_FRAMES: `p=categoryPath:"eyeglasses>rectangle-frames"&filter=vHasHisResImage:true`,
  EYEGLASSES_SQUARE_FRAMES: `p=categoryPath:"eyeglasses>square-frames"&filter=vHasHisResImage:true`,
  SUNGLASSES_UNDER_50: `p=categoryPath:"sunglasses>sunglasses-under-50"&filter=vHasHisResImage:true`,
  SUNGLASSES_METAL_FRAMES: `p=categoryPath:"sunglasses>metal-frames"&filter=vHasHisResImage:true`,
  SUNGLASSES_PLASTIC_FRAMES: `p=categoryPath:"sunglasses>plastic-frames"&filter=vHasHisResImage:true`,
  SUNGLASSES_CAT_EYE_FRAMES: `p=categoryPath:"sunglasses>cat-eye-frames"&filter=vHasHisResImage:true`,
  SUNGLASSES_ROUND_FRAMES: `p=categoryPath:"sunglasses>round-frames"&filter=vHasHisResImage:true`,
  SUNGLASSES_OVAL_FRAMES: `p=categoryPath:"sunglasses>oval-frames"&filter=vHasHisResImage:true`,
  SUNGLASSES_RECTANGLE_FRAMES: `p=categoryPath:"sunglasses>rectangle-frames"&filter=vHasHisResImage:true`,
  SUNGLASSES_SQUARE_FRAMES: `p=categoryPath:"sunglasses>square-frames"&filter=vHasHisResImage:true`,
  BEST_SELLER_GLASSES: `p=categoryPath:"best-seller-glasses"&filter=vHasHisResImage:true`,
  NEW_ARRIVAL_GLASSES: `p=categoryPath:"Glasses>Eyeglasses>Brand>Elite"&filter=vHasHisResImage:true`,
};

export const CatalogCategoryPathCheck = {
  ALL_FRAMES: "/catalog/all-frames",
  CATALOG_ALL_EYEGLASSES: "/catalog/eyeglasses",
  CATALOG_MEN: "men",
  CATALOG_WOMEN: "women",
  CATALOG_KIDS: "kids-eyeglasses",
  CATALOG_METAL: "metal",
  CATALOG_PLASTIC: "plastic",
  CATALOG_RIMLESS: "rimless",
  CATALOG_CAT_EYE: "cat-eye",
  CATALOG_ROUND: "round",
  CATALOG_OVAL: "oval",
  CATALOG_RECTANGLE: "rectangle",
  CATALOG_SQUARE: "square",
  CATALOG_ALL_SUNGLASSES: "/catalog/sunglasses",
  VISION_SUPPLEMENTS: "/catalog/vision-supplements",
  BEST_SELLER_GLASSES: "/best-seller-glasses",
  NEW_ARRIVAL_GLASSES: "/catalog/new-arrivals",
  EYEGLASSES_UNDER_50: "/catalog/eyeglasses-under-50",
  SUNGLASSES_UNDER_50: "/catalog/sunglasses-under-50",
  CATALOG_SAFETY_FRAMES: "/catalog/safety-frames",
  CATALOG_COMPUTER_GLASSES: "/catalog/computer-blue-light-filtering-glasses"
};

export const CATALOGS: () => Record<string, ICatalogPage> = () => ({
  "computer-blue-light-filtering-glasses": {
    meta: {
      title: "Computer Glasses & Blue Light Protection - Stanton Optical",
      description:
        "Protect your eyes from digital strain with our stylish computer glasses. Find the perfect non-prescription frames for eye strain relief at Stanton Optical.",
    },
    isFrame: "false",
    query: facetKeyMappingWithPathName.CATALOG_COMPUTER_GLASSES
  },
  "safety-frames": {
    meta: {
      title: "Prescription Safety Glasses - RX Eyewear for Work, Home & Sports",
      description: `Discover durable, prescription-ready safety glasses at ${
        getTenantDetails().name
      }. Ideal for work or home, our protective eyewear combines safety with style. Explore our collection today.`,
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.CATALOG_SAFETY_FRAMES,
  },
  "new-arrivals": {
    meta: {
      title: `Elite Signature Eyewear - ${getTenantDetails().name}`,
      description: `Shop the Elite Signature eyewear collection at ${
        getTenantDetails().name
      }. Discover luxury eyeglasses and sunglasses designed for superior style and comfort.`,
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.NEW_ARRIVAL_GLASSES,
  },
  "all-frames": {
    meta: {
      title: `Eyeglasses && Sunglasses with Prescription Online and In-store Near You - ${
        getTenantDetails().name
      }`,
      description:
        "Discover latest and trending eyeglasses for the whole family. Choose from over 1500 glasses frames for women, men and kids. Buy in-store or online today.",
    },
    isFrame: "false",
    query: facetKeyMappingWithPathName.CATALOG_EYEGLASSES,
  },
  eyeglasses: {
    meta: {
      title: `Prescription Eyeglasses Online & In-store Near You - ${
        getTenantDetails().name
      }`,
      description:
        "Discover latest and trending eyeglasses for the whole family. Choose from over 1000 glasses frames for women, men and kids. Buy in-store or online today.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.CATALOG_EYEGLASSES,
  },
  "best-seller-glasses": {
    meta: {
      title: `Best Seller Eyeglasses Frames Online & In-store - ${
        getTenantDetails().name
      }`,
      description:
        "Explore our best-selling eyeglass frames, featuring stylish designs loved by many. Find your perfect pair from our most popular selections today.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.BEST_SELLER_GLASSES,
  },
  "kids-eyeglasses": {
    meta: {
      title: `Kid's Prescription Eyeglasses Online & In-store Near You - ${
        getTenantDetails().name
      }`,
      description:
        "Pair your kid's prescription with durable, comfortable, and fun frames. Discover trending glasses for kids with Free Eye Exam. Buy in-store or online today.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.CATALOG_YOUTH_EYEGLASSES,
    banner: {
      desktopImage:
        ImageUrlConstants.CATALOG_PAGE_BANNER.YOUTH_EYEGLASSES_BANNER.DESKTOP,
      mobileImage:
        ImageUrlConstants.CATALOG_PAGE_BANNER.YOUTH_EYEGLASSES_BANNER.MOBILE,
      title: "Kids’ Glasses",
      description: "Trendy and fun frames designed for their comfort",
    },
  },
  "eyeglasses-under-50": {
    meta: {
      title: `Glasses Under $50 - ${getTenantDetails().name}`,
      description:
        "Stylish glasses don’t have to break the bank. Discover fashionable, quality frames under $50 and find your perfect pair today.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.EYEGLASSES_UNDER_50,
  },
  men: {
    meta: {
      title: `Men's Prescription Eyeglasses Near You In-store & Online - ${
        getTenantDetails().name
      }`,
      description:
        "Discover latest and trending prescription eyeglasses for men's. Upgrade your look and vision today. Get Free Eye Exam and Shipping. Buy men's glasses today.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.CATALOG_MEN_EYEGLASSES,
  },
  "mens-eyeglasses": {
    meta: {
      title: `Men's Prescription Eyeglasses Online & In-store Near You - ${
        getTenantDetails().name
      }`,
      description:
        "Discover latest and trending prescription eyeglasses for men's. Upgrade your look and vision today. Get Free Eye Exam and Shipping. Buy men's glasses today.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.CATALOG_MEN_EYEGLASSES,
    banner: {
      desktopImage:
        ImageUrlConstants.CATALOG_PAGE_BANNER.MEN_EYEGLASSES_BANNER.DESKTOP,
      mobileImage:
        ImageUrlConstants.CATALOG_PAGE_BANNER.MEN_EYEGLASSES_BANNER.MOBILE,
      title: "Men’s Glasses",
      description: "A wide selection of glasses for a bold new you",
    },
  },
  women: {
    meta: {
      title: `Women's Prescription Eyeglasses Near You In-store & Online - ${
        getTenantDetails().name
      }`,
      description:
        "Discover latest and popular women's eyeglasses frames at affordable prices and free shipping. Buy prescription eyeglasses for women's near you in-store or online.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.CATALOG_WOMEN_EYEGLASSES,
  },
  "womens-eyeglasses": {
    meta: {
      title: `Women's Prescription Eyeglasses Online & In-store Near You - ${
        getTenantDetails().name
      }`,
      description:
        "Discover latest and popular women's eyeglasses frames at affordable prices with free shipping. Buy prescription eyeglasses for women near you in-store or online.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.CATALOG_WOMEN_EYEGLASSES,
    banner: {
      desktopImage:
        ImageUrlConstants.CATALOG_PAGE_BANNER.WOMEN_EYEGLASSES_BANNER.DESKTOP,
      mobileImage:
        ImageUrlConstants.CATALOG_PAGE_BANNER.WOMEN_EYEGLASSES_BANNER.MOBILE,
      title: "Women’s Glasses",
      description: "Fashion-forward eyewear that’s clearly in-style",
    },
  },
  "eyeglasses-cat-eye-frames": {
    meta: {
      title: `Cat Eye Glasses Frames Online & In-store - ${
        getTenantDetails().name
      }`,
      description:
        "Cat-eye prescription glasses deliver a chic, vintage-inspired look, blending bold style with everyday comfort. Explore our collection to find your perfect pair.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.EYEGLASSES_CAT_EYE_FRAMES,
  },
  "eyeglasses-metal-frames": {
    meta: {
      title: `Metal Frame Glasses Online & In-store - ${
        getTenantDetails().name
      }`,
      description:
        "Metal frame glasses deliver a classic style, combining durability and lasting quality beyond what plastic frames can offer. Discover the perfect pair for you now.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.EYEGLASSES_METAL_FRAMES,
  },
  "eyeglasses-oval-frames": {
    meta: {
      title: `Oval Glasses Frames Online & In-store - ${
        getTenantDetails().name
      }`,
      description:
        "Oval glasses frames offer a timeless, versatile look, complementing a variety of face shapes. Browse our collection to find your perfect oval pair today.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.EYEGLASSES_OVAL_FRAMES,
  },
  "eyeglasses-plastic-frames": {
    meta: {
      title: `Plastic Glasses Frames Online & In-store - ${
        getTenantDetails().name
      }`,
      description:
        "Plastic glasses frames offer a stylish, lightweight look that blends comfort with versatility. Explore our collection to find the perfect pair for you.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.EYEGLASSES_PLASTIC_FRAMES,
  },
  "eyeglasses-rectangle-frames": {
    meta: {
      title: `Rectangle Frame Glasses Online & In-store - ${
        getTenantDetails().name
      }`,
      description:
        "Rectangle frame glasses offer a sharp, modern look that adds structure and sophistication. Explore our collection to find the perfect rectangular pair for you today",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.EYEGLASSES_RECTANGLE_FRAMES,
  },
  "eyeglasses-rimless-frames": {
    meta: {
      title: `Rimless Glasses Frames Online & In-store - ${
        getTenantDetails().name
      }`,
      description:
        "Rimless glasses frames provide a sleek, minimalist look, combining lightweight comfort with understated elegance. Browse our selection to find your ideal pair.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.EYEGLASSES_RIMLESS_FRAMES,
  },
  "eyeglasses-round-frames": {
    meta: {
      title: `Round Glasses Frames Online & In-store - ${
        getTenantDetails().name
      }`,
      description:
        "Round glasses frames deliver a timeless, vintage-inspired look that adds charm and character to your style. Browse our collection and find your ideal round frames today.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.EYEGLASSES_ROUND_FRAMES,
  },
  "eyeglasses-square-frames": {
    meta: {
      title: `Square Frame Glasses Online & In-store - ${
        getTenantDetails().name
      }`,
      description:
        "Square frame glasses offer a bold, modern look that adds definition and structure to your style. Browse our collection and find your perfect square frames today.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.EYEGLASSES_SQUARE_FRAMES,
  },
  sunglasses: {
    meta: {
      title: `Sunglasses Online & In-store Near You - ${
        getTenantDetails().name
      }`,
      description:
        "Discover stylish sunglasses with superior UV protection. Get the best of both worlds with prescription lenses and color tints. Buy sunglasses near you today.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.CATALOG_SUNGLASSES,
  },
  "womens-sunglasses": {
    meta: {
      title: `Women's Sunglasses Online & In-store Near You - ${
        getTenantDetails().name
      }`,
      description:
        "Protect your vision and stay in fashion with the latest women’s sunglasses. Discover our wide range of prescription sunglasses near you in-store & online.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.CATALOG_WOMEN_SUNGLASSES,
    banner: {
      desktopImage:
        ImageUrlConstants.CATALOG_PAGE_BANNER.WOMEN_SUNGLASSES_BANNER.DESKTOP,
      mobileImage:
        ImageUrlConstants.CATALOG_PAGE_BANNER.WOMEN_SUNGLASSES_BANNER.MOBILE,
      title: "Women’s Sunglasses",
      description: "A fresh batch of fun shades for every sunny event",
    },
  },
  "mens-sunglasses": {
    meta: {
      title: `Men's Sunglasses Online & In-store Near You - ${
        getTenantDetails().name
      }`,
      description:
        "Protect your vision and stay in fashion with the latest looks in men’s sunglasses. Discover our wide range of prescription sunglasses in popular designs.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.CATALOG_MEN_SUNGLASSES,
    banner: {
      desktopImage:
        ImageUrlConstants.CATALOG_PAGE_BANNER.MEN_SUNGLASSES_BANNER.DESKTOP,
      mobileImage:
        ImageUrlConstants.CATALOG_PAGE_BANNER.MEN_SUNGLASSES_BANNER.MOBILE,
      title: "Men’s Sunglasses",
      description: "Protective eyewear that makes a statement",
    },
  },
  "sunglasses-under-50": {
    meta: {
      title: `Sunglasses Under $50 - ${getTenantDetails().name}`,
      description:
        "Great style meets affordability with sunglasses under $50. Browse our selection of trendy, quality shades and find your ideal pair today.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.SUNGLASSES_UNDER_50,
  },
  "sunglasses-cat-eye-frames": {
    meta: {
      title: `Cat Eye Sunglasses Online & In-store - ${
        getTenantDetails().name
      }`,
      description:
        "Cat eye sunglasses deliver a chic, vintage-inspired look, adding elegance and playful sophistication to your style. Explore our collection and find your perfect pair today.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.SUNGLASSES_CAT_EYE_FRAMES,
  },
  "sunglasses-metal-frames": {
    meta: {
      title: `Metal Frame Sunglasses Online & In-store - ${
        getTenantDetails().name
      }`,
      description:
        "Metal frame sunglasses deliver a timeless, sleek look with lasting durability and style. Explore our collection and find your ideal pair today.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.SUNGLASSES_METAL_FRAMES,
  },
  "sunglasses-oval-frames": {
    meta: {
      title: `Oval Sunglasses Online & In-store - ${getTenantDetails().name}`,
      description:
        "Oval sunglasses offer a timeless, effortlessly chic style that complements any look. Explore our collection to find your perfect oval pair today.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.SUNGLASSES_OVAL_FRAMES,
  },
  "sunglasses-plastic-frames": {
    meta: {
      title: `Plastic Frame Sunglasses Online & In-store - ${
        getTenantDetails().name
      }`,
      description:
        "Plastic frame sunglasses offer a lightweight, versatile style that's perfect for everyday wear. Browse our collection and find your ideal pair today.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.SUNGLASSES_PLASTIC_FRAMES,
  },
  "sunglasses-rectangle-frames": {
    meta: {
      title: `Rectangle Sunglasses Online & In-store - ${
        getTenantDetails().name
      }`,
      description:
        "Rectangle sunglasses offer a sleek, contemporary look, combining sharp lines with versatile style. Explore our collection and find your perfect rectangular pair today.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.SUNGLASSES_RECTANGLE_FRAMES,
  },
  "sunglasses-round-frames": {
    meta: {
      title: `Round Sunglasses Online & In-store - ${getTenantDetails().name}`,
      description:
        "Round sunglasses deliver a classic, retro-inspired look, effortlessly blending timeless charm with modern style. Browse our selection and find your perfect round pair today.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.SUNGLASSES_ROUND_FRAMES,
  },
  "sunglasses-square-frames": {
    meta: {
      title: `Square Sunglasses Online & In-store - ${getTenantDetails().name}`,
      description:
        "Square sunglasses provide a bold, modern look, combining sharp angles with standout style. Explore our collection and discover your perfect square frames today.",
    },
    isFrame: "true",
    query: facetKeyMappingWithPathName.SUNGLASSES_SQUARE_FRAMES,
  },
  contacts: {
    meta: {
      title: `Contact Lenses Online & In-store Near You - ${
        getTenantDetails().name
      }`,
      description:
        "We offer a wide range of contact lenses with different replacement range, frequent or disposable. Shop contacts online or in-store near you today.",
    },
    isFrame: "false",
    query: facetKeyMappingWithPathName.CATALOG_CONTACTS,
    banner: {
      desktopImage:
        ImageUrlConstants.CATALOG_PAGE_BANNER.CONTACTS_BANNER.DESKTOP_ENG,
      mobileImage:
        ImageUrlConstants.CATALOG_PAGE_BANNER.CONTACTS_BANNER.MOBILE_ENG,
      title:
        "20% Off <br class='mobile-br' />Annual Supply <br />+ Free Shipping",
      description: "Save on ALL Contact Lens Brands",
    },
  },
  "bi-weekly-contacts": {
    meta: {
      title: `Bi-Weekly Disposable Contact Lenses Near You - ${
        getTenantDetails().name
      }`,
      description: `Buy bestselling bi-weekly disposable contact lenses at ${
        getTenantDetails().name
      }. Look at our extensive catalog of the top leading brands at attractive prices. Shop now!`,
    },
    isFrame: "false",
    query: facetKeyMappingWithPathName.CATALOG_BIWEEKLY_CONTACTS,
    banner: {
      desktopImage:
        ImageUrlConstants.CATALOG_PAGE_BANNER.CONTACTS_BANNER.DESKTOP_ENG,
      mobileImage:
        ImageUrlConstants.CATALOG_PAGE_BANNER.CONTACTS_BANNER.MOBILE_ENG,
      title:
        "20% Off <br class='mobile-br' />Annual Supply <br />+ Free Shipping",
      description: "Save on ALL Contact Lens Brands",
    },
  },
  "daily-contacts": {
    meta: {
      title: `Daily Disposable Contact Lenses Near You - ${
        getTenantDetails().name
      }`,
      description: `Buy bestselling daily disposable contact lenses at ${
        getTenantDetails().name
      } in-store or online. Look at our extensive catalog of top leading brands at attractive prices.`,
    },
    isFrame: "false",
    query: facetKeyMappingWithPathName.CATALOG_DAILY_CONTACTS,
    banner: {
      desktopImage:
        ImageUrlConstants.CATALOG_PAGE_BANNER.CONTACTS_BANNER.DESKTOP_ENG,
      mobileImage:
        ImageUrlConstants.CATALOG_PAGE_BANNER.CONTACTS_BANNER.MOBILE_ENG,
      title:
        "20% Off <br class='mobile-br' />Annual Supply <br />+ Free Shipping",
      description: "Save on ALL Contact Lens Brands",
    },
  },
  "monthly-contacts": {
    meta: {
      title: `Monthly Contact Lenses Online & In-store Near You - ${
        getTenantDetails().name
      }`,
      description: `Discover bestselling monthly contact lenses at ${
        getTenantDetails().name
      }. Look at our extensive contacts catalog of the leading brands at attractive prices. Buy now.`,
    },
    isFrame: "false",
    query: facetKeyMappingWithPathName.CATALOG_MONTHLY_CONTACTS,
    banner: {
      desktopImage:
        ImageUrlConstants.CATALOG_PAGE_BANNER.CONTACTS_BANNER.DESKTOP_ENG,
      mobileImage:
        ImageUrlConstants.CATALOG_PAGE_BANNER.CONTACTS_BANNER.MOBILE_ENG,
      title:
        "20% Off <br class='mobile-br' />Annual Supply <br />+ Free Shipping",
      description: "Save on ALL Contact Lens Brands",
    },
  },
  "eye-care-products": {
    meta: {
      title: `Eye Care Products - ${getTenantDetails().name}`,
      description:
        "Enhance your vision with our premium eye care products. Discover the best eye care supplements now! See clearer, live better. Shop online or in-store today!",
    },
    isFrame: "false",
    query: facetKeyMappingWithPathName.CATALOG_EYECARE_PRODUCTS,
  },
  "all-eye-health-products": {
    meta: {
      title: `Enhance Eye Comfort & Vision Health - ${getTenantDetails().name}`,
      description: `Explore ${
        getTenantDetails().name
      }'s selection of premium eye health products and vision supplements to enhance your eye comfort and support clearer vision. Shop today!`,
    },
    isFrame: "false",
    query: facetKeyMappingWithPathName.CATALOG_ALLEYEHEALTH_PRODUCTS,
  },
  "vision-supplements": {
    meta: {
      title: `Vision Supplements - Eye Health Products - ${
        getTenantDetails().name
      }`,
      description:
        "Enhance your vision with our premium vision supplement products. Discover the best vision supplements now! See clearer, live better. Shop online or in-store today!",
    },
    isFrame: "false",
    query: facetKeyMappingWithPathName.CATALOG_VISION_SUPPLEMENTS,
  },
});
