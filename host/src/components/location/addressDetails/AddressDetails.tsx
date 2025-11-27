import { PhoneNumber, StoreDetailsDTO } from "@/types/store.type";
import style from "./AddressDetails.module.scss";
import Image from "next/image";
import StoreLocationIcon from "@root/assets/Images/icons/storeLocationIcon.svg";
import { useEffect, useState } from "react";
import { IMask } from "react-imask";
import { INPUT_MASK } from "@/constants/common.constants";
import { Button } from "@mui/material";
import CircleIcon from "@mui/icons-material/Circle";
import { getWeekday } from "@/utils/storeHourFormatter";
import { StoreHoursDTO } from "@/types/SideBar.types";
import PhoneIcon from '@mui/icons-material/Phone';
const AddressDetails = (props: {
  storeImageUrl: string;
  storeImageAltText: string;
  selectedStore: StoreDetailsDTO;
}) => {
  const { storeImageUrl, storeImageAltText, selectedStore } = props;
  const [googlePhoneNumber, setGooglePhoneNumber] = useState<string>("");
  const [servicesOffered, setServicesOffered] = useState<string[]>([]);
  const maskedMobile = IMask.createMask({
    mask: INPUT_MASK.MOBILE_NUMBER,
  });
  const getMaskedPhoneNumber = (phoneNumber: string) => {
    maskedMobile.resolve(phoneNumber);
    return maskedMobile.value;
  };
  const getServicesOffered = () => {
    const services = [];
    if (selectedStore.IsDryEyeExamEnabled) {
      services.push("Dry Eye Therapy");
    } 
    if (selectedStore.IsSpeakSpanish) {
      services.push("Hablamos Español");
    } 
    if (selectedStore.HasSameDayDelivery) {
      services.push("Same Day Service");
    }
    setServicesOffered(services);
  };

  useEffect(() => {
    if (selectedStore?.PhoneNumber.length) {
      const googlePhoneNumber = selectedStore?.PhoneNumber.find(
        (phone: PhoneNumber) => phone.Type?.toLowerCase() === "google"
      );
      if (googlePhoneNumber) {
        setGooglePhoneNumber(
          googlePhoneNumber.PhoneNumber
            ? getMaskedPhoneNumber(googlePhoneNumber.PhoneNumber)
            : ""
        );
      }
    }
    getServicesOffered();
  }, [selectedStore]);

  return (
    <div className={style.addressDetailsWrapper}>
      <div className={style.addressDetails}>
        <div className={style.background}></div>
        <div className={style.storeImage}>
          <Image
            src={storeImageUrl}
            width={535}
            height={357}
            alt={storeImageAltText}
            className={style.image}
          />
        </div>
        <div className={style.storeAddressWrapper}>
          <p className={style.heading}>Address</p>
          <div className={style.addressWrapper}>
            <Image
              src={StoreLocationIcon}
              width={24}
              height={24}
              alt="location"
            />
            <p className={style.address}>
              {selectedStore?.AddressLine1} {selectedStore?.City},&nbsp;
              {selectedStore?.StateCode}
              &nbsp;
              {selectedStore?.ZipCode}
            </p>
          </div>
          <div className={style.storeHours}>
            <p className={style.heading}>Store Hours</p>
            <div className={style.details}>
              {getWeekday(selectedStore?.WorkingHours || []).map(
                (storeHours: StoreHoursDTO, key: number) => {
                  return (
                    <div key={key} className={style.storeHoursTimingItem}>
                      <div className={style.day}>
                        <p className={style.normalDay}>{storeHours.day}</p>
                      </div>
                      <div className={style.status}>
                        <p className={style.normalStatus}>
                          {storeHours.status}
                        </p>
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          </div>
          {selectedStore?.PhoneNumber.length > 0 && googlePhoneNumber && (
            <Button
              className={style.phoneNumberBtn}
              component="a"
              href={"tel:" + googlePhoneNumber}
              startIcon={
                <PhoneIcon fontSize="small"/>
              }
            >
              {googlePhoneNumber}
            </Button>
          )}{" "}
          <div className={style.serviceWrapper}>
            {servicesOffered.map((service, index) => (
              <span key={index} className={style.serviceItem}>
                {service}
                {index < servicesOffered.length - 1 && (
                  <CircleIcon className={style.bulletIcon} />
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddressDetails;
