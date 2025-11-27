import {
  getTenantDetails,
  trimTenantnameLastWord,
} from "@root/host/src/utils/tenant.utils";
import { ISpecial_Offer_Page } from "../specialOffersConstants";

const BASE_IMAGE_URL = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

const preview = () => ({
  image:
    BASE_IMAGE_URL +
    "transform/4a687e26-fd2d-4da8-a578-007b1c46be1e/2133_Q4_2for79_OfferTile_ENG",
  url: "/special-offers/2-for-79-same-day/",
  alt: "Two for $79 + Free Eye Exam + Free Anti-Glare",
  geoTargeted: false,
  spanish: {
    image:
      BASE_IMAGE_URL +
      "transform/c0d3daab-c34a-4550-bf4a-b0a40f3e5430/2133_Q4_2for79_OfferTile_SPA",
    alt: "Dos por $79 + Examen de la Vista Gratis + Lentes Antirreflejantes Gratis",
  },
});

const page: () => ISpecial_Offer_Page = () => ({
  image_mobile:
    BASE_IMAGE_URL +
    "transform/52465d85-9eca-4451-932c-35291febaae1/2133_Q4_2for79_LP_Hero_M",
  image_mobile_es:
    BASE_IMAGE_URL +
    "transform/52465d85-9eca-4451-932c-35291febaae1/2133_Q4_2for79_LP_Hero_M",
  image:
    BASE_IMAGE_URL +
    "transform/d520757e-1495-4335-beb0-5a0ceed36071/2133_Q4_2for79_LP_Hero_D",
  image_es:
    BASE_IMAGE_URL +
    "transform/d520757e-1495-4335-beb0-5a0ceed36071/2133_Q4_2for79_LP_Hero_D",
  alt: "2 Pair of Glasses + Free Eye Exam + antiglare/UV lens upgrade + same-day service $79",
  imageIsClickable: false,
  imageClickRoute: "",
  content: `<h1 style="font-family: 'Recoleta', sans-serif; font-size: 2rem;">Prices Rising this Fall?<br/>Not at ${trimTenantnameLastWord(
    getTenantDetails()?.name ?? ""
  )}</h1><p style="margin: 1rem auto;">Simply see why we’re truly the BEST!</p>
  <style>
    .grid-special-offer{
      display:flex;
      gap:1rem;
      justify-content:center;
      font-size:14px;
      max-width:750px;
      margin:auto;
      margin-top:2rem;
      margin-bottom:3rem;
    }
    .grid-special-offer .child{
      width:calc(50% - 1rem);
      border-radius: 15px;
      box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.2);
      padding:2rem;
    }
    @media screen and (max-width: 768px) {
      .grid-special-offer{
        gap:0.5rem;
        font-size:13px;
      }
      .grid-special-offer .child{
        width:calc(50% - 0.5rem);
        padding: 1.5rem 0.5rem;
      }
    }
    @media screen and (max-width: 480px) {
      .grid-special-offer .child{
        padding: 1rem 0.5rem;
      }
      .grid-special-offer .child .p{
        min-height: 66px;
      }
    }
  </style>
  <div class="grid-special-offer">
    <div class="child">
      <p style="margin-top:0;"><strong style="text-transform:uppercase;">${
        getTenantDetails().name
      }</strong></p>
      <p style="margin:auto;">
      <img width="30" height="30" src="${BASE_IMAGE_URL}transform/d94a8dc7-2b8b-4d6b-ae49-217f2e74eafa/2133_Q4_2for79_LP_Icon1" loading="lazy" alt="" />
      </p>
      <p style="border-bottom: 1.5px solid #b0b0b0; padding:1rem 0; margin:auto;">Still two for $79</p>
      <p class="p" style="border-bottom: 1.5px solid #b0b0b0; padding:1rem 0; margin:auto;">Same-day eye exams*</p>
      <p style="border-bottom: 1.5px solid #b0b0b0; padding:1rem 0; margin:auto;">Walk-ins welcome</p>
      <p class="p" style="border-bottom: 1.5px solid #b0b0b0; padding:1rem 0; margin:auto;">Same-day single-vision glasses</p>
      <p style="border-bottom: 1.5px solid #b0b0b0; padding:1rem 0; margin:auto;">Free Anti-Glare</p>
      <p class="p" style="padding-top:1rem; margin:auto; margin-bottom:0;">Free eye exam with any eyeglass purchase</p>
    </div>
    <div class="child">
      <p style="margin-top:0;"><strong style="text-transform:uppercase;">Other Eye Guys</strong></p>
      <p style="margin:auto;">
      <img width="30" height="30" src="${BASE_IMAGE_URL}transform/40adb399-f275-4eaa-8d12-fb7ad4563524/2133_Q4_2for79_LP_Icon2" loading="lazy" alt="" />
      </p>
      <p style="border-bottom: 1.5px solid #b0b0b0; padding:1rem 0; margin:auto;">Rising prices</p>
      <p class="p" style="border-bottom: 1.5px solid #b0b0b0; padding:1rem 0; margin:auto;">Wait 2+ weeks for appointment</p>
      <p style="border-bottom: 1.5px solid #b0b0b0; padding:1rem 0; margin:auto;">That’s a gamble</p>
      <p class="p" style="border-bottom: 1.5px solid #b0b0b0; padding:1rem 0; margin:auto;">Highly unlikely</p>
      <p style="border-bottom: 1.5px solid #b0b0b0; padding:1rem 0; margin:auto;">Not at these prices</p>
      <p class="p" style="padding-top:1rem; margin:auto; margin-bottom:0;">Free WHAT?!</p>
    </div>
  </div>
  <h3 style="font-family: 'Recoleta', sans-serif;">Where can you get the best deal on glasses?</h3><p>Find your nearest ${
    getTenantDetails().name
  } store today.</p>`,
  content_es: `<h1 style="font-family: 'Recoleta', sans-serif; font-size: 2rem;">¿Los Precios Siguen Aumentando Este Otoño?<br/>No en ${trimTenantnameLastWord(
    getTenantDetails()?.name ?? ""
  )}.</h1><p style="margin: 1rem auto;">¡Descubre por qué verdaderamente somos los MEJORES!</p>
  <style>
    .grid-special-offer{
      display:flex;
      gap:1rem;
      justify-content:center;
      font-size:14px;
      max-width:750px;
      margin:auto;
      margin-top:2rem;
      margin-bottom:3rem;
    }
    .grid-special-offer .child{
      width:calc(50% - 1rem);
      border-radius: 15px;
      box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.2);
      padding:2rem;
    }
    @media screen and (max-width: 768px) {
      .grid-special-offer{
        gap:0.5rem;
        font-size:13px;
      }
      .grid-special-offer .child{
        width:calc(50% - 0.5rem);
        padding: 1.5rem 0.5rem;
      }
    }
    @media screen and (max-width: 630px) {
      .grid-special-offer .child{
        padding: 1rem 0.5rem;
      }
      .grid-special-offer .child .p{
        min-height: 66px;
      }
    }
    @media screen and (max-width: 460px) {
      .grid-special-offer .child .p{
        min-height: 82px;
      }
    }
  </style>
  <div class="grid-special-offer">
    <div class="child">
      <p style="margin-top:0;"><strong style="text-transform:uppercase;">${
        getTenantDetails().name
      }</strong></p>
      <p style="margin:auto;">
      <img width="30" height="30" src="${BASE_IMAGE_URL}transform/d94a8dc7-2b8b-4d6b-ae49-217f2e74eafa/2133_Q4_2for79_LP_Icon1" loading="lazy" alt="" />
      </p>
      <p class="p" style="border-bottom: 1.5px solid #b0b0b0; padding:1rem 0; margin:auto;">Seguimos vendiendo 2 pares por $79</p>
      <p class="p" style="border-bottom: 1.5px solid #b0b0b0; padding:1rem 0; margin:auto;">Exámenes de la vista* el mismo día</p>
      <p style="border-bottom: 1.5px solid #b0b0b0; padding:1rem 0; margin:auto;">Visitas sin cita previa</p>
      <p class="p" style="border-bottom: 1.5px solid #b0b0b0; padding:1rem 0; margin:auto;">Hacemos gafas monofocales el mismo día</p>
      <p class="p" style="border-bottom: 1.5px solid #b0b0b0; padding:1rem 0; margin:auto;">Lentes antirreflejos gratis</p>
      <p class="p" style="padding-top:1rem; margin:auto; margin-bottom:0;">Examen de la vista gratis con cualquier compra de gafas</p>
    </div>
    <div class="child">
      <p style="margin-top:0;"><strong style="text-transform:uppercase;">Otras Ópticas</strong></p>
      <p style="margin:auto;">
      <img width="30" height="30" src="${BASE_IMAGE_URL}transform/40adb399-f275-4eaa-8d12-fb7ad4563524/2133_Q4_2for79_LP_Icon2" loading="lazy" alt="" />
      </p>
      <p class="p" style="border-bottom: 1.5px solid #b0b0b0; padding:1rem 0; margin:auto;">Subiendo los precios</p>
      <p class="p" style="border-bottom: 1.5px solid #b0b0b0; padding:1rem 0; margin:auto;">Esperas 2+ Semanas por una cita</p>
      <p style="border-bottom: 1.5px solid #b0b0b0; padding:1rem 0; margin:auto;">No te arriesgues</p>
      <p class="p" style="border-bottom: 1.5px solid #b0b0b0; padding:1rem 0; margin:auto;">Improbable</p>
      <p class="p" style="border-bottom: 1.5px solid #b0b0b0; padding:1rem 0; margin:auto;">A estos precios, nunca</p>
      <p class="p" style="padding-top:1rem; margin:auto; margin-bottom:0;">¡¿Que QUE gratis?!</p>
    </div>
  </div>
  <h3 style="font-family: 'Recoleta', sans-serif;">¿Dónde puedes conseguir la mejor oferta en gafas?</h3><p>Encuentra hoy mismo tu tienda ${
    getTenantDetails().name
  } más cercana.</p>`,
  disclaimer: `Two for $79 + Free Eye Exam + Free Anti-Glare: *Valid on blue tag frames with single-vision plastic lenses and standard anti-glare.Cannot be combined with other offers, savings plans, or insurance. Additional services or upgrades may change price of offer. Same-Day Service/Same-Day Eye Exams: *Same-day service is only available for single-vision eyeglasses, certain prescription or product exclusions may apply. Customer will be charged for the cost of the eye exam and will receive a credit applied to customer’s retail purchase (up to the total purchase price) for the value of the eye exam. Eye exams are provided by independent doctors of optometry or ophthalmology. ${
    getTenantDetails().name
  }® does not perform eye exams. Offer valid in-store only.`,
  disclaimer_es: `Dos por $79 + Examen de la Vista Gratis + Lentes Antirreflejantes Gratis: *Válido en marcos de etiqueta azul con lentes plásticos monofocales y lentes antirreflejantes estándar. No se puede combinar con otras ofertas, planes de ahorros, o seguros de la vista. Los servicios adicionales o los upgrades pueden cambiar el precio de la oferta. Servicio el Mismo Dia/Exámenes de la Vista el Mismo Dia: *El servicio para el mismo día sólo está disponible para gafas monofocales; es posible que se apliquen ciertas exclusiones de prescripciones o productos. Los pedidos estarán disponibles para el servicio el mismo día si se realizan antes de las 5 p.m. hora del este, de lunes a sábado. Los exámenes de la vista son provistos por médicos independientes de optometría u oftalmología. Ofertas válidas solo en las tiendas.`,
  cta: "Find a Store",
  cta_es: "Buscar Tienda",
  ctaRoute: "/schedule-exam/",
  meta: {
    title: "SPECIAL_OFFERS/2-FOR-79-SAME-DAY.META.TITLE",
    description: "SPECIAL_OFFERS/2-FOR-79-SAME-DAY.META.DESCRIPTION",
  },
});

export default { preview, page };
