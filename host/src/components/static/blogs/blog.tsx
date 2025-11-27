import { Button, Grid } from "@mui/material";
import style from "./blogs.module.scss";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  BLOGS,
  IBlog_Page,
  IBlogMeta,
  IBlogProduct,
} from "@/constants/blogConstants";
import Link from "next/link";
import BlogItem from "./blog-item";
import { BREAKPOINT_TO_STOP_INTERSECTING } from "./blogs";
import { useOnResize } from "@/hooks/use-on-resize";
import BlogBanner from "./blog-banner";
import Breadcrumb from "@/components/breadcrumb/Breadcrumb";
import { ArrowRight } from "@mui/icons-material";

const BlogProduct = (props: IBlogProduct) => {
  const router = useRouter();

  return (
    <div style={{ width: "245px" }}>
      <Image
        style={{
          width: "100%",
          height: "auto",
          clipPath: "inset(5px round 12px)",
        }}
        width={245}
        height={245}
        src={props.productImg}
        alt={props.productTitle}
      />
      <Button
        className={`${style.productButton}`}
        aria-label="BookEyeExam"
        tabIndex={0}
        onClick={() => router.push(props.productLink)}
      >
        SHOP NOW <ArrowRight />
      </Button>
    </div>
  );
};

const Blog = (props: any) => {
  const router = useRouter();
  const [blogs, setBlogs] = useState<IBlogMeta[]>([]);
  const bolgsData = useMemo(() => BLOGS(), []);

  const doMatchedMd = useOnResize({
    breakpoint: BREAKPOINT_TO_STOP_INTERSECTING,
  });

  const BLOGS_BREADCRUMB_LINK = [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Blog",
      href: "/blog",
    },
    {
      label: props.data.title,
      href: props.data.url,
    },
  ];

  useEffect(() => {
    let matchedBlogs = [];
    for (let i = 0; i < bolgsData.length; i++) {
      if (
        bolgsData[i].tag == props.data.tag &&
        matchedBlogs.length < 2 &&
        bolgsData[i].url !== props.data.url
      ) {
        matchedBlogs.push(bolgsData[i]);
      }
    }
    setBlogs(matchedBlogs);
  }, [bolgsData]);

  return (
    <div className={style.blogDetailContainer}>
      {props.data.image && (
        <div className={style.bannerContainer}>
          <Image
            onClick={() => router.push("/schedule-exam")}
            className={style.offerBanner}
            width={1915}
            height={463}
            src={props.data.image}
            alt={props.data.alt}
          />
          <div className={style.overlay}></div>
          <div className={style.bannerTitleContainer}>
            <div className={style.textCenter}>
              <h1>{props.data.title}</h1>
              <p>{props.data.date}</p>
            </div>
          </div>
        </div>
      )}

      <div
        className={`${style.gridContainer} ${
          !props.data.image ? style["with-top-padding"] : ""
        }`}
      >
        <Breadcrumb links={BLOGS_BREADCRUMB_LINK} />
        <div className={style.contentContainer}>
          <div
            className={style.content}
            dangerouslySetInnerHTML={{ __html: props.data.content.content1 }}
          ></div>
          {props.data.content.image1 && (
            <div className={style.content}>
              <Image
                className={style.offerBanner}
                width={1915}
                height={463}
                src={props.data.content.image1}
                alt={""}
              />
            </div>
          )}
          {props.data?.content?.products?.length ? (
            <div className={style.content}>
              <Grid
                container
                justifyContent={{ xs: "center", md: "space-between" }}
                flexWrap={"wrap"}
                gap={2}
                my={{ xs: 5, md: 7 }}
              >
                {(props.data as IBlog_Page).content.products?.map((product) => {
                  return <BlogProduct key={product.productLink} {...product} />;
                })}
              </Grid>
            </div>
          ) : (
            <></>
          )}
          {props.data?.content?.cta ? (
            <Button
              className={`${style.redirect}`}
              aria-label={props.data.content.cta.text}
              tabIndex={0}
              onClick={() => router.push(props.data.content.cta.url)}
            >
              {props.data.content.cta.text}
            </Button>
          ) : (
            <></>
          )}
          {props.data.content.content2 && (
            <div
              className={style.content}
              dangerouslySetInnerHTML={{ __html: props.data.content.content2 }}
            ></div>
          )}
          {props.data.content.image2 && !props.data.hasDynamicBanner && (
            <div className={style.content}>
              <Link href="/schedule-exam/ ">
                <Image
                  className={style.contentBanner}
                  width={1915}
                  height={463}
                  src={props.data.content.image2}
                  alt={""}
                />
              </Link>
            </div>
          )}
          {props.data.hasDynamicBanner && <BlogBanner />}
          {blogs && blogs.length && (
            <div className={style.content}>
              <div>
                <div className={style.relatedContainer}>
                  <span>RELATED POSTS</span>
                </div>
                <Grid container spacing={4}>
                  {blogs.map((offer) => (
                    <BlogItem
                      {...{ offer }}
                      hasReachedMediumSize={doMatchedMd}
                      key={offer.url}
                    />
                  ))}
                </Grid>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Blog;
