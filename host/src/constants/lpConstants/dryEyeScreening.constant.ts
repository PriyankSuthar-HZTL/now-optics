import { getTenantDetails, trimTenantnameLastWord } from "@/utils/tenant.utils";

export interface LPContentArray {
  type: "html" | "button";
  value: string;
  anchorLink?: string;
  applyContainer?: boolean;
  /**
   * Used if `type` is `button` and to apply specific kind of button.
   * It may be comma seperated constant string.
   */
  scope?: string;
}

const BASE_IMAGE_URL = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

const starSVG = `<svg width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path fill="#F5880D" d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z"/></svg>`;

const page = (lang: string): LPContentArray[] => {
  return [
    {
      type: "html",
      value: `
        <style>
          .iris-lp-img {
            display: block;
            width: 100%;
            height: auto;
            object-fit: cover;
          }
        </style>
        <picture>
          <source media="(min-width: 768px)" srcset="${BASE_IMAGE_URL}transform/e0ecb06e-2095-4936-9a0e-5ec25167a84c/2068_DryEyeLandingPage_LP_Hero_D" />
          <img alt="" class="iris-lp-img" src="${BASE_IMAGE_URL}transform/ccf09c19-62ec-43a6-a1c7-c0b08f3c5830/2068_DryEyeLandingPage_LP_Hero_M" />
        </picture>
      `,
    },
    {
      type: "html",
      value: `
        <h1 style="text-align: center;">
          ${
            lang === "en"
              ? `Relief for Dry Eye Starts Here`
              : `El Alivio Para el Ojo Seco Comienza Aquí`
          }
        </h1>
        <p style="text-align: center;">
          ${
            lang === "en"
              ? `Did you know that over 16 million Americans suffer from <a target="_blank" href="/blog/dry-eye-awareness-month/">dry eye symptoms</a>? Caring for your eyes begins with a Free Dry Eye Screening at ${
                  getTenantDetails().name
                }. Our expert care helps detect and treat symptoms early, ensuring better eye health and comfort.`
              : `¿Sabías que más de 16 millones de estadounidenses padecen síntomas de <a target="_blank" href="/blog/dry-eye-awareness-month/">ojo seco</a>? El cuidado de tus ojos comienza con una Evaluación Gratis de Ojo Seco en ${
                  getTenantDetails().name
                }. Nuestra atención especializada ayuda a detectar y tratar los síntomas, lo que garantiza una mejor salud ocular y comodidad.`
          }
        </p>
      `,
      applyContainer: true,
    },
    {
      type: "button",
      value: lang === "en" ? "Book Free Screening" : "Haz tu Cita Gratis",
      anchorLink: "/book-eye-exam/",
      applyContainer: true,
      scope: "DRY_EYE_BOOK_EYE_EXAM",
    },
    {
      type: "html",
      value:
        lang === "en"
          ? `<p><strong>What Is Dry Eye?</strong><br/>Dry eye occurs when your eyes don’t make enough tears or when tears evaporate too quickly, leading to irritation, blurry vision, and discomfort. Tears are vital for clear vision and healthy eyes.</p>`
          : `<p><strong>¿Qué es Ojo Seco?</strong><br/>La sequedad ocular sucede cuando los ojos no producen suficientes lágrimas o cuando estas se evaporan demasiado rápido, lo que provoca irritación, visión borrosa y molestias. Las lágrimas son fundamentales para una visión clara y unos ojos sanos.</p>`,
      applyContainer: true,
    },
    {
      type: "html",
      value: `
        <style>
          .iris-dry-eye-screening-grid {
            display: flex;
            gap: 2rem;
          }
          .iris-dry-eye-screening-grid div {
            width: calc(50% - 2rem);
          }
          .iris-dry-eye-screening-grid .img {
            display: block;
            width: calc(50% - 2rem);
            height: auto;
            object-fit: cover;
          }
          .iris-dry-eye-screening-grid .img img {
            width: 100%;
            height: 580px;
            object-fit: cover;
          }
          @media screen and (max-width: 940px) {
            .iris-dry-eye-screening-grid {
              flex-direction: column-reverse;
              gap: 1rem;
            }
            .iris-dry-eye-screening-grid div {
              width: 100%;
            }
            .iris-dry-eye-screening-grid div p:nth-child(1) {
              margin-top: -1rem !important;
            }
            .iris-dry-eye-screening-grid .img {
              width: 100%;
            }
            .iris-dry-eye-screening-grid .img img {
              height: auto;
            }
          }
        </style>
        <section class="iris-dry-eye-screening-grid">
          <picture class="img">
            <source media="(min-width: 940px)" srcset="${BASE_IMAGE_URL}transform/b4907b10-c42f-4ca7-abfa-44fe73842758/2068_DryEyeLandingPage_LP_IMG_D" />
            <img
              alt=""
              src="${BASE_IMAGE_URL}transform/93958a80-0eae-4502-b71c-b705bacf3855/2068_DryEyeLandingPage_LP_IMG_M"
            />
          </picture>
          <div>
            ${
              lang === "en"
                ? `
                  <p style="margin: 0; margin-bottom: 1rem;">
                    <strong>At Risk</strong><br/>
                    What can cause or worsen dry eye symptoms?<br/>
                    • Spend hours on screens<br/>
                    • Are over 40<br/>
                    • Live in dry or windy areas<br/>
                    • Use medications like antihistamines<br/>
                    • Frequently wear contact lenses<br/>
                  </p>
                  <p style="margin: 1rem 0;">
                    <strong>Common Symptoms</strong><br/>
                    What are the signs for dry eyes?<br/>
                    • Red, irritated eyes<br/>
                    • Burning or stinging sensations<br/>
                    • Blurry vision<br/>
                    • Sensitivity to light<br/>
                    • Watery eyes (a reaction to dryness)<br/>
                  </p>
                  <p style="margin: 1rem 0;">Even if symptoms aren’t present, early detection is key to preventing long-term discomfort or damage.</p>
                  <p style="margin: 1rem 0;">
                    <strong>Personalized Treatment</strong><br/>
                    What solutions does ${trimTenantnameLastWord(
                      getTenantDetails().name
                    )} offer for dry eyes?<br/>
                    • Dry Eye Evaluation<br/>
                    • <a href="/product/30065143105-systane-ultra-artificial-tears/" target="_blank">Artificial tears</a> for fast relief<br/>
                    • <a href="/product/41533341604-moist-heat-eye-compress/" target="_blank">Heat masks</a> to improve lubrication<br/>
                    • MiboFlo therapy to support tear production<br/>
                  </p>
                `
                : `
                  <p style="margin: 0; margin-bottom: 1rem;">
                    <strong>Estás a Riesgo</strong><br/>
                    ¿Qué puede causar o empeorar los síntomas del ojo seco?<br/>
                    • Pasar muchas horas frente a pantallas<br/>
                    • Tener más de 40 años<br/>
                    • Vivir en zonas secas o con mucho viento<br/>
                    • Usar medicamentos como antihistamínicos<br/>
                    • Usar lentes de contacto con frecuencia<br/>
                  </p>
                  <p style="margin: 1rem 0;">
                    <strong>Síntomas Comunes</strong><br/>
                    ¿Cuáles son los signos de la sequedad ocular?<br/>
                    • Ojos rojos e irritados<br/>
                    • Sensación de ardor<br/>
                    • Visión borrosa<br/>
                    • Sensibilidad a la luz<br/>
                    • Ojos llorosos (una reacción a la sequedad)<br/>
                  </p>
                  <p style="margin: 1rem 0;">Aunque no haya síntomas, la detección temprana es clave para prevenir molestias o daños a largo plazo.</p>
                  <p style="margin: 1rem 0;">
                    <strong>Tratamiento Personalizado</strong><br/>
                    ¿Qué soluciones ofrece ${trimTenantnameLastWord(
                      getTenantDetails().name
                    )} para los ojos secos?<br/>
                    • Evaluación del ojo seco<br/>
                    • <a href="/product/30065143105-systane-ultra-artificial-tears/" target="_blank">Lágrimas artificiales</a> para un alivio rápido<br/>
                    • <a href="/product/41533341604-moist-heat-eye-compress/" target="_blank">Máscaras termales</a> para mejorar la lubricación<br/>
                    • Terapia MiboFlo para favorecer la producción de lágrimas<br/>
                  </p>
                `
            }
          </div>
        </section>
      `,
      applyContainer: true,
    },
    {
      type: "html",
      value: `
          <style>
            .iris-dry-eye-screening-grid-2 {
              display: flex;
              gap: 2rem;
              justify-content: center;
              align-items: center;
            }
            .iris-dry-eye-screening-grid-2 .child1 {
              width: 265px;
            }
            .iris-dry-eye-screening-grid-2 .child1 h2{
              font-weight: 500;
              font-size: 30px;
              line-height: 33px;
            }
            .iris-dry-eye-screening-grid-2 .child1 h3{
              font-weight: normal;
              font-size: 22px;
              line-height: 30px;
            }
            .iris-dry-eye-screening-grid-2 .child2 {
              width: 60%;
            }
            @media screen and (max-width: 768px) {
              .iris-dry-eye-screening-grid-2 {
                flex-direction: column;
                gap: 1rem;
              }
              .iris-dry-eye-screening-grid-2 .child1, .iris-dry-eye-screening-grid-2 .child2 {
                width: 100%;
              }
              .iris-dry-eye-screening-grid-2 .child1 h2{
                font-size: 22px;
                line-height: 24px;
              }
              .iris-dry-eye-screening-grid-2 .child1 h3{
                font-size: 16px;
                line-height: 22px;
              }
            }
          </style>
          <div data-apply-shadow class="iris-dry-eye-screening-grid-2">
            <div class="child1">
              ${
                lang === "en"
                  ? `
                    <h3 style="margin-top:1rem;">Mibo Thermoflo</h3>
                    <h2 style="margin-top:0.5rem;">95% Customer Satisfaction</h2>
                    <p style="margin-top:1rem;">
                      ${starSVG}
                      ${starSVG}
                      ${starSVG}
                      ${starSVG}
                      ${starSVG}
                    </p>
                  `
                  : `
                    <h3 style="margin-top:1rem;">Terapia Mibo Thermoflo</h3>
                    <h2 style="margin-top:0.5rem;">95% Satisfacción en Clientes</h2>
                    <p style="margin-top:1rem;">
                      ${starSVG}
                      ${starSVG}
                      ${starSVG}
                      ${starSVG}
                      ${starSVG}
                    </p>
                  `
              }
            </div>
            <div class="child2">
              ${
                lang === "en"
                  ? `<p><i>“This was my 1st time I have been through a dry eye exam. This experience exceeded my expectations! From the knowledgeable associate who verbally walked me through everything she was doing to the unbelievably relaxing MiBo Thermoflo eye massage. My eyes felt rejuvenated! I highly recommend adding this to your next eye exam. Thanks to the team at the Boynton Beach ${
                      getTenantDetails().name
                    } location for making eye care fun!”</i></p><p><i><strong>– David (Patient)</strong></i></p>`
                  : `<p><i>“Era la primera vez que me hacía un examen de ojo seco. ¡La experiencia superó mis expectativas! Desde la experta asistente que me explicó verbalmente todo lo que estaba haciendo hasta el increíblemente relajante masaje ocular MiBo Thermoflo. ¡Mis ojos se sintieron rejuvenecidos! Recomiendo añadir esto a tu próximo examen de la vista. ¡Gracias al equipo de ${
                      getTenantDetails().name
                    } en Boynton Beach por hacer que el cuidado de los ojos sea divertido!”</i></p><p><i><strong>– David (Paciente)</strong></i></p>`
              }
            </div>
          </div>
        `,
      applyContainer: true,
    },
    {
      type: "html",
      value:
        lang === "en"
          ? `<p style="margin-top: 3rem;"><strong>Don’t Wait to Take Action</strong><br/>Untreated dry eye can lead to ongoing irritation and even corneal damage. Our FREE screenings use advanced diagnostic tools to examine tear quality, helping you catch issues early for effective treatment. Your vision deserves the best care. Take the first step toward lasting relief today at a ${
              getTenantDetails().name
            } near you.</p>`
          : `<p style="margin-top: 3rem;"><strong>No espere más para actuar</strong><br/>El ojo seco no tratado puede provocar irritación continua e incluso daños en la córnea. Nuestras evaluaciones utilizan herramientas de diagnóstico avanzadas para examinar la calidad de las lágrimas, lo que le ayuda a detectar problemas para un tratamiento eficaz. Tu visión se merece la mejor atención. Toma el primer paso hacia un alivio verdadero hoy mismo en tu ${
              getTenantDetails().name
            } más cercana.</p>`,
      applyContainer: true,
    },
    {
      type: "button",
      value: lang === "en" ? "Book Free Screening" : "Haz tu Cita Gratis",
      anchorLink: "/book-eye-exam/",
      applyContainer: true,
      scope: "DRY_EYE_BOOK_EYE_EXAM",
    },
  ];
};

export default { page };
