import type {
  DangerLevel,
  Language,
  PreferredContactChannel,
  ReportCategory,
  ReportStatus,
  ReportType,
  SupportService,
} from '../types';

export interface HelpReportTranslations {
  navLabel: string;
  footerSectionTitle: string;
  footerHelpCenter: string;
  footerTrackReport: string;
  footerAdminPortal: string;
  header: {
    kicker: string;
    title: string;
    tagline: string;
    subtitle: string;
    trackButton: string;
    nonEmergencyTitle: string;
    nonEmergencyBody: string;
  };
  options: {
    sectionTitle: string;
    report: {
      badge: string;
      title: string;
      description: string;
      cta: string;
    };
    support: {
      badge: string;
      title: string;
      description: string;
      cta: string;
    };
    emergency: {
      badge: string;
      title: string;
      description: string;
      cta: string;
    };
  };
  categories: Record<
    ReportCategory,
    {
      label: string;
      hint: string;
    }
  >;
  reportTypes: Record<
    ReportType,
    {
      label: string;
      desc: string;
    }
  >;
  dangerOptions: Record<
    DangerLevel,
    {
      label: string;
      desc: string;
    }
  >;
  channels: Record<PreferredContactChannel, string>;
  statuses: Record<
    ReportStatus,
    {
      label: string;
      desc: string;
    }
  >;
  form: {
    sectionTitle: string;
    sectionSubtitle: string;
    stepPrefix: string;
    steps: [string, string, string];
    reportTypeLabel: string;
    categoryLabel: string;
    descriptionLabel: string;
    descriptionPlaceholder: string;
    descriptionSafetyTip: string;
    locationLabel: string;
    locationPlaceholder: string;
    locationHint: string;
    dangerLabel: string;
    dangerAlertTitle: string;
    dangerAlertExact: string;
    dangerAlertNumbersTitle: string;
    anonymousLabel: string;
    anonymousDesc: string;
    anonymousActiveBadge: string;
    channelLabel: string;
    contactInfoLabel: string;
    contactInfoPlaceholder: string;
    contactInfoHint: string;
    privacyTitle: string;
    privacyBullets: string[];
    consentLabel: string;
    prevStep: string;
    nextStep: string;
    submitButton: string;
    submittingButton: string;
    validationStep1: string;
    validationDescription: string;
    validationConsent: string;
    submitErrorFallback: string;
  };
  confirmation: {
    badge: string;
    title: string;
    subtitle: string;
    reportIdLabel: string;
    verificationCodeLabel: string;
    submittedAtLabel: string;
    copyBoth: string;
    copied: string;
    saveWarning: string;
    nextStepsTitle: string;
    nextSteps: string[];
    relevantResourcesTitle: string;
    trackNowButton: string;
    submitAnotherButton: string;
  };
  directory: {
    kicker: string;
    title: string;
    subtitle: string;
    allFilter: string;
    categoryLabels: Record<SupportService['category'], string>;
    callNow: string;
    visitPortal: string;
    hoursLabel: string;
    operatorLabel: string;
    verifiedBadge: string;
  };
  safety: {
    kicker: string;
    title: string;
    subtitle: string;
    cards: {
      title: string;
      points: string[];
    }[];
  };
  tracking: {
    kicker: string;
    title: string;
    subtitle: string;
    backToHelpCenter: string;
    reportIdLabel: string;
    reportIdPlaceholder: string;
    codeLabel: string;
    codePlaceholder: string;
    checkButton: string;
    checkingButton: string;
    privacyReminder: string;
    resultTitle: string;
    typeLabel: string;
    categoryLabel: string;
    submittedLabel: string;
    updatedLabel: string;
    urgencyLabel: string;
    guidanceTitle: string;
    noGuidanceNote: string;
    erasureTitle: string;
    erasureDesc: string;
    eraseContactButton: string;
    deleteReportButton: string;
    confirmEraseContact: string;
    confirmDeleteReport: string;
    confirmActionYes: string;
    confirmActionCancel: string;
    erasedContactSuccess: string;
    deletedReportSuccess: string;
  };
  admin: {
    kicker: string;
    title: string;
    subtitle: string;
    backToHelpCenter: string;
    setupTitle: string;
    setupSubtitle: string;
    setupPasscodeLabel: string;
    setupConfirmLabel: string;
    setupButton: string;
    loginTitle: string;
    loginSubtitle: string;
    loginPasscodeLabel: string;
    loginButton: string;
    envNotice: string;
    mismatchError: string;
    lengthError: string;
    signOut: string;
    tabReports: string;
    tabResources: string;
    filterCategory: string;
    filterAll: string;
    filterUrgency: string;
    filterDateFrom: string;
    refreshButton: string;
    emptyReports: string;
    selectReportHint: string;
    anonymousTag: string;
    locationLabel: string;
    contactLabel: string;
    descriptionTitle: string;
    statusSelectLabel: string;
    publicNoteLabel: string;
    publicNotePlaceholder: string;
    internalNoteLabel: string;
    internalNotePlaceholder: string;
    saveChanges: string;
    savingChanges: string;
    savedSuccess: string;
    deleteReport: string;
    confirmDeleteReport: string;
    addResourceTitle: string;
    resCategoryLabel: string;
    resNameBn: string;
    resNameEn: string;
    resDescBn: string;
    resDescEn: string;
    resPhone: string;
    resWebsite: string;
    resHoursBn: string;
    resHoursEn: string;
    resOperatorBn: string;
    resOperatorEn: string;
    addResourceButton: string;
    customResourcesTitle: string;
    noCustomResources: string;
    removeResource: string;
  };
}

export const HELP_REPORT_TRANSLATIONS: Record<Language, HelpReportTranslations> = {
  bn: {
    navLabel: 'সাহায্য ও অভিযোগ',
    footerSectionTitle: 'সহায়তা ও অভিযোগ',
    footerHelpCenter: 'সাহায্য ও অভিযোগ কেন্দ্র',
    footerTrackReport: 'অভিযোগের অবস্থা যাচাই',
    footerAdminPortal: 'প্রশাসক প্যানেল',
    header: {
      kicker: 'গোপনীয়তা-সুরক্ষিত সহায়তা প্ল্যাটফর্ম',
      title: 'সাহায্য ও অভিযোগ কেন্দ্র',
      tagline: 'আপনার কথা গুরুত্বপূর্ণ। আপনি একা নন।',
      subtitle:
        'সামাজিক সমস্যা সম্পর্কে জানাতে, সহায়তা সেবার নির্দেশনা পেতে বা বাংলাদেশের যাচাইকৃত জরুরি হেল্পলাইন খুঁজে পেতে এই কেন্দ্র ব্যবহার করুন।',
      trackButton: 'পূর্বের অভিযোগের অবস্থা দেখুন',
      nonEmergencyTitle: 'গুরুত্বপূর্ণ সতর্কতা: এটি তাৎক্ষণিক জরুরি সাড়া প্রদানকারী সেবা নয়',
      nonEmergencyBody:
        'এই ওয়েবসাইটটি পুলিশ, ফায়ার সার্ভিস বা তাৎক্ষণিক উদ্ধারকারী সংস্থা নয়। এখানে অভিযোগ জমা দিলে স্বয়ংক্রিয়ভাবে তাৎক্ষণিক সাড়া পাওয়া যাবে—এমন নিশ্চয়তা নেই। আপনি বা অন্য কেউ এখনই বিপদে থাকলে অবিলম্বে জাতীয় জরুরি সেবা ৯৯৯ বা সংশ্লিষ্ট সরকারি হেল্পলাইনে কল করুন।',
    },
    options: {
      sectionTitle: 'আপনি কী করতে চান?',
      report: {
        badge: 'বিকল্প ক',
        title: 'অভিযোগ জানান',
        description:
          'বাল্যবিবাহ, যৌতুক, পারিবারিক সহিংসতা, শিশু নির্যাতন, সাইবার বুলিং বা অন্যান্য সামাজিক সমস্যা নিরাপদে ও বেনামে নথিভুক্ত করুন।',
        cta: 'অভিযোগ ফর্ম শুরু করুন',
      },
      support: {
        badge: 'বিকল্প খ',
        title: 'সাহায্য চাই',
        description:
          'আপনি বা আপনার পরিচিত কেউ কোনো সমস্যার মুখোমুখি হলে সঠিক আইনি সহায়তা, পরামর্শ বা সুরক্ষা সেবার নির্দেশনা অনুরোধ করুন।',
        cta: 'সহায়তা অনুরোধ করুন',
      },
      emergency: {
        badge: 'বিকল্প গ',
        title: 'জরুরি সাহায্য',
        description:
          'বাংলাদেশের যাচাইকৃত সরকারি জরুরি হেল্পলাইন (৯৯৯, ১০৯, ১০৯৮, ১৬৪৩০, ১৬২৬৩) ও অফিসিয়াল সুরক্ষা পোর্টাল দেখুন।',
        cta: 'জরুরি নম্বর দেখুন',
      },
    },
    categories: {
      child_marriage: {
        label: 'বাল্যবিবাহ',
        hint: '১৮ বছরের কম বয়সী মেয়ে বা ২১ বছরের কম ছেলের বিবাহের ঝুঁকি বা আয়োজন',
      },
      dowry: {
        label: 'যৌতুক',
        hint: 'বিবাহে বা বিবাহ-পরবর্তী অর্থ, সম্পদ বা উপহার দাবি ও নির্যাতন',
      },
      domestic_violence: {
        label: 'পারিবারিক সহিংসতা',
        hint: 'পরিবারের ভেতরে শারীরিক, মানসিক, যৌন বা অর্থনৈতিক নির্যাতন',
      },
      violence_against_women: {
        label: 'নারীর প্রতি সহিংসতা',
        hint: 'নারীর ওপর যেকোনো শারীরিক, মানসিক বা সামাজিক নিপীড়ন',
      },
      child_abuse: {
        label: 'শিশু নির্যাতন',
        hint: 'শিশুর ওপর শারীরিক, মানসিক, যৌন নির্যাতন বা অবহেলা',
      },
      child_labour: {
        label: 'শিশুশ্রম',
        hint: 'ঝুঁকিপূর্ণ কাজে বা শিক্ষার অধিকার বঞ্চিত করে শিশুকে শ্রমে নিযুক্ত করা',
      },
      drug_issues: {
        label: 'মাদক-সংক্রান্ত সমস্যা',
        hint: 'মাদক ব্যবহার, আসক্তি চিকিৎসা সহায়তা বা স্থানীয় মাদক বিস্তার',
      },
      human_trafficking: {
        label: 'মানব পাচার',
        hint: 'জোরপূর্বক শ্রম, প্রতারণা বা অবৈধভাবে দেশ-বিদেশে পাচারের ঝুঁকি',
      },
      cyberbullying: {
        label: 'সাইবার বুলিং',
        hint: 'অনলাইনে হুমকি, কটূক্তি, ব্যক্তিগত ছবি অপব্যবহার বা ভুয়া পরিচয়ে হয়রানি',
      },
      sexual_harassment: {
        label: 'যৌন হয়রানি',
        hint: 'রাস্তায়, শিক্ষাপ্রতিষ্ঠানে, কর্মক্ষেত্রে বা অনলাইনে যৌন হয়রানি',
      },
      online_fraud: {
        label: 'অনলাইন প্রতারণা',
        hint: 'মোবাইল ব্যাংকিং, ভুয়া চাকরি বা ই-কমার্সের নামে আর্থিক প্রতারণা',
      },
      other: {
        label: 'অন্যান্য সামাজিক সমস্যা',
        hint: 'উপরের তালিকাভুক্ত নয় এমন যেকোনো সামাজিক সমস্যা বা সুরক্ষা উদ্বেগ',
      },
    },
    reportTypes: {
      report_problem: {
        label: 'অভিযোগ জানান (Report a Problem)',
        desc: 'কোনো সামাজিক সমস্যা বা নিপীড়নের ঘটনা নথিভুক্ত করুন',
      },
      request_support: {
        label: 'সাহায্য চাই (Request Support)',
        desc: 'উপযুক্ত সরকারি বা যাচাইকৃত সহায়তা সেবার নির্দেশনা চান',
      },
    },
    dangerOptions: {
      yes: {
        label: 'হ্যাঁ, আমি/ভুক্তভোগী এখনই তাৎক্ষণিক বিপদে আছি',
        desc: 'বর্তমানে শারীরিক ঝুঁকি, হুমকি বা জরুরি উদ্ধার প্রয়োজন',
      },
      no: {
        label: 'না, এখন তাৎক্ষণিক বিপদ নেই',
        desc: 'নিরাপদ অবস্থায় তথ্য বা সহায়তা নির্দেশনা চাই',
      },
      unsure: {
        label: 'নিশ্চিত নই',
        desc: 'পরিস্থিতি ঝুঁকিপূর্ণ হতে পারে, তাই দিকনির্দেশনা প্রয়োজন',
      },
    },
    channels: {
      none: 'যোগাযোগের প্রয়োজন নেই (শুধুমাত্র ট্র্যাকিং কোডের মাধ্যমে অবস্থা দেখব)',
      phone: 'ফোন কল / এসএমএস (নিরাপদ হলে)',
      email: 'ইমেইল (নিরাপদ হলে)',
      messaging: 'নিরাপদ মেসেজিং নম্বর (নিরাপদ হলে)',
    },
    statuses: {
      submitted: {
        label: 'জমা হয়েছে',
        desc: 'আপনার তথ্য নিরাপদে সংরক্ষিত হয়েছে এবং প্রাথমিক পর্যালোচনার অপেক্ষায় রয়েছে।',
      },
      under_review: {
        label: 'পর্যালোচনাধীন',
        desc: 'সমন্বয়কারী দল প্রদত্ত তথ্য যাচাই ও উপযুক্ত সহায়তা নির্দেশনা প্রস্তুত করছে।',
      },
      support_provided: {
        label: 'সহায়তা তথ্য প্রদান করা হয়েছে',
        desc: 'আপনার সমস্যার ধরন অনুযায়ী করণীয় ও যাচাইকৃত সহায়তা তথ্য নিচে যুক্ত করা হয়েছে।',
      },
      referred_verified: {
        label: 'যাচাইকৃত সহায়তা সেবার নির্দেশনা দেওয়া হয়েছে',
        desc: 'সংশ্লিষ্ট সরকারি/যাচাইকৃত সংস্থার সাথে যোগাযোগের দিকনির্দেশনা প্রদান করা হয়েছে।',
      },
      closed: {
        label: 'সমাপ্ত',
        desc: 'এই নথির কার্যক্রম সম্পন্ন হয়েছে। প্রয়োজনে আপনি তথ্য মুছে ফেলতে পারেন।',
      },
    },
    form: {
      sectionTitle: 'গোপনীয় অভিযোগ ও সহায়তা অনুরোধ ফর্ম',
      sectionSubtitle:
        'আপনার নিরাপত্তা সবচেয়ে গুরুত্বপূর্ণ। সম্পূর্ণ আইনি নাম, জাতীয় পরিচয়পত্র, পাসওয়ার্ড বা নির্দিষ্ট বাড়ির ঠিকানা দেওয়ার প্রয়োজন নেই।',
      stepPrefix: 'ধাপ',
      steps: ['১. ধরন ও বিভাগ', '২. বিবরণ ও নিরাপত্তা যাচাই', '৩. গোপনীয়তা ও সম্মতি'],
      reportTypeLabel: 'কী ধরনের তথ্য জমা দিচ্ছেন?',
      categoryLabel: 'সমস্যার বিভাগ নির্বাচন করুন',
      descriptionLabel: 'সমস্যা বা পরিস্থিতির বিবরণ',
      descriptionPlaceholder:
        'কী ঘটছে এবং কী ধরনের সহায়তা বা নির্দেশনা প্রয়োজন তা সংক্ষেপে লিখুন (কমপক্ষে ১৫ অক্ষর)...',
      descriptionSafetyTip:
        'সুরক্ষার জন্য অনুগ্রহ করে পাসওয়ার্ড, এনআইডি নম্বর, ব্যাংক তথ্য, স্কুলের নাম বা সম্পূর্ণ রাস্তার ঠিকানা লিখবেন না।',
      locationLabel: 'সাধারণ এলাকা (ঐচ্ছিক)',
      locationPlaceholder: 'যেমন: ঢাকা জেলা বা বগুড়া সদর (সুনির্দিষ্ট ঠিকানা নয়)',
      locationHint: 'শুধুমাত্র জেলা বা উপজেলার নাম লিখুন যাতে স্থানীয় সহায়তা সেবার তথ্য দেওয়া সহজ হয়।',
      dangerLabel: 'সংশ্লিষ্ট ব্যক্তি কি এখনই তাৎক্ষণিক বিপদে আছেন?',
      dangerAlertTitle: 'জরুরি নিরাপত্তা সতর্কতা',
      dangerAlertExact:
        'আপনি যদি এখনই বিপদে থাকেন, তাহলে এই ফর্মের জন্য অপেক্ষা করবেন না। সম্ভব হলে নিরাপদ স্থানে যান এবং বাংলাদেশের যাচাইকৃত জরুরি সহায়তা নম্বরে যোগাযোগ করুন।',
      dangerAlertNumbersTitle: 'বাংলাদেশের যাচাইকৃত জরুরি হেল্পলাইনসমূহ:',
      anonymousLabel: 'নাম-পরিচয় গোপন রেখে (বেনামে) জমা দিন',
      anonymousDesc:
        'এটি চালু থাকলে কোনো ফোন নম্বর, ইমেইল বা যোগাযোগের তথ্য সংগ্রহ করা হবে না। আপনি রিপোর্ট আইডি ও যাচাইকরণ কোড দিয়ে পরে অবস্থা দেখতে পারবেন।',
      anonymousActiveBadge: 'বেনামী মোড সক্রিয় — যোগাযোগের তথ্য সংরক্ষিত হবে না',
      channelLabel: 'সহায়তা সংক্রান্ত তথ্য পাওয়ার পছন্দের মাধ্যম (ঐচ্ছিক)',
      contactInfoLabel: 'যোগাযোগের তথ্য (ঐচ্ছিক, কেবল নিরাপদ হলে দিন)',
      contactInfoPlaceholder: 'নিরাপদ ফোন নম্বর বা ইমেইল লিখুন (অথবা খালি রাখুন)',
      contactInfoHint:
        'আপনার ডিভাইস অন্য কেউ ব্যবহার করলে যোগাযোগের তথ্য না দেওয়াই নিরাপদ।',
      privacyTitle: 'গোপনীয়তা ও তথ্য সুরক্ষা বিজ্ঞপ্তি',
      privacyBullets: [
        'কী তথ্য নেওয়া হয়: শুধুমাত্র আপনি ফর্মে যা লিখছেন (ধরন, বিভাগ, বিবরণ, ঐচ্ছিক এলাকা ও ঐচ্ছিক যোগাযোগ মাধ্যম)। পূর্ণ নাম বা পরিচয়পত্র চাওয়া হয় না।',
        'কেন নেওয়া হয়: আপনাকে প্রাসঙ্গিক যাচাইকৃত সহায়তা সেবার তথ্য দিতে এবং ট্র্যাকিং কোডের মাধ্যমে অবস্থা জানাতে।',
        'কীভাবে সুরক্ষিত থাকে: তথ্য কেবল নির্ধারিত নিরাপদ সার্ভারে থাকে, সর্বসাধারণের জন্য উন্মুক্ত নয় এবং আপনার যাচাইকরণ কোড ক্রিপ্টোগ্রাফিকভাবে হ্যাশ করা থাকে।',
        'সীমাবদ্ধতা: এই ফর্ম জমা দিলে স্বয়ংক্রিয়ভাবে পুলিশ বা এনজিও-তে অভিযোগ পাঠানো হয় না বা তাৎক্ষণিক উদ্ধার নিশ্চিত হয় না।',
        'তথ্য মুছে ফেলার অধিকার: রিপোর্ট আইডি ও যাচাইকরণ কোড ব্যবহার করে আপনি যেকোনো সময় আপনার যোগাযোগের তথ্য বা সম্পূর্ণ রিপোর্ট স্থায়ীভাবে মুছে ফেলতে পারবেন।',
      ],
      consentLabel: 'আমি গোপনীয়তা সংক্রান্ত তথ্য বুঝেছি এবং অভিযোগ জমা দিতে সম্মত।',
      prevStep: 'পূর্ববর্তী ধাপ',
      nextStep: 'পরবর্তী ধাপ',
      submitButton: 'নিরাপদে জমা দিন',
      submittingButton: 'সংরক্ষণ করা হচ্ছে...',
      validationStep1: 'অনুগ্রহ করে সমস্যার একটি বিভাগ নির্বাচন করুন।',
      validationDescription: 'অনুগ্রহ করে কমপক্ষে ১৫ অক্ষরের বিবরণ লিখুন।',
      validationConsent: 'জমা দেওয়ার আগে অনুগ্রহ করে গোপনীয়তা সম্মতি বক্সে টিক দিন।',
      submitErrorFallback: 'জমা দিতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।',
    },
    confirmation: {
      badge: 'নিরাপদে গৃহীত হয়েছে',
      title: 'আপনার তথ্য নিরাপদে সংরক্ষণ করা হয়েছে',
      subtitle:
        'অবস্থা যাচাই করতে এবং পরবর্তীতে তথ্য মুছে ফেলতে নিচের রিপোর্ট আইডি ও যাচাইকরণ কোডটি নিরাপদ স্থানে লিখে রাখুন।',
      reportIdLabel: 'রিপোর্ট আইডি',
      verificationCodeLabel: 'গোপন যাচাইকরণ কোড (মাত্র একবার প্রদর্শিত হচ্ছে)',
      submittedAtLabel: 'জমা দেওয়ার তারিখ ও সময়',
      copyBoth: 'আইডি ও কোড কপি করুন',
      copied: 'কপি করা হয়েছে',
      saveWarning:
        'নিরাপত্তার কারণে এই যাচাইকরণ কোডটি আর পুনরায় দেখানো হবে না। আপনার ব্রাউজার হিস্ট্রি বা শেয়ার করা ডিভাইস নিয়ে সতর্ক থাকুন।',
      nextStepsTitle: 'এরপর কী হবে?',
      nextSteps: [
        'আপনার রিপোর্টটি “জমা হয়েছে” অবস্থায় নিরাপদে সংরক্ষিত হয়েছে। এই ওয়েবসাইট স্বয়ংক্রিয়ভাবে পুলিশ বা কোনো সংস্থায় তথ্য প্রেরণ করে না।',
        'অনুমোদিত সমন্বয়কারী দল আপনার বিবরণ পর্যালোচনা করে “অভিযোগের অবস্থা যাচাই” পাতায় সহায়তা সংক্রান্ত দিকনির্দেশনা যুক্ত করতে পারেন।',
        'জরুরি প্রয়োজন বা তাৎক্ষণিক আইনি/পুলিশি সহায়তার জন্য অনুগ্রহ করে নিচের যাচাইকৃত সরকারি হেল্পলাইনে সরাসরি যোগাযোগ করুন।',
      ],
      relevantResourcesTitle: 'আপনার বিভাগের জন্য প্রাসঙ্গিক যাচাইকৃত সহায়তা সেবা',
      trackNowButton: 'অবস্থা যাচাই পাতায় যান',
      submitAnotherButton: 'অন্য একটি তথ্য জমা দিন',
    },
    directory: {
      kicker: 'বাংলাদেশের যাচাইকৃত সহায়তা তালিকা',
      title: 'যাচাইকৃত সহায়তা ও হেল্পলাইন ডিরেক্টরি',
      subtitle:
        'জরুরি উদ্ধার, নারী ও শিশু সুরক্ষা, আইনি সহায়তা, সাইবার অপরাধ, মাদক নিরাময় ও মানসিক স্বাস্থ্যের অফিসিয়াল সেবা।',
      allFilter: 'সকল সেবা',
      categoryLabels: {
        emergency: 'জরুরি সেবা',
        women_children: 'নারী ও শিশু সুরক্ষা',
        legal_aid: 'আইনি সহায়তা',
        cyber_narcotics: 'সাইবার ও মাদক প্রতিরোধ',
        governance: 'প্রশাসন ও দুর্নীতি দমন',
        mental_health: 'মানসিক স্বাস্থ্য সহায়তা',
      },
      callNow: 'এখনই কল করুন',
      visitPortal: 'অফিসিয়াল পোর্টাল',
      hoursLabel: 'সময়সূচি:',
      operatorLabel: 'পরিচালনায়:',
      verifiedBadge: 'যুক্ত সহায়তা সেবা',
    },
    safety: {
      kicker: 'নিরাপত্তা নির্দেশিকা',
      title: 'আপনার ও অন্যদের সুরক্ষায় প্রয়োজনীয় সতর্কতা',
      subtitle:
        'যেকোনো সহিংসতা বা হয়রানির পরিস্থিতিতে ব্যক্তিগত ও ডিজিটাল নিরাপত্তা বজায় রাখতে নিচের নির্দেশিকাগুলো অনুসরণ করুন।',
      cards: [
        {
          title: '১. জরুরি পরিস্থিতিতে করণীয়',
          points: [
            'শারীরিক ঝুঁকি দেখা দিলে তর্ক না করে দ্রুত নিরাপদ কক্ষ বা পরিচিত নিরাপদ বাড়িতে চলে যান।',
            'তাৎক্ষণিক সাহায্যের জন্য ৯৯৯ (পুলিশ/অ্যাম্বুলেন্স) বা ১০৯ (নারী ও শিশু) নম্বরে কল করুন।',
            'জরুরি কাগজপত্র ও প্রয়োজনীয় নম্বরের তালিকা হাতে কাছে বা বিশ্বস্ত ব্যক্তির কাছে রাখুন।',
          ],
        },
        {
          title: '২. অনলাইনে নিরাপদ থাকার উপায়',
          points: [
            'শেয়ার করা ফোন বা কম্পিউটার ব্যবহার করলে ব্রাউজার হিস্ট্রি ও ডাউনলোড তালিকা মুছে ফেলুন।',
            'সকল সোশ্যাল মিডিয়া ও ইমেইল অ্যাকাউন্টে টু-ফ্যাক্টর অথেনটিকেশন (2FA) চালু রাখুন।',
            'অজানা লিংক বা সন্দেহজনক অর্থ চাওয়া মেসেজে কখনো ওটিপি বা পিন শেয়ার করবেন না।',
          ],
        },
        {
          title: '৩. প্রমাণ নিরাপদে সংরক্ষণ',
          points: [
            'সাইবার বুলিং বা প্রতারণার ক্ষেত্রে হুমকির স্ক্রিনশট, তারিখ-সময় ও প্রোফাইল ইউআরএল সংরক্ষণ করুন।',
            'ঝুঁকিপূর্ণ অবস্থায় সরাসরি প্রতিশোধ বা তর্কে জড়াবেন না; প্রমাণ নিরাপদ ক্লাউড বা বিশ্বস্ত ব্যক্তির কাছে রাখুন।',
            'ব্যাংক বা মোবাইল ব্যাংকিং প্রতারণা হলে দ্রুত সংশ্লিষ্ট অপারেটর ও পুলিশের সাইবার ইউনিটকে জানান।',
          ],
        },
        {
          title: '৪. বিশ্বস্ত প্রাপ্তবয়স্ক বা পেশাদার সহায়তা',
          points: [
            'শিক্ষার্থী বা শিশু হলে বিশ্বস্ত শিক্ষক, মা-বাবা, স্কুল কাউন্সেলর বা ১০৯৮ হেল্পলাইনে কথা বলুন।',
            'মানসিক চাপ বা ট্রমার ক্ষেত্রে জাতীয় মানসিক স্বাস্থ্য ইনস্টিটিউট ও ১৬২৬৩-এ পরামর্শ নিতে পারেন।',
            'আর্থিক সক্ষমতা না থাকলে জেলা লিগ্যাল এইড অফিস (১৬৪৩০) থেকে বিনামূল্যে আইনজীবী পাবেন।',
          ],
        },
        {
          title: '৫. ভুক্তভোগী অন্য কাউকে সম্মানজনক সহায়তা',
          points: [
            'ভুক্তভোগীকে দোষারোপ বা বিচার না করে মনোযোগ দিয়ে তাঁর কথা শুনুন।',
            'তাঁর অনুমতি ছাড়া ব্যক্তিগত তথ্য, ছবি বা ঘটনার বিবরণ অন্যদের কাছে প্রকাশ করবেন না।',
            'তাঁর ওপর চাপ সৃষ্টি না করে যাচাইকৃত সরকারি হেল্পলাইন ও আইনি সহায়তার বিকল্পগুলো জানান।',
          ],
        },
      ],
    },
    tracking: {
      kicker: 'অভিযোগ ট্র্যাকিং ও তথ্য নিয়ন্ত্রণ',
      title: 'অভিযোগের অবস্থা যাচাই করুন',
      subtitle:
        'আপনার গোপনীয়তা রক্ষার্থে শুধুমাত্র রিপোর্ট আইডি এবং গোপন যাচাইকরণ কোড উভয়ই দিলে নথির বর্তমান অবস্থা দেখা যাবে।',
      backToHelpCenter: 'সাহায্য ও অভিযোগ কেন্দ্রে ফিরে যান',
      reportIdLabel: 'রিপোর্ট আইডি',
      reportIdPlaceholder: 'যেমন: ABR-A1B2C3D4E5',
      codeLabel: 'যাচাইকরণ কোড',
      codePlaceholder: 'যেমন: F1A2B3C4',
      checkButton: 'অবস্থা দেখুন',
      checkingButton: 'যাচাই করা হচ্ছে...',
      privacyReminder:
        'অন্য কেউ যেন আপনার কোড জানতে না পারে সেদিকে খেয়াল রাখুন। এই পৃষ্ঠায় আপনার মূল বিবরণ বা ব্যক্তিগত যোগাযোগ তথ্য প্রদর্শন করা হয় না।',
      resultTitle: 'অভিযোগের বর্তমান অবস্থা',
      typeLabel: 'ধরন:',
      categoryLabel: 'বিভাগ:',
      submittedLabel: 'জমা দেওয়ার সময়:',
      updatedLabel: 'সর্বশেষ হালনাগাদ:',
      urgencyLabel: 'তাৎক্ষণিক বিপদ নির্দেশক:',
      guidanceTitle: 'সহায়তা নির্দেশনা বার্তা',
      noGuidanceNote:
        'এখনো কোনো অতিরিক্ত নির্দেশনা যুক্ত করা হয়নি। জরুরি প্রয়োজনে ৯৯৯, ১০৯ বা ১০৯৮ নম্বরে যোগাযোগ করুন।',
      erasureTitle: 'ব্যক্তিগত তথ্য ও নথি মুছে ফেলার অধিকার',
      erasureDesc:
        'আপনি চাইলে আপনার দেওয়া ঐচ্ছিক যোগাযোগ তথ্য/এলাকা মুছে ফেলে নথিটি সম্পূর্ণ বেনামী করতে পারেন অথবা সম্পূর্ণ রিপোর্ট স্থায়ীভাবে মুছে ফেলতে পারেন।',
      eraseContactButton: 'আমার যোগাযোগ ও এলাকার তথ্য মুছুন',
      deleteReportButton: 'সম্পূর্ণ রিপোর্ট স্থায়ীভাবে মুছুন',
      confirmEraseContact: 'আপনি কি নিশ্চিত যে এই রিপোর্ট থেকে আপনার যোগাযোগ ও এলাকার তথ্য স্থায়ীভাবে মুছে ফেলতে চান?',
      confirmDeleteReport: 'আপনি কি নিশ্চিত যে এই সম্পূর্ণ রিপোর্টটি স্থায়ীভাবে মুছে ফেলতে চান? এটি আর পুনরুদ্ধার করা যাবে না।',
      confirmActionYes: 'হ্যাঁ, নিশ্চিত করুন',
      confirmActionCancel: 'বাতিল করুন',
      erasedContactSuccess: 'আপনার যোগাযোগ ও এলাকার তথ্য সফলভাবে মুছে ফেলা হয়েছে।',
      deletedReportSuccess: 'সম্পূর্ণ রিপোর্টটি স্থায়ীভাবে মুছে ফেলা হয়েছে।',
    },
    admin: {
      kicker: 'সুরক্ষিত সমন্বয় পোর্টাল',
      title: 'প্রশাসক ও কেস পর্যালোচনা প্যানেল',
      subtitle:
        'জমা হওয়া অভিযোগ পর্যালোচনা, অবস্থা হালনাগাদ, সহায়তা নির্দেশনা প্রদান এবং যাচাইকৃত সহায়তা তালিকা ব্যবস্থাপনা।',
      backToHelpCenter: 'সাহায্য ও অভিযোগ কেন্দ্রে ফিরে যান',
      setupTitle: 'প্রথমবার প্রশাসক পাসকোড সেটআপ',
      setupSubtitle:
        'এই প্যানেলটি প্রথমবার ব্যবহারের জন্য একটি নিরাপদ প্রশাসক পাসকোড (কমপক্ষে ৮ অক্ষর) নির্ধারণ করুন। এটি সার্ভারে হ্যাশ হিসেবে সংরক্ষিত থাকবে।',
      setupPasscodeLabel: 'নতুন প্রশাসক পাসকোড',
      setupConfirmLabel: 'পাসকোড নিশ্চিত করুন',
      setupButton: 'পাসকোড সংরক্ষণ ও প্রবেশ করুন',
      loginTitle: 'প্রশাসক লগইন',
      loginSubtitle: 'রিপোর্ট ও সহায়তা তালিকা দেখতে নির্ধারিত প্রশাসক পাসকোড লিখুন।',
      loginPasscodeLabel: 'প্রশাসক পাসকোড',
      loginButton: 'প্রবেশ করুন',
      envNotice: 'সার্ভার এনভায়রনমেন্ট পাসকোড (ADMIN_PASSCODE) সক্রিয় রয়েছে।',
      mismatchError: 'দুটি পাসকোড মিলছে না।',
      lengthError: 'পাসকোড কমপক্ষে ৮ অক্ষরের হতে হবে।',
      signOut: 'লগআউট করুন',
      tabReports: 'জমাকৃত অভিযোগসমূহ',
      tabResources: 'যাচাইকৃত সহায়তা তালিকা',
      filterCategory: 'বিভাগ:',
      filterAll: 'সকল',
      filterUrgency: 'জরুরি অবস্থা:',
      filterDateFrom: 'তারিখ থেকে:',
      refreshButton: 'রিফ্রেশ',
      emptyReports: 'নির্বাচিত ফিল্টারে কোনো অভিযোগ পাওয়া যায়নি।',
      selectReportHint: 'বিস্তারিত দেখতে ও অবস্থা হালনাগাদ করতে বাম পাশ থেকে একটি অভিযোগ নির্বাচন করুন।',
      anonymousTag: 'বেনামী',
      locationLabel: 'এলাকা:',
      contactLabel: 'যোগাযোগ:',
      descriptionTitle: 'অভিযোগের বিবরণ',
      statusSelectLabel: 'অবস্থা পরিবর্তন করুন',
      publicNoteLabel: 'ব্যবহারকারীর জন্য সহায়তা নির্দেশনা বার্তা (ট্র্যাকিং পাতায় প্রদর্শিত হবে)',
      publicNotePlaceholder: 'যেমন: আপনার সমস্যার জন্য ১৬৪৩০ বা ১০৯ নম্বরে যোগাযোগের পরামর্শ দেওয়া হলো...',
      internalNoteLabel: 'অভ্যন্তরীণ সমন্বয় নোট (গোপন — ব্যবহারকারী দেখবে না)',
      internalNotePlaceholder: 'অভ্যন্তরীণ পর্যালোচনার নোট লিখুন...',
      saveChanges: 'হালনাগাদ সংরক্ষণ করুন',
      savingChanges: 'সংরক্ষণ হচ্ছে...',
      savedSuccess: 'পরিবর্তন সফলভাবে সংরক্ষিত হয়েছে।',
      deleteReport: 'রিপোর্ট মুছুন',
      confirmDeleteReport: 'এই রিপোর্টটি স্থায়ীভাবে মুছে ফেলতে চান?',
      addResourceTitle: 'নতুন যাচাইকৃত সহায়তা সংস্থা যুক্ত করুন',
      resCategoryLabel: 'বিভাগ',
      resNameBn: 'সংস্থার নাম (বাংলা)',
      resNameEn: 'সংস্থার নাম (ইংরেজি)',
      resDescBn: 'বিবরণ (বাংলা)',
      resDescEn: 'বিবরণ (ইংরেজি)',
      resPhone: 'হেল্পলাইন নম্বর (ঐচ্ছিক)',
      resWebsite: 'অফিসিয়াল ওয়েবসাইট (https://...)',
      resHoursBn: 'সেবা সময় (বাংলা)',
      resHoursEn: 'সেবা সময় (ইংরেজি)',
      resOperatorBn: 'পরিচালনাকারী সংস্থা (বাংলা)',
      resOperatorEn: 'পরিচালনাকারী সংস্থা (ইংরেজি)',
      addResourceButton: 'সহায়তা তালিকা যুক্ত করুন',
      customResourcesTitle: 'প্রশাসকের যুক্ত করা সহায়তা সেবাসমূহ',
      noCustomResources: 'এখনো কোনো অতিরিক্ত সহায়তা সেবা যুক্ত করা হয়নি।',
      removeResource: 'তালিকা থেকে সরান',
    },
  },
  en: {
    navLabel: 'Help & Report',
    footerSectionTitle: 'Help & Reporting',
    footerHelpCenter: 'Help & Report Center',
    footerTrackReport: 'Track Report Status',
    footerAdminPortal: 'Admin Portal',
    header: {
      kicker: 'Privacy-Focused Civic Support Platform',
      title: 'Help & Report Center',
      tagline: 'Your Voice Matters. You Are Not Alone.',
      subtitle:
        'Use this center to report a social problem safely, request guidance toward appropriate support services, or access verified emergency helplines in Bangladesh.',
      trackButton: 'Check Existing Report Status',
      nonEmergencyTitle: 'Important Notice: Not an Emergency Dispatch Service',
      nonEmergencyBody:
        'This website is NOT an emergency response service, and submitting a report does not guarantee immediate intervention. If you or someone else is in immediate danger, please move to safety and call verified emergency services such as 999 right away.',
    },
    options: {
      sectionTitle: 'How Can We Help You Today?',
      report: {
        badge: 'Option A',
        title: 'Report a Problem',
        description:
          'Document social problems such as child marriage, dowry, domestic violence, child abuse, cyberbullying, or online fraud safely and anonymously.',
        cta: 'Start a Report',
      },
      support: {
        badge: 'Option B',
        title: 'Request Support',
        description:
          'Request structured guidance to connect with verified legal aid, protection helplines, counseling, or rehabilitation directories in Bangladesh.',
        cta: 'Request Guidance',
      },
      emergency: {
        badge: 'Option C',
        title: 'Emergency Help',
        description:
          'View verified Bangladesh emergency services (999, 109, 1098, 16430, 16263) and official government portals for immediate response.',
        cta: 'View Emergency Services',
      },
    },
    categories: {
      child_marriage: {
        label: 'Child Marriage',
        hint: 'Risk or arrangement of marriage involving a girl under 18 or a boy under 21',
      },
      dowry: {
        label: 'Dowry',
        hint: 'Demand, coercion, or harassment for money, property, or gifts tied to marriage',
      },
      domestic_violence: {
        label: 'Domestic Violence',
        hint: 'Physical, psychological, sexual, or economic abuse within a family or household',
      },
      violence_against_women: {
        label: 'Violence Against Women',
        hint: 'Any physical, emotional, or social violence or intimidation targeting women',
      },
      child_abuse: {
        label: 'Child Abuse',
        hint: 'Physical, emotional, sexual abuse, exploitation, or neglect of a child',
      },
      child_labour: {
        label: 'Child Labour',
        hint: 'Forcing children into hazardous work or depriving them of education',
      },
      drug_issues: {
        label: 'Drug-related Issues',
        hint: 'Substance dependence support, treatment inquiries, or local narcotics concerns',
      },
      human_trafficking: {
        label: 'Human Trafficking',
        hint: 'Deceptive recruitment, forced labour, illegal confinement, or trafficking risk',
      },
      cyberbullying: {
        label: 'Cyberbullying',
        hint: 'Online threats, non-consensual image misuse, impersonation, or harassment',
      },
      sexual_harassment: {
        label: 'Sexual Harassment',
        hint: 'Unwanted sexual advances, stalking, or harassment in public, school, work, or online',
      },
      online_fraud: {
        label: 'Online Fraud',
        hint: 'Digital financial scams, mobile banking fraud, or fake employment schemes',
      },
      other: {
        label: 'Other Social Problems',
        hint: 'Any other social harm or protection concern not listed above',
      },
    },
    reportTypes: {
      report_problem: {
        label: 'Report a Problem',
        desc: 'Document a social issue or incident for review and guidance',
      },
      request_support: {
        label: 'Request Support',
        desc: 'Ask for guidance to reach appropriate verified support services',
      },
    },
    dangerOptions: {
      yes: {
        label: 'Yes, I am in immediate danger',
        desc: 'Someone faces active physical harm, threats, or requires urgent rescue',
      },
      no: {
        label: 'No',
        desc: 'There is no immediate physical danger right now',
      },
      unsure: {
        label: 'Unsure',
        desc: 'The situation may be unsafe and needs careful guidance',
      },
    },
    channels: {
      none: 'No follow-up needed (I will check status with my tracking code)',
      phone: 'Phone call / SMS (only if safe)',
      email: 'Email (only if safe)',
      messaging: 'Safe messaging number (only if safe)',
    },
    statuses: {
      submitted: {
        label: 'Submitted',
        desc: 'Your submission has been securely stored and is awaiting initial review.',
      },
      under_review: {
        label: 'Under Review',
        desc: 'Coordinating staff are reviewing the submission and preparing tailored guidance.',
      },
      support_provided: {
        label: 'Support Information Provided',
        desc: 'Guidance and verified support resource information have been posted below.',
      },
      referred_verified: {
        label: 'Referred to Verified Support Service',
        desc: 'Recommended official contact pathways and support steps have been provided.',
      },
      closed: {
        label: 'Closed',
        desc: 'This record has been marked complete. You may erase your data below at any time.',
      },
    },
    form: {
      sectionTitle: 'Confidential Report & Support Request Form',
      sectionSubtitle:
        'Your privacy and safety come first. Never enter your full legal name, national ID, passwords, school name, or exact home address.',
      stepPrefix: 'Step',
      steps: ['1. Type & Category', '2. Details & Safety Check', '3. Privacy & Consent'],
      reportTypeLabel: 'What would you like to submit?',
      categoryLabel: 'Select the Problem Category',
      descriptionLabel: 'Description of the Problem',
      descriptionPlaceholder:
        'Describe what is happening and what kind of support or guidance is needed (at least 15 characters)...',
      descriptionSafetyTip:
        'For your protection, do NOT include passwords, NID numbers, bank details, school names, or exact street addresses.',
      locationLabel: 'General Location (optional)',
      locationPlaceholder: 'e.g., Chattogram District or Bogura Sadar (no street address)',
      locationHint: 'Only a broad district or upazila helps us suggest nearby verified services.',
      dangerLabel: 'Is the person currently in immediate danger?',
      dangerAlertTitle: 'Immediate Safety Alert',
      dangerAlertExact:
        'If you are in immediate danger, please do not wait for this form. Move to a safe location if possible and contact verified emergency services in Bangladesh.',
      dangerAlertNumbersTitle: 'Verified Emergency Services in Bangladesh:',
      anonymousLabel: 'Submit as an Anonymous Report',
      anonymousDesc:
        'When enabled, no phone number, email, or personal contact information is collected or stored. You can still check status using your Report ID and Verification Code.',
      anonymousActiveBadge: 'Anonymous Mode Active — Contact details will not be stored',
      channelLabel: 'Preferred way to receive support information (optional)',
      contactInfoLabel: 'Contact Information (optional, only if safe)',
      contactInfoPlaceholder: 'Safe phone number or email (or leave blank)',
      contactInfoHint:
        'If anyone else monitors your phone or email, leave this blank and use the Report Tracking page instead.',
      privacyTitle: 'Privacy & Confidentiality Notice',
      privacyBullets: [
        'What is collected: Only the fields you choose to enter (type, category, summary, optional district, and optional safe contact). Full legal names or identity documents are never required.',
        'Why it is collected: To provide relevant verified support information and enable status tracking via your private code.',
        'How it is protected: Records are stored privately on the server, never displayed publicly, and your verification code is cryptographically hashed.',
        'Important limitation: Submitting this form does not automatically dispatch police or NGOs and does not guarantee immediate response.',
        'Right to delete: Using your Report ID and Verification Code, you can erase your contact details or delete the entire report at any time.',
      ],
      consentLabel: 'I understand the privacy information and consent to submitting this report.',
      prevStep: 'Previous Step',
      nextStep: 'Next Step',
      submitButton: 'Submit Securely',
      submittingButton: 'Submitting...',
      validationStep1: 'Please select a problem category to continue.',
      validationDescription: 'Please provide a description of at least 15 characters.',
      validationConsent: 'Please check the consent box to confirm you understand the privacy notice.',
      submitErrorFallback: 'Unable to submit right now. Please try again.',
    },
    confirmation: {
      badge: 'Securely Recorded',
      title: 'Your Submission Has Been Received',
      subtitle:
        'Please save both your Report ID and Verification Code in a safe place to check status updates or delete your data later.',
      reportIdLabel: 'Report ID',
      verificationCodeLabel: 'Private Verification Code (Shown Once)',
      submittedAtLabel: 'Submission Date & Time',
      copyBoth: 'Copy ID & Code',
      copied: 'Copied to clipboard',
      saveWarning:
        'For your privacy, this verification code cannot be recovered if lost. Consider clearing shared browser history if someone monitors your device.',
      nextStepsTitle: 'What Happens Next',
      nextSteps: [
        'Your submission is stored with status “Submitted”. This platform does not automatically forward reports to law enforcement or external agencies.',
        'Authorized staff may review your report and post tailored support guidance on the Report Tracking page.',
        'If you need immediate protection, legal advice, or crisis counseling, please contact the verified Bangladesh services below directly.',
      ],
      relevantResourcesTitle: 'Verified Support Services Relevant to Your Category',
      trackNowButton: 'Go to Report Tracking',
      submitAnotherButton: 'Submit Another Request',
    },
    directory: {
      kicker: 'Verified Support Directory',
      title: 'Verified Help & Support Services in Bangladesh',
      subtitle:
        'Official emergency dispatch, women & children protection, free legal aid, cybercrime support, narcotics treatment, and mental health resources.',
      allFilter: 'All Services',
      categoryLabels: {
        emergency: 'Emergency Services',
        women_children: 'Women & Children',
        legal_aid: 'Free Legal Aid',
        cyber_narcotics: 'Cyber & Narcotics',
        governance: 'Public & Governance',
        mental_health: 'Mental Health Support',
      },
      callNow: 'Call Now',
      visitPortal: 'Official Portal',
      hoursLabel: 'Hours:',
      operatorLabel: 'Operator:',
      verifiedBadge: 'Added Support Resource',
    },
    safety: {
      kicker: 'Safety & Digital Protection',
      title: 'Essential Safety Guidance',
      subtitle:
        'Calm, practical steps to protect yourself or someone you care about—without judgment or blame.',
      cards: [
        {
          title: '1. In Urgent Situations',
          points: [
            'If physical danger escalates, prioritize leaving the room or moving to a trusted neighbor or safe public space.',
            'Call 999 (Police / Ambulance) or 109 (Women & Children) immediately rather than waiting for online forms.',
            'Keep emergency numbers memorized or written somewhere discreet.',
          ],
        },
        {
          title: '2. Staying Safe Online',
          points: [
            'If using a shared phone or computer, use private browsing or clear your browser history afterwards.',
            'Enable two-factor authentication (2FA) on email and social accounts and never share OTPs.',
            'Review privacy settings so strangers cannot view personal photos or location tags.',
          ],
        },
        {
          title: '3. Preserving Evidence Safely',
          points: [
            'For cyberbullying or online fraud, capture screenshots showing dates, usernames, and URLs without confronting the abuser.',
            'Keep copies in a password-protected folder or with a trusted adult if your device may be inspected.',
            'Report financial scams promptly to your payment provider and the Police Cyber Support unit.',
          ],
        },
        {
          title: '4. Seeking Trusted or Professional Help',
          points: [
            'Students and children can confide in a trusted teacher, school counselor, or Child Helpline 1098.',
            'For stress, trauma, or emotional distress, call Shastho Batayon 16263 or consult NIMH resources.',
            'For free legal representation, contact the National Legal Aid Helpline at 16430.',
          ],
        },
        {
          title: '5. Supporting Someone Experiencing Abuse',
          points: [
            'Listen calmly without blaming, pressuring, or questioning the person’s choices.',
            'Never share their story, photos, or location without their explicit consent.',
            'Offer verified helpline options and let them decide what feels safest next.',
          ],
        },
      ],
    },
    tracking: {
      kicker: 'Private Status Lookup & Data Control',
      title: 'Track Your Report Status',
      subtitle:
        'Enter both your Report ID and your private Verification Code to view status updates, public guidance notes, or delete your personal data.',
      backToHelpCenter: 'Back to Help & Report Center',
      reportIdLabel: 'Report ID',
      reportIdPlaceholder: 'e.g., ABR-A1B2C3D4E5',
      codeLabel: 'Verification Code',
      codePlaceholder: 'e.g., F1A2B3C4',
      checkButton: 'Check Status',
      checkingButton: 'Verifying...',
      privacyReminder:
        'Report descriptions and private contact details are never exposed on this lookup page.',
      resultTitle: 'Current Report Record',
      typeLabel: 'Type:',
      categoryLabel: 'Category:',
      submittedLabel: 'Submitted:',
      updatedLabel: 'Last Updated:',
      urgencyLabel: 'Immediate Danger Flag:',
      guidanceTitle: 'Support Guidance Note',
      noGuidanceNote:
        'No guidance note has been posted yet. For urgent assistance, please call 999, 109, or 1098.',
      erasureTitle: 'Delete Personal Details or Entire Report',
      erasureDesc:
        'You can remove any optional location/contact information (making the record strictly anonymous) or permanently delete the entire report from the server.',
      eraseContactButton: 'Erase Contact & Location Info',
      deleteReportButton: 'Permanently Delete Report',
      confirmEraseContact: 'Permanently erase your contact and location information from this report?',
      confirmDeleteReport: 'Permanently delete this entire report? This action cannot be undone.',
      confirmActionYes: 'Yes, Confirm',
      confirmActionCancel: 'Cancel',
      erasedContactSuccess: 'Your contact and location information have been erased.',
      deletedReportSuccess: 'The entire report has been permanently deleted.',
    },
    admin: {
      kicker: 'Restricted Coordinator Portal',
      title: 'Admin Review & Resource Dashboard',
      subtitle:
        'Review submitted reports, update statuses and guidance notes, and manage verified support services.',
      backToHelpCenter: 'Back to Help & Report Center',
      setupTitle: 'First-Run Administrator Passcode Setup',
      setupSubtitle:
        'No admin passcode is configured yet. Create a strong passcode (minimum 8 characters) to lock this portal. It is hashed securely on the server.',
      setupPasscodeLabel: 'New Admin Passcode',
      setupConfirmLabel: 'Confirm Passcode',
      setupButton: 'Set Passcode & Enter',
      loginTitle: 'Administrator Sign-In',
      loginSubtitle: 'Enter the administrator passcode to access submitted reports and resource controls.',
      loginPasscodeLabel: 'Admin Passcode',
      loginButton: 'Sign In',
      envNotice: 'Server environment variable ADMIN_PASSCODE is active.',
      mismatchError: 'Passcodes do not match.',
      lengthError: 'Passcode must be at least 8 characters.',
      signOut: 'Sign Out',
      tabReports: 'Submitted Reports',
      tabResources: 'Support Directory Manager',
      filterCategory: 'Category:',
      filterAll: 'All',
      filterUrgency: 'Urgency:',
      filterDateFrom: 'From Date:',
      refreshButton: 'Refresh',
      emptyReports: 'No reports match the selected filters.',
      selectReportHint: 'Select a report on the left to review details, update status, or post guidance.',
      anonymousTag: 'Anonymous',
      locationLabel: 'General Location:',
      contactLabel: 'Contact:',
      descriptionTitle: 'Submitted Description',
      statusSelectLabel: 'Update Report Status',
      publicNoteLabel: 'Public Support Guidance Note (visible to reporter on Tracking page)',
      publicNotePlaceholder: 'e.g., Please contact Legal Aid 16430 or MoWCA 109 for immediate guidance...',
      internalNoteLabel: 'Internal Coordinator Notes (private — never shown to reporter)',
      internalNotePlaceholder: 'Record internal follow-up notes...',
      saveChanges: 'Save Updates',
      savingChanges: 'Saving...',
      savedSuccess: 'Changes saved successfully.',
      deleteReport: 'Delete Report',
      confirmDeleteReport: 'Permanently delete this report?',
      addResourceTitle: 'Add Verified Support Resource',
      resCategoryLabel: 'Category',
      resNameBn: 'Organization Name (Bangla)',
      resNameEn: 'Organization Name (English)',
      resDescBn: 'Description (Bangla)',
      resDescEn: 'Description (English)',
      resPhone: 'Helpline Number (optional)',
      resWebsite: 'Official Website URL (https://...)',
      resHoursBn: 'Hours (Bangla)',
      resHoursEn: 'Hours (English)',
      resOperatorBn: 'Operating Agency (Bangla)',
      resOperatorEn: 'Operating Agency (English)',
      addResourceButton: 'Add Support Resource',
      customResourcesTitle: 'Admin-Added Support Resources',
      noCustomResources: 'No custom support resources have been added yet.',
      removeResource: 'Remove',
    },
  },
};
