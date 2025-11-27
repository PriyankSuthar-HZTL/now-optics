import { useRouter } from "next/router";

const GetBreadCrumbObj = (productDetails: any, currentPath: string) => {
  const router = useRouter();
  let filter = router.query.filter;
  const addFilterToHref = (href: string) =>
    filter
      ? `${href}?filter=${(Array.isArray(filter) ? filter : [filter]).join(
        "&filter="
      )}`
      : href;

  if (productDetails?.ProductType?.toLocaleLowerCase() === "fr") {
    if (
      productDetails?.FrameDetail?.Type?.toLocaleLowerCase() === "sunglasses"
    ) {
      if (productDetails?.FrameDetail?.Gender?.toLocaleLowerCase() === "men") {
        return [
          { label: "Home", href: "/" },
          { label: "Sunglasses", href: "/catalog/sunglasses" },
          { label: "Men", href: addFilterToHref("/catalog/mens-sunglasses") },
          {
            label: productDetails?.FrameDetail?.ProductName,
            href: `/${currentPath}`,
          },
        ];
      } else if (
        productDetails?.FrameDetail?.Gender?.toLocaleLowerCase() === "women"
      ) {
        return [
          { label: "Home", href: "/" },
          { label: "Sunglasses", href: "/catalog/sunglasses" },
          {
            label: "Women",
            href: addFilterToHref("/catalog/womens-sunglasses"),
          },
          {
            label: productDetails?.FrameDetail?.ProductName,
            href: `/${currentPath}`,
          },
        ];
      } else {
        return [
          { label: "Home", href: "/" },
          { label: "Sunglasses", href: "/catalog/sunglasses" },
          { label: "All Frames", href: addFilterToHref("/catalog/sunglasses") },
          {
            label: productDetails?.FrameDetail?.ProductName,
            href: `/${currentPath}`,
          },
        ];
      }
    } else {
      if (productDetails?.FrameDetail?.Gender?.toLocaleLowerCase() === "men") {
        return [
          { label: "Home", href: "/" },
          { label: "Eyeglasses", href: "/catalog/eyeglasses" },
          { label: "Men", href: addFilterToHref("/catalog/mens-eyeglasses") },
          {
            label: productDetails?.FrameDetail?.ProductName,
            href: `/${currentPath}`,
          },
        ];
      } else if (
        productDetails?.FrameDetail?.Gender?.toLocaleLowerCase() === "women"
      ) {
        return [
          { label: "Home", href: "/" },
          { label: "Eyeglasses", href: "/catalog/eyeglasses" },
          {
            label: "Women",
            href: addFilterToHref("/catalog/womens-eyeglasses"),
          },
          {
            label: productDetails?.FrameDetail?.ProductName,
            href: `/${currentPath}`,
          },
        ];
      } else if (
        productDetails?.FrameDetail?.Gender?.toLocaleLowerCase() === "boys" ||
        productDetails?.FrameDetail?.Gender?.toLocaleLowerCase() === "girls"
      ) {
        return [
          { label: "Home", href: "/" },
          { label: "Eyeglasses", href: "/catalog/eyeglasses" },
          { label: "Kids", href: addFilterToHref("/catalog/kids-eyeglasses") },
          {
            label: productDetails?.FrameDetail?.ProductName,
            href: `/${currentPath}`,
          },
        ];
      } else {
        return [
          { label: "Home", href: "/" },
          { label: "Eyeglasses", href: "/catalog/eyeglasses" },
          { label: "All Frames", href: addFilterToHref("/catalog/eyeglasses") },
          {
            label: productDetails?.FrameDetail?.ProductName,
            href: `/${currentPath}`,
          },
        ];
      }
    }
  }
  // All Contacts Daily, Monthly, Bi-Weekly
  else if (productDetails?.ProductType?.toLocaleLowerCase() === "cl") {
    if (
      productDetails?.ContactLensDetail?.ContactType?.toLocaleLowerCase() ===
      "daily"
    ) {
      return [
        { label: "Home", href: "/" },
        { label: "Contacts", href: "/catalog/contacts" },
        { label: "Daily", href: addFilterToHref("/catalog/daily-contacts") },
        {
          label: productDetails?.ContactLensDetail?.ProductName,
          href: `/${currentPath}`,
        },
      ];
    } else if (
      productDetails?.ContactLensDetail?.ContactType?.toLocaleLowerCase() ===
      "monthly"
    ) {
      return [
        { label: "Home", href: "/" },
        { label: "Contacts", href: "/catalog/contacts" },
        {
          label: "Monthly",
          href: addFilterToHref("/catalog/monthly-contacts"),
        },
        {
          label: productDetails?.ContactLensDetail?.ProductName,
          href: `/${currentPath}`,
        },
      ];
    } else if (
      productDetails?.ContactLensDetail?.ContactType?.toLocaleLowerCase() ===
      "bi-weekly"
    ) {
      return [
        { label: "Home", href: "/" },
        { label: "Contacts", href: "/catalog/contacts" },
        {
          label: "Bi-Weekly",
          href: addFilterToHref("/catalog/bi-weekly-contacts"),
        },
        {
          label: productDetails?.ContactLensDetail?.ProductName,
          href: `/${currentPath}`,
        },
      ];
    } else {
      return [
        { label: "Home", href: "/" },
        { label: "Contacts", href: "/catalog/contacts" },
        { label: "All Contacts", href: addFilterToHref("/catalog/contacts") },
        {
          label: productDetails?.ContactLensDetail?.ProductName,
          href: `/${currentPath}`,
        },
      ];
    }
  }
  // All OTC related group
  else if (productDetails?.ProductType?.toLocaleLowerCase() === "oc") {
    if (
      productDetails?.OtcDetail?.ProductGroupName?.toLocaleLowerCase() ===
      "visionsupp"
    ) {
      return [
        { label: "Home", href: "/" },
        { label: "Eye Health", href: "/catalog/all-eye-health-products" },
        {
          label: "Vision Supplements",
          href: addFilterToHref("/catalog/vision-supplements"),
        },
        {
          label: productDetails?.OtcDetail?.ProductName,
          href: `/${currentPath}`,
        },
      ];
    } else if (
      productDetails?.OtcDetail?.ProductGroupName?.toLocaleLowerCase() ===
      "ec prod"
    ) {
      if (productDetails?.OtcDetail?.OtcType?.toLocaleLowerCase() === "blue light") {
        return [
          { label: "Home", href: "/" },
          { label: "Eyeglasses", href: "/catalog/eyeglasses" },
          {
            label: "Computer Glasses",
            href: addFilterToHref("/catalog/computer-blue-light-filtering-glasses"),
          },
          {
            label: productDetails?.OtcDetail?.ProductName,
            href: `/${currentPath}`,
          },
        ];
      } else {
        return [
          { label: "Home", href: "/" },
          { label: "Eye Health", href: "/catalog/all-eye-health-products" },
          {
            label: "Eye Care Products",
            href: addFilterToHref("/catalog/eye-care-products"),
          },
          {
            label: productDetails?.OtcDetail?.ProductName,
            href: `/${currentPath}`,
          },
        ];
      }
    } else {
      return [
        { label: "Home", href: "/" },
        { label: "Eye Health", href: "/catalog/all-eye-health-products" },
        {
          label: "All Eye Health Product",
          href: addFilterToHref("/catalog/all-eye-health-products"),
        },
        {
          label: productDetails?.OtcDetail?.ProductName,
          href: `/${currentPath}`,
        },
      ];
    }
  } else {
    return null;
  }
};

export default GetBreadCrumbObj;
