import {
  Box,
  Typography,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  InputLabel,
  styled,
  TextField,
  FormHelperText,
  AlertColor,
} from "@mui/material";
import style from "./StoreDetailsSetup.module.scss";

import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import {
  StoreContentDTO,
  StoreDetailsPageDTO,
} from "@root/home/src/types/store.type";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import {
  SNACKBAR_COLOR_TYPE,
  isNumeric,
  isUrlValidRegex,
} from "@root/host/src/constants/common.constants";

import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  StoreDetailFormFields,
  StoreDetailsSetupLimits,
} from "@/constants/storeDetailsSetup.constants";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { FunctionComponent, useEffect, useState } from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import {
  FaqQnADataDTO,
  FeatureDTO,
  PromotionDataDTO,
  ReviewDataDTO,
  StoreDetailsSetupDTO,
  StoreSetupDTO,
} from "@/types/storeDetailssetup.types";
import { StoreDetailsSetUp } from "@/service/storedetails.service";
import StoreDetailSetupModal from "./StoreDetailSetupModal/StoreDetailSetupModal";
import { getTenantDetails } from "@root/host/src/utils/tenant.utils";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const BackdropLoader = dynamic(() => import("Host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const StoreDetails = dynamic(() => import("Home/Store"), {
  ssr: false,
  loading: () => <BackdropLoader openLoader={true} />,
}) as FunctionComponent<StoreDetailsPageDTO>;

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const CustomTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px !important", // Adjust the value as needed
  },
}));

const StoreDetail = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  storeId: number;
  storeSetupData: StoreSetupDTO;
  storeName: string;
}) => {
  const [expanded, setExpanded] = useState<string | false>("panel11");
  const [openStoreViewModal, setOpenStoreViewModal] = useState<boolean>(false);
  const handleClose = () => props.setModalOpen(false);
  const handleChange =
    (panel: string) => (event: React.SyntheticEvent, newExpanded: boolean) => {
      setExpanded(newExpanded ? panel : false);
    };
  const [brandName, setBrandName] = useState("");

  const [features, setFeatures] = useState<FeatureDTO[]>([
    {
      Id: 0,
      Description: "",
      Heading: "",
      Image: { AltText: "", ImageUrl: "", IsMobileOnly: false },
    },
  ]);
  const [promotions, setPromotions] = useState<PromotionDataDTO[]>([
    { Id: 0, PromotionalText: "", Disclaimer: "" },
  ]);
  const [faqs, setFaqs] = useState<FaqQnADataDTO[]>([
    { Id: 0, Question: "", Answer: "" },
  ]);
  const [reviews, setReviews] = useState<ReviewDataDTO[]>([
    {
      Id: 0,
      AuthorName: "",
      AuthorImage: "",
      Rating: null,
      Text: "",
      City: "",
      State: "",
    },
  ]);

  const { register, control, handleSubmit, setError, getValues } =
    useForm<StoreContentDTO>({
      mode: "all",
      defaultValues: {
        SEOTitle: props.storeSetupData?.SEOTitle,
        MetaDescription: props.storeSetupData?.MetaDescription,
        AboutEyeCareSection: {
          Type: props.storeSetupData?.Sections?.AboutEyeCareSection?.Type || "",
          Heading:
            props.storeSetupData?.Sections?.AboutEyeCareSection?.Heading || "",
          Description:
            props.storeSetupData?.Sections?.AboutEyeCareSection?.Description ||
            "",
          AnchorUrl:
            props.storeSetupData?.Sections?.AboutEyeCareSection?.AnchorUrl ||
            "",
          AnchorText:
            props.storeSetupData?.Sections?.AboutEyeCareSection?.AnchorText ||
            "",
          Features:
            props.storeSetupData?.Sections?.AboutEyeCareSection?.Features || [],
          Image: {
            AltText:
              props.storeSetupData?.Sections?.AboutEyeCareSection?.Image
                ?.AltText || "",
            ImageUrl:
              props.storeSetupData?.Sections?.AboutEyeCareSection?.Image
                ?.ImageUrl || "",
            IsMobileOnly: false,
          },
        },
        PromotionSection: {
          Type: props.storeSetupData?.Sections?.PromotionSection?.Type || "",
          Heading:
            props.storeSetupData?.Sections?.PromotionSection?.Heading || "",
          AnchorUrl:
            props.storeSetupData?.Sections?.PromotionSection?.AnchorUrl || "",
          AnchorText:
            props.storeSetupData?.Sections?.PromotionSection?.AnchorText || "",
          Promotions:
            props.storeSetupData?.Sections?.PromotionSection?.Promotions || [],
        },
        FAQSection: {
          Type: props.storeSetupData?.Sections?.FAQSection?.Type || "",
          Heading: props.storeSetupData?.Sections?.FAQSection?.Heading || "",
          AnchorUrl:
            props.storeSetupData?.Sections?.FAQSection?.AnchorUrl || "",
          AnchorText:
            props.storeSetupData?.Sections?.FAQSection?.AnchorText || "",
          Image: {
            AltText:
              props.storeSetupData?.Sections?.FAQSection?.Image?.AltText || "",
            ImageUrl:
              props.storeSetupData?.Sections?.FAQSection?.Image?.ImageUrl || "",
            IsMobileOnly: false,
          },
          FAQs: props.storeSetupData?.Sections?.FAQSection?.FAQs || [],
        },
        NearBySection: {
          Type: props.storeSetupData?.Sections?.NearBySection?.Type || "",
          Heading: props.storeSetupData?.Sections?.NearBySection?.Heading || "",
        },
        ReviewSection: {
          Type: props.storeSetupData?.Sections?.ReviewSection?.Type || "",
          Heading: props.storeSetupData?.Sections?.ReviewSection?.Heading || "",
          Reviews: props.storeSetupData?.Sections?.ReviewSection?.Reviews || [],
        },
      },
    });

  const {
    fields: fieldsFeatures,
    remove: removeFeatures,
    append: appendFeatures,
  } = useFieldArray({ control, name: "AboutEyeCareSection.Features" });

  const {
    fields: fieldsFaq,
    remove: removeFaq,
    append: appendFaq,
  } = useFieldArray({ control, name: "FAQSection.FAQs" });

  const {
    fields: fieldsPromotion,
    remove: removePromotion,
    append: appendPromotion,
  } = useFieldArray({ control, name: "PromotionSection.Promotions" });

  const {
    fields: fieldsReview,
    remove: removeReview,
    append: appendReview,
  } = useFieldArray({ control, name: "ReviewSection.Reviews" });

  const { showSnackBar } = useSnackBar();

  const htmlEncode = (input: string) => {
    return input
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  };

  const encodeHTML = () => {
    let encodeObj: {
      encodeFeature: FeatureDTO[];
      encodePromotion: PromotionDataDTO[];
      encodeFaq: FaqQnADataDTO[];
      encodeReviews: ReviewDataDTO[];
    } = {
      encodeFeature: [],
      encodePromotion: [],
      encodeFaq: [],
      encodeReviews: [],
    };
    if (getValues("AboutEyeCareSection.Features").length) {
      let _features = JSON.parse(
        JSON.stringify(getValues("AboutEyeCareSection.Features"))
      );
      _features.forEach((feature: FeatureDTO) => {
        feature.Heading = htmlEncode(feature.Heading);
        feature.Description = htmlEncode(feature.Description);
      });
      encodeObj.encodeFeature = [..._features];
    }

    if (getValues("PromotionSection.Promotions").length) {
      let _promotions = JSON.parse(
        JSON.stringify(getValues("PromotionSection.Promotions"))
      );
      _promotions.forEach((promotion: PromotionDataDTO) => {
        promotion.PromotionalText = htmlEncode(promotion.PromotionalText);
        promotion.Disclaimer = htmlEncode(promotion.Disclaimer);
      });
      encodeObj.encodePromotion = [..._promotions];
    }

    if (getValues("FAQSection.FAQs").length) {
      let _faq = JSON.parse(JSON.stringify(getValues("FAQSection.FAQs")));
      _faq.forEach((faq: FaqQnADataDTO) => {
        faq.Question = htmlEncode(faq.Question);
        faq.Answer = htmlEncode(faq.Answer);
      });
      encodeObj.encodeFaq = [..._faq];
    }

    if (getValues("ReviewSection.Reviews").length) {
      let _reviews = JSON.parse(
        JSON.stringify(getValues("ReviewSection.Reviews"))
      );
      _reviews.forEach((review: ReviewDataDTO) => {
        review.AuthorName = htmlEncode(review.AuthorName);
        review.City = htmlEncode(review.City);
        review.State = htmlEncode(review.State);
        review.Text = htmlEncode(review.Text);
        review.Rating = +review.Rating!;
      });
      encodeObj.encodeReviews = [..._reviews];
    }

    return encodeObj;
  };

  const blockInvalidChar = (e: any) =>
    ["e", "E", "+", "-"].includes(e.key) && e.preventDefault();

  const onSubmit = (data: StoreContentDTO) => {
    const encodeRes = encodeHTML();
    const postObject: StoreDetailsSetupDTO = {
      Id: props.storeId,
      SEOTitle: data.SEOTitle,
      MetaDescription: data.MetaDescription,
      Sections: [
        {
          Type: "AboutEyeCareSection",
          Heading: htmlEncode(data.AboutEyeCareSection.Heading),
          Description: htmlEncode(data.AboutEyeCareSection.Description),
          AnchorUrl: "schedule-exam",
          AnchorText: "BOOK EYE EXAM",
          Features: encodeRes.encodeFeature,
          Image: {
            ImageUrl: data.AboutEyeCareSection.Image.ImageUrl,
            IsMobileOnly: false,
            AltText: `${brandName}: Eye Care and Eyewear in Killeen`,
          },
        },
        {
          Type: "PromotionSection",
          Heading: htmlEncode(data.PromotionSection.Heading),
          Promotions: encodeRes.encodePromotion,
          AnchorText: "schedule-exam",
          AnchorUrl: "SCHEDULE AN EYE EXAM",
        },
        {
          Type: "FAQSection",
          Heading: htmlEncode(data.FAQSection.Heading),
          Image: {
            ImageUrl: data.FAQSection.Image.ImageUrl,
            IsMobileOnly: false,
            AltText: data.FAQSection.Image.AltText,
          },
          AnchorUrl: "schedule-exam",
          AnchorText: "BOOK EYE EXAM",
          FAQs: encodeRes.encodeFaq,
        },
        {
          Type: "NearBySection",
          Heading: htmlEncode(data.NearBySection.Heading),
          AnchorUrl: "schedule-exam",
        },
        {
          Type: "ReviewSection",
          Heading: htmlEncode(data.ReviewSection.Heading),
          Reviews: encodeRes.encodeReviews,
        },
      ],
    };

    StoreDetailsSetUp(postObject)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        handleClose();
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const onError = (errors: any, e: any) => {
    if (Object.keys(errors).length) {
      showSnackBar(
        StoreDetailFormFields.ERROR_MESSAGE.FORM_VALIDATION_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      return;
    }
  };

  useEffect(() => {
    if (props.storeSetupData?.Sections?.AboutEyeCareSection?.Features?.length)
      setFeatures([
        ...props.storeSetupData?.Sections?.AboutEyeCareSection?.Features,
      ]);
    if (props.storeSetupData?.Sections?.PromotionSection?.Promotions?.length)
      setPromotions([
        ...props.storeSetupData?.Sections?.PromotionSection?.Promotions,
      ]);
    if (props.storeSetupData?.Sections?.FAQSection?.FAQs?.length)
      setFaqs([...props.storeSetupData?.Sections?.FAQSection?.FAQs]);
    if (props.storeSetupData?.Sections?.ReviewSection?.Reviews?.length)
      setReviews([...props.storeSetupData?.Sections?.ReviewSection?.Reviews]);
  }, []);

  useEffect(() => {
    setBrandName(getTenantDetails().name);
  }, []);

  return (
    <Box className={style.addStoreModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          Store Details Setup
        </Typography>
        <Button
          className={style.crossBtn}
          data-testid="add-store-modal-close-button"
          onClick={handleClose}
        >
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box component="form" onSubmit={handleSubmit(onSubmit, onError)}>
        <Box className={style.accordions}>
          <Accordion
            expanded={expanded === "panel11"}
            onChange={handleChange("panel11")}
            classes={{ root: style.accordionRoot }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel11a-content"
              id="panel11a-header"
              classes={{
                content: style.accordionSummary,
                root: style.summaryRoot,
              }}
            >
              <Typography className={style.accordionTitle}>SEO</Typography>
            </AccordionSummary>
            <AccordionDetails className={style.accordionDetails}>
              <Box className={`${style.formGroup} ${style.border}`}>
                <Controller
                  name="SEOTitle"
                  control={control}
                  render={({ field, fieldState }) => (
                    <div>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="seoTitle"
                      >
                        Title*
                      </InputLabel>
                      <CustomTextField
                        margin="normal"
                        variant="outlined"
                        fullWidth
                        id="seoTitle"
                        placeholder={
                          StoreDetailFormFields.PLACEHOLDER.SEO_TITLE
                        }
                        className={style.textInput}
                        value={field.value}
                        {...register("SEOTitle", {
                          required: {
                            value: true,
                            message:
                              StoreDetailFormFields.ERROR_MESSAGE.SEO_TITLE,
                          },
                        })}
                        onBlur={(e) => {
                          field.onBlur();
                        }}
                        error={!!fieldState?.error}
                      />
                      {!!fieldState?.error && (
                        <FormHelperText className={style.error}>
                          {fieldState?.error?.message}
                        </FormHelperText>
                      )}
                    </div>
                  )}
                />
              </Box>
              <Box className={`${style.formGroup}`}>
                <Controller
                  name="MetaDescription"
                  control={control}
                  render={({ field, fieldState }) => (
                    <div>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="MetaDescription"
                      >
                        Description*
                      </InputLabel>
                      <CustomTextField
                        margin="normal"
                        variant="outlined"
                        fullWidth
                        id="MetaDescription"
                        placeholder={
                          StoreDetailFormFields.PLACEHOLDER.SEO_DESCRIPTION
                        }
                        className={style.textInput}
                        value={field.value}
                        {...register("MetaDescription", {
                          required: {
                            value: true,
                            message:
                              StoreDetailFormFields.ERROR_MESSAGE
                                .SEO_DESCRIPTION,
                          },
                        })}
                        onBlur={(e) => {
                          field.onBlur();
                        }}
                        error={!!fieldState?.error}
                      />
                      {!!fieldState?.error && (
                        <FormHelperText className={style.error}>
                          {fieldState?.error?.message}
                        </FormHelperText>
                      )}
                    </div>
                  )}
                />
              </Box>
            </AccordionDetails>
          </Accordion>
          <Accordion
            expanded={expanded === "panel1"}
            onChange={handleChange("panel1")}
            classes={{ root: style.accordionRoot }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1a-content"
              id="panel1a-header"
              classes={{
                content: style.accordionSummary,
                root: style.summaryRoot,
              }}
            >
              <Typography className={style.accordionTitle}>
                Upload Store Banner
              </Typography>
            </AccordionSummary>
            <AccordionDetails className={style.accordionDetails}>
              <Box className={`${style.formGroup} ${style.border}`}>
                <Controller
                  name="AboutEyeCareSection.Image.ImageUrl"
                  control={control}
                  render={({ field, fieldState }) => (
                    <div>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="aboutEyeCareBanner"
                      >
                        Upload Banner*
                      </InputLabel>
                      <CustomTextField
                        margin="normal"
                        variant="outlined"
                        fullWidth
                        id="aboutEyeCareBanner"
                        placeholder={
                          StoreDetailFormFields.PLACEHOLDER.UPLOAD_BANNER
                        }
                        className={style.textInput}
                        value={field.value}
                        {...register("AboutEyeCareSection.Image.ImageUrl", {
                          required: {
                            value: true,
                            message:
                              StoreDetailFormFields.ERROR_MESSAGE.UPLOAD_BANNER,
                          },
                          validate: (value) => {
                            if (value) {
                              return (
                                isUrlValidRegex.test(value) ||
                                StoreDetailFormFields.ERROR_MESSAGE.FAQ_IMAGE
                                  .valid
                              );
                            }
                          },
                        })}
                        onBlur={(e) => {
                          field.onBlur();
                        }}
                        error={!!fieldState?.error}
                      />
                      {!!fieldState?.error && (
                        <FormHelperText className={style.error}>
                          {fieldState?.error?.message}
                        </FormHelperText>
                      )}
                    </div>
                  )}
                />
              </Box>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel2"}
            onChange={handleChange("panel2")}
            classes={{ root: style.accordionRoot }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1a-content"
              id="panel1a-header"
              classes={{
                content: style.accordionSummary,
                root: style.summaryRoot,
              }}
            >
              <Typography className={style.accordionTitle}>
                About Eye Care Section
              </Typography>
            </AccordionSummary>
            <AccordionDetails className={style.accordionDetails}>
              <Box
                className={`${style.formGroup} ${style.grid} ${style.border}`}
              >
                <Controller
                  name="AboutEyeCareSection.Heading"
                  control={control}
                  render={({ field, fieldState }) => (
                    <div>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="aboutEyeCareHeading"
                      >
                        Heading*
                      </InputLabel>
                      <CustomTextField
                        margin="normal"
                        variant="outlined"
                        fullWidth
                        id="aboutEyeCareHeading"
                        placeholder={
                          StoreDetailFormFields.PLACEHOLDER
                            .ABOUT_EYE_CARE_HEADING
                        }
                        className={style.textInput}
                        value={field.value}
                        {...register("AboutEyeCareSection.Heading", {
                          required: {
                            value: true,
                            message:
                              StoreDetailFormFields.ERROR_MESSAGE
                                .ABOUT_EYE_CARE_HEADING,
                          },
                        })}
                        onBlur={(e) => {
                          field.onBlur();
                        }}
                        error={!!fieldState?.error}
                      />
                      {!!fieldState?.error && (
                        <FormHelperText className={style.error}>
                          {fieldState?.error?.message}
                        </FormHelperText>
                      )}
                    </div>
                  )}
                />
                <Controller
                  name="AboutEyeCareSection.Description"
                  control={control}
                  render={({ field, fieldState }) => (
                    <div>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="aboutEyeCareDescription"
                      >
                        Description*
                      </InputLabel>
                      <CustomTextField
                        margin="normal"
                        variant="outlined"
                        fullWidth
                        id="aboutEyeCareDescription"
                        placeholder={
                          StoreDetailFormFields.PLACEHOLDER
                            .ABOUT_EYE_CARE_DESCRIPTION
                        }
                        className={style.textInput}
                        value={field.value}
                        {...register("AboutEyeCareSection.Description", {
                          required: {
                            value: true,
                            message:
                              StoreDetailFormFields.ERROR_MESSAGE
                                .ABOUT_EYE_CARE_DESCRIPTION,
                          },
                        })}
                        onBlur={(e) => {
                          field.onBlur();
                        }}
                        error={!!fieldState?.error}
                      />
                      {!!fieldState?.error && (
                        <FormHelperText className={style.error}>
                          {fieldState?.error?.message}
                        </FormHelperText>
                      )}
                    </div>
                  )}
                />
              </Box>
              <h4 className={style.subHeading}>Features</h4>
              <Box>
                {fieldsFeatures.map((field, index) => (
                  <Box key={index}>
                    <Box className={style.formBox}>
                      <Box className={`${style.formGroup} ${style.grid}`}>
                        <Controller
                          name={`AboutEyeCareSection.Features.${index}.Heading`}
                          control={control}
                          render={({ field, fieldState }) => (
                            <div>
                              <InputLabel
                                className={style.inputLabel}
                                htmlFor="aboutEyeCareHeading"
                              >
                                Heading*
                              </InputLabel>
                              <CustomTextField
                                margin="normal"
                                variant="outlined"
                                fullWidth
                                id="aboutEyeCareHeading"
                                placeholder={
                                  StoreDetailFormFields.PLACEHOLDER
                                    .ABOUT_EYE_CARE_FEATURE_HEADING
                                }
                                className={style.textInput}
                                value={field.value}
                                {...register(
                                  `AboutEyeCareSection.Features.${index}.Heading`,
                                  {
                                    required: {
                                      value: true,
                                      message:
                                        StoreDetailFormFields.ERROR_MESSAGE
                                          .ABOUT_EYE_CARE_FEATURE_HEADING,
                                    },
                                  }
                                )}
                                onBlur={(e) => {
                                  field.onBlur();
                                }}
                                error={!!fieldState?.error}
                              />
                              {!!fieldState?.error && (
                                <FormHelperText className={style.error}>
                                  {fieldState?.error?.message}
                                </FormHelperText>
                              )}
                            </div>
                          )}
                        />
                        <Controller
                          name={`AboutEyeCareSection.Features.${index}.Image.ImageUrl`}
                          control={control}
                          render={({ field, fieldState }) => (
                            <div>
                              <InputLabel
                                className={style.inputLabel}
                                htmlFor="aboutEyeCareFeatureImage"
                              >
                                Image*
                              </InputLabel>
                              <CustomTextField
                                margin="normal"
                                variant="outlined"
                                fullWidth
                                id="aboutEyeCareFeatureImage"
                                placeholder={
                                  StoreDetailFormFields.PLACEHOLDER
                                    .ABOUT_EYE_CARE_FEATURE_IMAGE
                                }
                                className={style.textInput}
                                value={field.value}
                                {...register(
                                  `AboutEyeCareSection.Features.${index}.Image.ImageUrl`,
                                  {
                                    required: {
                                      value: true,
                                      message:
                                        StoreDetailFormFields.ERROR_MESSAGE
                                          .ABOUT_EYE_CARE_FEATURE_IMAGE.req,
                                    },
                                    validate: (value) => {
                                      if (value) {
                                        return (
                                          isUrlValidRegex.test(value) ||
                                          StoreDetailFormFields.ERROR_MESSAGE
                                            .ABOUT_EYE_CARE_FEATURE_IMAGE.valid
                                        );
                                      }
                                    },
                                  }
                                )}
                                onBlur={(e) => {
                                  field.onBlur();
                                }}
                                error={!!fieldState?.error}
                              />
                              {!!fieldState?.error && (
                                <FormHelperText className={style.error}>
                                  {fieldState?.error?.message}
                                </FormHelperText>
                              )}
                            </div>
                          )}
                        />
                      </Box>
                      <Box className={style.formGroup}>
                        <Controller
                          name={`AboutEyeCareSection.Features.${index}.Description`}
                          control={control}
                          render={({ field, fieldState }) => (
                            <div>
                              <InputLabel
                                className={style.inputLabel}
                                htmlFor="Description"
                              >
                                Description*
                              </InputLabel>
                              <CustomTextField
                                margin="normal"
                                variant="outlined"
                                fullWidth
                                id="Description"
                                placeholder={
                                  StoreDetailFormFields.PLACEHOLDER
                                    .ABOUT_EYE_CARE_FEATURE_DESCRIPTION
                                }
                                className={style.textInput}
                                value={field.value}
                                {...register(
                                  `AboutEyeCareSection.Features.${index}.Description`,
                                  {
                                    required: {
                                      value: true,
                                      message:
                                        StoreDetailFormFields.ERROR_MESSAGE
                                          .ABOUT_EYE_CARE_FEATURE_DESCRIPTION,
                                    },
                                  }
                                )}
                                onBlur={(e) => {
                                  field.onBlur();
                                }}
                              />
                              {!!fieldState?.error && (
                                <FormHelperText className={style.error}>
                                  {fieldState?.error?.message}
                                </FormHelperText>
                              )}
                            </div>
                          )}
                        />
                      </Box>
                    </Box>
                    {fieldsFeatures.length > 1 ? (
                      index === 0 ? null : (
                        <Button
                          className={style.removeButton}
                          onClick={() => removeFeatures(index)}
                        >
                          Remove
                        </Button>
                      )
                    ) : null}
                  </Box>
                ))}
                {fieldsFeatures.length <
                StoreDetailsSetupLimits.FEATURE_LIMIT ? (
                  <Box>
                    <Button
                      className={`rightAlignedActionBtn ${style.addMoreButton}`}
                      onClick={() =>
                        appendFeatures({
                          Description: "",
                          Heading: "",
                          Image: {
                            ImageUrl: "",
                            AltText: "",
                            IsMobileOnly: false,
                          },
                        })
                      }
                    >
                      + Add Feature
                    </Button>
                  </Box>
                ) : null}
              </Box>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel3"}
            onChange={handleChange("panel3")}
            classes={{ root: style.accordionRoot }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1a-content"
              id="panel1a-header"
              classes={{
                content: style.accordionSummary,
                root: style.summaryRoot,
              }}
            >
              <Typography className={style.accordionTitle}>
                Promotion Section
              </Typography>
            </AccordionSummary>
            <AccordionDetails className={style.accordionDetails}>
              <Box className={`${style.formGroup}  ${style.border}`}>
                <Controller
                  name="PromotionSection.Heading"
                  control={control}
                  render={({ field, fieldState }) => (
                    <div>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="promotionHeading"
                      >
                        Heading*
                      </InputLabel>
                      <CustomTextField
                        margin="normal"
                        variant="outlined"
                        fullWidth
                        id="promotionHeading"
                        placeholder={
                          StoreDetailFormFields.PLACEHOLDER.PROMOTION_HEADING
                        }
                        className={style.textInput}
                        value={field.value}
                        {...register("PromotionSection.Heading", {
                          required: {
                            value: true,
                            message:
                              StoreDetailFormFields.ERROR_MESSAGE
                                .PROMOTION_HEADING,
                          },
                        })}
                        onBlur={(e) => {
                          field.onBlur();
                        }}
                        error={!!fieldState?.error}
                      />
                      {!!fieldState?.error && (
                        <FormHelperText className={style.error}>
                          {fieldState?.error?.message}
                        </FormHelperText>
                      )}
                    </div>
                  )}
                />
              </Box>
              <h4 className={style.subHeading}>Promotions</h4>
              <Box>
                {fieldsPromotion.map((field, index) => (
                  <Box key={field.Id}>
                    <Box className={style.formBox}>
                      <Box className={`${style.formGroup} ${style.grid}`}>
                        <Controller
                          name={`PromotionSection.Promotions.${index}.PromotionalText`}
                          control={control}
                          render={({ field, fieldState }) => (
                            <div>
                              <InputLabel
                                className={style.inputLabel}
                                htmlFor="permissionHeading"
                              >
                                Promotional Text*
                              </InputLabel>
                              <CustomTextField
                                margin="normal"
                                variant="outlined"
                                fullWidth
                                id="permissionHeading"
                                placeholder={
                                  StoreDetailFormFields.PLACEHOLDER
                                    .PROMOTION_TEXT
                                }
                                className={style.textInput}
                                value={field.value}
                                {...register(
                                  `PromotionSection.Promotions.${index}.PromotionalText`,
                                  {
                                    required: {
                                      value: true,
                                      message:
                                        StoreDetailFormFields.ERROR_MESSAGE
                                          .PROMOTION_TEXT,
                                    },
                                  }
                                )}
                                onBlur={(e) => {
                                  field.onBlur();
                                }}
                                error={!!fieldState?.error}
                              />
                              {!!fieldState?.error && (
                                <FormHelperText className={style.error}>
                                  {fieldState?.error?.message}
                                </FormHelperText>
                              )}
                            </div>
                          )}
                        />
                        <Controller
                          name={`PromotionSection.Promotions.${index}.Disclaimer`}
                          control={control}
                          render={({ field, fieldState }) => (
                            <div>
                              <InputLabel
                                className={style.inputLabel}
                                htmlFor="promotionDisclaimer"
                              >
                                Disclaimer*
                              </InputLabel>
                              <CustomTextField
                                margin="normal"
                                variant="outlined"
                                fullWidth
                                id="promotionDisclaimer"
                                placeholder={
                                  StoreDetailFormFields.PLACEHOLDER
                                    .PROMOTION_DISCLAIMER
                                }
                                className={style.textInput}
                                value={field.value}
                                {...register(
                                  `PromotionSection.Promotions.${index}.Disclaimer`,
                                  {
                                    required: {
                                      value: true,
                                      message:
                                        StoreDetailFormFields.ERROR_MESSAGE
                                          .PROMOTION_DISCLAIMER,
                                    },
                                  }
                                )}
                                onBlur={(e) => {
                                  field.onBlur();
                                }}
                                error={!!fieldState?.error}
                              />
                              {!!fieldState?.error && (
                                <FormHelperText className={style.error}>
                                  {fieldState?.error?.message}
                                </FormHelperText>
                              )}
                            </div>
                          )}
                        />
                      </Box>
                    </Box>
                    {fieldsPromotion.length > 1 ? (
                      index === 0 ? null : (
                        <Button
                          className={style.removeButton}
                          onClick={() => removePromotion(index)}
                        >
                          Remove
                        </Button>
                      )
                    ) : null}
                  </Box>
                ))}
                {fieldsPromotion.length <
                StoreDetailsSetupLimits.PROMOTION_LIMIT ? (
                  <Box>
                    <Button
                      className={`rightAlignedActionBtn ${style.addMoreButton}`}
                      onClick={() =>
                        appendPromotion({
                          PromotionalText: "",
                          Disclaimer: "",
                        })
                      }
                    >
                      + Add Promotion
                    </Button>
                  </Box>
                ) : null}
              </Box>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel4"}
            onChange={handleChange("panel4")}
            classes={{ root: style.accordionRoot }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1a-content"
              id="panel1a-header"
              classes={{
                content: style.accordionSummary,
                root: style.summaryRoot,
              }}
            >
              <Typography className={style.accordionTitle}>
                FAQ Section
              </Typography>
            </AccordionSummary>
            <AccordionDetails className={style.accordionDetails}>
              <Box className={`${style.formGroup} ${style.border}`}>
                <Controller
                  name="FAQSection.Heading"
                  control={control}
                  render={({ field, fieldState }) => (
                    <div>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="faqHeading"
                      >
                        Heading*
                      </InputLabel>
                      <CustomTextField
                        margin="normal"
                        variant="outlined"
                        fullWidth
                        id="faqHeading"
                        placeholder={
                          StoreDetailFormFields.PLACEHOLDER.FAQ_HEADING
                        }
                        className={style.textInput}
                        value={field.value}
                        {...register("FAQSection.Heading", {
                          required: {
                            value: true,
                            message:
                              StoreDetailFormFields.ERROR_MESSAGE.FAQ_HEADING,
                          },
                        })}
                        onBlur={(e) => {
                          field.onBlur();
                        }}
                        error={!!fieldState?.error}
                      />
                      {!!fieldState?.error && (
                        <FormHelperText className={style.error}>
                          {fieldState?.error?.message}
                        </FormHelperText>
                      )}
                    </div>
                  )}
                />
              </Box>
              <Box className={`${style.formGroup} ${style.grid}`}>
                <Controller
                  name="FAQSection.Image.ImageUrl"
                  control={control}
                  render={({ field, fieldState }) => (
                    <div>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="faqImageUrl"
                      >
                        Image*
                      </InputLabel>
                      <CustomTextField
                        margin="normal"
                        variant="outlined"
                        fullWidth
                        id="faqImageUrl"
                        placeholder={
                          StoreDetailFormFields.PLACEHOLDER.FAQ_IMAGE
                        }
                        className={style.textInput}
                        value={field.value}
                        {...register("FAQSection.Image.ImageUrl", {
                          required: {
                            value: true,
                            message:
                              StoreDetailFormFields.ERROR_MESSAGE.FAQ_IMAGE.req,
                          },
                          validate: (value) => {
                            if (value) {
                              return (
                                isUrlValidRegex.test(value) ||
                                StoreDetailFormFields.ERROR_MESSAGE.FAQ_IMAGE
                                  .valid
                              );
                            }
                          },
                        })}
                        onBlur={(e) => {
                          field.onBlur();
                        }}
                        error={!!fieldState?.error}
                      />
                      {!!fieldState?.error && (
                        <FormHelperText className={style.error}>
                          {fieldState?.error?.message}
                        </FormHelperText>
                      )}
                    </div>
                  )}
                />
                <Controller
                  name="FAQSection.Image.AltText"
                  control={control}
                  render={({ field, fieldState }) => (
                    <div>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="faqImagAltText"
                      >
                        Image Alt Text
                      </InputLabel>
                      <CustomTextField
                        margin="normal"
                        variant="outlined"
                        fullWidth
                        id="faqImageAltText"
                        placeholder={
                          StoreDetailFormFields.PLACEHOLDER.FAQ_IMAGE_ALT_TEXT
                        }
                        className={style.textInput}
                        value={field.value}
                        {...register("FAQSection.Image.AltText", {})}
                        onBlur={(e) => {
                          field.onBlur();
                        }}
                        error={!!fieldState?.error}
                      />
                      {!!fieldState?.error && (
                        <FormHelperText className={style.error}>
                          {fieldState?.error?.message}
                        </FormHelperText>
                      )}
                    </div>
                  )}
                />
              </Box>
              <h4 className={style.subHeading}>FAQs</h4>
              <Box>
                {fieldsFaq.map((eachFaq, index) => (
                  <Box key={eachFaq.Id}>
                    <Box className={style.formBox}>
                      <Box className={`${style.formGroup} ${style.grid}`}>
                        <Controller
                          name={`FAQSection.FAQs.${index}.Question`}
                          control={control}
                          render={({ field, fieldState }) => (
                            <div>
                              <InputLabel
                                className={style.inputLabel}
                                htmlFor="faqQuestion"
                              >
                                Question*
                              </InputLabel>
                              <CustomTextField
                                margin="normal"
                                variant="outlined"
                                fullWidth
                                id="faqQuestion"
                                placeholder={
                                  StoreDetailFormFields.PLACEHOLDER.FAQ_QUESTION
                                }
                                className={style.textInput}
                                value={field.value}
                                {...register(
                                  `FAQSection.FAQs.${index}.Question`,
                                  {
                                    required: {
                                      value: true,
                                      message:
                                        StoreDetailFormFields.ERROR_MESSAGE
                                          .FAQ_QUESTION,
                                    },
                                  }
                                )}
                                onBlur={(e) => {
                                  field.onBlur();
                                }}
                                error={!!fieldState?.error}
                              />
                              {!!fieldState?.error && (
                                <FormHelperText className={style.error}>
                                  {fieldState?.error?.message}
                                </FormHelperText>
                              )}
                            </div>
                          )}
                        />
                        <Controller
                          name={`FAQSection.FAQs.${index}.Answer`}
                          control={control}
                          render={({ field, fieldState }) => (
                            <div>
                              <InputLabel
                                className={style.inputLabel}
                                htmlFor="promotionDisclaimer"
                              >
                                Answer*
                              </InputLabel>
                              <CustomTextField
                                margin="normal"
                                variant="outlined"
                                fullWidth
                                id="promotionDisclaimer"
                                placeholder={
                                  StoreDetailFormFields.PLACEHOLDER.FAQ_ANSWER
                                }
                                className={style.textInput}
                                value={field.value}
                                {...register(
                                  `FAQSection.FAQs.${index}.Answer`,
                                  {
                                    required: {
                                      value: true,
                                      message:
                                        StoreDetailFormFields.ERROR_MESSAGE
                                          .FAQ_ANSWER,
                                    },
                                  }
                                )}
                                onBlur={(e) => {
                                  field.onBlur();
                                }}
                                error={!!fieldState?.error}
                              />
                              {!!fieldState?.error && (
                                <FormHelperText className={style.error}>
                                  {fieldState?.error?.message}
                                </FormHelperText>
                              )}
                            </div>
                          )}
                        />
                      </Box>
                    </Box>
                    {fieldsFaq.length > 1 ? (
                      index === 0 ? null : (
                        <Button
                          className={style.removeButton}
                          onClick={() => removeFaq(index)}
                        >
                          Remove
                        </Button>
                      )
                    ) : null}
                  </Box>
                ))}
                {fieldsFaq.length < StoreDetailsSetupLimits.FAQ_LIMIT ? (
                  <Box>
                    <Button
                      className={`rightAlignedActionBtn ${style.addMoreButton}`}
                      onClick={() =>
                        appendFaq({
                          Question: "",
                          Answer: "",
                        })
                      }
                    >
                      + Add Faq
                    </Button>
                  </Box>
                ) : null}
              </Box>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel5"}
            onChange={handleChange("panel5")}
            classes={{ root: style.accordionRoot }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1a-content"
              id="panel1a-header"
              classes={{
                content: style.accordionSummary,
                root: style.summaryRoot,
              }}
            >
              <Typography className={style.accordionTitle}>
                Near By Section
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Box className={`${style.formGroup} ${style.border}`}>
                <Controller
                  name="NearBySection.Heading"
                  control={control}
                  render={({ field, fieldState }) => (
                    <div>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="nearByHeading"
                      >
                        Heading*
                      </InputLabel>
                      <CustomTextField
                        margin="normal"
                        variant="outlined"
                        fullWidth
                        id="nearByHeading"
                        placeholder={
                          StoreDetailFormFields.PLACEHOLDER
                            .NEAR_BY_SECTION_HEADING
                        }
                        className={style.textInput}
                        value={field.value}
                        {...register("NearBySection.Heading", {
                          required: {
                            value: true,
                            message:
                              StoreDetailFormFields.ERROR_MESSAGE
                                .NEAR_BY_SECTION_HEADING,
                          },
                        })}
                        onBlur={(e) => {
                          field.onBlur();
                        }}
                        error={!!fieldState?.error}
                      />
                      {!!fieldState?.error && (
                        <FormHelperText className={style.error}>
                          {fieldState?.error?.message}
                        </FormHelperText>
                      )}
                    </div>
                  )}
                />
              </Box>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded === "panel6"}
            onChange={handleChange("panel6")}
            classes={{ root: style.accordionRoot }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1a-content"
              id="panel1a-header"
              classes={{
                content: style.accordionSummary,
                root: style.summaryRoot,
              }}
            >
              <Typography className={style.accordionTitle}>
                Review Section
              </Typography>
            </AccordionSummary>
            <AccordionDetails className={style.accordionDetails}>
              <Box className={`${style.formGroup} ${style.border}`}>
                <Controller
                  name="ReviewSection.Heading"
                  control={control}
                  render={({ field, fieldState }) => (
                    <div>
                      <InputLabel
                        className={style.inputLabel}
                        htmlFor="reviewHeading"
                      >
                        Heading*
                      </InputLabel>
                      <CustomTextField
                        margin="normal"
                        variant="outlined"
                        fullWidth
                        id="reviewHeading"
                        placeholder={
                          StoreDetailFormFields.PLACEHOLDER.REVIEW_HEADING
                        }
                        className={style.textInput}
                        value={field.value}
                        {...register("ReviewSection.Heading", {
                          required: {
                            value: true,
                            message:
                              StoreDetailFormFields.ERROR_MESSAGE
                                .REVIEW_HEADING,
                          },
                        })}
                        onBlur={(e) => {
                          field.onBlur();
                        }}
                        error={!!fieldState?.error}
                      />
                      {!!fieldState?.error && (
                        <FormHelperText className={style.error}>
                          {fieldState?.error?.message}
                        </FormHelperText>
                      )}
                    </div>
                  )}
                />
              </Box>
              <h4 className={style.subHeading}>Reviews</h4>
              <Box>
                {fieldsReview.map((item, index) => (
                  <Box key={index}>
                    <Box className={style.formBox}>
                      <Box className={`${style.formGroup} ${style.grid}`}>
                        <Controller
                          name={`ReviewSection.Reviews.${index}.AuthorName`}
                          control={control}
                          render={({ field, fieldState }) => (
                            <div>
                              <InputLabel
                                className={style.inputLabel}
                                htmlFor="reviewAuthorName"
                              >
                                Author Name*
                              </InputLabel>
                              <CustomTextField
                                margin="normal"
                                variant="outlined"
                                fullWidth
                                id="reviewAuthorName"
                                placeholder={
                                  StoreDetailFormFields.PLACEHOLDER
                                    .REVIEW_AUTHOR_NAME
                                }
                                className={style.textInput}
                                value={field.value}
                                {...register(
                                  `ReviewSection.Reviews.${index}.AuthorName`,
                                  {
                                    required: {
                                      value: true,
                                      message:
                                        StoreDetailFormFields.ERROR_MESSAGE
                                          .REVIEW_AUTHOR_NAME,
                                    },
                                  }
                                )}
                                onBlur={(e) => {
                                  field.onBlur();
                                }}
                                error={!!fieldState?.error}
                              />
                              {!!fieldState?.error && (
                                <FormHelperText className={style.error}>
                                  {fieldState?.error?.message}
                                </FormHelperText>
                              )}
                            </div>
                          )}
                        />
                        <Controller
                          name={`ReviewSection.Reviews.${index}.AuthorImage`}
                          control={control}
                          render={({ field, fieldState }) => (
                            <div>
                              <InputLabel
                                className={style.inputLabel}
                                htmlFor="reviewAuthorImage"
                              >
                                Author Image
                              </InputLabel>
                              <CustomTextField
                                margin="normal"
                                variant="outlined"
                                fullWidth
                                id="reviewAuthorImage"
                                placeholder={
                                  StoreDetailFormFields.PLACEHOLDER
                                    .REVIEW_AUTHOR_IMAGE
                                }
                                className={style.textInput}
                                value={field.value}
                                {...register(
                                  `ReviewSection.Reviews.${index}.AuthorImage`,
                                  {}
                                )}
                                onBlur={(e) => {
                                  field.onBlur();
                                }}
                                error={!!fieldState?.error}
                              />
                            </div>
                          )}
                        />
                        <Controller
                          name={`ReviewSection.Reviews.${index}.Rating`}
                          control={control}
                          render={({ field, fieldState }) => (
                            <div>
                              <InputLabel
                                className={style.inputLabel}
                                htmlFor="reviewRating"
                              >
                                Rating*
                              </InputLabel>
                              <CustomTextField
                                margin="normal"
                                variant="outlined"
                                fullWidth
                                id="reviewRating"
                                type="number"
                                placeholder={
                                  StoreDetailFormFields.PLACEHOLDER
                                    .REVIEW_RATING
                                }
                                className={style.textInput}
                                value={field.value}
                                {...register(
                                  `ReviewSection.Reviews.${index}.Rating`,
                                  {
                                    required: {
                                      value: true,
                                      message:
                                        StoreDetailFormFields.ERROR_MESSAGE
                                          .REVIEW_RATING,
                                    },
                                  }
                                )}
                                onChange={(e) => {
                                  const value = e.target.value;
                                  if (isNumeric.test(value) || !value) {
                                    if ((+value > 0 && +value <= 5) || !value) {
                                      field.onChange(e);
                                    }
                                  }
                                }}
                                onKeyDown={blockInvalidChar}
                                onBlur={(e) => {
                                  field.onBlur();
                                }}
                                error={!!fieldState?.error}
                              />
                              {!!fieldState?.error && (
                                <FormHelperText className={style.error}>
                                  {fieldState?.error?.message}
                                </FormHelperText>
                              )}
                            </div>
                          )}
                        />
                        <Controller
                          name={`ReviewSection.Reviews.${index}.Text`}
                          control={control}
                          render={({ field, fieldState }) => (
                            <div>
                              <InputLabel
                                className={style.inputLabel}
                                htmlFor="reviewText"
                              >
                                Text*
                              </InputLabel>
                              <CustomTextField
                                margin="normal"
                                variant="outlined"
                                fullWidth
                                id="reviewText"
                                placeholder={
                                  StoreDetailFormFields.PLACEHOLDER.REVIEW_TEXT
                                }
                                className={style.textInput}
                                value={field.value}
                                {...register(
                                  `ReviewSection.Reviews.${index}.Text`,
                                  {
                                    required: {
                                      value: true,
                                      message:
                                        StoreDetailFormFields.ERROR_MESSAGE
                                          .REVIEW_TEXT,
                                    },
                                  }
                                )}
                                onBlur={(e) => {
                                  field.onBlur();
                                }}
                                error={!!fieldState?.error}
                              />
                              {!!fieldState?.error && (
                                <FormHelperText className={style.error}>
                                  {fieldState?.error?.message}
                                </FormHelperText>
                              )}
                            </div>
                          )}
                        />
                        <Controller
                          name={`ReviewSection.Reviews.${index}.City`}
                          control={control}
                          render={({ field, fieldState }) => (
                            <div>
                              <InputLabel
                                className={style.inputLabel}
                                htmlFor="reviewCity"
                              >
                                City*
                              </InputLabel>
                              <CustomTextField
                                margin="normal"
                                variant="outlined"
                                fullWidth
                                id="reviewText"
                                placeholder={
                                  StoreDetailFormFields.PLACEHOLDER.REVIEW_CITY
                                }
                                className={style.textInput}
                                value={field.value}
                                {...register(
                                  `ReviewSection.Reviews.${index}.City`,
                                  {
                                    required: {
                                      value: true,
                                      message:
                                        StoreDetailFormFields.ERROR_MESSAGE
                                          .REVIEW_CITY,
                                    },
                                  }
                                )}
                                onBlur={(e) => {
                                  field.onBlur();
                                }}
                                error={!!fieldState?.error}
                              />
                              {!!fieldState?.error && (
                                <FormHelperText className={style.error}>
                                  {fieldState?.error?.message}
                                </FormHelperText>
                              )}
                            </div>
                          )}
                        />
                        <Controller
                          name={`ReviewSection.Reviews.${index}.State`}
                          control={control}
                          render={({ field, fieldState }) => (
                            <div>
                              <InputLabel
                                className={style.inputLabel}
                                htmlFor="reviewState"
                              >
                                State*
                              </InputLabel>
                              <CustomTextField
                                margin="normal"
                                variant="outlined"
                                fullWidth
                                id="reviewState"
                                placeholder={
                                  StoreDetailFormFields.PLACEHOLDER.REVIEW_STATE
                                }
                                className={style.textInput}
                                value={field.value}
                                {...register(
                                  `ReviewSection.Reviews.${index}.State`,
                                  {
                                    required: {
                                      value: true,
                                      message:
                                        StoreDetailFormFields.ERROR_MESSAGE
                                          .REVIEW_STATE,
                                    },
                                  }
                                )}
                                onBlur={(e) => {
                                  field.onBlur();
                                }}
                                error={!!fieldState?.error}
                              />
                              {!!fieldState?.error && (
                                <FormHelperText className={style.error}>
                                  {fieldState?.error?.message}
                                </FormHelperText>
                              )}
                            </div>
                          )}
                        />
                      </Box>
                    </Box>
                    {fieldsReview.length > 1 ? (
                      index === 0 ? null : (
                        <Button
                          className={style.removeButton}
                          onClick={() => removeReview(index)}
                        >
                          Remove
                        </Button>
                      )
                    ) : null}
                  </Box>
                ))}
                {fieldsReview.length < StoreDetailsSetupLimits.REVIEW_LIMIT ? (
                  <Box>
                    <Button
                      className={`rightAlignedActionBtn ${style.addMoreButton}`}
                      onClick={() =>
                        appendReview({
                          AuthorName: "",
                          AuthorImage: "",
                          Rating: null,
                          Text: "",
                          City: "",
                          State: "",
                        })
                      }
                    >
                      + Add Review
                    </Button>
                  </Box>
                ) : null}
              </Box>
            </AccordionDetails>
          </Accordion>
        </Box>
        <Box className={`rightAlignedActionBtn ${style.submitBtnWrapper}`}>
          <Button
            variant="contained"
            className={style.previewButton}
            onClick={() => setOpenStoreViewModal(!openStoreViewModal)}
          >
            Preview
          </Button>
          <Button
            variant="contained"
            className={style.submitButton}
            type="submit"
          >
            Submit
          </Button>
        </Box>
      </Box>
      <PrimaryModal
        modalOpen={openStoreViewModal}
        setModalOpen={setOpenStoreViewModal}
        modalInner={
          <StoreDetailSetupModal
            storeName={props.storeName}
            handleCloseModal={handleClose}
            storeData={getValues()}
          />
        }
        cstmStyle={"storeSetupDetailWrapper"}
      />
    </Box>
  );
};

export default StoreDetail;
