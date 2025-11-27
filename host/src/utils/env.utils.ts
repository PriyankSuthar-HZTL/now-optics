export function attachEnvToWindow(initialData: any) {
  if (typeof window === "undefined") return;
  const keys = [
    "NEXT_PUBLIC_RECAPTCHA_ENABLE",
    "NEXT_PUBLIC_EMARSYS_TEST_MODE_ENABLE",
    "NEXT_PUBLIC_GUIDED_SALE_ENABLE",
    "NEXT_PUBLIC_STORE_AUTO_LOGOUT_ENABLE",
    "NEXT_PUBLIC_AI_CHATBOT_ENABLE"
  ];
  keys.forEach((key) => {
    if (initialData[key]) {
      (window as any)[key] = initialData[key];
    }
  });
}