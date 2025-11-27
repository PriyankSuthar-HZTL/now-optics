import { getTenantDetails } from "@root/host/src/utils/tenant.utils";
import { ISpecial_Offer_Page } from "../specialOffersConstants";

const BASE_IMAGE_URL = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

const preview = () => ({
  image:
    BASE_IMAGE_URL +
    "transform/3f6a1f3d-4233-4363-b2f7-ed20008473a3/2155_Ultra-Digital-Campaign_OT_ENG",
  url: "/special-offers/annual-supply-bausch-lomb-ultra-monthly-contact-lenses/",
  alt: "Ultra Savings on Ultra Comfort",
  geoTargeted: false,
  spanish: {
    image:
      BASE_IMAGE_URL +
      "transform/1bb4d2de-8442-4fe8-bff2-e9d412a92d6f/2155_Ultra-Digital-Campaign_OT_SPA",
    alt: "Ultra Ahorros y Ultra Comodidad",
  },
});

const page: () => ISpecial_Offer_Page = () => ({
  image_mobile:
    BASE_IMAGE_URL +
    `transform/24d9176b-4750-4f9e-9410-ced91a3fd45b/2155_Ultra-Digital-Campaign_LP_Hero_M_ENG-SPA`,
  image_mobile_es:
    BASE_IMAGE_URL +
    `transform/24d9176b-4750-4f9e-9410-ced91a3fd45b/2155_Ultra-Digital-Campaign_LP_Hero_M_ENG-SPA`,
  image:
    BASE_IMAGE_URL +
    `transform/7c7043b6-b2fd-4c45-aebf-89a36445a451/2155_Ultra-Digital-Campaign_LP_Hero_D_ENG-SPA`,
  image_es:
    BASE_IMAGE_URL +
    `transform/7c7043b6-b2fd-4c45-aebf-89a36445a451/2155_Ultra-Digital-Campaign_LP_Hero_D_ENG-SPA`,
  alt: "Ultra Savings on Ultra Comfort",
  imageIsClickable: false,
  imageClickRoute: "",
  content: `<style>.special-offers-iris-cta-btn{background-color: transparent; cursor: pointer; width: 319px; height: 37px; border: 2px solid var(--tertiary-color); color: var(--tertiary-color); border-radius: 20px; text-align: center; font: normal normal 500 16px/21px Poppins; letter-spacing: 0.8px; text-transform: uppercase;} .special-offers-iris-cta-btn:hover{background-color: var(--tertiary-color); color: #ffffff;} .special-offers-iris-heading{font: normal normal 600 50px/46px Recoleta; letter-spacing: 0px; color: #4A4A4A; margin-bottom: 40px; margin-top: 7px;} .special-offers-iris-paragraph{text-align: left; font: normal normal normal 16px/24px Poppins; letter-spacing: 0px; color: #54565A;} @media screen and (max-width:600px){.special-offers-iris-heading{font: normal normal 600 38px/40px Recoleta; margin-bottom: 22px; margin-top: -12px;}.special-offers-iris-paragraph{text-align: center; font: normal normal normal 15px/24px Poppins; letter-spacing: 0.07px;}}</style><div style="max-width: 913px; margin:auto;"><h1 class="special-offers-iris-heading">Ultra Savings<br/>on Ultra Comfort</h1><picture><source media="(max-width: 600px)" srcset="${BASE_IMAGE_URL}transform/c84f0b47-43a3-4ff2-8bab-461cfd459d15/2155_Ultra-Digital-Campaign_LP_IMG_M_ENG"/><img src="${BASE_IMAGE_URL}transform/0199338b-2ca1-46f6-b65e-af224ece6548/2155_Ultra-Digital-Campaign_LP_IMG_D_ENG" alt="" width=1000 height=400 loading="lazy" style="border-radius: 22px; width:100%; height:auto;"/></picture><button style="margin-top: 48px; margin-bottom: 48px;" class="special-offers-iris-cta-btn" data-button-cta-book-eye-exam>BOOK EYE EXAM</button><p class="special-offers-iris-paragraph" style="margin: 0;">Experience all-day comfort with Bausch + Lomb ULTRA® Monthly Contact Lenses. You’ll enjoy a front-row view of lenses built to retain maximum levels of moisture.<br/><br/>Save up to $249 on an Annual Supply with a FREE Contact Lens Eye Exam*. And yes! That includes eyeglass prescription. Now, that’s a deal on comfort you won’t want to miss.</p><button style="margin-top: 48px;" class="special-offers-iris-cta-btn" data-button-cta-schedule-exam>FIND YOUR STORE</button></div>`,
  content_es: `<style>.special-offers-iris-cta-btn{background-color: transparent; cursor: pointer; width: 319px; height: 37px; border: 2px solid var(--tertiary-color); color: var(--tertiary-color); border-radius: 20px; text-align: center; font: normal normal 500 16px/21px Poppins; letter-spacing: 0.8px; text-transform: uppercase;} .special-offers-iris-cta-btn:hover{background-color: var(--tertiary-color); color: #ffffff;} .special-offers-iris-heading{font: normal normal 600 50px/46px Recoleta; letter-spacing: 0px; color: #4A4A4A; margin-bottom: 40px; margin-top: 7px;} .special-offers-iris-paragraph{text-align: left; font: normal normal normal 16px/24px Poppins; letter-spacing: 0px; color: #54565A;} @media screen and (max-width:600px){.special-offers-iris-heading{font: normal normal 600 38px/40px Recoleta; margin-bottom: 22px; margin-top: -12px;}.special-offers-iris-paragraph{text-align: center; font: normal normal normal 15px/24px Poppins; letter-spacing: 0.07px;}}</style><div style="max-width: 913px; margin:auto;"><h1 class="special-offers-iris-heading">Ultra Ahorros y<br/>Ultra Comodidad</h1><picture><source media="(max-width: 600px)" srcset="${BASE_IMAGE_URL}transform/87dc36b8-7898-4ce1-93a5-e1df85aad40a/2155_Ultra-Digital-Campaign_LP_IMG_M_SPA"/><img src="${BASE_IMAGE_URL}transform/7def6826-3a6f-4afe-9ea5-41afbb66c7ab/2155_Ultra-Digital-Campaign_LP_IMG_D_SPA" alt="" width=1000 height=400 loading="lazy" style="border-radius: 22px; width:100%; height:auto;"/></picture><button style="margin-top: 48px; margin-bottom: 48px;" class="special-offers-iris-cta-btn" data-button-cta-book-eye-exam>HAZ TU CITA</button><p class="special-offers-iris-paragraph" style="margin: 0;">Disfruta de comodidad durante todo el día con lentes de contacto Bausch + Lomb ULTRA® Monthly. Ideales para cualquier estilo de vida y cualquier ocasión, disfrutarás de una visión clara gracias a lentes diseñados para retener los máximos niveles de humedad.<br/><br/>Ahorra hasta $249 en un Suministro Anual + Examen de la Vista* GRATIS para lentes de contacto*. ¡Y sí! Eso incluye la prescripción de gafas. Es una oferta en comodidad que no querrás perderte.</p><button style="margin-top: 48px;" class="special-offers-iris-cta-btn" data-button-cta-schedule-exam>DESCUBRE TU TIENDA</button></div>`,
  disclaimer: `<p style="color: #54565A;"><strong>Annual Supply of Bausch + Lomb ULTRA® Monthly Contact Lenses:</strong> *Save $249 on an Annual Supply of Bausch + Lomb ULTRA® (after savings and contact lens eye exam savings of $109): Receive four boxes (6-pack box), one year supply, of Bausch + Lomb ULTRA® for $160 after $140 in instant savings. Cannot be combined with other offers, savings plans or insurance. Eye exams are provided by independent doctors of optometry or ophthalmology. ${
    getTenantDetails().name
  }® does not perform eye exams. Contact lenses are not for sale in Arkansas. Offer valid in-store only through 12/31/2025</p>`,
  disclaimer_es: `<p style="color: #54565A;"><strong>Suministro Anual de Lentes de Contacto ULTRA® Monthly de Bausch + Lomb:</strong> *Ahorra $249 en un suministro anual de Bausch + Lomb ULTRA® (después de descuentos y ahorros en el examen de la vista para lentes de contacto de $109): recibe cuatro cajas (caja de 6 unidades), suministro de un año, de Bausch + Lomb ULTRA® por $160 después de un descuento instantáneo de $140. No se puede combinar con otras ofertas, planes de ahorro o seguros médicos. Los exámenes de la vista son realizados por médicos independientes de optometría u oftalmología. ${
    getTenantDetails().name
  }® no realiza exámenes de la vista. Los lentes de contacto no están a la venta en Arkansas. Oferta válida solo en tienda hasta el 31 dic. 2025.</p>`,
  cta: "",
  cta_es: "",
  ctaRoute: "",
  meta: {
    title: "SPECIAL_OFFERS/ANNUAL-SUPPLY-BLUMCL-OFFER.META.TITLE",
    description: "SPECIAL_OFFERS/ANNUAL-SUPPLY-BLUMCL-OFFER.META.DESCRIPTION",
  },
});

export default { preview, page };
