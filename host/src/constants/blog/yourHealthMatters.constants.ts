import { getTenantDetails } from "@/utils/tenant.utils";
import { IBlog_Page, IBlogMeta } from "../blogConstants";

const BASE_IMAGE_URL = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

const preview: (language: string) => IBlogMeta = (language) => ({
  image:
    BASE_IMAGE_URL +
    "transform/e6a3e561-a924-40a1-b261-e61b88c606de/2171_YourEyeHealthMattersABreakdownofYourEyeExamBlog_LP_Hero_M",
  url: "/blog/your-health-matters",
  title: `Comprehensive Eye Exam & Eye Health Guide - ${
    getTenantDetails().name
  }`,
  date: "November 4th, 2025",
  tag: "Eye Care",
  description: `Find out what a comprehensive eye exam includes, what to expect, and why it is vital for your eye health. Read more to protect your vision.`,
});

const page: (language: string) => IBlog_Page = (language) => ({
  alt: "",
  title: "Your Eye Health Matters: A Breakdown of Your Eye Exam",
  date: "November 4th, 2025",
  tag: "Eye Care",
  url: "/blog/your-health-matters",
  content: {
    content1: `
<style>
  .iris-blog-container h1 {
    font: normal normal normal 43px/58px Recoleta !important;
    letter-spacing: 0px;
    color: var(--secondary-color) !important;
    text-transform: none !important;
  }
  .iris-blog-container h2 {
    font-weight: 500 !important;
    font-size: 30px !important;
    line-height: 39px !important;
    font-family: "Poppins", sans-serif !important;
    letter-spacing: 0px;
    color: var(--secondary-color) !important;
  }
  .iris-blog-container p,
  .iris-blog-container ul {
    font-weight: 300 !important;
    font-size: 16px !important;
    line-height: 26px !important;
    letter-spacing: 0px;
    color: var(--secondary-color) !important;
  }
  .iris-blog-container p strong,
  .iris-blog-container p b,
  .iris-blog-container ul strong,
  .iris-blog-container ul b {
    font-weight: 600 !important;
    font-size: 16px !important;
    line-height: 26px !important;
  }
  .iris-blog-container a {
    font: inherit;
    text-decoration: underline !important;
    color: var(--tertiary-color) !important;
  }
  .iris-blog-container .img {
    display: block;
    width: 100%;
    height: auto;
    object-fit: cover;
  }
  .iris-blog-container .grid {
    display: flex;
    gap: 2rem;
  }
  .iris-blog-container .grid .img {
    width: 40%;
  }
  @media screen and (max-width: 576px) {
    .iris-blog-container h1 {
      font: normal normal normal 28px/34px Recoleta !important;
    }
    .iris-blog-container h2 {
      font-weight: 500 !important;
      font-size: 25px !important;
      line-height: 28px !important;
    }
  }
  @media screen and (max-width: 1020px) {
    .iris-blog-container .grid {
      flex-direction: column;
    }
    .iris-blog-container .grid .img {
      width: 100%;
    }
  }
</style>
<div class="iris-blog-container">
  <h1 style="margin: 0; margin-bottom: 1.5rem">
    Your Eye Health Matters: A Breakdown of Your Eye Exam
  </h1>
  <picture
    ><source
      media="(min-width: 768px)"
      srcset="
        ${BASE_IMAGE_URL}transform/d65c9d08-a1a6-48b2-a969-bcb438057f29/2171_YourEyeHealthMattersABreakdownofYourEyeExamBlog_LP_Hero_D
      " />
    <img
      alt="Your Eye Health Matters: A Breakdown of Your Eye Exam"
      class="img"
      src="${BASE_IMAGE_URL}transform/e6a3e561-a924-40a1-b261-e61b88c606de/2171_YourEyeHealthMattersABreakdownofYourEyeExamBlog_LP_Hero_M"
  /></picture>
  <p style="margin: 1rem 0">
    Eye exams should be easy. After all, everyone benefits from maintaining
    proper eye health. Whether it’s been a while since your last visit or you’re
    preparing for your first comprehensive eye exam, knowing what to expect can
    help you feel more confident about taking this important step for your
    health.
  </p>
  <p style="margin: 1rem 0">
    At
    <a
      href="https://www.visionmonday.com/eyecare/article/stanton-optical-launches-advanced-eye-health-services-across-35-us-locations/"
      target="_blank"
      >${getTenantDetails().name}</a
    >, we’ve made it our mission to remove the barriers between you and better
    vision. That’s why we offer free eye exams with any eyeglass purchase, no
    hidden fees or surprises—because everyone deserves access to quality eye
    care.
  </p>
  <p style="margin: 1rem 0">
    You can also use insurance, FSA, HSA, or CareCredit. Otherwise, the eye exam
    is only $79* ($109 in AK, ND) without insurance or $119* ($129 in OK, AR,
    AK, ND and SD) for contacts, which also includes a prescription for glasses.
  </p>
  <section class="grid" style="margin: 3rem 0 0 0">
    <div>
      <h2 style="margin: 0">
        Why Regular Eye Exams Are Your Health’s Best Friend
      </h2>
      <p style="margin: 1rem 0">
        Your eyes reveal
        <a
          href="https://www.aoa.org/healthy-eyes/caring-for-your-eyes/eye-exams"
          target="_blank"
          >so much more</a
        >
        than just whether you need glasses or contacts. During a comprehensive
        eye exam, your eye doctor can spot early signs of serious health
        conditions—to the point of potentially
        <a href="/blog/can-an-eye-exam-change-my-life/" target="_blank"
          >changing your life</a
        >. Think of your annual eye exam as a wellness check that goes beyond
        vision.
      </p>
      <p style="margin: 0">
        <strong>Here’s what regular eye exams can detect:</strong>
      </p>
      <ul style="margin: 0">
        <li>
          Small changes in your vision prescription, sometimes before you notice
          any blur
        </li>
        <li>
          Early signs of eye diseases such as
          <a href="/blog/glaucoma-awareness-month/" target="_blank">glaucoma</a
          >,
          <a
            href="/blog/what-are-cataracts-signs-symptoms-tips/"
            target="_blank"
            >cataracts</a
          >, or macular degeneration
        </li>
        <li>
          Signs of diabetes, seen through changes in the blood vessels in your
          eyes
        </li>
        <li>
          Signs of high blood pressure, detected during an eye health check
        </li>
        <li>
          Clues to autoimmune disorders or neurological conditions that can
          affect your eyes
        </li>
      </ul>
      <p style="margin: 1rem 0">
        The
        <a
          href="https://www.aoa.org/news/clinical-eye-care/diseases-and-conditions/new-aoa-adult-eye-guideline"
          target="_blank"
          >American Optometric Association</a
        >
        recommends adults get comprehensive eye exams once a year, depending on
        age and risk factors. Children should have their first eye exam by age
        one, with follow-ups as recommended by their eye care provider.
      </p>
      <p style="margin: 1rem 0">
        <strong>Why Kids Need Regular Eye Exams Too</strong><br />
        <a href="/blog/how-to-tell-if-your-child-needs-glasses/" target="_blank"
          >Children’s vision</a
        >
        plays a critical role in their development, learning, and overall
        well-being. Many vision problems, like nearsightedness or lazy eye, can
        go unnoticed without a professional exam, as kids may not realize their
        vision isn’t normal. Early detection is key—issues caught early are
        often easier to treat, preventing long-term complications. The
        <a
          href="https://www.aoa.org/news/clinical-eye-care/diseases-and-conditions/new-aoa-adult-eye-guideline"
          target="_blank"
          >American Optometric Association</a
        >
        recommends that children have their first eye exam by age one, another
        before starting school, and regular check-ups as they grow. Ensuring
        your child’s vision is clear and healthy sets them up for success in the
        classroom and beyond.
      </p>
    </div>
    <img
      alt=""
      class="img"
      src="${BASE_IMAGE_URL}transform/53497719-6de7-4a1d-88b0-7543eff401e6/2171_YourEyeHealthMattersABreakdownofYourEyeExamBlog_LP_IMG1_D-M"
    />
  </section>
  <h2 style="margin: 3rem 0 0 0">
    What Happens During Your Comprehensive Eye Exam
  </h2>
  <p style="margin: 1rem 0">
    Eye exams are provided by independent eye doctors from
    <a href="https://www.physicianseyecaregroup.com/" target="_blank"
      >Physicians Eyecare Group</a
    >. During your visit, the entire process will be explained step by step, but
    let’s walk through what you can expect during your visit.
  </p>
  <section class="grid" style="margin: 3rem 0 0 0">
    <div>
      <p style="margin: 0"><strong>Before Your Exam:</strong></p>
      <ul style="margin: 0">
        <li>Bring your current glasses or contacts</li>
        <li>Have your vision insurance information ready (if you have it)</li>
        <li>
          Fill out your medical form before your visit to save you time, listing
          any medications you’re taking or vision changes you’re experiencing
        </li>
      </ul>
      <p style="margin: 1rem 0"><strong>During Your Visit:</strong></p>
      <ul style="margin: 1rem 0">
        <li style="margin: 0">
          <strong>Visual Fields Assessment:</strong> Testing of your peripheral
          vision or side vision for defects related to glaucoma or other
          conditions (not performed on all patients).
        </li>
        <li style="margin: 1rem 0">
          <strong>Intra-ocular Pressure:</strong> A quick, painless puff of air
          to the eye to screen for glaucoma.
        </li>
        <li style="margin: 1rem 0">
          <strong>Retinal Imaging:</strong> Pictures are taken of the inside of
          your eye, which allows the doctor to view the back of your eye,
          without dilation, to assess the health of your optic nerve, retina,
          and blood vessels, critical in detecting serious eye and health
          conditions like glaucoma and macular degeneration.
        </li>
        <li style="margin: 1rem 0">
          <strong>Anterior Eye Imaging:</strong> Pictures are taken of the front
          of your eye which, allows the doctor to view the anterior structures
          of your eye, like the scleral, cornea, and lens, and detect conditions
          like cataracts
        </li>
        <li style="margin: 1rem 0">
          <strong>Visual Acuities and Refraction:</strong> The doctor’s
          technician will show you to a private exam room. Our patented
          telehealth technology allows independent doctors to perform this
          portion of the eye exam virtually with the help of an online
          technician. You will be reading letters on an eye chart to measure how
          clearly you can see at various distances and look through different
          lenses to determine your exact prescription. The doctor is available
          for any questions—allowing us to provide a comfortable and tailored
          experience just for you.
        </li>
      </ul>
      <p style="margin: 1rem 0">
        The process typically takes 30 to 45 minutes beginning to end, leaving
        with a clear understanding of your eye health and any next steps needed.
      </p>
    </div>
    <img
      alt=""
      class="img"
      style="object-fit: contain; object-position: top;"
      src="${BASE_IMAGE_URL}transform/8c3358d3-cc26-46db-b53a-0c8b8a6f032b/2171_YourEyeHealthMattersABreakdownofYourEyeExamBlog_LP_IMG2_D-M"
    />
  </section>
  <h2 style="margin: 3rem 0 0 0">
    Making Eye Care Accessible Through the Markups
  </h2>
  <p style="margin: 1rem 0">
    At ${
      getTenantDetails().name
    }, we believe quality eye care shouldn’t break the bank.
    That’s why we’ve built our business model around cutting through the markups
    that make vision care expensive elsewhere. We offer the same high-quality
    eye exams and eyewear you’ll find at other providers, but at prices that
    actually make sense.
  </p>
  <p style="margin: 1rem 0">Our commitment to affordability includes:</p>
  <ul style="margin: 1rem 0">
    <li>Free comprehensive eye exams (with any eyeglass purchase)</li>
    <li>Same-day service for both eye exams and single-vision glasses</li>
    <li>Walk-in eye exams</li>
    <li>
      <a href="/special-offers/2-for-79-same-day/" target="_blank"
        >Two pairs of glasses starting at just $79</a
      >, including anti-glare coating
    </li>
    <li>
      <a
        href="/vision-insurance/?srsltid=AfmBOoqLXc7qEXoYAkIi5tTUj09zd_TqL0G0Efq8CzohBLp1gvN-rxE3"
        target="_blank"
        >We accept insurance</a
      >, plus FSA/HSA options
    </li>
    <li>No hidden fees or surprise charges</li>
  </ul>
  <p style="margin: 1rem 0">
    Independent eye doctors have delivered over 4.5 million eye exams to
    communities across the country, proving that accessible eye care isn’t just
    possible—it’s our priority.
  </p>
</div>
    `,
    cta: {
      text: "BOOK EYE EXAM",
      url: "/book-eye-exam",
    },
    content2: `
<div class="iris-blog-container">
  <h2 style="margin: 3rem 0 0 0">Take the Next Step for Your Vision</h2>
  <p style="margin: 1rem 0">
    Your eyesight is irreplaceable, and taking care of it doesn’t have to be
    complicated or expensive. Whether you’re due for your annual exam, or you
    noticed changes in your vision, or simply want peace of mind about your eye
    health, we’re here to help.
  </p>
  <p style="margin: 1rem 0">
    Ready to prioritize your vision?
    <a href="/book-eye-exam/" target="_blank">Schedule your eye exam</a> at
    ${
      getTenantDetails().name
    } today. You can call, book online in just two minutes, or
    walk in to your nearest location. With same-day appointments available and
    over 300+ locations nationwide, taking care of your eyes has never been more
    convenient.
  </p>
  <p style="margin: 1rem 0">
    Remember, the best time to take care of your vision is now—before problems
    develop. Your future self will thank you for making eye health a priority
    today.
  </p>
  <br />
  <p style="margin: 1rem 0; font-size: 15px !important;">
    <i>
      References:<br />
      American Optometric Association<br />
      <a
        href="https://www.aoa.org/news/clinical-eye-care/diseases-and-conditions/new-aoa-adult-eye-guideline"
        target="_blank"
        >New AOA adult eye guideline offers 14 actions, provides fresh insight
        on exam frequency</a
      ><br />
      <a
        href="https://www.aoa.org/healthy-eyes/caring-for-your-eyes/eye-exams"
        target="_blank"
        >Comprehensive eye exams</a
      ><br />
      <a
        href="https://www.aoa.org/news/inside-optometry/aoa-news/championing-childrens-eye-care"
        target="_blank"
        >Championing childrens’ eye care</a
      ><br /><br />
      Vision Monday<br />
      <a
        href="https://www.visionmonday.com/eyecare/article/stanton-optical-launches-advanced-eye-health-services-across-35-us-locations/"
        target="_blank"
        >${
          getTenantDetails().name
        } Launches Advance Eye Health Services Across 35 U.S.
        Locations</a
      ><br />
    </i>
  </p>
</div>
    `,
  },
  meta: {
    title: `Comprehensive Eye Exam & Eye Health Guide - ${
      getTenantDetails().name
    }`,
    description: `Find out what a comprehensive eye exam includes, what to expect, and why it is vital for your eye health. Read more to protect your vision.`,
  },
});

export default { preview, page };
