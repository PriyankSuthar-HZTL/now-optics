import { getTenantDetails } from "@root/host/src/utils/tenant.utils";

export const LocationSEO = () => ({
  SO: {
    title: `Eyeglasses, Contacts & Eye Exams Near You in [CITY], [STATE] - ${
      getTenantDetails().name
    }`,
    description: `${
      getTenantDetails().name
    } offers 1,000+ frames in [CITY], [STATE]. Get 2 Pairs of Eyeglasses with Anti-glare Lenses for $79, plus a FREE Eye Exam.`,
  },
});

export const FrameSEO = () => ({
  title: `[BRAND] [GENDER]'s [COLOR] [SHAPE] [FRAME_DETAIL] Online & In-store - ${
    getTenantDetails().name
  }`,
});

export const LanceSEO = () => ({
  title: `[NAME] Contact Lenses Online & In-store - ${getTenantDetails().name}`,
  description: `${
    getTenantDetails().name
  } offers [NAME] Contact Lenses contact lenses at affordable prices ✅ Shop in-store or online now!`,
});

export const OtcSEO = () => ({
  title: `[NAME] - ${getTenantDetails().name}`,
  description: `${
    getTenantDetails().name
  } offers [NAME] Contact Lenses contact lenses at affordable prices ✅ Shop in-store or online now!`,
});
