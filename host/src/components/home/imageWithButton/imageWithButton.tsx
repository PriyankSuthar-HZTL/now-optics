import { Box, Button, Popper } from "@mui/material";
import Image from "next/image";
import React, { useCallback, useMemo } from "react";
import style from "./imageWithButton.module.scss";
import { PropsDTO } from "@/types/ImageWithButton.type";
import { useRouter } from "next/router";

const ImageWithButton = ({
  allowImgClickNavigate = true,
  ...props
}: PropsDTO) => {
  const router = useRouter();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = useMemo(() => Boolean(anchorEl), [anchorEl]);

  const handleNavigate = useCallback(
    () => router.push(props.btnLink ? props.btnLink : ""),
    [router]
  );
  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      if (props.disclaimer) {
        setAnchorEl((aele) => (aele ? null : event.currentTarget));
      } else {
        handleNavigate();
      }
    },
    [handleNavigate, props.disclaimer]
  );

  return (
    <div className={style.imageContainer}>
      <div className={style.image}>
        <Image
          className={props.borderRadius ? style.borderRadius : ""}
          src={props.image}
          alt={props.imageAlt ? props.imageAlt : props.btnName ?? ""}
          layout="responsive"
          width={479}
          height={345}
          style={{
            cursor: allowImgClickNavigate ? "pointer" : "default",
          }}
          onClick={allowImgClickNavigate ? handleNavigate : () => {}}
        />
      </div>

      {props.btnName && (
        <Button
          className={style.categoryBtn}
          tabIndex={0}
          onClick={handleNavigate}
        >
          <span>{props.btnName}</span>
        </Button>
      )}

      {props.disclaimerBtnBig && (
        <Button
          className={style.disclaimerBtnBig}
          tabIndex={0}
          onClick={handleNavigate}
        >
          <span>{props.disclaimerBtnBig}</span>
        </Button>
      )}

      {props.disclaimerBtn && (
        <>
          <Button className={style.disclaimerBtn} onClick={handleClick}>
            <span>{props.disclaimerBtn}</span>
          </Button>
          {props.disclaimer && (
            <Popper
              id={open ? "simple-popper" : undefined}
              open={open}
              anchorEl={anchorEl}
              placement="bottom"
              className={style.popperContainer}
            >
              <Box
                className={"popperDiv " + style.popperBox}
                dangerouslySetInnerHTML={{
                  __html: props.disclaimer as string,
                }}
              ></Box>
            </Popper>
          )}
        </>
      )}
    </div>
  );
};

export default ImageWithButton;
