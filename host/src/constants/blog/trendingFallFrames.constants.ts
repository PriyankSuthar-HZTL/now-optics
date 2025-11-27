import { getTenantDetails } from "@/utils/tenant.utils";
import { IBlog_Page, IBlogMeta } from "../blogConstants";

const BASE_IMAGE_URL = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

const preview: (language: string) => IBlogMeta = (language) => ({
  image:
    BASE_IMAGE_URL +
    "transform/64dceb4a-7cfb-4ac4-9a65-5c348ee5b1d5/2171_FallinLovewithTheseEyewearTrendsBlog_OT_D",
  url: "/blog/trending-fall-frames",
  title: `Trending Fall Frames 2025: Inspired by Autum Hues - ${
    getTenantDetails().name
  }`,
  date: "November 4th, 2025",
  tag: "Eye Care",
  description: `Discover fall 2025's trendiest autumn-hue inspired eyewear trends! From cat-eye to oversized frames, find your perfect fall glasses with the best deals at ${
    getTenantDetails().name
  }.`,
});

const page: (language: string) => IBlog_Page = (language) => ({
  alt: "",
  title:
    "Fall in Love with These Eyewear Trends: The Best Frames for the Season",
  date: "November 4th, 2025",
  tag: "Eye Care",
  url: "/blog/trending-fall-frames",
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
  .iris-blog-container p {
    font-weight: 300 !important;
    font-size: 16px !important;
    line-height: 26px !important;
    letter-spacing: 0px;
    color: var(--secondary-color) !important;
  }
  .iris-blog-container p strong,
  .iris-blog-container p b {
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
  .iris-blog-container .grid .imgDesktop {
    display: block;
  }
  .iris-blog-container .grid .imgMobile {
    display: none;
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
    .iris-blog-container .grid .imgDesktop {
      display: none;
    }
    .iris-blog-container .grid .imgMobile {
      display: block;
    }
  }
</style>
<div class="iris-blog-container">
  <h1 style="margin: 0; margin-bottom: 1.5rem">
    Fall in Love with These Eyewear Trends: The Best Frames for the Season
  </h1>
  <picture
    ><source
      media="(min-width: 768px)"
      srcset="
        ${BASE_IMAGE_URL}transform/64dceb4a-7cfb-4ac4-9a65-5c348ee5b1d5/2171_FallinLovewithTheseEyewearTrendsBlog_OT_D
      " />
    <img
      alt="Fall in Love with These Eyewear Trends: The Best Frames for the Season"
      class="img"
      src="${BASE_IMAGE_URL}transform/f95917b6-9925-44dd-9508-11452ad6f0be/2171_FallinLovewithTheseEyewearTrendsBlog_LP_Hero_D-M"
  /></picture>
  <p style="margin: 1rem 0">
    Fall is all about embracing change—from leaves turning golden to your
    wardrobe getting cozy layers. But here’s something you might not have
    thought about: your glasses can be the perfect accessory to complete your
    seasonal transformation!
  </p>
  <p style="margin: 1rem 0">
    This fall’s eyewear trends are serving up some seriously stunning looks
    that’ll have you excited to show off your specs. Whether you’re drawn to
    warm tortoise patterns, bold cat-eye shapes, or those gorgeous oversized
    frames that scream sophistication, there’s a perfect pair waiting for you.
  </p>
  <section class="grid" style="margin: 3rem 0 0 0">
    <div>
      <h2 style="margin: 0">The Season’s Top Frame Styles</h2>
      <p style="margin: 1rem 0">
        <strong>Tortoise Frames: The Classic That Never Gets Old</strong><br />
        <a
          href="/catalog/eyeglasses/?&filter=vColorGroup_uFilter:Tortoise"
          target="_blank"
          >Tortoise frames</a
        >
        are having their moment (again!), and we’re absolutely here for it.
        These beautifully patterned frames bring warmth and depth to any look,
        making them perfect for fall’s cozy vibes. The rich browns and ambers
        complement the season’s color palette beautifully, whether you’re
        wearing chunky knits or structured blazers.
      </p>
      <p style="margin: 1rem 0">
        <strong>Cat-Eye Glasses: Channel Your Inner Confidence</strong><br />
        <a
          href="/catalog/eyeglasses/?&filter=shape_uFilter:%22Cat%20Eye%22"
          target="_blank"
          >Cat-eye frames</a
        >
        are also making a fierce comeback this fall. These frames add instant
        sophistication and a touch of vintage glamour to your everyday look.
        From subtle lifts to dramatic angles, cat-eye glasses help you express
        your personality while keeping you on-trend.
      </p>
      <p style="margin: 1rem 0">
        <strong>Round Frames: Soft Meets Sophisticated</strong><br />
        <a
          href="/catalog/eyeglasses/?&filter=shape_uFilter:Round"
          target="_blank"
          >Round frames</a
        >
        continue to win hearts with their timeless appeal. They’re perfect for
        softening angular features and adding an intellectual, artsy vibe to
        your style. This season, we’re seeing round frames in rich fall colors
        and different materials.
      </p>
      <p style="margin: 1rem 0">
        <strong>Oversized Glasses: Go Big or Go Home</strong><br />
        Oversized frames come in every shape, and are the ultimate statement
        piece for fall. They’re not just stylish—they’re practical too, offering
        more coverage and protection. Plus, they instantly elevate any outfit,
        making you look put-together even on your most casual days.
      </p>
      <p style="margin: 1rem 0">
        <strong>Fall Trends for Kids: Stylish and Durable</strong><br />
        Fall isn’t just for adult eyewear—kids can get in on the seasonal trends
        too! This year,
        <a href="/catalog/kids-eyeglasses/" target="_blank"
          >children’s frames</a
        >
        are blending style with durability, featuring all the fun and
        aforementioned patterns and colors, like deep reds and ambers, and even
        mini versions of oversized frames. These trendy options let kids express
        their personalities while ensuring their glasses can handle the wear and
        tear of an active lifestyle. Plus, lightweight materials and flexible
        designs make them comfortable for all-day wear. Updating your child’s
        frames this fall is a great way to keep them looking stylish and feeling
        confident in the classroom and beyond.
      </p>
    </div>
    <img
      alt=""
      class="img"
      src="${BASE_IMAGE_URL}transform/a7c17713-9a67-4605-8162-6aa0250b2503/2171_FallinLovewithTheseEyewearTrendsBlog_LP_IMG_D-M"
    />
  </section>
  <h2 style="margin: 3rem 0 0 0">Finding Your Perfect Fall Frame Match</h2>
  <p style="margin: 1rem 0">
    Not sure
    <a href="/blog/best-frame-for-your-face-shape/" target="_blank"
      >which style suits your face shape best</a
    >? Here’s the thing—the right glasses should make you feel
    <a href="https://www.youtube.com/watch?v=DpwCpFlj_Ww" target="_blank"
      >confident and comfortable</a
    >. Round faces often shine in angular frames like
    <a href="/catalog/eyeglasses-square-frames/" target="_blank">squares</a> or
    <a href="/catalog/eyeglasses-rectangle-frames/" target="_blank"
      >rectangles</a
    >, while square faces can benefit from the softening effect of round or oval
    shapes. Heart-shaped faces look amazing in frames that balance their
    features, and oval faces? You lucky ones can pretty much rock any style!
  </p>
  <p style="margin: 1rem 0">
    But honestly, the most important factor is how the frames make you feel. If
    you put them on and smile wider, that’s your perfect match.
  </p>
  <h2 style="margin: 3rem 0 0 0">Fall’s Must-Have Colors</h2>
  <p style="margin: 1rem 0">
    This season is all about embracing those warm, earthy tones that make you
    feel like you’re wrapped in autumn itself. Think rich colorways with golden
    undertones, deep burgundies that echo falling leaves, and warm amber shades
    that catch the light beautifully.
  </p>
  <p style="margin: 1rem 0">
    The best part? These colors work with everything in your fall wardrobe, from
    cozy sweaters to professional blazers.
  </p>
  <h2 style="margin: 3rem 0 0 0">Your Next Steps to Fall Eyewear Perfection</h2>
  <p style="margin: 1rem 0">
    Ready to find your perfect fall frames? At ${
      getTenantDetails().name
    }, we’re making it
    easier than ever with our incredible offers. Right now, you can snag
    <a href="/special-offers/2-for-79-same-day/" target="_blank"
      >two pairs for just $79</a
    >
    plus get a <strong>free eye exam</strong> and
    <strong>free anti-glare coating</strong>. That means you can get both your
    everyday frames and a backup pair (or maybe try that bold style you’ve been
    eyeing!) without breaking the bank.
  </p>
  <p style="margin: 1rem 0">
    Our
    <strong
      ><a href="/special-offers/bogo/" target="_blank">buy-one-get-one-free</a>
      deal</strong
    >
    also includes a free eye exam, because healthy vision is the foundation of
    great style. Plus, with same-day service available, you won’t have to wait
    weeks to start rocking your new fall look.
  </p>
  <p style="margin: 1rem 0">
    Explore our
    <a
      href="/catalog/eyeglasses/?&filter=vColorGroup_uFilter:Orange%20OR%20vColorGroup_uFilter:Red%20OR%20vColorGroup_uFilter:Tortoise"
      target="_blank"
      >fall-inspired frame collection</a
    >
    and discover frames in all the season’s hottest colors—from rich oranges to
    classic tortoiseshell patterns.
  </p>
  <p style="margin: 1rem 0">
    This fall, don’t just change your wardrobe—transform your entire look with
    glasses that reflect the season’s warmth and your personal style. After all,
    great vision and great style should go hand in hand.
  </p>
</div>
    `,
  },
  meta: {
    title: `Trending Fall Frames 2025: Inspired by Autum Hues - ${
      getTenantDetails().name
    }`,
    description: `Discover fall 2025's trendiest autumn-hue inspired eyewear trends! From cat-eye to oversized frames, find your perfect fall glasses with the best deals at ${
      getTenantDetails().name
    }.`,
  },
});

export default { preview, page };
