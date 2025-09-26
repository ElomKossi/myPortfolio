/**
 * This configures the translations for all ui text in your website.
 *
 * All languages will follow this ordering/structure and will fallback to the
 * default language for any entries that haven't been translated
 */
import type { SupportedLanguage } from "src/utils/i18n";

export default {
  en: {
    "site.title": {
      text: "Elom KOSSI",
    },
    "site.description": {
      text: "Cloud Ops Engineer with 3+ years of experience in GCP, AWS, Infrastructure as Code, and software development lifecycle.",
    },
    "profile.description": {
      text: "Cloud Ops Engineer passionate about cloud computing, Infrastructure as Code, and AI prompt engineering. 3+ years of experience with GCP, AWS, Terraform, and Kubernetes.",
    },
    "blog.lastUpdated": {
      text: "Last updated:",
    },
    "sidebar.tableOfContents": {
      text: "Table of Contents",
    },
    "project.platform": {
      text: "PLATFORM",
    },
    "project.stack": {
      text: "STACK",
    },
    "project.website": {
      text: "WEBSITE",
    },
  },
  fr: {
    "site.title": {
      text: "Elom KOSSI - Ingénieur Cloud Ops",
    },
    "site.description": {
      text: "Ingénieur Cloud Ops avec plus de 3 ans d'expérience en GCP, AWS, Infrastructure as Code, et cycle de vie de développement logiciel.",
    },
    "profile.description": {
      text: "Ingénieur Cloud Ops passionné par le cloud computing, l'Infrastructure as Code, et l'ingénierie de prompts IA. Plus de 3 ans d'expérience avec GCP, AWS, Terraform, et Kubernetes.",
    },
    "blog.lastUpdated": {
      text: "Dernière mise à jour:",
    },
    "sidebar.tableOfContents": {
      text: "Table des matières",
    },
    "project.platform": {
      text: "PLATEFORME",
    },
    "project.stack": {
      text: "STACK",
    },
    "project.website": {
      text: "SITE WEB",
    },
  },
} as const satisfies TranslationUIEntries;

type TranslationUIEntries = Record<SupportedLanguage, Record<string, UIEntry>>;

export type UIEntry = { text: string };
