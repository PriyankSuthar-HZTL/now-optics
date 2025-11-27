import { ITenantDetails } from "@/types/tenant.types";
import dynamic from "next/dynamic";
import Head from "next/head";

const WarrantyOrderComp = dynamic(() => import("patient/WarrantyOrder"), {
    ssr: false,
});

const WarrantyOrder = ({
    tenantDetails,
}: {
    tenantDetails: ITenantDetails;
}) => {
    return (
        <div>

            <Head>
                <title>{`Patient | Warranty Order | ${tenantDetails.name}`}</title>
                <meta
                    name="description"
                    content="We provide easy eye care. Prescription eyeglasses, sunglasses &amp; contacts at the lowest prices ✅ Book your eye exam or shop online now!"
                />
                <meta name="keywords" content="" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />

            </Head>
            <div>
                <WarrantyOrderComp />
            </div>
        </div>
    )
}

export default WarrantyOrder
