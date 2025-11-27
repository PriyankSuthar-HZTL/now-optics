export const textToCamelCase = (value: string) => {
  let result =
    value.charAt(0).toLowerCase() + value.slice(1).split(" ").join("");
  return result;
};

//phonenumber = "xxxxxxxxxx";
// return formatPhonNumber (xxx) xxx-xxxx;

export const formatPhonNumber = (number: string) => {
  let phonenumber = "";
  if (!!number) {
    phonenumber = phonenumber + `(${number.slice(0, 3)}) `;
    phonenumber = phonenumber + number.slice(3, 6);
    phonenumber = phonenumber + `-${number.slice(6, 10)}`;
  }
  return phonenumber;
};

//phonenumber = "xxxxxxxxxx";
// return formatPhonNumber xxx-xxx-xxxx;

export const formatPhonNumberDashed = (number: string) => {
  let phonenumber = "";
  if (!!number) {
    phonenumber = phonenumber + `${number.slice(0, 3)}-`;
    phonenumber = phonenumber + number.slice(3, 6);
    phonenumber = phonenumber + `-${number.slice(6, 10)}`;
  }
  return phonenumber;
};
