export type Language = 'bn' | 'en';

export type ProblemCategory =
  | 'all'
  | 'women_children'
  | 'crime_safety'
  | 'economic_social'
  | 'digital_environment';

export interface BilingualText {
  bn: string;
  en: string;
}

export interface BilingualList {
  bn: string[];
  en: string[];
}

export interface ProblemEffectGroup {
  individual: BilingualText;
  family: BilingualText;
  children: BilingualText;
  society: BilingualText;
  economy: BilingualText;
  nationalDevelopment: BilingualText;
}

export interface ProblemLegalFramework {
  isCriminalOffence: boolean;
  classificationNote: BilingualText;
  lawName: BilingualText;
  relevantSections: BilingualText;
  legalDefinition: BilingualText;
  imprisonment: BilingualText;
  financialPenalty: BilingualText;
  whoIsResponsible: BilingualText;
  exceptionsAndConditions: BilingualText;
  circumstanceVariation: BilingualText;
  verificationStatus: 'verified' | 'verification_required';
  officialSourceUrl: string;
  officialSourceLabel: BilingualText;
}

export interface OfficialReference {
  title: BilingualText;
  url: string;
  publisher: string;
}

export interface SocialProblem {
  id: string;
  slug: string;
  indexNumber: string;
  category: Exclude<ProblemCategory, 'all'>;
  title: BilingualText;
  shortDescription: BilingualText;
  image: string;
  imageAlt: BilingualText;
  imageCaption: BilingualText;
  secondaryImage: string;
  secondaryImageAlt: BilingualText;
  secondaryImageCaption: BilingualText;
  introduction: BilingualText;
  causes: BilingualList;
  howItHappens: BilingualList;
  effects: ProblemEffectGroup;
  legal: ProblemLegalFramework;
  prevention: BilingualList;
  whatToDo: BilingualList;
  supportIds: string[];
  references: OfficialReference[];
  lastUpdated: BilingualText;
}

export interface LegislationRecord {
  id: string;
  actNumber: BilingualText;
  year: string;
  category: 'women_children' | 'criminal' | 'cyber_traffic' | 'labour_governance';
  title: BilingualText;
  overview: BilingualText;
  keySections: {
    section: BilingualText;
    offence: BilingualText;
    minPenalty: BilingualText;
    maxPenalty: BilingualText;
  }[];
  importantNote: BilingualText;
  verificationStatus: 'verified' | 'verification_required';
  officialUrl: string;
  officialSourceName: BilingualText;
}

export interface SupportService {
  id: string;
  category:
    | 'emergency'
    | 'women_children'
    | 'legal_aid'
    | 'cyber_narcotics'
    | 'governance'
    | 'mental_health';
  name: BilingualText;
  description: BilingualText;
  phone: string | null;
  phoneDisplay: BilingualText | null;
  website: string;
  hours: BilingualText;
  operator: BilingualText;
  isCustom?: boolean;
}

export interface StatisticTopic {
  id: string;
  title: BilingualText;
  summary: BilingualText;
  availability: 'verified' | 'unavailable';
  primaryMetric?: {
    value: string;
    label: BilingualText;
    year: string;
  };
  chartType: 'bar' | 'trend' | 'comparison';
  chartData?: {
    label: BilingualText;
    value: number;
    unit: string;
  }[];
  unavailableNote?: BilingualText;
  sourceName: BilingualText;
  sourceYear: string;
  sourceUrl: string;
}

export interface QuizQuestion {
  id: string;
  topic: BilingualText;
  question: BilingualText;
  options: BilingualList;
  correctIndex: number;
  explanation: BilingualText;
  referenceLaw?: BilingualText;
}

export interface AwarenessCampaign {
  id: string;
  problemSlug: string;
  title: BilingualText;
  slogan: BilingualText;
  description: BilingualText;
  actionSteps: BilingualList;
  image: string;
  imageAlt: BilingualText;
}

export type ReportType = 'report_problem' | 'request_support';

export type ReportCategory =
  | 'child_marriage'
  | 'dowry'
  | 'domestic_violence'
  | 'violence_against_women'
  | 'child_abuse'
  | 'child_labour'
  | 'drug_issues'
  | 'human_trafficking'
  | 'cyberbullying'
  | 'sexual_harassment'
  | 'online_fraud'
  | 'other';

export type DangerLevel = 'yes' | 'no' | 'unsure';

export type PreferredContactChannel = 'none' | 'phone' | 'email' | 'messaging';

export type ReportStatus =
  | 'submitted'
  | 'under_review'
  | 'support_provided'
  | 'referred_verified'
  | 'closed';

export interface ReportSubmissionPayload {
  reportType: ReportType;
  category: ReportCategory;
  description: string;
  generalLocation: string;
  immediateDanger: DangerLevel;
  preferredChannel: PreferredContactChannel;
  contactInfo: string;
  isAnonymous: boolean;
  consentAccepted: boolean;
  language: Language;
}

export interface ReportSubmissionResponse {
  ok: true;
  reportId: string;
  verificationCode: string;
  submittedAt: string;
}

export interface ReportStatusResult {
  reportId: string;
  reportType: ReportType;
  category: ReportCategory;
  status: ReportStatus;
  immediateDanger: DangerLevel;
  submittedAt: string;
  updatedAt: string;
  publicGuidanceNote: string;
  hasContactData: boolean;
}

export interface AdminReportRecord {
  reportId: string;
  reportType: ReportType;
  category: ReportCategory;
  description: string;
  generalLocation: string;
  immediateDanger: DangerLevel;
  preferredChannel: PreferredContactChannel;
  contactInfo: string;
  isAnonymous: boolean;
  status: ReportStatus;
  internalNotes: string;
  publicGuidanceNote: string;
  submittedAt: string;
  updatedAt: string;
}

export type AppRoute =
  | { page: 'home' }
  | { page: 'problems' }
  | { page: 'problem-detail'; slug: string }
  | { page: 'laws' }
  | { page: 'prevention' }
  | { page: 'statistics' }
  | { page: 'support' }
  | { page: 'quiz' }
  | { page: 'campaigns' }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'help-report' }
  | { page: 'report-status' }
  | { page: 'admin' };

