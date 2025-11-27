import { getTenantDetails } from "@root/host/src/utils/tenant.utils";
import { ISpecial_Offer_Page } from "../specialOffersConstants";

const BASE_IMAGE_URL = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

const preview = () => ({
  image:
    BASE_IMAGE_URL +
    "transform/97f9eb55-c94d-46fb-89e5-240dbd5cd4c9/2133_Q4_Progressives_OfferTile_ENG",
  url: "/special-offers/2-for-135-progressives/",
  alt: "See Every Distance With a Single Pair of Progressives for Less!",
  geoTargeted: false,
  spanish: {
    image:
      BASE_IMAGE_URL +
      "transform/c774504b-bbda-4aa7-917c-dcc5ca7336d6/2133_Q4_Progressives_OfferTile_SPA",
    alt: "Ver a Todas Distancias ¡Con un Solo Par de Lentes Progresivos por Menos Dinero!",
  },
});

const page: () => ISpecial_Offer_Page = () => ({
  image_mobile:
    BASE_IMAGE_URL +
    "transform/1e270a83-84f9-41f3-ad06-eb025a74abb4/2133_Q4_Progressives_LP_Hero_M_ENG",
  image:
    BASE_IMAGE_URL +
    "transform/fe035c2e-bb2f-4c73-ab00-143a6db8a2f4/2133_Q4_Progressives_LP_Hero_D_ENG",
  image_mobile_es:
    BASE_IMAGE_URL +
    "transform/a6d03a77-c9bc-491d-8c97-d366576efbf8/2133_Q4_Progressives_LP_Hero_M_SPA",
  image_es:
    BASE_IMAGE_URL +
    "transform/689fd4af-8424-4a34-8394-9ac02a8e1aaa/2133_Q4_Progressives_LP_Hero_D_SPA",
  imageIsClickable: false,
  imageClickRoute: "",
  alt: "See Every Distance With a Single Pair of Progressives for Less!",
  content: `<h1 style="font-family: 'Recoleta', sans-serif; font-size: 2rem;">See Every Distance</h1><h3 style="font-family: 'Recoleta', sans-serif;">With a Single Pair of Progressives for Less!</h3><p style="text-align: left;">Our digitally made progressives give you a wider field of vision, allowing you to see near, intermediate, and far away distances (with a free anti-glare lens upgrade) for less than anywhere else.</p>
  <style>
  .grid-special-offer{
    display: flex;
    justify-content: space-between;
    gap: 2rem;
  } 
  .grid-special-offer img{
    width: 40%;
    height: auto;
  }
  @media screen and (max-width: 768px) {
    .grid-special-offer{
      flex-direction: column;
    }
    .grid-special-offer img{
      width: 100%;
    }
  }
  </style>
  <div class="grid-special-offer">
  <img src="${BASE_IMAGE_URL}transform/8eb12ec1-39db-462f-b159-123accf1d01c/2133_Q4_Progressives_LP_Image1_ENG" loading="lazy" alt="" />
  <div>
  <p style="text-align: left; margin-top: 0px;"><strong>Benefits of Digital Free-Form Progressives</strong></p>
  <p style="text-align: left;">
  <strong>Sharper Clarity:</strong> With Digital Free-Forms, you’ll experience higher precision and improved focus in all visual zones.
  </p>
  <p style="text-align: left;">
  <strong>Personalized Fit:</strong> These lenses take into account your pupillary distance, frame shape, and facial features for greater accuracy.
  </p>
  <p style="text-align: left;">
  <strong>Less Peripheral Distortion:</strong> Minimized "swim" effect associated with traditional progressives.
  </p>
  <p style="text-align: left;">
  <strong>Good Posture = More Comfort:</strong> They accommodate the way your eyes naturally move.
  </p>
  <p style="text-align: left;">
  <strong>Looks That Match Your Lifestyle:</strong> Digital lenses are often thinner, flatter, and more stylish.
  </p>
  <p style="text-align: left;">
  <strong>Best Deal Around:</strong> Two Progressives for $135 + Free Eye Exam* + Free Anti-Glare!
  </p>
  </div>
  </div>
  <p style="text-align: left;">Want to know more about how our digital progressives stand out from the rest, read more in our <a href="/blog/digital-vs-standard-progressive-lenses/" style="text-decoration:underline;font-family:inherit;color:#007bff" target="_blank">latest blog</a>.</p>`,
  content_es: `<h1 style="font-family: 'Recoleta', sans-serif; font-size: 2rem;">Ver a Todas Distancias</h1><h3 style="font-family: 'Recoleta', sans-serif;">¡Con un Solo Par de Lentes Progresivos por Menos Dinero!</h3><p style="text-align: left;">Nuestros lentes progresivos hechos digitalmente ofrecen un campo de visión más amplio, lo que le permite ver de cerca, a distancias intermedias y lejanas (con un upgrade gratis a lentes antirreflejantes) por menos dinero que en cualquier otro sitio.</p>
  <style>
  .grid-special-offer{
    display: flex;
    justify-content: space-between;
    gap: 2rem;
  } 
  .grid-special-offer img{
    width: 40%;
    height: auto;
  }
  @media screen and (max-width: 768px) {
    .grid-special-offer{
      flex-direction: column;
    }
    .grid-special-offer img{
      width: 100%;
    }
  }
  </style>
  <div class="grid-special-offer">
  <img src="${BASE_IMAGE_URL}transform/5ae31cf9-0115-43be-924e-8c65f73a73ea/2133_Q4_Progressives_LP_Image1_SPA" loading="lazy" alt="" />
  <div>
  <p style="text-align: left; margin-top: 0px;"><strong>Beneficios de Nuestro Progresivos Digitales Free-Form</strong></p>
  <p style="text-align: left;"><strong>Mayor Claridad:</strong> con los lentes digitales Free-Form, disfrutarás de un mejor enfoque en todas las zonas visuales.</p>
  <p style="text-align: left;"><strong>Ajuste Personalizado:</strong> estos lentes tienen en cuenta la distancia pupilar, la forma de los marcos y los rasgos faciales para una mayor precisión.</p>
  <p style="text-align: left;"><strong>Menor Distorsión Periférica:</strong> se minimiza el efecto «nado» asociado a las lentes progresivas tradicionales.</p>
  <p style="text-align: left;"><strong>Buena Postura = Mayor Comodidad:</strong> se adaptan al movimiento natural de sus ojos.</p>
  <p style="text-align: left;"><strong>Un Aspecto que se Adapta a tu Estilo de Vida:</strong> los lentes digitales suelen ser más delgados, planos y elegantes.</p>
  <p style="text-align: left;"><strong>La Mejor Oferta del Mercado Ocular:</strong> Dos Pares de Progresivos por 135 $ + Examen de la Vista* Gratis + Lentes Antirreflejantes Gratis.</p>
  </div>
  </div>
  <p style="text-align: left;">Si deseas saber más sobre cómo nuestros progresivos digitales se diferencian a otros en el mercado, pasa a nuestro <a href="/blog/digital-vs-standard-progressive-lenses/" style="text-decoration:underline;font-family:inherit;color:#007bff" target="_blank">último blog</a>.</p>`,
  disclaimer: `<p>*Valid on blue tag frames with standard progressive and standard anti-glare plastic lenses. Cannot be combined with other offers, savings plans, or insurance. Additional services or upgrades may change price of offer. Customer will be charged for the cost of the eye exam and will receive a credit applied to customer’s retail purchase (up to the total purchase price) for the value of the eye exam. Eye exams are provided by independent doctors of optometry or ophthalmology. ${
    getTenantDetails().name
  }® does not perform eye exams. Offer valid in-store only.</p>`,
  disclaimer_es: `<p>*Válido en marcos de etiqueta azul con lentes progresivos de plástico antirreflejante estándar. No se puede combinar con otras ofertas, planes de ahorros, o seguros de la vista. Los servicios adicionales o las actualizaciones pueden cambiar el precio de la oferta. Se le cobrará al cliente el costo del examen de la vista y recibirá un crédito aplicado a su compra minorista (hasta el precio total de la compra) por el valor del examen de la vista. ${
    getTenantDetails().name
  }® no realiza exámenes de la vista. Los exámenes de la vista son proporcionados por médicos independientes de optometría u oftalmología. Oferta válida solo en tienda.</p>`,
  cta: "Book Eye Exam",
  cta_es: "Haz tu Cita",
  ctaRoute: "/schedule-exam/",
  meta: {
    title: "SPECIAL_OFFERS/2-FOR-135-PROGRESSIVES.META.TITLE",
    description: "SPECIAL_OFFERS/2-FOR-135-PROGRESSIVES.META.DESCRIPTION",
  },
  backgroundColor: "#ffffff",
});

export default { preview, page };
