import React from "react";
import Link from "next/link";
import Image from "next/image";
import style from "./MobileSearch.module.scss";
import CloseIcon from "@mui/icons-material/Close";
import { Box, Drawer, IconButton } from "@mui/material";
import { ImageUrlConstants } from "@/constants/image.url.constants";
import { CustomerProductSearch } from "./CustomerProductSearch";
import { useRouter } from "next/router";

export function MobileSearchDrawer(props: { open: boolean, close: any }): React.JSX.Element {
  const router = useRouter();

  const handleClose = (redirect: boolean) => {
    if (redirect) {
      router.push("/");
    }
    props.close();
  }

  return (
    <Drawer
      anchor="right"
      open={props.open}
      ModalProps={{ keepMounted: true }}
      sx={{
        zIndex: 5001,
        "& .MuiDrawer-paper": {
          boxSizing: "border-box",
          width: "100%",
        },
      }}
    >
      <header className={style.header}>
        <Box
          className={`${style.logoSection}`}
        >
          <Link
            onClick={() => handleClose(true)}
            href="/">
            <Image
              className={style.mobileLogo}
              src={ImageUrlConstants.LOGO}
              alt="logo"
              width={142}
              height={60}
              fetchPriority="high"
            />
          </Link>
        </Box>
        <IconButton onClick={() => handleClose(true)}>
          <CloseIcon />
        </IconButton>
      </header>
      <section className={style.body}>
        <div className={style.searchSection}>
          <div className={style.searchBar}>
            <CustomerProductSearch isInsideDrawer={true} closeDrawer={handleClose} />
          </div>
        </div>
      </section>
    </Drawer>
  );
}
