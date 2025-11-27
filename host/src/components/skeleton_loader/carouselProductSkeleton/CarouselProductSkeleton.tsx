import { Skeleton } from "@mui/material";
import style from "./CarouselProductSkeleton.module.scss";

export function ProductCarouselSkeleton(props: { count?: number }) {
    return (
        <>
            {new Array(props.count || 1).fill("").map((_v, i) => (
                <div className={style.skeletonContainer} key={i}>
                    <Skeleton variant="rectangular" className={style.box1} />
                    <Skeleton className={style.box2} />
                    <Skeleton className={style.box3} width="20%" />
                    <Skeleton className={style.box4} width="40%" />
                </div>
            ))}
        </>
    )
}