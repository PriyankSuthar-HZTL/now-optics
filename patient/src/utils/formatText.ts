export const formatPhoneNumber = (number: string, change: boolean) => {
  let phonenumber = "";
  if (change) {
    const cleanedInput = number.replace(/\D/g, "");
    let formattedValue = "";
    for (let i = 0; i < cleanedInput.length; i++) {
      if (i === 0) {
        formattedValue = `(${cleanedInput[i]}`;
      } else if (i === 3) {
        formattedValue += `) ${cleanedInput[i]}`;
      } else if (i === 6) {
        formattedValue += `-${cleanedInput[i]}`;
      } else {
        formattedValue += cleanedInput[i];
      }
    }
    return formattedValue;
  } else {
    if (!!number) {
      phonenumber = phonenumber + `(${number.slice(0, 3)}) `;
      phonenumber = phonenumber + number.slice(3, 6);
      phonenumber = phonenumber + `-${number.slice(6, 10)}`;
    }
    return phonenumber;
  }
};
