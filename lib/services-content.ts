import type { SitePath } from "./site";

/**
 * Content for the five service pages. Written for people first; every
 * statement about a rule, rate or limit links to the official source it
 * was checked against. Anything not confirmed on an official page is left
 * out (see the "to confirm" list in the handover notes).
 *
 * `reviewed` stays null until Joseph Vijay Anand has reviewed the page.
 * Only then set it to the date (YYYY-MM-DD) and the byline will show.
 */

export type Source = { label: string; href: string };
export type Faq = { q: string; a: string };
export type Issue = { id: string; title: string; looksLike: string; why: string; how: string };

export type ServiceContent = {
  slug: string;
  path: SitePath;
  /** Short name used in links, breadcrumbs and cards. */
  name: string;
  /** schema.org serviceType. */
  serviceType: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** The opening two-sentence direct answer. */
  answer: [string, string];
  problems: string[];
  /** Optional detailed sections, one per issue (used by the PF claims page). */
  issues?: Issue[];
  /** Optional extra section with its own anchor (e.g. Factory and Shops Act). */
  extra?: { id: string; title: string; paragraphs: string[] };
  whoNeedsIt: string[];
  documents: string[];
  process: { title: string; text: string }[];
  /** Official facts with their source, shown as a "Key facts" box. */
  facts?: { text: string; source: Source }[];
  faqs: Faq[];
  sources: Source[];
  related: string[];
  reviewed: string | null;
};

const officialPortals = {
  epfoMember: { label: "EPFO Member e-SEWA portal", href: "https://unifiedportal-mem.epfindia.gov.in/memberinterface/" },
  epfoEmployer: { label: "EPFO Employer portal", href: "https://unifiedportal-emp.epfindia.gov.in/epfo/" },
  esic: { label: "ESIC (Employees' State Insurance Corporation)", href: "https://www.esic.gov.in/" },
  esicCoverage: { label: "ESIC: Coverage", href: "https://www.esic.gov.in/coverage" },
  esicContribution: { label: "ESIC: Contribution", href: "https://www.esic.gov.in/contribution" },
} satisfies Record<string, Source>;

/** Steps shared by every service: how Bluefish works. */
const howWeWork = [
  {
    title: "Tell us what you need",
    text: "Message us on WhatsApp, call or email. A short description of the problem or the work is enough to start.",
  },
  {
    title: "We review your records",
    text: "We look at your existing registrations, filings or account details and explain what needs to be done and why.",
  },
  {
    title: "We handle the work and keep you updated",
    text: "We take care of the filings, corrections or follow-ups and tell you where things stand at each step.",
  },
];

export const serviceContent: readonly ServiceContent[] = [
  {
    slug: "pf-registration-and-filing",
    path: "/services/pf-registration-and-filing",
    name: "PF registration and filing",
    serviceType: "Provident Fund (PF) registration and monthly filing",
    h1: "PF registration and monthly filing in Chennai",
    metaTitle: "PF Registration and Monthly Filing in Chennai",
    metaDescription:
      "Bluefish Consultancy registers employers with EPFO and handles monthly PF filing, from our Chennai office for businesses across India. Call +91 97104 05200.",
    answer: [
      "PF registration and filing is the work of registering your business with the Employees' Provident Fund Organisation (EPFO) and then filing your employees' PF contributions every month.",
      "Bluefish Consultancy does this for employers from our office in Chennai, for businesses across India.",
    ],
    problems: [
      "Registering a new business with EPFO for the first time",
      "Adding new employees and linking them to their existing UAN",
      "Monthly contribution returns that are late, rejected or filed with errors",
      "Wage and headcount changes that were not reflected in past filings",
      "Exits that were never marked, leaving former employees unable to withdraw or transfer",
      "Notices or queries from the PF office about your establishment",
    ],
    whoNeedsIt: [
      "Businesses hiring staff who need to know whether, and when, they must register for PF",
      "Employers who already have a PF code but need someone to handle the monthly filing",
      "Businesses that have fallen behind on filings and need them brought up to date",
      "Growing teams where HR does not have time to keep up with PF work",
    ],
    documents: [
      "Proof of your business registration and its PAN",
      "Address proof for the business premises",
      "Details of the owners, partners or directors",
      "A list of employees with joining dates and wages",
      "Bank account details of the business",
      "Your existing PF code and portal login, if you are already registered",
    ],
    process: howWeWork,
    faqs: [
      {
        q: "Does my business need to register for PF?",
        a: "It depends on your type of establishment and how many people you employ. Tell us about your business and we will explain whether registration applies to you and from when.",
      },
      {
        q: "We already have a PF code. Can you take over the monthly filing?",
        a: "Yes. We start by reviewing your recent filings and employee records, fix anything that is out of date, and then take over the monthly work.",
      },
      {
        q: "We have missed some months. Can that be fixed?",
        a: "Usually, yes. We review which months are missing or wrong, explain what is needed to bring them up to date, and handle the filings with you.",
      },
      {
        q: "Do you work with businesses outside Chennai?",
        a: "Yes. Our office is in Chennai and we work with businesses across India. Most of the work is done online, over WhatsApp, phone and email.",
      },
      {
        q: "Is the first consultation free?",
        a: "Yes. You can book a free consultation on WhatsApp or by phone to talk through what you need.",
      },
    ],
    sources: [officialPortals.epfoEmployer],
    related: ["esi-and-payroll", "pf-claim-problems", "labour-law-advisory"],
    reviewed: null,
  },

  {
    slug: "pf-claim-problems",
    path: "/services/pf-claim-problems",
    name: "PF claim problems",
    serviceType: "Resolving stuck or rejected PF claims",
    h1: "PF claim stuck or rejected?",
    metaTitle: "PF Claim Stuck or Rejected? Help in Chennai",
    metaDescription:
      "Is your PF withdrawal or transfer stuck or rejected? Bluefish Consultancy in Chennai helps with account mismatches, multiple UANs, name or date of birth errors and missing contributions.",
    answer: [
      "A PF claim usually gets stuck or rejected because the details in your PF account do not match your other records, or because part of your service history is missing.",
      "Bluefish Consultancy helps employees and former employees find what is blocking the claim and get it corrected, from our office in Chennai for people across India.",
    ],
    problems: [
      "Withdrawal or transfer claims rejected without a clear reason",
      "Claims that have been pending for a long time",
      "Details that do not match between your PF account, Aadhaar, PAN and bank account",
      "Old PF accounts from previous jobs that were never transferred or withdrawn",
      "Months of contributions missing from your passbook",
    ],
    issues: [
      {
        id: "account-mismatches",
        title: "Account mismatches",
        looksLike:
          "Your claim is rejected because a detail in your PF account, such as your name, bank account or KYC details, does not match the records it is checked against.",
        why: "Details are often entered slightly differently by different employers, or a bank account or KYC record was never updated after a change.",
        how: "We compare your PF details with your Aadhaar, PAN and bank records, find exactly where they differ, and help you and your employer get the right correction made before you claim again.",
      },
      {
        id: "multiple-uans",
        title: "Dual or multiple UANs",
        looksLike:
          "You find more than one UAN in your name, or your service with an earlier employer does not appear in your current account.",
        why: "This happens when a new employer created a fresh UAN instead of using your existing one.",
        how: "We trace every UAN and member ID linked to you, work out which one should be kept, and guide the steps needed to bring your past service and balance into one account.",
      },
      {
        id: "name-dob-discrepancies",
        title: "Date of birth or name discrepancies",
        looksLike:
          "Your name is spelt differently, or your date of birth is different, in your PF account compared with your Aadhaar or other documents, and claims fail because of it.",
        why: "Small spelling differences or a wrong date entered at joining are common, and they block claims until they are corrected.",
        how: "We identify which record is wrong, prepare the supporting documents, and coordinate the correction with your employer.",
      },
      {
        id: "unclaimed-accounts",
        title: "Unclaimed PF accounts",
        looksLike:
          "You have PF money from an old job that you never withdrew or transferred, sometimes from years ago, and you are not sure how to reach it.",
        why: "People change jobs, employers close, and old accounts are forgotten or cannot be linked to current details.",
        how: "We help you locate the old account, check what is needed to claim or transfer it, and handle the follow-up with you.",
      },
      {
        id: "missing-contributions",
        title: "Missing contribution histories",
        looksLike:
          "Your passbook shows gaps: months where your employer deducted PF from your salary but no contribution appears.",
        why: "Contributions can be missing because they were filed late, filed against the wrong account, or not filed.",
        how: "We compare your salary records with your passbook, list the missing months, and help you take it up with the employer and, where needed, the PF office.",
      },
    ],
    whoNeedsIt: [
      "Employees whose withdrawal, transfer or pension claim has been rejected or is stuck",
      "Former employees with old PF accounts they cannot access",
      "People who have more than one UAN",
      "Employers trying to help staff whose claims keep failing",
    ],
    documents: [
      "Your UAN and any old member IDs you have",
      "Aadhaar and PAN",
      "Bank account details (a cancelled cheque or passbook)",
      "Your PF passbook, if you can download it",
      "Any rejection message or claim status you have received",
      "Salary slips or appointment and relieving letters, if contributions are missing",
    ],
    process: [
      {
        title: "Tell us what happened",
        text: "Send us the rejection message or claim status and a short description on WhatsApp. That is usually enough for a first look.",
      },
      {
        title: "We find the cause",
        text: "We review your account details and history and tell you what is blocking the claim and what it will take to fix it.",
      },
      {
        title: "We guide the correction and the claim",
        text: "We help with the corrections, coordinate with your employer where needed, and help you file the claim again once the records are right.",
      },
    ],
    facts: [
      {
        text: "UAN activation is no longer done on the EPFO web portal; the EPFO member portal says it is now done through the UMANG app with Aadhaar face authentication.",
        source: officialPortals.epfoMember,
      },
    ],
    faqs: [
      {
        q: "Why was my PF claim rejected?",
        a: "Most rejections come from details that do not match, such as your name, date of birth or bank account, or from missing service history. The rejection message usually gives a hint; send it to us and we will tell you what it means for your case.",
      },
      {
        q: "Can you guarantee my claim will be settled?",
        a: "No. Claims are decided by the EPFO, so nobody can guarantee the outcome. What we do is find what is blocking your claim and help get your records corrected so the claim can go through.",
      },
      {
        q: "How long does it take to fix a stuck claim?",
        a: "It depends on the problem and on how quickly records can be corrected with your employer. After reviewing your case we will tell you what to expect.",
      },
      {
        q: "My old employer has closed. Can I still get my PF?",
        a: "Often, yes, but the steps are different when the employer cannot help. Tell us what you know about the old job and we will look at the options for your account.",
      },
      {
        q: "I have two UANs. What should I do?",
        a: "Do not start new claims on both. Contact us with both numbers and we will help you work out which one to keep and how to bring your service into one account.",
      },
      {
        q: "Do I need to come to your office in Chennai?",
        a: "No. Most cases can be handled over WhatsApp, phone and email, which is how we work with people across India.",
      },
    ],
    sources: [officialPortals.epfoMember],
    related: ["pf-registration-and-filing", "esi-and-payroll"],
    reviewed: null,
  },

  {
    slug: "esi-and-payroll",
    path: "/services/esi-and-payroll",
    name: "ESI and payroll management",
    serviceType: "ESI registration, monthly ESI contributions and payroll processing",
    h1: "ESI and payroll management",
    metaTitle: "ESI and Payroll Management in Chennai",
    metaDescription:
      "Bluefish Consultancy handles ESI registration, monthly ESI contributions and payroll for employers, from our Chennai office for businesses across India.",
    answer: [
      "ESI and payroll management covers registering your business under the ESI scheme, paying monthly ESI contributions, and running payroll so that salaries, PF and ESI deductions are calculated correctly.",
      "Bluefish Consultancy handles this for employers from our office in Chennai, for businesses across India.",
    ],
    problems: [
      "Registering a business under ESI for the first time",
      "Adding employees to ESI and keeping their details up to date",
      "Working out which employees are covered as wages change",
      "Monthly contributions that are late or calculated on the wrong wages",
      "Payroll where PF and ESI deductions do not match the filings",
      "Questions from employees about their ESI coverage",
    ],
    whoNeedsIt: [
      "Factories and other establishments that come under the ESI Act",
      "Employers who want payroll, PF and ESI handled together so the numbers always match",
      "Businesses that have fallen behind on ESI contributions",
      "Small HR teams that need dependable monthly support",
    ],
    documents: [
      "Proof of your business registration and its PAN",
      "Address proof for the business premises",
      "A list of employees with joining dates and wages",
      "Your existing ESI code and portal login, if you are already registered",
      "Monthly attendance and salary details for payroll",
    ],
    process: howWeWork,
    facts: [
      {
        text: "ESIC states that the ESI Act applies to all non-seasonal factories employing 10 or more persons, and has been extended to other establishments such as shops, hotels and restaurants depending on state and central notifications.",
        source: officialPortals.esicCoverage,
      },
      {
        text: "The wage limit for coverage under the ESI Act, effective from 01.01.2017, is Rs. 21,000 per month (Rs. 25,000 per month for persons with disability).",
        source: officialPortals.esicCoverage,
      },
      {
        text: "From 01.07.2019, the employee's ESI contribution rate is 0.75% of wages and the employer's is 3.25% of wages.",
        source: officialPortals.esicContribution,
      },
      {
        text: "ESIC states that the employer must pay contributions within 15 days of the last day of the calendar month in which they fall due.",
        source: officialPortals.esicContribution,
      },
    ],
    faqs: [
      {
        q: "Does my business need ESI registration?",
        a: "It depends on the kind of establishment, how many people you employ and where you are located. Tell us about your business and we will check whether the ESI Act applies to you.",
      },
      {
        q: "Which employees are covered by ESI?",
        a: "Coverage depends on wages. ESIC's current wage limit is Rs. 21,000 per month (Rs. 25,000 for persons with disability). We keep track of who is covered as salaries change.",
      },
      {
        q: "Can you run our payroll as well as ESI?",
        a: "Yes. Handling payroll, PF and ESI together means the deductions on salary slips match what is filed, which avoids most monthly problems.",
      },
      {
        q: "We are behind on ESI contributions. What now?",
        a: "We review which months are missing or wrong, explain what is needed to bring them up to date, and handle the payments and filings with you.",
      },
      {
        q: "Do you work with businesses outside Chennai?",
        a: "Yes. Our office is in Chennai and we support employers across India.",
      },
    ],
    sources: [officialPortals.esic, officialPortals.esicCoverage, officialPortals.esicContribution],
    related: ["pf-registration-and-filing", "labour-law-advisory"],
    reviewed: null,
  },

  {
    slug: "labour-law-advisory",
    path: "/services/labour-law-advisory",
    name: "Labour law advisory",
    serviceType: "Labour law compliance advisory, including the Factories Act and Shops and Establishments Act",
    h1: "Labour law advisory in Chennai",
    metaTitle: "Labour Law Advisory in Chennai",
    metaDescription:
      "Practical labour law advice for employers, including Factories Act and Shops and Establishments Act compliance, from Bluefish Consultancy in Chennai for businesses across India.",
    answer: [
      "Labour law advisory is practical help for employers on the labour laws that apply to their business: what you must register for, which records you must keep, and what to do when an inspection or notice arrives.",
      "Bluefish Consultancy gives this advice from our office in Chennai, including on the Factories Act and the Shops and Establishments Act, for businesses across India.",
    ],
    problems: [
      "Working out which labour laws apply to your business",
      "Registrations and licences under the Factories Act or the Shops and Establishments Act",
      "Registers, records and returns that employers must maintain",
      "Preparing for labour inspections and replying to notices",
      "Compliance for contract workers engaged through contractors",
      "Keeping policies and records in line when your business grows or changes",
    ],
    extra: {
      id: "factory-and-shops-act",
      title: "Factory and Shops Act compliance",
      paragraphs: [
        "Factories and shops have different registration, record-keeping and renewal requirements, and the rules for shops and other commercial establishments differ from state to state.",
        "We help you work out which applies to your premises, get the registration or licence in place, keep the required registers and records up to date, and prepare for inspections.",
      ],
    },
    whoNeedsIt: [
      "Factories and manufacturing units",
      "Shops, offices and other commercial establishments",
      "Businesses opening a new location or expanding their workforce",
      "Employers who have received a notice or expect an inspection",
    ],
    documents: [
      "Proof of your business registration and premises",
      "Any existing licences or registrations under labour laws",
      "Employee and contractor details",
      "Registers and records you already maintain",
      "Copies of any notices you have received",
    ],
    process: howWeWork,
    faqs: [
      {
        q: "Which labour laws apply to my business?",
        a: "It depends on the type of business, where it operates and how many people work there. We look at your situation and give you a clear list of what applies and what you need to do.",
      },
      {
        q: "We have received a notice from a labour department. Can you help?",
        a: "Yes. Send us a copy and we will explain what it asks for, what records you need, and help you prepare the reply.",
      },
      {
        q: "Do you help with the Factories Act and the Shops and Establishments Act?",
        a: "Yes. We help with registrations, licences, records and inspections under both, depending on which applies to your premises.",
      },
      {
        q: "We use contract workers. Are we responsible for their compliance?",
        a: "Principal employers often have responsibilities for workers engaged through contractors. We review your contractor arrangements and records and explain what you should check.",
      },
      {
        q: "Do you work with businesses outside Chennai?",
        a: "Yes. Our office is in Chennai and we advise businesses across India. Rules under the Shops and Establishments Act differ by state, so we work from the rules of the state you operate in.",
      },
    ],
    sources: [],
    related: ["pf-registration-and-filing", "esi-and-payroll", "sez-compliance"],
    reviewed: null,
  },

  {
    slug: "sez-compliance",
    path: "/services/sez-compliance",
    name: "PF compliance for SEZ units",
    serviceType: "PF and labour compliance for units in Special Economic Zones",
    h1: "PF compliance for SEZ units",
    metaTitle: "PF Compliance for SEZ Units",
    metaDescription:
      "Bluefish Consultancy handles PF registration, monthly filing and records for units in Special Economic Zones, from our Chennai office for businesses across India.",
    answer: [
      "PF compliance for SEZ units means keeping PF registration, monthly filing and employee records in order for businesses operating in a Special Economic Zone, where workforces are often large and change quickly.",
      "Bluefish Consultancy provides this support from our office in Chennai, for SEZ units across India.",
    ],
    problems: [
      "Keeping PF records accurate with a large workforce and frequent joining and exits",
      "Linking new joiners to their existing UANs instead of creating duplicates",
      "Checking the PF compliance of contractors who supply workers",
      "Monthly filings across shifts, departments or multiple units",
      "Preparing records for audits and inspections",
    ],
    whoNeedsIt: [
      "Manufacturing, IT and service units operating in an SEZ",
      "Units setting up in an SEZ and hiring their first employees",
      "HR and compliance teams that need monthly PF support at scale",
    ],
    documents: [
      "Proof of the unit's registration and its PAN",
      "Your existing PF code and portal login, if registered",
      "Employee master data with joining and exit dates",
      "Contractor agreements and their PF compliance records",
      "Monthly wage and attendance data",
    ],
    process: howWeWork,
    faqs: [
      {
        q: "Is PF compliance different for SEZ units?",
        a: "The core PF work is the same: registration, monthly filing and accurate employee records. What makes SEZ units harder is usually the scale and speed of hiring, and the number of contract workers. We set up a monthly routine that keeps up with that.",
      },
      {
        q: "How do you handle workers supplied by contractors?",
        a: "We check that contractors are registered and are filing PF for the workers they supply, and flag gaps so you can act on them early.",
      },
      {
        q: "Can you handle ESI and payroll for our unit too?",
        a: "Yes. See our ESI and payroll management service; many units prefer to have PF, ESI and payroll handled together.",
      },
      {
        q: "Do you work with SEZ units outside Chennai?",
        a: "Yes. Our office is in Chennai and we work with units across India.",
      },
    ],
    sources: [officialPortals.epfoEmployer],
    related: ["pf-registration-and-filing", "esi-and-payroll", "labour-law-advisory"],
    reviewed: null,
  },
];

export function getService(slug: string): ServiceContent {
  const service = serviceContent.find((s) => s.slug === slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);
  return service;
}
