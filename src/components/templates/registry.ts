import type React from "react";
import type {
  TemplateComponentProps,
  TemplateId,
  TemplateMetadata,
} from "@/types/invitation";
import { TEMPLATE_CATALOG } from "@/lib/templates-data";
import { EmeraldGatefoldTemplate } from "./EmeraldGatefoldTemplate";
import { RoyalCobaltArchTemplate } from "./RoyalCobaltArchTemplate";
import { IvoryFloralScrollTemplate } from "./IvoryFloralScrollTemplate";
import { ModernMidnightMinimalTemplate } from "./ModernMidnightMinimalTemplate";
import { BlushPeonyEnvelopeTemplate } from "./BlushPeonyEnvelopeTemplate";
import { SageLavenderPrismTemplate } from "./SageLavenderPrismTemplate";

export interface TemplateRegistryEntry {
  meta: TemplateMetadata;
  Component: React.ComponentType<TemplateComponentProps>;
}

export const TEMPLATES: Record<TemplateId, TemplateRegistryEntry> = {
  "emerald-gatefold": {
    meta: TEMPLATE_CATALOG["emerald-gatefold"],
    Component: EmeraldGatefoldTemplate,
  },
  "royal-cobalt-arch": {
    meta: TEMPLATE_CATALOG["royal-cobalt-arch"],
    Component: RoyalCobaltArchTemplate,
  },
  "ivory-floral-scroll": {
    meta: TEMPLATE_CATALOG["ivory-floral-scroll"],
    Component: IvoryFloralScrollTemplate,
  },
  "modern-midnight-minimal": {
    meta: TEMPLATE_CATALOG["modern-midnight-minimal"],
    Component: ModernMidnightMinimalTemplate,
  },
  "blush-peony-envelope": {
    meta: TEMPLATE_CATALOG["blush-peony-envelope"],
    Component: BlushPeonyEnvelopeTemplate,
  },
  "sage-lavender-prism": {
    meta: TEMPLATE_CATALOG["sage-lavender-prism"],
    Component: SageLavenderPrismTemplate,
  },
};

export function getTemplateEntry(templateId: string): TemplateRegistryEntry {
  if (templateId in TEMPLATES) {
    return TEMPLATES[templateId as TemplateId];
  }
  return TEMPLATES["emerald-gatefold"];
}
