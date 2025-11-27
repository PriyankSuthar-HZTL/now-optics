import { getTenantDetails } from "@/utils/tenant.utils";
import { IBlog_Page, IBlogMeta } from "../blogConstants";

const BASE_IMAGE_URL = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

const preview: (language: string) => IBlogMeta = (language) => ({
  image:
    BASE_IMAGE_URL +
    "transform/To_AVIF/2167d3cc-9f98-42dc-bf28-1ad20470c141/Blog_Progressives_HB_D",
  url: "/blog/digital-vs-standard-progressive-lenses",
  title: `Digital vs Standard Progressives: Why Digital Wins`,
  date: "August 10th, 2025",
  tag: "Eye Care",
  description: `Upgrade your vision with digital free-form progressive lenses! Learn the key differences, benefits, and why digital offers sharper clarity and better comfort.`,
});

const page: (language: string) => IBlog_Page = (language) => ({
  alt: "",
  title: "Our Digitally Made Progressives vs. Standard Progressives",
  date: "August 10th, 2025",
  tag: "Eye Care",
  url: "/blog/digital-vs-standard-progressive-lenses",
  content: {
    content1: `
<style>
  h2 {
    font-size: 1.5rem !important;
    font-weight: 600 !important;
    font-family: Roboto !important;
  }
  h1 {
    font-size: 2rem !important;
    font-weight: 400 !important;
    text-transform: capitalize !important;
  }
  h3 {
    font-family: Roboto !important;
    font-size: 16px !important;
  }
  .img {
    display: block;
    width: 100%;
    height: auto;
    object-fit: cover;
  }
  .grid {
    display: flex;
    gap: 2rem;
  }
  .grid .img {
    width: 35%;
  }
  .grid.reverse {
    flex-direction: row;
  }
  @media screen and (min-width: 576px) {
    h2 {
      font-size: 1.75rem !important;
    }
    h1 {
      font-size: 2.25rem !important;
    }
  }
  @media screen and (max-width: 1020px) {
    .grid {
      flex-direction: column;
    }
    .grid .img {
      width: 100%;
    }
    .grid.reverse {
      flex-direction: column-reverse;
    }
  }

  .table-container {
    display: none;
    width: 100%;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    margin: auto;
    text-align: left;
  }

  th,
  td {
    border: 1px solid #ddd;
    padding: 10px;
  }

  th {
    background-color: #f2f2f2;
  }

  tr:nth-child(even) td {
    background-color: #f9f9f9;
  }

  tr:nth-child(odd):not(:first-child) td {
    background-color: #ffffff;
  }

  @media (max-width: 600px) {
    .table-container {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    table {
      width: 100%;
    }

    .main-table {
      display: none;
    }

    .responsive-table {
      display: table;
    }

    .responsive-table th {
      background-color: #f2f2f2;
    }

    .responsive-table td:nth-child(even) {
      background-color: #f9f9f9;
    }

    .responsive-table td:nth-child(odd) {
      background-color: #ffffff;
    }
  }
</style>
<h1 style="margin: 0; margin-bottom: 1.5rem">
  Our Digitally Made Progressives vs. Standard Progressives
</h1>
<picture
  ><source
    media="(min-width: 768px)"
    srcset="
      ${BASE_IMAGE_URL}transform/To_AVIF/2167d3cc-9f98-42dc-bf28-1ad20470c141/Blog_Progressives_HB_D
    " />
  <img
    alt="Cheat Sheet for Your Kid’s Eye Exam"
    class="img"
    src="${BASE_IMAGE_URL}transform/To_AVIF/ed524111-c2fd-4923-90a2-6df3a93d639a/Blog_Progressives_HB_M-T"
/></picture>
<p style="margin: 1rem 0">
  <a
    href="/lenses-that-suit-you/"
    target="_blank"
    style="text-decoration: underline; font-family: inherit; color: #007bff"
    target="_blank"
    >Choosing the right lenses</a
  >
  for your needs is crucial, and if you’re struggling to juggle multiple pairs
  of glasses or you’re tired of holding your book or phone at arm’s length,
  you’ve probably encountered the term "<a
    href="https://www.aao.org/eye-health/glasses-contacts/pros-cons-progressive-lenses-computer-glasses"
    target="_blank"
    style="text-decoration: underline; font-family: inherit; color: #007bff"
    target="_blank"
    >progressive lenses</a
  >." But did you know there’s a type of progressive lens that offers superior
  clarity and customization? Enter ${getTenantDetails().name}'s
  <strong>Digitally Made Progressive Lenses</strong>. Curious about how these
  compare to traditional progressives? Keep reading—we’re breaking it all down
  in an easy, no-nonsense way.
</p>
<section class="grid" style="margin: 3rem 0 0 0">
  <div>
    <h2 style="margin: 0">What Are Progressive Lenses?</h2>
    <p style="margin: 1rem 0">
      Before we get specific, it’s good to understand what progressive lenses
      are. Essentially,
      <a
        href="https://www.visionmonday.com/scene-and-heard/discover/article/review-of-optometry-understanding-todays-progressives/"
        target="_blank"
        style="text-decoration: underline; font-family: inherit; color: #007bff"
        target="_blank"
        >progressives are multifocal</a
      >
      lenses that allow you to see clearly at different distances without the
      harsh lines of bifocals or trifocals. Whether it’s reading the fine print,
      driving, or glancing at your smartwatch, progressives cover it all
    </p>
    <h2 style="margin: 3rem 0 0 0">The Digital Revolution in Progressives</h2>
    <h3 style="margin: 3rem 0 0 0">
      What Makes ${getTenantDetails().name}’s Digital Progressives Special?
    </h3>
    <p style="margin: 1rem 0">
      Our <strong>Digital Free-Form Progressives</strong> are designed with CNC
      (Computer Numerical Control) technology that ensures sub-micron precision.
      Unlike traditional lenses, which are made using generic molds, these are
      <strong>customized to your exact prescription</strong>, lens position, and
      chosen frame. With this cutting-edge digital surfacing, you’re not just
      getting a pair of lenses; you’re getting precision-engineered vision
      tailored just for you.
    </p>
  </div>
  <img
    alt=""
    class="img"
    src="${BASE_IMAGE_URL}transform/To_AVIF/d46021c8-7037-49f4-8b9a-d398b3f44e30/Blog_Progressives_Img1"
  />
</section>
<h3 style="margin: 3rem 0 0 0">
  Standard vs Digital Progressives: A Quick Comparison
</h3>
<p style="margin: 1rem 0">Here’s how the two stack up side by side:</p>

<table class="main-table">
  <tr>
    <th>Feature</th>
    <th>Digital Free-Form Progressives</th>
    <th>Standard Progressives</th>
  </tr>
  <tr>
    <td><strong>Clarity</strong></td>
    <td>Sharper vision at all distances</td>
    <td>Moderate clarity, especially in the periphery</td>
  </tr>
  <tr>
    <td><strong>Customization</strong></td>
    <td>Tailored to eye position, frame, and lifestyle</td>
    <td>One-size-fits-all design</td>
  </tr>
  <tr>
    <td><strong>Peripheral Distortion</strong></td>
    <td>Greatly reduced, minimal "swim"</td>
    <td>Noticeable "swim" effect</td>
  </tr>
  <tr>
    <td><strong>Comfort</strong></td>
    <td>Encourages better head posture</td>
    <td>Often requires better head movement</td>
  </tr>
  <tr>
    <td><strong>Adaptation</strong></td>
    <td>Quicker, easier for most wearers</td>
    <td>Takes longer for some</td>
  </tr>
</table>

<div class="table-container">
  <table class="responsive-table">
    <tr>
      <th>Feature</th>
    </tr>
    <tr>
      <td>Clarity</td>
    </tr>
    <tr>
      <td>Customization</td>
    </tr>
    <tr>
      <td>Peripheral Distortion</td>
    </tr>
    <tr>
      <td>Comfort</td>
    </tr>
    <tr>
      <td>Adaptation</td>
    </tr>
  </table>

  <table class="responsive-table">
    <tr>
      <th>Digital Free-Form Progressives</th>
    </tr>
    <tr>
      <td>Sharper vision at all distances</td>
    </tr>
    <tr>
      <td>Tailored to eye position, frame, and lifestyle</td>
    </tr>
    <tr>
      <td>Greatly reduced, minimal "swim"</td>
    </tr>
    <tr>
      <td>Encourages better head posture</td>
    </tr>
    <tr>
      <td>Quicker, easier for most wearers</td>
    </tr>
  </table>

  <table class="responsive-table">
    <tr>
      <th>Standard Progressives</th>
    </tr>
    <tr>
      <td>Moderate clarity, especially in the periphery</td>
    </tr>
    <tr>
      <td>One-size-fits-all design</td>
    </tr>
    <tr>
      <td>Noticeable "swim" effect</td>
    </tr>
    <tr>
      <td>Often requires better head movement</td>
    </tr>
    <tr>
      <td>Takes longer for some</td>
    </tr>
  </table>
</div>
<section class="grid reverse" style="margin: 3rem 0 0 0">
  <img
    alt=""
    class="img"
    src="${BASE_IMAGE_URL}transform/To_AVIF/7d554697-efed-4d7e-9386-8c3a0487948f/Blog_Progressives_Img2"
  />
  <div>
    <h2 style="margin: 0">Benefits of Digital Free-Form Progressives</h2>
    <ol style="margin: 1rem 0; padding-left: 1rem">
      <li>
        <strong>Sharper Clarity:</strong> With Digital Free-Forms, each lens is
        like its own tiny masterpiece. You’ll experience higher precision and
        improved focus in all visual zones.
      </li>
      <li>
        <strong>Personalized Fit:</strong> These lenses take into account your
        pupillary distance, frame shape, and facial features for greater
        accuracy.
      </li>
      <li>
        <strong>Less Peripheral Distortion:</strong> Say goodbye to that pesky
        "swim" effect often associated with traditional progressives.
      </li>
      <li>
        <strong>Good Posture = More Comfort:</strong> By accommodating the way
        your eyes naturally move, these lenses make long hours at a desk,
        reading, or driving much easier.
      </li>
      <li>
        <strong>Looks That Match Your Lifestyle:</strong> Because digital lenses
        are often thinner and flatter, they’re less bulky and more stylish.
      </li>
    </ol>
    <h2 style="margin: 3rem 0 0 0">
      Common Concerns About Digital Progressives
    </h2>
    <p style="margin: 1rem 0">
      It’s normal to have some skepticism when considering a lens upgrade, so
      here’s the truth:
    </p>
    <ul style="margin: 1rem 0; padding-left: 1rem">
      <li>
        <strong>Are they more expensive?</strong> They usually are, but not at
        ${getTenantDetails().name}. All Progressive lenses at ${
      getTenantDetails().name
    } are digital.
      </li>
      <li>
        <strong>Will they feel heavy?</strong> Nope! Digital lenses are crafted
        with advanced materials, making them often lighter than standard lenses.
      </li>
      <li>
        <strong>Do they require special care?</strong> Not at all. Just like
        standard lenses, clean with a microfiber cloth and store them safely.
      </li>
    </ul>
  </div>
</section>
<h2 style="margin: 3rem 0 0 0">Why Upgrade to Digital Progressives Now?</h2>
<p style="margin: 1rem 0">
  ${
    getTenantDetails().name
  } isn’t just about cutting-edge tech—we’re also about making
  eyecare affordable. That’s why you get a Free Eye Exam with any eyeglass
  purchase, plus we offer deals like
  <a
    href="/special-offers/2-for-135-progressives/"
    style="text-decoration: underline; font-family: inherit; color: #007bff"
    target="_blank"
    >2 Pairs of Standard Progressives for $135</a
  >.
</p>
<h2 style="margin: 3rem 0 0 0">What Experts Are Saying</h2>
<p style="margin: 1rem 0">
  Dr. Brocwell, Optometrist O.D., weighed in at a recent conference, “From
  sharpness to comfort, Digital Free-Form Progressives are the gold standard.
  They align perfectly with advancements in lens-making we’ve seen over the past
  two decades.”
</p>
<p style="margin: 1rem 0">
  <strong>Is It Too Late to Make the Switch?</strong>
</p>
<p style="margin: 1rem 0">
  Absolutely not! Whether you're getting your first pair of progressives or
  looking to upgrade your current ones, digital free-form options are perfect
  for anyone craving no-compromise vision. Plus, ${
    getTenantDetails().name
  } makes it
  <strong>easy and accessible</strong> for you to try them out!
</p>
<h2 style="margin: 3rem 0 0 0">Take Your Vision to the Next Level</h2>
<p style="margin: 1rem 0">
  You only get one set of eyes. Treat them to the clarity, comfort, and
  precision they deserve with ${
    getTenantDetails().name
  }’s Digital Free-Form Progressives.
  <a
    href="/book-eye-exam/"
    style="text-decoration: underline; font-family: inherit; color: #007bff"
    target="_blank"
    >Book your eye exam today</a
  >, and don’t forget to ask about our special offers.
</p>
<br />
<p style="margin: 1rem 0">
  <i
    >References:<br />American Academy of Ophthalmology –
    <a
      href="https://www.aao.org/eye-health/glasses-contacts/pros-cons-progressive-lenses-computer-glasses"
      style="text-decoration: underline; font-family: inherit; color: #007bff"
      target="_blank"
      >Pros and Cons of Progressive Lenses</a
    ><br />Vision Monday –
    <a
      href="https://www.visionmonday.com/scene-and-heard/discover/article/review-of-optometry-understanding-todays-progressives/"
      style="text-decoration: underline; font-family: inherit; color: #007bff"
      target="_blank"
      >Understanding Today’s Progressives</a
    ><br
  /></i>
</p>
    `,
  },
  meta: {
    title: `Digital vs Standard Progressives: Why Digital Wins`,
    description: `Upgrade your vision with digital free-form progressive lenses! Learn the key differences, benefits, and why digital offers sharper clarity and better comfort.`,
  },
});

export default { preview, page };
