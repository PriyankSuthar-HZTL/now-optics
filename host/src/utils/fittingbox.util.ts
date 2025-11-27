// Utility functions for FittingBox integration

export const initiateFittingBox = () => {
  const existingScript = document.getElementById("fitting-box-script");
  if (!existingScript) {
    const script = document.createElement("script");
    script.src = "//vto-advanced-integration-api.fittingbox.com/index.js";
    script.async = true;
    script.id = "fitting-box-script";
    document.body.appendChild(script);
  }
};

export const removeFittingBox = () => {
  const existingScript = document.getElementById("fitting-box-script");
  if (existingScript) {
    existingScript.remove();
  }
};

export const loadFittingBox = (
  frame: string,
  id: string,
  fitmixRef: any,
  handleModalOnClose: any
) => {
  const params = {
    apiKey: process.env.NEXT_PUBLIC_FITTING_BOX_API_KEY,
    frame: frame,
    css: `
        #vtoAdvDisclaimer {
            font-family: Poppins, sans-serif;
            font-size: 14px;
        }

        #longText {
            font-family: Poppins, sans-serif;
            font-size: 14px;
        }

        #vtoAdvDisclaimerBtnAgree {
            font-weight: 600;
            text-transform: uppercase;
            background: #ff6200;
        }

        #vtoAdvDisclaimerBtnDisagree {
            font-weight: 600;
            text-transform: uppercase;
            background: #54565a;
            color: #fff;
        }
    `,
    onPrivacyTermsShown: () => {
      fitmixRef.current.style.zIndex = 2;
    },
    onAgreePrivacyTerms: () => {
      fitmixRef.current.style.zIndex = 0;
    },
    onDisagreePrivacyTerms: () => {
      fitmixRef.current.style.zIndex = 0;
      handleModalOnClose();
    },
    onStopVto: () => {
      fitmixRef.current.style.zIndex = 0;
      handleModalOnClose();
    },
  };
  return new Promise((resolve, reject) => {
    if (typeof (window as any) !== "undefined" && (window as any).FitMix) {
      (window as any).fitmixInstance = (window as any).FitMix.createWidget(
        id,
        params,
        () => {
          resolve(true);
        }
      );
    }
  });
};
