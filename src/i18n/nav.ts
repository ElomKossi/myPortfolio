/**
 * This configures the navigation bar and footer. Each entry is a nav link with
 * the correct translation and url path.
 * 
 * All languages will follow this ordering/structure and will fallback to the
 * default language for any entries that haven't been translated 
 */

import type { SupportedLanguage } from "src/utils/i18n";

export default {
    "en": {
        "about": {
            text: "About",
            slug: ""
        },
        "skills": {
            text: "Skills",
            slug: "skills"
        },
        "experience": {
            text: "Experience",
            slug: "experience"
        },
        "certifications": {
            text: "Certifications",
            slug: "certifications"
        },
        "education": {
            text: "Education",
            slug: "education"
        },
        "contact": {
            text: "Contact",
            slug: "contact"
        }
    },
    "fr": {
        "about": {
            text: "À propos",
            slug: ""
        },
        "skills": {
            text: "Compétences",
            slug: "skills"
        },
        "experience": {
            text: "Expérience",
            slug: "experience"
        },
        "certifications": {
            text: "Certifications",
            slug: "certifications"
        },
        "education": {
            text: "Éducation",
            slug: "education"
        },
        "contact": {
            text: "Contact",
            slug: "contact"
        }
    }
} as const satisfies TranslationNavEntries;

type TranslationNavEntries = Record<SupportedLanguage, Record<string, NavEntry>>

export type NavEntry = {
    /*
        Provided translation
    */
    text: string,

    /*
        Content collection slug or url path for this page without the language code
    */
    slug: string,

    route?: string
};