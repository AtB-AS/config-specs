import {z} from 'zod';
import {LanguageAndTextTypeArray} from './common';

export const titleAndDescription = z.object({
  title: LanguageAndTextTypeArray.nonempty(),
  description: LanguageAndTextTypeArray.nonempty(),
});

export const titleAndOptionalDescription = z.object({
  title: LanguageAndTextTypeArray.nonempty(),
  description: LanguageAndTextTypeArray.nonempty().optional(),
});

export const FormFactor = z.union([
  z.literal('SCOOTER'),
  z.literal('SCOOTER_STANDING'),
  z.literal('BICYCLE'),
  z.literal('CAR'),
]);
export type FormFactorType = z.infer<typeof FormFactor>;

/** @deprecated From app version 1.94. No longer in use. Only needed for app version 1.93 and below. */
export const OperatorBenefitId = z.union([
  z.literal('free-unlock'),
  z.literal('free-use'),
  z.literal('single-unlock'),
]);

/** @deprecated From app version 1.94. No longer in use. Only needed for app version 1.93 and below. */
export type OperatorBenefitIdType = z.infer<typeof OperatorBenefitId>;

export const PriceAdjustmentEnum = z.enum(['FREE_UNLOCK', 'FREE_MINUTES']);
export type PriceAdjustmentEnumType = z.infer<typeof PriceAdjustmentEnum>;

/** @deprecated From app version 1.94. No longer in use. Only needed for app version 1.93 and below. */
export const OperatorBenefit = z.object({
  id: OperatorBenefitId,
  imageWhenActive: z.string().optional(),
  headingWhenActive: LanguageAndTextTypeArray.optional(),
  descriptionWhenActive: LanguageAndTextTypeArray,
  imageWhenNotActive: z.string().optional(),
  headingWhenNotActive: LanguageAndTextTypeArray.optional(),
  descriptionWhenNotActive: LanguageAndTextTypeArray,
  callToAction: z.object({
    url: z.string(),
    name: LanguageAndTextTypeArray.optional(),
  }),
  ticketDescription: LanguageAndTextTypeArray.optional(),
  formFactors: z.array(FormFactor).nonempty(),
});

/** @deprecated From app version 1.94. No longer in use. Only needed for app version 1.93 and below. */
export type OperatorBenefitType = z.infer<typeof OperatorBenefit>;

export const PriceAdjustment = z.object({
  amount: z.number(),
  description: z.string(),
  type: PriceAdjustmentEnum,
  systemIds: z.string().array().default([]),
});

export type PriceAdjustmentType = z.infer<typeof PriceAdjustment>;

export const PriceAdjustmentsByFormFactor = z.partialRecord(
  FormFactor,
  z.array(PriceAdjustment),
);

export type PriceAdjustmentsByFormFactorType = Partial<
  Record<FormFactorType, PriceAdjustmentType[]>
>;

export const MobilityOperator = z.object({
  id: z.string().nonempty(),
  name: z.string().nonempty(),
  showInApp: z.boolean().default(false),
  formFactors: z.array(FormFactor).nonempty(),
  /** @deprecated From app version 1.94. No longer in use. */
  benefits: z.array(OperatorBenefit).optional().default([]).meta({
    deprecated: true,
    description:
      'Deprecated from app version 1.94: no longer in use. Only needed for app version 1.93 and below.',
  }),
  priceAdjustments: PriceAdjustmentsByFormFactor.optional(),
  brandAssets: z
    .object({
      brandLastModified: z.string().date(),
      brandTermsUrl: z.string().url().optional(),
      brandImageUrl: z.string(),
      brandImageUrlDark: z.string().optional(),
      color: z.string().optional(),
    })
    .optional()
    .describe('modeled 1-1 like brandAssets in EnTur mobility API'),
  /** @deprecated No longer read by the app. Kept for older app versions. */
  isDeepIntegrationEnabled: z.boolean().default(false),
  /** @deprecated No longer read by the app. Kept for older app versions. */
  ageLimit: z.number().int().positive().optional(),
  appUrl: z
    .object({
      ios: z.string().url(),
      android: z.string().url(),
    })
    .optional(),
  /** @deprecated No longer read by the app. Kept for older app versions. */
  rentalAppUriQueryParams: z.string().optional(),
  support: z
    .object({
      phone: z.string().optional(),
      chatUrl: z.url().optional(),
      websiteUrl: z.url().optional(),
    })
    .optional(),
});

export type MobilityOperatorType = z.infer<typeof MobilityOperator>;

export const ShmoFaq = z
  .object({
    id: z.string(),
  })
  .merge(titleAndDescription);

export type ShmoFaqType = z.infer<typeof ShmoFaq>;

export const ConsentLine = z.object({
  id: z.string().nonempty(),
  illustration: z.string().optional(),
  description: LanguageAndTextTypeArray.nonempty(),
});

export type ConsentLineType = z.infer<typeof ConsentLine>;
