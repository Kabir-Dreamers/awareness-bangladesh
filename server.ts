import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type ReportType = 'report_problem' | 'request_support';
type ReportCategory =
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
type DangerLevel = 'yes' | 'no' | 'unsure';
type PreferredChannel = 'none' | 'phone' | 'email' | 'messaging';
type ReportStatus =
  | 'submitted'
  | 'under_review'
  | 'support_provided'
  | 'referred_verified'
  | 'closed';

interface ContactSubmission {
  id: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  language: string;
  receivedAt: string;
}

interface StoredReport {
  reportId: string;
  verificationSalt: string;
  verificationHash: string;
  reportType: ReportType;
  category: ReportCategory;
  description: string;
  generalLocation: string;
  immediateDanger: DangerLevel;
  preferredChannel: PreferredChannel;
  contactInfo: string;
  isAnonymous: boolean;
  status: ReportStatus;
  internalNotes: string;
  publicGuidanceNote: string;
  submittedAt: string;
  updatedAt: string;
}

interface CustomSupportResource {
  id: string;
  category:
    | 'emergency'
    | 'women_children'
    | 'legal_aid'
    | 'cyber_narcotics'
    | 'governance'
    | 'mental_health';
  name: { bn: string; en: string };
  description: { bn: string; en: string };
  phone: string | null;
  phoneDisplay: { bn: string; en: string } | null;
  website: string;
  hours: { bn: string; en: string };
  operator: { bn: string; en: string };
  isCustom: true;
}

interface PersistentStore {
  adminCredential: {
    salt: string;
    hash: string;
    createdAt: string;
  } | null;
  reports: StoredReport[];
  customSupportResources: CustomSupportResource[];
  contactSubmissions: ContactSubmission[];
}

const VALID_REPORT_TYPES = new Set<ReportType>(['report_problem', 'request_support']);
const VALID_CATEGORIES = new Set<ReportCategory>([
  'child_marriage',
  'dowry',
  'domestic_violence',
  'violence_against_women',
  'child_abuse',
  'child_labour',
  'drug_issues',
  'human_trafficking',
  'cyberbullying',
  'sexual_harassment',
  'online_fraud',
  'other',
]);
const VALID_DANGER = new Set<DangerLevel>(['yes', 'no', 'unsure']);
const VALID_CHANNELS = new Set<PreferredChannel>(['none', 'phone', 'email', 'messaging']);
const VALID_STATUSES = new Set<ReportStatus>([
  'submitted',
  'under_review',
  'support_provided',
  'referred_verified',
  'closed',
]);
const VALID_SUPPORT_CATEGORIES = new Set([
  'emergency',
  'women_children',
  'legal_aid',
  'cyber_narcotics',
  'governance',
  'mental_health',
]);

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'help-report-store.json');

if (!STORE_PATH.startsWith(DATA_DIR + path.sep)) {
  throw new Error('Invalid store path configuration');
}

const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

function loadStore(): PersistentStore {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(STORE_PATH)) {
      const initial: PersistentStore = {
        adminCredential: null,
        reports: [],
        customSupportResources: [],
        contactSubmissions: [],
      };
      fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf8');
      return initial;
    }
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<PersistentStore>;
    return {
      adminCredential: parsed.adminCredential ?? null,
      reports: Array.isArray(parsed.reports) ? parsed.reports : [],
      customSupportResources: Array.isArray(parsed.customSupportResources)
        ? parsed.customSupportResources
        : [],
      contactSubmissions: Array.isArray(parsed.contactSubmissions)
        ? parsed.contactSubmissions
        : [],
    };
  } catch {
    return {
      adminCredential: null,
      reports: [],
      customSupportResources: [],
      contactSubmissions: [],
    };
  }
}

function saveStore(store: PersistentStore): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpPath = path.resolve(DATA_DIR, `help-report-store.${process.pid}.tmp`);
  if (!tmpPath.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid temporary store path');
  }
  fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), 'utf8');
  fs.renameSync(tmpPath, STORE_PATH);
}

const store: PersistentStore = loadStore();

function hashSecret(secret: string, saltHex?: string): { salt: string; hash: string } {
  const salt = saltHex ?? crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(secret, salt, 64).toString('hex');
  return { salt, hash: derived };
}

function verifySecretHash(secret: string, salt: string, expectedHashHex: string): boolean {
  const computed = crypto.scryptSync(secret, salt, 64);
  const expected = Buffer.from(expectedHashHex, 'hex');
  if (computed.length !== expected.length) return false;
  return crypto.timingSafeEqual(computed, expected);
}

function verifyEnvPasscode(input: string, envPasscode: string): boolean {
  const a = crypto.createHash('sha256').update(input).digest();
  const b = crypto.createHash('sha256').update(envPasscode).digest();
  return crypto.timingSafeEqual(a, b);
}

function signAdminToken(): { token: string; expiresAt: number } {
  const expiresAt = Date.now() + 4 * 60 * 60 * 1000;
  const payload = Buffer.from(
    JSON.stringify({ role: 'admin', exp: expiresAt, nonce: crypto.randomBytes(8).toString('hex') }),
    'utf8'
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return { token: `${payload}.${sig}`, expiresAt };
}

function verifyAdminToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, providedSig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  const a = Buffer.from(providedSig, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'admin' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ ok: false, error: 'Authentication required' });
    return;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!verifyAdminToken(token)) {
    res.status(401).json({ ok: false, error: 'Session expired or invalid' });
    return;
  }
  next();
}

function sanitizeHttpUrl(raw: string): string | null {
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function getEnvAdminPasscode(): string {
  return typeof process.env.ADMIN_PASSCODE === 'string'
    ? process.env.ADMIN_PASSCODE.trim()
    : '';
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, timestamp: new Date().toISOString() });
  });

  // Existing Contact Form Endpoint
  app.post('/api/contact', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const language = body.language === 'en' ? 'en' : 'bn';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (fullName.length < 2 || fullName.length > 120) {
      res.status(400).json({
        ok: false,
        field: 'fullName',
        error:
          language === 'bn'
            ? 'অনুগ্রহ করে আপনার পূর্ণ নাম (২–১২০ অক্ষর) লিখুন।'
            : 'Please provide a valid full name (2–120 characters).',
      });
      return;
    }

    if (!emailRegex.test(email) || email.length > 160) {
      res.status(400).json({
        ok: false,
        field: 'email',
        error:
          language === 'bn'
            ? 'অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা দিন।'
            : 'Please provide a valid email address.',
      });
      return;
    }

    if (subject.length < 3 || subject.length > 180) {
      res.status(400).json({
        ok: false,
        field: 'subject',
        error:
          language === 'bn'
            ? 'অনুগ্রহ করে বার্তার বিষয় (কমপক্ষে ৩ অক্ষর) লিখুন।'
            : 'Please enter a subject (at least 3 characters).',
      });
      return;
    }

    if (message.length < 10 || message.length > 3000) {
      res.status(400).json({
        ok: false,
        field: 'message',
        error:
          language === 'bn'
            ? 'অনুগ্রহ করে কমপক্ষে ১০ অক্ষরের বিস্তারিত বার্তা লিখুন।'
            : 'Please enter a message of at least 10 characters.',
      });
      return;
    }

    const referenceId = `AB-${Date.now().toString(36).toUpperCase()}`;
    const record: ContactSubmission = {
      id: referenceId,
      fullName,
      email,
      subject,
      message,
      language,
      receivedAt: new Date().toISOString(),
    };

    store.contactSubmissions.push(record);
    if (store.contactSubmissions.length > 200) {
      store.contactSubmissions.shift();
    }
    saveStore(store);

    res.status(201).json({
      ok: true,
      referenceId,
      receivedAt: record.receivedAt,
    });
  });

  // =========================================================
  // HELP & REPORT CENTER: PUBLIC REPORT & SUPPORT ENDPOINTS
  // =========================================================

  app.get('/api/support-resources', (_req: Request, res: Response) => {
    res.json({ ok: true, resources: store.customSupportResources });
  });

  app.post('/api/reports', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const language = body.language === 'en' ? 'en' : 'bn';
    const reportType = typeof body.reportType === 'string' ? body.reportType : '';
    const category = typeof body.category === 'string' ? body.category : '';
    const description = typeof body.description === 'string' ? body.description.trim() : '';
    const generalLocation =
      typeof body.generalLocation === 'string' ? body.generalLocation.trim().slice(0, 120) : '';
    const immediateDanger =
      typeof body.immediateDanger === 'string' ? body.immediateDanger : '';
    const isAnonymous = Boolean(body.isAnonymous);
    const preferredChannelRaw =
      typeof body.preferredChannel === 'string' ? body.preferredChannel : 'none';
    const preferredChannel: PreferredChannel = isAnonymous
      ? 'none'
      : VALID_CHANNELS.has(preferredChannelRaw as PreferredChannel)
      ? (preferredChannelRaw as PreferredChannel)
      : 'none';
    const contactInfo =
      isAnonymous || preferredChannel === 'none'
        ? ''
        : typeof body.contactInfo === 'string'
        ? body.contactInfo.trim().slice(0, 160)
        : '';
    const consentAccepted = body.consentAccepted === true;

    if (!VALID_REPORT_TYPES.has(reportType as ReportType)) {
      res.status(400).json({
        ok: false,
        error: language === 'bn' ? 'সঠিক অভিযোগের ধরন নির্বাচন করুন।' : 'Please select a valid report type.',
      });
      return;
    }

    if (!VALID_CATEGORIES.has(category as ReportCategory)) {
      res.status(400).json({
        ok: false,
        error: language === 'bn' ? 'সঠিক সমস্যার বিভাগ নির্বাচন করুন।' : 'Please select a valid category.',
      });
      return;
    }

    if (description.length < 15 || description.length > 3000) {
      res.status(400).json({
        ok: false,
        error:
          language === 'bn'
            ? 'অনুগ্রহ করে কমপক্ষে ১৫ অক্ষরের বিবরণ লিখুন (সর্বোচ্চ ৩০০০ অক্ষর)।'
            : 'Please provide a description between 15 and 3000 characters.',
      });
      return;
    }

    if (!VALID_DANGER.has(immediateDanger as DangerLevel)) {
      res.status(400).json({
        ok: false,
        error:
          language === 'bn'
            ? 'তাৎক্ষণিক বিপদ সংক্রান্ত প্রশ্নের উত্তর নির্বাচন করুন।'
            : 'Please indicate whether anyone is in immediate danger.',
      });
      return;
    }

    if (!consentAccepted) {
      res.status(400).json({
        ok: false,
        error:
          language === 'bn'
            ? 'জমা দেওয়ার পূর্বে গোপনীয়তা নীতি ও সম্মতিতে টিক দিন।'
            : 'Please confirm that you understand the privacy notice and consent to submit.',
      });
      return;
    }

    const reportId = `ABR-${crypto.randomBytes(5).toString('hex').toUpperCase()}`;
    const verificationCode = crypto.randomBytes(4).toString('hex').toUpperCase();
    const { salt, hash } = hashSecret(verificationCode);
    const now = new Date().toISOString();

    const newReport: StoredReport = {
      reportId,
      verificationSalt: salt,
      verificationHash: hash,
      reportType: reportType as ReportType,
      category: category as ReportCategory,
      description,
      generalLocation,
      immediateDanger: immediateDanger as DangerLevel,
      preferredChannel,
      contactInfo,
      isAnonymous,
      status: 'submitted',
      internalNotes: '',
      publicGuidanceNote: '',
      submittedAt: now,
      updatedAt: now,
    };

    store.reports.unshift(newReport);
    if (store.reports.length > 500) {
      store.reports.pop();
    }
    saveStore(store);

    res.status(201).json({
      ok: true,
      reportId,
      verificationCode,
      submittedAt: now,
    });
  });

  app.post('/api/reports/status', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const language = body.language === 'en' ? 'en' : 'bn';
    const reportId = typeof body.reportId === 'string' ? body.reportId.trim().toUpperCase() : '';
    const verificationCode =
      typeof body.verificationCode === 'string' ? body.verificationCode.trim().toUpperCase() : '';

    if (!reportId || !verificationCode) {
      res.status(400).json({
        ok: false,
        error:
          language === 'bn'
            ? 'রিপোর্ট আইডি এবং যাচাইকরণ কোড উভয়ই প্রদান করুন।'
            : 'Both Report ID and Verification Code are required.',
      });
      return;
    }

    const match = store.reports.find((r) => r.reportId === reportId);
    const isValid =
      match !== undefined &&
      verifySecretHash(verificationCode, match.verificationSalt, match.verificationHash);

    if (!isValid || !match) {
      res.status(401).json({
        ok: false,
        error:
          language === 'bn'
            ? 'প্রদত্ত রিপোর্ট আইডি বা যাচাইকরণ কোড সঠিক নয়।'
            : 'Invalid Report ID or Verification Code.',
      });
      return;
    }

    res.json({
      ok: true,
      report: {
        reportId: match.reportId,
        reportType: match.reportType,
        category: match.category,
        status: match.status,
        immediateDanger: match.immediateDanger,
        submittedAt: match.submittedAt,
        updatedAt: match.updatedAt,
        publicGuidanceNote: match.publicGuidanceNote,
        hasContactData: Boolean(match.contactInfo || match.generalLocation),
      },
    });
  });

  app.post('/api/reports/erase', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const language = body.language === 'en' ? 'en' : 'bn';
    const reportId = typeof body.reportId === 'string' ? body.reportId.trim().toUpperCase() : '';
    const verificationCode =
      typeof body.verificationCode === 'string' ? body.verificationCode.trim().toUpperCase() : '';
    const mode = body.mode === 'delete_report' ? 'delete_report' : 'erase_contact';

    const idx = store.reports.findIndex((r) => r.reportId === reportId);
    const match = idx >= 0 ? store.reports[idx] : undefined;
    const isValid =
      match !== undefined &&
      verifySecretHash(verificationCode, match.verificationSalt, match.verificationHash);

    if (!isValid || !match) {
      res.status(401).json({
        ok: false,
        error:
          language === 'bn'
            ? 'প্রদত্ত রিপোর্ট আইডি বা যাচাইকরণ কোড সঠিক নয়।'
            : 'Invalid Report ID or Verification Code.',
      });
      return;
    }

    if (mode === 'delete_report') {
      store.reports.splice(idx, 1);
      saveStore(store);
      res.json({ ok: true, mode: 'delete_report' });
      return;
    }

    match.contactInfo = '';
    match.generalLocation = '';
    match.preferredChannel = 'none';
    match.isAnonymous = true;
    match.updatedAt = new Date().toISOString();
    saveStore(store);

    res.json({ ok: true, mode: 'erase_contact' });
  });

  // =========================================================
  // HELP & REPORT CENTER: RESTRICTED ADMIN ENDPOINTS
  // =========================================================

  app.get('/api/admin/auth-status', (_req: Request, res: Response) => {
    const envPasscode = getEnvAdminPasscode();
    const usingEnvPasscode = envPasscode.length > 0;
    const configured = usingEnvPasscode || store.adminCredential !== null;
    res.json({ ok: true, configured, usingEnvPasscode });
  });

  app.post('/api/admin/setup', (req: Request, res: Response) => {
    const envPasscode = getEnvAdminPasscode();
    if (envPasscode.length > 0 || store.adminCredential !== null) {
      res.status(403).json({
        ok: false,
        error: 'Admin passcode is already configured.',
      });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const password = typeof body.password === 'string' ? body.password.trim() : '';
    if (password.length < 8 || password.length > 128) {
      res.status(400).json({
        ok: false,
        error: 'Passcode must be between 8 and 128 characters.',
      });
      return;
    }

    const { salt, hash } = hashSecret(password);
    store.adminCredential = {
      salt,
      hash,
      createdAt: new Date().toISOString(),
    };
    saveStore(store);

    const session = signAdminToken();
    res.status(201).json({
      ok: true,
      token: session.token,
      expiresAt: session.expiresAt,
    });
  });

  app.post('/api/admin/login', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const password = typeof body.password === 'string' ? body.password.trim() : '';

    if (!password) {
      res.status(400).json({ ok: false, error: 'Passcode is required.' });
      return;
    }

    const envPasscode = getEnvAdminPasscode();
    let authenticated = false;

    if (envPasscode.length > 0) {
      authenticated = verifyEnvPasscode(password, envPasscode);
    } else if (store.adminCredential) {
      authenticated = verifySecretHash(
        password,
        store.adminCredential.salt,
        store.adminCredential.hash
      );
    } else {
      res.status(403).json({
        ok: false,
        error: 'Administrator passcode not yet initialized.',
      });
      return;
    }

    if (!authenticated) {
      res.status(401).json({ ok: false, error: 'Invalid passcode.' });
      return;
    }

    const session = signAdminToken();
    res.json({
      ok: true,
      token: session.token,
      expiresAt: session.expiresAt,
    });
  });

  app.get('/api/admin/reports', requireAdminAuth, (req: Request, res: Response) => {
    const category = typeof req.query.category === 'string' ? req.query.category : 'all';
    const urgency = typeof req.query.urgency === 'string' ? req.query.urgency : 'all';
    const dateFrom = typeof req.query.dateFrom === 'string' ? req.query.dateFrom : '';

    const filtered = store.reports
      .filter((r) => {
        if (category !== 'all' && r.category !== category) return false;
        if (urgency !== 'all' && r.immediateDanger !== urgency) return false;
        if (dateFrom && r.submittedAt.slice(0, 10) < dateFrom) return false;
        return true;
      })
      .map((r) => ({
        reportId: r.reportId,
        reportType: r.reportType,
        category: r.category,
        description: r.description,
        generalLocation: r.generalLocation,
        immediateDanger: r.immediateDanger,
        preferredChannel: r.preferredChannel,
        contactInfo: r.contactInfo,
        isAnonymous: r.isAnonymous,
        status: r.status,
        internalNotes: r.internalNotes,
        publicGuidanceNote: r.publicGuidanceNote,
        submittedAt: r.submittedAt,
        updatedAt: r.updatedAt,
      }));

    res.json({ ok: true, reports: filtered });
  });

  app.patch('/api/admin/reports/:id', requireAdminAuth, (req: Request, res: Response) => {
    const id = req.params.id.toUpperCase();
    const report = store.reports.find((r) => r.reportId === id);
    if (!report) {
      res.status(404).json({ ok: false, error: 'Report not found.' });
      return;
    }

    const body = req.body as Record<string, unknown>;
    if (typeof body.status === 'string') {
      if (!VALID_STATUSES.has(body.status as ReportStatus)) {
        res.status(400).json({ ok: false, error: 'Invalid status value.' });
        return;
      }
      report.status = body.status as ReportStatus;
    }
    if (typeof body.internalNotes === 'string') {
      report.internalNotes = body.internalNotes.trim().slice(0, 2000);
    }
    if (typeof body.publicGuidanceNote === 'string') {
      report.publicGuidanceNote = body.publicGuidanceNote.trim().slice(0, 1000);
    }
    report.updatedAt = new Date().toISOString();
    saveStore(store);

    res.json({
      ok: true,
      report: {
        reportId: report.reportId,
        status: report.status,
        internalNotes: report.internalNotes,
        publicGuidanceNote: report.publicGuidanceNote,
        updatedAt: report.updatedAt,
      },
    });
  });

  app.delete('/api/admin/reports/:id', requireAdminAuth, (req: Request, res: Response) => {
    const id = req.params.id.toUpperCase();
    const idx = store.reports.findIndex((r) => r.reportId === id);
    if (idx === -1) {
      res.status(404).json({ ok: false, error: 'Report not found.' });
      return;
    }
    store.reports.splice(idx, 1);
    saveStore(store);
    res.json({ ok: true });
  });

  app.post('/api/admin/support-resources', requireAdminAuth, (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const category = typeof body.category === 'string' ? body.category : '';
    const nameBn = typeof body.nameBn === 'string' ? body.nameBn.trim() : '';
    const nameEn = typeof body.nameEn === 'string' ? body.nameEn.trim() : '';
    const descBn = typeof body.descBn === 'string' ? body.descBn.trim() : '';
    const descEn = typeof body.descEn === 'string' ? body.descEn.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 40) : '';
    const websiteRaw = typeof body.website === 'string' ? body.website.trim() : '';
    const hoursBn = typeof body.hoursBn === 'string' ? body.hoursBn.trim() : '';
    const hoursEn = typeof body.hoursEn === 'string' ? body.hoursEn.trim() : '';
    const operatorBn = typeof body.operatorBn === 'string' ? body.operatorBn.trim() : '';
    const operatorEn = typeof body.operatorEn === 'string' ? body.operatorEn.trim() : '';

    if (!VALID_SUPPORT_CATEGORIES.has(category)) {
      res.status(400).json({ ok: false, error: 'Invalid support category.' });
      return;
    }
    if (nameBn.length < 2 || nameEn.length < 2 || descBn.length < 5 || descEn.length < 5) {
      res.status(400).json({
        ok: false,
        error: 'Both Bangla and English organization names and descriptions are required.',
      });
      return;
    }

    const safeWebsite = sanitizeHttpUrl(websiteRaw);
    if (!safeWebsite) {
      res.status(400).json({
        ok: false,
        error: 'Website must be a valid http:// or https:// URL.',
      });
      return;
    }

    const item: CustomSupportResource = {
      id: `custom-${crypto.randomBytes(4).toString('hex')}`,
      category: category as CustomSupportResource['category'],
      name: { bn: nameBn.slice(0, 160), en: nameEn.slice(0, 160) },
      description: { bn: descBn.slice(0, 500), en: descEn.slice(0, 500) },
      phone: phone || null,
      phoneDisplay: phone ? { bn: phone, en: phone } : null,
      website: safeWebsite,
      hours: {
        bn: (hoursBn || 'অফিসিয়াল পোর্টাল দেখুন').slice(0, 120),
        en: (hoursEn || 'Verify via official portal').slice(0, 120),
      },
      operator: {
        bn: (operatorBn || nameBn).slice(0, 160),
        en: (operatorEn || nameEn).slice(0, 160),
      },
      isCustom: true,
    };

    store.customSupportResources.push(item);
    saveStore(store);
    res.status(201).json({ ok: true, resource: item });
  });

  app.delete('/api/admin/support-resources/:id', requireAdminAuth, (req: Request, res: Response) => {
    const id = req.params.id;
    const idx = store.customSupportResources.findIndex((s) => s.id === id);
    if (idx === -1) {
      res.status(404).json({ ok: false, error: 'Support resource not found.' });
      return;
    }
    store.customSupportResources.splice(idx, 1);
    saveStore(store);
    res.json({ ok: true });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    const indexPath = path.join(distPath, 'index.html');
    const rawIndexHtml = fs.existsSync(indexPath)
      ? fs.readFileSync(indexPath, 'utf8')
      : '';
    const serverIndexHtml = rawIndexHtml.includes('<base ')
      ? rawIndexHtml
      : rawIndexHtml.replace('<head>', '<head>\n    <base href="/" />');

    app.use(express.static(distPath, { index: false }));
    app.get('*', (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ ok: false, error: 'API endpoint not found' });
        return;
      }
      if (!serverIndexHtml) {
        res.status(503).send('Build output not found. Run npm run build first.');
        return;
      }
      res.type('html').send(serverIndexHtml);
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Awareness Bangladesh server running at http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
