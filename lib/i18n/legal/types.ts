import type { LegalPage } from '../config';

/** One titled block of body copy on a legal/information page. */
export type LegalSection = {
    heading: string;
    paragraphs: string[];
};

/** Full copy of one static page, including its SEO metadata. */
export type LegalPageContent = {
    /** `<title>` and Open Graph title. */
    title: string;
    /** Meta description (kept around 140–160 characters). */
    description: string;
    /** H1 shown on the page. */
    heading: string;
    /** Lead paragraph directly under the H1. */
    intro: string;
    sections: LegalSection[];
};

/** All labels and status messages of the Web3Forms contact form. */
export type ContactFormCopy = {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    sending: string;
    requiredNote: string;
    successTitle: string;
    successBody: string;
    errorTitle: string;
    errorBody: string;
};

export type LegalContent = {
    pages: Record<LegalPage, LegalPageContent>;
    contactForm: ContactFormCopy;
};
