import type { Language, ProblemCategory } from '../types';

export interface Translations {
  brand: {
    name: string;
    tagline: string;
    footerTagline: string;
  };
  nav: {
    home: string;
    problems: string;
    laws: string;
    prevention: string;
    statistics: string;
    support: string;
    about: string;
    contact: string;
    quiz: string;
    campaigns: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    kicker: string;
    heading: string;
    description: string;
    ctaProblems: string;
    ctaLaws: string;
    imageAlt: string;
    imageCaption: string;
    highlights: {
      value: string;
      label: string;
    }[];
  };
  categories: Record<ProblemCategory, string>;
  problemsSection: {
    kicker: string;
    heading: string;
    subheading: string;
    searchPlaceholder: string;
    readMore: string;
    loadMore: string;
    showAll: string;
    showingCount: string;
    noResultsTitle: string;
    noResultsDesc: string;
    clearFilters: string;
  };
  detailPage: {
    backToAll: string;
    tocTitle: string;
    lastUpdatedLabel: string;
    criminalNotice: string;
    socioEconomicNotice: string;
    sections: {
      intro: string;
      causes: string;
      howItHappens: string;
      effects: string;
      legal: string;
      prevention: string;
      whatToDo: string;
      support: string;
      references: string;
    };
    effectLabels: {
      individual: string;
      family: string;
      children: string;
      society: string;
      economy: string;
      nationalDevelopment: string;
    };
    legalLabels: {
      lawName: string;
      sections: string;
      definition: string;
      imprisonment: string;
      penalty: string;
      responsible: string;
      exceptions: string;
      circumstances: string;
      officialSource: string;
      verificationRequired: string;
    };
    prevProblem: string;
    nextProblem: string;
    disclaimer: string;
  };
  lawsSection: {
    kicker: string;
    heading: string;
    subheading: string;
    searchPlaceholder: string;
    filterAll: string;
    filterWomen: string;
    filterCriminal: string;
    filterCyberTraffic: string;
    filterLabourGov: string;
    tableHeaders: {
      section: string;
      offence: string;
      minPenalty: string;
      maxPenalty: string;
    };
    verificationRequired: string;
    verifiedLabel: string;
    officialSource: string;
    disclaimerTitle: string;
    disclaimerText: string;
    noResults: string;
  };
  preventionSection: {
    kicker: string;
    heading: string;
    subheading: string;
    pillars: {
      title: string;
      description: string;
      action: string;
    }[];
    issueGuideTitle: string;
    issueGuideSubtitle: string;
  };
  supportSection: {
    kicker: string;
    heading: string;
    subheading: string;
    callNow: string;
    visitWebsite: string;
    hoursLabel: string;
    operatorLabel: string;
    safetyNotice: string;
    imageAlt: string;
  };
  statisticsSection: {
    kicker: string;
    heading: string;
    subheading: string;
    sourceLabel: string;
    yearLabel: string;
    viewSource: string;
    unavailableTitle: string;
    methodologyNote: string;
  };
  quizSection: {
    kicker: string;
    heading: string;
    subheading: string;
    questionProgress: string;
    scoreLabel: string;
    nextQuestion: string;
    finishQuiz: string;
    restartQuiz: string;
    correctFeedback: string;
    incorrectFeedback: string;
    resultHeading: string;
    resultSummary: string;
    disclaimer: string;
  };
  campaignsSection: {
    kicker: string;
    heading: string;
    subheading: string;
    learnIssue: string;
    takeActionLabel: string;
  };
  aboutSection: {
    kicker: string;
    heading: string;
    missionTitle: string;
    missionText: string;
    visionTitle: string;
    visionText: string;
    whyCreatedTitle: string;
    whyCreatedText: string;
    importanceTitle: string;
    importanceText: string;
    commitmentTitle: string;
    commitmentText: string;
    nonAffiliationNotice: string;
  };
  contactSection: {
    kicker: string;
    heading: string;
    subheading: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    submittingButton: string;
    successTitle: string;
    successDesc: string;
    referenceLabel: string;
    sendAnother: string;
    errorGeneric: string;
    privacyNote: string;
    validation: {
      nameRequired: string;
      emailInvalid: string;
      subjectRequired: string;
      messageMin: string;
    };
  };
  footer: {
    mission: string;
    quickLinks: string;
    topIssues: string;
    legalSupport: string;
    contactInfo: string;
    contactEmail: string;
    contactLocation: string;
    copyright: string;
    disclaimer: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  bn: {
    brand: {
      name: 'সচেতন বাংলাদেশ',
      tagline: 'জানুন, সচেতন হোন, সমাজ পরিবর্তনে এগিয়ে আসুন।',
      footerTagline: 'সচেতন নাগরিক, সুন্দর বাংলাদেশ।',
    },
    nav: {
      home: 'হোম',
      problems: 'সামাজিক সমস্যা',
      laws: 'আইন ও শাস্তি',
      prevention: 'প্রতিরোধ',
      statistics: 'পরিসংখ্যান',
      support: 'সহায়তা',
      about: 'আমাদের সম্পর্কে',
      contact: 'যোগাযোগ',
      quiz: 'সচেতনতা কুইজ',
      campaigns: 'ক্যাম্পেইন',
      menuOpen: 'মেনু খুলুন',
      menuClose: 'মেনু বন্ধ করুন',
    },
    hero: {
      kicker: 'বাংলাদেশ সামাজিক সচেতনতা ও আইনি শিক্ষা প্ল্যাটফর্ম',
      heading: 'সমাজের সমস্যাগুলো জানুন, প্রতিরোধে এগিয়ে আসুন।',
      description:
        'বাংলাদেশের বিভিন্ন সামাজিক সমস্যা, অপরাধ, আইনগত শাস্তি এবং প্রতিরোধের উপায় সম্পর্কে জানুন। সচেতনতার মাধ্যমে গড়ে তুলুন একটি সুন্দর, নিরাপদ ও মানবিক বাংলাদেশ।',
      ctaProblems: 'সামাজিক সমস্যাগুলো জানুন',
      ctaLaws: 'আইন ও শাস্তি দেখুন',
      imageAlt: 'বাংলাদেশের শিক্ষার্থী, শিক্ষক ও নাগরিকদের সম্মিলিত সামাজিক উন্নয়ন ও পরিবেশ সচেতনতামূলক কার্যক্রম',
      imageCaption: 'সচেতন নাগরিক সমাজের সম্মিলিত উদ্যোগ নিরাপদ ও মানবিক বাংলাদেশ গঠনের মূল ভিত্তি।',
      highlights: [
        { value: '২০টি', label: 'বিস্তারিত সামাজিক সমস্যা ও সমাধান নির্দেশিকা' },
        { value: '১২+ আইন', label: 'বাংলাদেশ সরকারি গেজেট ও bdlaws সূত্রভিত্তিক' },
        { value: '৯৯৯ / ১০৯', label: 'যাচাইকৃত জাতীয় জরুরি ও আইনি সহায়তা নম্বর' },
        { value: 'দ্বিভাষিক', label: 'সম্পূর্ণ বাংলা ও ইংরেজি শিক্ষামূলক তথ্য' },
      ],
    },
    categories: {
      all: 'সকল বিষয়',
      women_children: 'নারী ও শিশু সুরক্ষা',
      crime_safety: 'অপরাধ ও জননিরাপত্তা',
      economic_social: 'দারিদ্র্য, শিক্ষা ও কর্মসংস্থান',
      digital_environment: 'ডিজিটাল সুরক্ষা ও পরিবেশ',
    },
    problemsSection: {
      kicker: 'বিষয়ভিত্তিক ডিরেক্টরি',
      heading: 'বাংলাদেশের প্রধান ২০টি সামাজিক সমস্যা',
      subheading:
        'প্রতিটি বিষয়ের কারণ, প্রভাব, প্রযোজ্য বাংলাদেশি আইন, শাস্তির বিধান, প্রতিরোধ কৌশল এবং জরুরি সহায়তার উৎস সম্পর্কে বিস্তারিত জানুন।',
      searchPlaceholder: 'বাংলা বা ইংরেজি শিরোনামে খুঁজুন (যেমন: বাল্যবিবাহ, Dowry, সাইবার)...',
      readMore: 'বিস্তারিত পড়ুন',
      loadMore: 'আরও দেখুন',
      showAll: 'সবগুলো (২০টি) দেখুন',
      showingCount: 'মোট {total}টির মধ্যে {shown}টি বিষয় দেখানো হচ্ছে',
      noResultsTitle: 'কোনো বিষয় পাওয়া যায়নি',
      noResultsDesc: 'অনুগ্রহ করে ভিন্ন কোনো শব্দ দিয়ে খুঁজুন অথবা সব ক্যাটাগরি নির্বাচন করুন।',
      clearFilters: 'ফিল্টার রিসেট করুন',
    },
    detailPage: {
      backToAll: 'সকল সামাজিক সমস্যায় ফিরে যান',
      tocTitle: 'এই পাতার সূচিপত্র',
      lastUpdatedLabel: 'সর্বশেষ যাচাই ও হালনাগাদ:',
      criminalNotice: 'আইনগত শ্রেণিবিন্যাস: প্রযোজ্য বাংলাদেশি আইনে এই বিষয়ে নির্দিষ্ট দণ্ডনীয় অপরাধ ও শাস্তির বিধান রয়েছে।',
      socioEconomicNotice:
        'আইনগত শ্রেণিবিন্যাস: এটি একটি কাঠামোগত সামাজিক ও অর্থনৈতিক সমস্যা; দারিদ্র্য বা বেকারত্ব নিজে অপরাধ নয়, তবে এর সাথে জড়িত শোষণ বা প্রতারণা আইনি অপরাধ হতে পারে।',
      sections: {
        intro: 'ক. পরিচিতি',
        causes: 'খ. মূল কারণসমূহ',
        howItHappens: 'গ. কীভাবে ঘটে (সাধারণ প্রেক্ষাপট)',
        effects: 'ঘ. প্রভাব ও পরিণতি',
        legal: 'ঙ. বাংলাদেশের আইন ও শাস্তির বিধান',
        prevention: 'চ. প্রতিরোধের কার্যকর উপায়',
        whatToDo: 'ছ. আমাদের করণীয় কী?',
        support: 'জ. যাচাইকৃত সহায়তা ও অভিযোগের মাধ্যম',
        references: 'ঝ. অফিসিয়াল তথ্যসূত্র',
      },
      effectLabels: {
        individual: 'ব্যক্তির ওপর প্রভাব',
        family: 'পরিবারের ওপর প্রভাব',
        children: 'শিশুদের ওপর প্রভাব',
        society: 'সমাজের ওপর প্রভাব',
        economy: 'অর্থনীতির ওপর প্রভাব',
        nationalDevelopment: 'জাতীয় উন্নয়নে প্রভাব',
      },
      legalLabels: {
        lawName: 'প্রযোজ্য আইনের নাম',
        sections: 'সংশ্লিষ্ট ধারা',
        definition: 'আইনগত সংজ্ঞা ও বিধান',
        imprisonment: 'সম্ভাব্য কারাদণ্ড',
        penalty: 'আর্থিক জরিমানা',
        responsible: 'কাদের বিরুদ্ধে ব্যবস্থা নেওয়া যায়',
        exceptions: 'গুরুত্বপূর্ণ আইনি শর্ত ও ব্যতিক্রম',
        circumstances: 'পরিস্থিতিভেদে শাস্তির তারতম্য',
        officialSource: 'অফিসিয়াল আইনি সূত্র দেখুন',
        verificationRequired: 'সর্বশেষ আইন যাচাই করা প্রয়োজন',
      },
      prevProblem: 'পূর্ববর্তী বিষয়',
      nextProblem: 'পরবর্তী বিষয়',
      disclaimer:
        'আইনগত সতর্কতা: এই প্ল্যাটফর্মটি শুধুমাত্র সাধারণ শিক্ষামূলক ও সচেতনতামূলক তথ্য প্রদান করে। প্রকৃত শাস্তি মামলার পরিস্থিতি, প্রমাণ এবং সর্বশেষ সংশোধিত আইনের ওপর নির্ভর করে। এটি কোনো পেশাদার আইনি পরামর্শ নয়।',
    },
    lawsSection: {
      kicker: 'বাংলাদেশ আইন ও বিচার তথ্যকোষ',
      heading: 'বাংলাদেশের আইন ও অপরাধের শাস্তি',
      subheading:
        'বাংলাদেশ সরকারের আইন, বিচার ও সংসদ বিষয়ক মন্ত্রণালয়ের অফিসিয়াল সূত্র (bdlaws.minlaw.gov.bd) অনুসরণে প্রধান আইন ও শাস্তির সংক্ষিপ্তসার।',
      searchPlaceholder: 'আইনের নাম, সাল বা ধারা দিয়ে খুঁজুন...',
      filterAll: 'সকল আইন',
      filterWomen: 'নারী ও শিশু',
      filterCriminal: 'ফৌজদারি ও মাদক',
      filterCyberTraffic: 'সাইবার ও সড়ক',
      filterLabourGov: 'শ্রম ও সুশাসন',
      tableHeaders: {
        section: 'ধারা',
        offence: 'অপরাধ বা বিষয়',
        minPenalty: 'সর্বনিম্ন / প্রাথমিক দণ্ড',
        maxPenalty: 'সর্বোচ্চ শাস্তি',
      },
      verificationRequired: 'সর্বশেষ আইন যাচাই করা প্রয়োজন',
      verifiedLabel: 'bdlaws সূত্র যাচাইকৃত',
      officialSource: 'অফিসিয়াল গেজেট / bdlaws',
      disclaimerTitle: 'আইনি তথ্যের সীমাবদ্ধতা ও সতর্কীকরণ',
      disclaimerText:
        'এই প্ল্যাটফর্মটি শুধুমাত্র সাধারণ শিক্ষামূলক তথ্য প্রদান করে, পেশাদার আইনি পরামর্শ নয়। কোনো মামলার ক্ষেত্রে সর্বশেষ সংশোধিত আইন যাচাই করতে আইনজীবী বা জাতীয় আইনগত সহায়তা সংস্থার (১৬৪৩০) পরামর্শ নিন।',
      noResults: 'অনুসন্ধানের সাথে মিল রয়েছে এমন কোনো আইন পাওয়া যায়নি।',
    },
    preventionSection: {
      kicker: 'সম্মিলিত নাগরিক প্রতিরোধ',
      heading: 'প্রতিরোধই হোক আমাদের প্রথম পদক্ষেপ',
      subheading:
        'আইন প্রয়োগের পাশাপাশি পারিবারিক মূল্যবোধ, মানসম্মত শিক্ষা, নিরাপদ ডিজিটাল অভ্যাস এবং সচেতন নাগরিক অংশগ্রহণ সামাজিক সমস্যা প্রতিরোধের সবচেয়ে কার্যকর উপায়।',
      pillars: [
        {
          title: 'শিক্ষা ও সচেতনতা বৃদ্ধি',
          description: 'স্কুল, কলেজ ও কমিউনিটি পর্যায়ে মানবাধিকার, আইনি অধিকার ও জীবন-দক্ষতা বিষয়ক নিয়মিত শিক্ষা নিশ্চিত করা।',
          action: 'শিক্ষাপ্রতিষ্ঠানে সচেতনতা সেশন আয়োজন',
        },
        {
          title: 'পারিবারিক সহায়তা ও সংলাপ',
          description: 'পরিবারের ভেতরে পারস্পরিক শ্রদ্ধা, সমতা এবং সহিংসতামুক্ত নিরাপদ পরিবেশ গড়ে তোলা ও শিশুদের কথা শোনা।',
          action: 'সন্তানদের সাথে নিয়মিত খোলামেলা আলোচনা',
        },
        {
          title: 'কমিউনিটি ও যুব অংশগ্রহণ',
          description: 'স্থানীয় জনপ্রতিনিধি, শিক্ষক, ইমাম ও তরুণ স্বেচ্ছাসেবকদের সমন্বয়ে সামাজিক প্রতিরোধ কমিটি সক্রিয় রাখা।',
          action: 'এলাকাভিত্তিক স্বেচ্ছাসেবী উদ্যোগে যুক্ত হওয়া',
        },
        {
          title: 'সম-অধিকার ও নারীর ক্ষমতায়ন',
          description: 'শিক্ষা, কর্মসংস্থান ও সিদ্ধান্ত গ্রহণে নারী-পুরুষের সমান সুযোগ নিশ্চিত করে যৌতুক ও বৈষম্যের সংস্কৃতি দূর করা।',
          action: 'যৌতুকবিহীন বিবাহ ও সম-মজুরির পক্ষে অবস্থান',
        },
        {
          title: 'শিশু সুরক্ষা ও শিক্ষার অধিকার',
          description: 'প্রতিটি শিশুর জন্মনিবন্ধন, বিদ্যালয়ে উপস্থিতি এবং ঝুঁকিপূর্ণ শ্রম ও নির্যাতন থেকে সুরক্ষা নিশ্চিত করা।',
          action: 'শিশুশ্রম বা নির্যাতন দেখলে ১০৯৮ নম্বরে জানানো',
        },
        {
          title: 'দায়িত্বশীল ইন্টারনেট ব্যবহার',
          description: 'ব্যক্তিগত তথ্য সুরক্ষা, দুই-স্তরের যাচাইকরণ (2FA), ফ্যাক্ট-চেকিং এবং অনলাইন হয়রানি থেকে বিরত থাকা।',
          action: 'সন্দেহজনক লিংক ও ওটিপি শেয়ার না করা',
        },
        {
          title: 'যথাযথ কর্তৃপক্ষকে অবহিত করা',
          description: 'গোপন না করে বা আইন নিজের হাতে না তুলে ৯৯৯, ১০৯, ১০৬ বা স্থানীয় প্রশাসনের কাছে নিরাপদভাবে তথ্য জানানো।',
          action: 'তথ্য-প্রমাণ সংরক্ষণ ও সরকারি হেল্পলাইনে যোগাযোগ',
        },
        {
          title: 'ন্যায়বিচার ও মানবিক মর্যাদা',
          description: 'দরিদ্র ও অসহায় মানুষের জন্য সরকারি বিনামূল্যে আইনি সহায়তা (১৬৪৩০) সম্পর্কে সবাইকে জানানো।',
          action: 'আইনি সহায়তা অফিসের ঠিকানা প্রচার করা',
        },
      ],
      issueGuideTitle: 'সমস্যাভিত্তিক প্রতিরোধ নির্দেশিকা',
      issueGuideSubtitle: 'নির্দিষ্ট সমস্যার প্রতিরোধ পদ্ধতি জানতে যেকোনো কার্ডে ক্লিক করুন',
    },
    supportSection: {
      kicker: '২৪/৭ জরুরি ও আইনি সহায়তা ডিরেক্টরি',
      heading: 'জরুরি সহায়তা ও সরকারি হেল্পলাইন',
      subheading:
        'বিপদে পড়লে বা কোনো অপরাধ প্রত্যক্ষ করলে দ্বিধা না করে নিচের যাচাইকৃত সরকারি হেল্পলাইন ও প্রতিষ্ঠানের সাথে যোগাযোগ করুন।',
      callNow: 'কল করুন',
      visitWebsite: 'অফিসিয়াল ওয়েবসাইট',
      hoursLabel: 'সেবার সময়:',
      operatorLabel: 'পরিচালনাকারী সংস্থা:',
      safetyNotice:
        'গুরুত্বপূর্ণ সতর্কতা: সচেতন বাংলাদেশ কোনো সরকারি সংস্থা বা এনজিও নয়। নিচে প্রদত্ত নম্বরগুলো বাংলাদেশ সরকারের সংশ্লিষ্ট মন্ত্রণালয় ও দপ্তরের প্রকাশিত সরকারি হেল্পলাইন। জরুরি জীবন-ঝুঁকিতে অবিলম্বে ৯৯৯-এ কল করুন।',
      imageAlt: 'ঢাকার একটি সরকারি সহায়তা ও পরামর্শ কেন্দ্রে প্রশিক্ষিত কর্মীরা নাগরিকদের ফোনে সহায়তা দিচ্ছেন',
    },
    statisticsSection: {
      kicker: 'তথ্য-উপাত্ত ও জাতীয় পরিসংখ্যান',
      heading: 'যাচাইকৃত পরিসংখ্যান ও চিত্রায়ণ',
      subheading:
        'বাংলাদেশ পরিসংখ্যান ব্যুরো (BBS), UNICEF, ILO এবং জাতীয় জরিপের প্রকাশিত তথ্য অনুযায়ী বাংলাদেশের সামাজিক সূচকের চিত্র।',
      sourceLabel: 'তথ্যসূত্র:',
      yearLabel: 'জরিপের সাল:',
      viewSource: 'মূল প্রতিবেদন দেখুন',
      unavailableTitle: 'যাচাইকৃত জাতীয় পরিসংখ্যানের অবস্থা',
      methodologyNote:
        'বিঃদ্রঃ এখানে কোনো অনুমাননির্ভর বা কাল্পনিক সংখ্যা ব্যবহার করা হয়নি। শুধুমাত্র প্রকাশিত জাতীয় জরিপের তথ্য দেখানো হয়েছে।',
    },
    quizSection: {
      kicker: 'ইন্টারেক্টিভ নাগরিক মূল্যায়ন',
      heading: 'আপনি কতটা সচেতন?',
      subheading:
        'বাংলাদেশের সামাজিক সমস্যা, প্রচলিত আইন এবং জরুরি সহায়তা সম্পর্কে আপনার জ্ঞান যাচাই করুন। প্রতিটি প্রশ্নের পর সঠিক ব্যাখ্যা ও প্রযোজ্য আইন জানতে পারবেন।',
      questionProgress: 'প্রশ্ন {current} / {total}',
      scoreLabel: 'বর্তমান স্কোর:',
      nextQuestion: 'পরবর্তী প্রশ্ন',
      finishQuiz: 'ফলাফল দেখুন',
      restartQuiz: 'আবার শুরু করুন',
      correctFeedback: 'সঠিক উত্তর',
      incorrectFeedback: 'সঠিক উত্তর নয়',
      resultHeading: 'আপনার সচেতনতা মূল্যায়ন ফলাফল',
      resultSummary: 'আপনি {total}টি প্রশ্নের মধ্যে {score}টির সঠিক উত্তর দিয়েছেন।',
      disclaimer: 'এই কুইজটি শুধুমাত্র শিক্ষামূলক সচেতনতার জন্য, এটি পেশাদার আইনি মূল্যায়নের বিকল্প নয়।',
    },
    campaignsSection: {
      kicker: 'জনসচেতনতামূলক উদ্যোগ',
      heading: 'সামাজিক পরিবর্তন ক্যাম্পেইন',
      subheading:
        'সচেতন নাগরিকদের সম্মিলিত কণ্ঠস্বর ও ইতিবাচক পদক্ষেপের মাধ্যমে আমরা একটি নিরাপদ ও ন্যায়ভিত্তিক বাংলাদেশ গড়ে তুলতে পারি।',
      learnIssue: 'সমস্যা ও আইন জানুন',
      takeActionLabel: 'করণীয় পদক্ষেপ',
    },
    aboutSection: {
      kicker: 'আমাদের পরিচিতি ও অঙ্গীকার',
      heading: 'আমাদের লক্ষ্য একটি সচেতন ও নিরাপদ বাংলাদেশ।',
      missionTitle: 'আমাদের লক্ষ্য (Mission)',
      missionText:
        'সহজ, নির্ভুল ও তথ্যসূত্রনির্ভর বাংলা ও ইংরেজি ভাষায় বাংলাদেশের প্রতিটি নাগরিকের কাছে সামাজিক সমস্যা, আইনগত অধিকার এবং সরকারি সহায়তা সেবার তথ্য পৌঁছে দেওয়া।',
      visionTitle: 'আমাদের স্বপ্ন (Vision)',
      visionText:
        'এমন একটি মানবিক, শিক্ষিত ও নিরাপদ বাংলাদেশ—যেখানে শিশুশ্রম, বাল্যবিবাহ, যৌতুক, মাদক এবং নারী ও শিশুর প্রতি সহিংসতা শূন্যের কোঠায় নেমে আসবে।',
      whyCreatedTitle: 'কেন এই প্ল্যাটফর্মটি তৈরি করা হয়েছে?',
      whyCreatedText:
        'অনেক সময় ভুক্তভোগী বা সাধারণ নাগরিক প্রযোজ্য আইন, শাস্তির বিধান এবং জরুরি হেল্পলাইনের তথ্য না জানার কারণে প্রতিকার চাইতে পারেন না। সঠিক তথ্য হাতের নাগালে রাখতেই এই উদ্যোগ।',
      importanceTitle: 'সামাজিক সচেতনতার গুরুত্ব',
      importanceText:
        'আইন অপরাধের পর বিচার নিশ্চিত করে, কিন্তু সামাজিক সচেতনতা অপরাধ ঘটার আগেই তা প্রতিরোধ করতে সাহায্য করে। পরিবার ও সমাজ সচেতন হলেই টেকসই পরিবর্তন আসে।',
      commitmentTitle: 'সঠিক তথ্য ও মানবাধিকারের প্রতি অঙ্গীকার',
      commitmentText:
        'আমরা কোনো গুজব, অতিরঞ্জন বা যাচাইহীন তথ্য প্রকাশ করি না। প্রতিটি আইনগত তথ্য সরকারি গেজেট ও bdlaws সূত্রের সাথে মিলিয়ে উপস্থাপনের চেষ্টা করা হয়েছে।',
      nonAffiliationNotice:
        'অস্বীকৃতি: সচেতন বাংলাদেশ একটি স্বাধীন নাগরিক শিক্ষামূলক প্ল্যাটফর্ম। এটি বাংলাদেশ সরকারের কোনো দাপ্তরিক ওয়েবসাইট নয় এবং কোনো সরকারি সংস্থা বা এনজিওর প্রতিনিধিত্ব করে না।',
    },
    contactSection: {
      kicker: 'মতামত ও তথ্য সংশোধন',
      heading: 'যোগাযোগ ও পরামর্শ পাঠান',
      subheading:
        'এই প্ল্যাটফর্মের কোনো তথ্য হালনাগাদ, শিক্ষামূলক পরামর্শ বা প্রশ্ন জানাতে নিচের ফর্মটি ব্যবহার করুন। জরুরি বিপদে অনুগ্রহ করে ৯৯৯ বা ১০৯ নম্বরে কল করুন।',
      fullNameLabel: 'পূর্ণ নাম',
      fullNamePlaceholder: 'আপনার পূর্ণ নাম লিখুন',
      emailLabel: 'ইমেইল ঠিকানা',
      emailPlaceholder: 'name@example.com',
      subjectLabel: 'বিষয়',
      subjectPlaceholder: 'যে বিষয়ে লিখতে চান',
      messageLabel: 'বিস্তারিত বার্তা',
      messagePlaceholder: 'আপনার পরামর্শ বা প্রশ্ন লিখুন (কমপক্ষে ১০ অক্ষর)...',
      submitButton: 'বার্তা পাঠান',
      submittingButton: 'প্রেরণ করা হচ্ছে...',
      successTitle: 'আপনার বার্তা সফলভাবে গৃহীত হয়েছে',
      successDesc: 'আমাদের সার্ভার আপনার বার্তাটি নিরাপদভাবে সংরক্ষণ করেছে। মতামত দেওয়ার জন্য ধন্যবাদ।',
      referenceLabel: 'রেফারেন্স নম্বর:',
      sendAnother: 'নতুন বার্তা লিখুন',
      errorGeneric: 'বার্তা পাঠাতে সমস্যা হয়েছে। অনুগ্রহ করে তথ্যগুলো যাচাই করে আবার চেষ্টা করুন।',
      privacyNote: 'নিরাপত্তা নির্দেশনা: এই ফর্মে সংবেদনশীল ব্যক্তিগত তথ্য, জাতীয় পরিচয়পত্র নম্বর বা জরুরি অভিযোগের বিবরণ লিখবেন না।',
      validation: {
        nameRequired: 'অনুগ্রহ করে কমপক্ষে ২ অক্ষরের পূর্ণ নাম লিখুন।',
        emailInvalid: 'অনুগ্রহ করে একটি বৈধ ইমেইল ঠিকানা দিন।',
        subjectRequired: 'অনুগ্রহ করে বার্তার বিষয় লিখুন।',
        messageMin: 'অনুগ্রহ করে কমপক্ষে ১০ অক্ষরের বার্তা লিখুন।',
      },
    },
    footer: {
      mission:
        'বাংলাদেশের সামাজিক সমস্যা, প্রচলিত আইন, প্রতিরোধ কৌশল এবং যাচাইকৃত সরকারি সহায়তা তথ্য নিয়ে নির্মিত একটি অলাভজনক শিক্ষামূলক প্ল্যাটফর্ম।',
      quickLinks: 'দ্রুত নেভিগেশন',
      topIssues: 'প্রধান সামাজিক সমস্যা',
      legalSupport: 'আইন ও সহায়তা',
      contactInfo: 'যোগাযোগ ও তথ্যসূত্র',
      contactEmail: 'info@awarenessbangladesh.org',
      contactLocation: 'ঢাকা, বাংলাদেশ (শিক্ষামূলক ডিজিটাল প্ল্যাটফর্ম)',
      copyright: '© ২০২৬ সচেতন বাংলাদেশ (Awareness Bangladesh)। শিক্ষামূলক ও জনসচেতনতামূলক ব্যবহারের জন্য উন্মুক্ত।',
      disclaimer:
        'তথ্যগত সতর্কীকরণ: এই ওয়েবসাইটের সকল তথ্য শিক্ষামূলক উদ্দেশ্যে প্রকাশিত। জরুরি প্রয়োজনে ৯৯৯-এ কল করুন এবং আইনি বিষয়ে সর্বশেষ সরকারি গেজেট যাচাই করুন।',
    },
  },
  en: {
    brand: {
      name: 'Awareness Bangladesh',
      tagline: 'Learn, Be Aware, Build a Better Bangladesh.',
      footerTagline: 'Informed Citizens, Stronger Bangladesh.',
    },
    nav: {
      home: 'Home',
      problems: 'Social Problems',
      laws: 'Laws & Punishments',
      prevention: 'Prevention',
      statistics: 'Statistics',
      support: 'Help & Support',
      about: 'About Us',
      contact: 'Contact',
      quiz: 'Awareness Quiz',
      campaigns: 'Campaigns',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    hero: {
      kicker: 'Bangladesh Social Awareness & Legal Education Platform',
      heading: 'Understand Social Problems. Take Action for a Better Bangladesh.',
      description:
        "Explore Bangladesh's major social challenges, understand the laws, learn about consequences, and discover practical ways to build a safer, more humane society.",
      ctaProblems: 'Explore Social Problems',
      ctaLaws: 'View Laws & Punishments',
      imageAlt: 'Bangladeshi students, teachers, and citizens collaborating in a community and environmental awareness initiative',
      imageCaption: 'Informed civic participation is the cornerstone of a safer, equitable Bangladesh.',
      highlights: [
        { value: '20 Topics', label: 'In-depth social issues & legal guides' },
        { value: '12+ Laws', label: 'Referenced from official bdlaws.minlaw.gov.bd' },
        { value: '999 / 109', label: 'Verified national emergency & aid helplines' },
        { value: 'Bilingual', label: 'Complete Bangla and English education' },
      ],
    },
    categories: {
      all: 'All Topics',
      women_children: 'Women & Child Protection',
      crime_safety: 'Crime & Public Safety',
      economic_social: 'Poverty, Education & Work',
      digital_environment: 'Digital Safety & Environment',
    },
    problemsSection: {
      kicker: 'Comprehensive Directory',
      heading: '20 Major Social Problems in Bangladesh',
      subheading:
        'Examine the root causes, real-world impacts, applicable Bangladeshi legislation, penalties, prevention methods, and verified support channels for each topic.',
      searchPlaceholder: 'Search in English or Bangla (e.g., Child Marriage, বাল্যবিবাহ, Cyber)...',
      readMore: 'Read More',
      loadMore: 'Load More',
      showAll: 'Show All (20)',
      showingCount: 'Showing {shown} of {total} topics',
      noResultsTitle: 'No matching topics found',
      noResultsDesc: 'Try adjusting your search keywords or selecting a different category.',
      clearFilters: 'Reset Filters',
    },
    detailPage: {
      backToAll: 'Back to All Social Problems',
      tocTitle: 'On This Page',
      lastUpdatedLabel: 'Last Verified & Updated:',
      criminalNotice:
        'Legal Classification: Specific statutory offences and penalties apply under Bangladeshi law for acts associated with this issue.',
      socioEconomicNotice:
        'Legal Classification: This is a structural socio-economic challenge; poverty or unemployment itself is not a crime, though associated exploitation or fraud may be punishable by law.',
      sections: {
        intro: 'A. Introduction',
        causes: 'B. Root Causes',
        howItHappens: 'C. How It Happens',
        effects: 'D. Effects & Consequences',
        legal: 'E. Bangladesh Laws & Punishments',
        prevention: 'F. Prevention Methods',
        whatToDo: 'G. What Should We Do?',
        support: 'H. Verified Help & Support',
        references: 'I. Official References',
      },
      effectLabels: {
        individual: 'Impact on Individuals',
        family: 'Impact on Families',
        children: 'Impact on Children',
        society: 'Impact on Society',
        economy: 'Impact on the Economy',
        nationalDevelopment: 'Impact on National Development',
      },
      legalLabels: {
        lawName: 'Applicable Law',
        sections: 'Relevant Section(s)',
        definition: 'Legal Definition & Provision',
        imprisonment: 'Possible Imprisonment',
        penalty: 'Financial Penalty',
        responsible: 'Who Can Be Held Responsible',
        exceptions: 'Legal Exceptions & Conditions',
        circumstances: 'Variation by Circumstances',
        officialSource: 'View Official Legal Source',
        verificationRequired: 'Latest legal verification required',
      },
      prevProblem: 'Previous Topic',
      nextProblem: 'Next Topic',
      disclaimer:
        'Legal Disclaimer: This platform provides general educational information, not professional legal advice. Actual penalties depend on case facts, judicial discretion, and current statutory amendments.',
    },
    lawsSection: {
      kicker: 'Bangladesh Legal Literacy Archive',
      heading: 'Bangladesh Laws & Criminal Punishments',
      subheading:
        'Structured summaries of key Bangladeshi statutes referenced against the official Laws of Bangladesh portal (bdlaws.minlaw.gov.bd) and government ministries.',
      searchPlaceholder: 'Search by Act name, year, or section...',
      filterAll: 'All Laws',
      filterWomen: 'Women & Children',
      filterCriminal: 'Criminal & Narcotics',
      filterCyberTraffic: 'Cyber & Transport',
      filterLabourGov: 'Labour & Governance',
      tableHeaders: {
        section: 'Section',
        offence: 'Offence / Provision',
        minPenalty: 'Minimum / Baseline',
        maxPenalty: 'Maximum Penalty',
      },
      verificationRequired: 'Latest legal verification required',
      verifiedLabel: 'Verified via bdlaws',
      officialSource: 'Official Gazette / bdlaws',
      disclaimerTitle: 'Educational Legal Disclaimer',
      disclaimerText:
        'This platform provides general educational information, not professional legal advice. Consult a qualified advocate or National Legal Aid Services (16430) to verify the latest amendments for any legal matter.',
      noResults: 'No laws match your current search or filter.',
    },
    preventionSection: {
      kicker: 'Collective Civic Action',
      heading: 'Prevention Should Be Our First Step',
      subheading:
        'Alongside law enforcement, inclusive education, supportive families, digital literacy, and active communities are our strongest tools to prevent social harm.',
      pillars: [
        {
          title: 'Education & Awareness',
          description: 'Integrating human rights, legal literacy, and life skills into schools, colleges, and community centers.',
          action: 'Host awareness workshops in local schools',
        },
        {
          title: 'Family Support & Dialogue',
          description: 'Building respectful, violence-free households where children and women are heard and supported.',
          action: 'Practice open, non-judgmental family dialogue',
        },
        {
          title: 'Community & Youth Engagement',
          description: 'Mobilizing teachers, elders, local representatives, and youth volunteers for neighborhood safety.',
          action: 'Join local youth civic watch initiatives',
        },
        {
          title: 'Equal Rights & Women Empowerment',
          description: 'Ensuring equal access to education, employment, and property to eliminate dowry and gender bias.',
          action: 'Pledge support for dowry-free marriages',
        },
        {
          title: 'Child Protection First',
          description: 'Ensuring birth registration, school retention, and protection from hazardous labour or abuse.',
          action: 'Report child harm immediately via 1098',
        },
        {
          title: 'Responsible Social Media Use',
          description: 'Protecting privacy, enabling two-factor authentication, verifying information, and rejecting online harassment.',
          action: 'Never share OTPs or unverified links',
        },
        {
          title: 'Reporting to Authorities',
          description: 'Using verified government helplines (999, 109, 106) safely instead of staying silent or taking unlawful action.',
          action: 'Document evidence safely and alert officials',
        },
        {
          title: 'Justice & Human Dignity',
          description: 'Connecting underserved citizens with free government legal aid services through NLASO (16430).',
          action: 'Share district legal aid office resources',
        },
      ],
      issueGuideTitle: 'Issue-Specific Prevention Guides',
      issueGuideSubtitle: 'Select any topic to read its dedicated prevention steps and legal protections',
    },
    supportSection: {
      kicker: '24/7 Emergency & Institutional Directory',
      heading: 'Help & Emergency Support Services',
      subheading:
        'If you or someone you know is facing danger, abuse, trafficking, or fraud, reach out to these verified Bangladeshi government helplines and official portals.',
      callNow: 'Call Helpline',
      visitWebsite: 'Official Website',
      hoursLabel: 'Service Hours:',
      operatorLabel: 'Operated By:',
      safetyNotice:
        'Important Notice: Awareness Bangladesh is an independent educational platform, not an official government agency. All helplines listed below are publicly published Bangladesh government services. In immediate danger, dial 999.',
      imageAlt: 'Trained helpline counselors at a Dhaka support center answering calls empathetically',
    },
    statisticsSection: {
      kicker: 'Evidence & National Surveys',
      heading: 'Verified Statistics & Data Visualization',
      subheading:
        'Authentic indicators published by the Bangladesh Bureau of Statistics (BBS), UNICEF, ILO, and national demographic surveys—with full source citations.',
      sourceLabel: 'Source:',
      yearLabel: 'Survey Year:',
      viewSource: 'View Official Source',
      unavailableTitle: 'Verified National Data Notice',
      methodologyNote:
        'Note: No simulated or unverified figures are shown. Topics without open-access unified national survey rates display an explicit verification notice.',
    },
    quizSection: {
      kicker: 'Interactive Civic Assessment',
      heading: 'How Aware Are You?',
      subheading:
        'Test your understanding of Bangladeshi social issues, statutory rights, prevention methods, and emergency helplines with instant legal explanations.',
      questionProgress: 'Question {current} of {total}',
      scoreLabel: 'Current Score:',
      nextQuestion: 'Next Question',
      finishQuiz: 'View Results',
      restartQuiz: 'Restart Quiz',
      correctFeedback: 'Correct Answer',
      incorrectFeedback: 'Not Quite Right',
      resultHeading: 'Your Awareness Assessment Result',
      resultSummary: 'You answered {score} out of {total} questions accurately.',
      disclaimer: 'This quiz is designed for civic education and does not replace professional legal guidance.',
    },
    campaignsSection: {
      kicker: 'Public Awareness Initiatives',
      heading: 'Community Awareness Campaigns',
      subheading:
        'Collective action begins with informed dialogue. Explore active awareness themes and practical steps every citizen can take.',
      learnIssue: 'Read Topic & Law',
      takeActionLabel: 'Action Steps',
    },
    aboutSection: {
      kicker: 'Mission & Institutional Integrity',
      heading: 'Our Goal Is an Informed and Safer Bangladesh.',
      missionTitle: 'Our Mission',
      missionText:
        'To make accurate, source-cited information on social issues, Bangladeshi laws, prevention strategies, and emergency support accessible to every citizen in clear Bangla and English.',
      visionTitle: 'Our Vision',
      visionText:
        'A compassionate, educated, and lawful Bangladesh where child marriage, dowry, substance abuse, trafficking, and gender-based violence are eliminated through civic awareness.',
      whyCreatedTitle: 'Why This Platform Was Created',
      whyCreatedText:
        'Many citizens remain vulnerable simply because legal sections, rights, and verified helpline numbers feel inaccessible. We bridge this gap with clear, structured education.',
      importanceTitle: 'Importance of Social Awareness',
      importanceText:
        'Laws prosecute offences after harm occurs, whereas awareness empowers families, schools, and communities to prevent harm before it happens.',
      commitmentTitle: 'Commitment to Accuracy & Human Rights',
      commitmentText:
        'We do not publish rumors, sensationalized imagery, or fabricated statistics. Every statutory note is cross-checked against official government portals and flagged when verification is required.',
      nonAffiliationNotice:
        'Non-Affiliation Notice: Awareness Bangladesh is an independent educational initiative. It does not claim official government affiliation nor impersonate any ministry or NGO.',
    },
    contactSection: {
      kicker: 'Feedback & Corrections',
      heading: 'Contact & Send Feedback',
      subheading:
        'Share educational suggestions, report outdated links, or ask general questions about this platform. For emergencies, always call 999 or 109 directly.',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'Enter your full name',
      emailLabel: 'Email Address',
      emailPlaceholder: 'name@example.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Brief topic of your message',
      messageLabel: 'Message',
      messagePlaceholder: 'Write your feedback or question (minimum 10 characters)...',
      submitButton: 'Send Message',
      submittingButton: 'Sending...',
      successTitle: 'Your Message Has Been Received',
      successDesc: 'Our server has validated and recorded your submission. Thank you for contributing to Awareness Bangladesh.',
      referenceLabel: 'Reference ID:',
      sendAnother: 'Send Another Message',
      errorGeneric: 'Unable to send message. Please check your inputs and try again.',
      privacyNote: 'Privacy Notice: Do not submit sensitive personal identification numbers or urgent crime reports through this feedback form.',
      validation: {
        nameRequired: 'Please enter your full name (at least 2 characters).',
        emailInvalid: 'Please enter a valid email address.',
        subjectRequired: 'Please provide a subject (at least 3 characters).',
        messageMin: 'Please enter a message of at least 10 characters.',
      },
    },
    footer: {
      mission:
        'An educational platform dedicated to social awareness, Bangladeshi legal literacy, prevention strategies, and verified national support services.',
      quickLinks: 'Quick Links',
      topIssues: 'Social Problems',
      legalSupport: 'Laws & Helplines',
      contactInfo: 'Contact & Sources',
      contactEmail: 'info@awarenessbangladesh.org',
      contactLocation: 'Dhaka, Bangladesh (Digital Civic Education)',
      copyright: '© 2026 Awareness Bangladesh (সচেতন বাংলাদেশ). Open for educational and civic awareness use.',
      disclaimer:
        'Educational Notice: Information provided is for public awareness only. In emergencies dial 999; verify statutory texts at bdlaws.minlaw.gov.bd.',
    },
  },
};
