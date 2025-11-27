import { useRouter } from "next/router";
import { useEffect } from "react";

export function useTrackCustomerLeaveProductPage(event: ()=>void) {
  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = () => {

      if (router.asPath.includes("product")) {
        event()
      }

    };

    router.events.on('routeChangeStart', handleRouteChange);

    return () => {
      router.events.off('routeChangeStart', handleRouteChange);
    };
  }, [router]);


}


