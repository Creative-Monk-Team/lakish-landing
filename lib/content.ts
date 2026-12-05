export type LanguageCode = 'en' | 'pa' | 'hi';

export interface CivicPriorityItem {
  number: string;
  title: string;
  summary: string;
  scope: string;
}

export interface LocalityDossier {
  id: 'sector-44' | 'sector-51';
  name: string;
  subhead: string;
  overview: string;
  rows: Array<{ label: string; value: string }>;
  ctaLabel: string;
}

export interface PublicUpdateItem {
  id: string;
  imageKey: string;
  category: 'civic' | 'voter' | 'outreach';
  categoryLabel: string;
  date: string;
  headline: string;
  summary: string;
  body: string[];
  sourceNote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ProfileColumn {
  key: 'education' | 'profession' | 'public';
  title: string;
  items: Array<{ label: string; value: string }>;
}

export interface SiteContent {
  langLabel: string;
  candidateName: string;
  partyName: string;
  designation: string;
  constituencyShort: string;
  utilityBar: {
    location: string;
    email: string;
    helplineLabel: string;
    languageLabel: string;
  };
  nav: {
    home: string;
    about: string;
    wardInfo: string;
    updates: string;
    gallery: string;
    voting: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    constituencyKicker: string;
    headline: string;
    roleLine: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    tertiaryLink: string;
    portraitFrameLabel: string;
    portraitCaption: string;
    portraitPendingNote: string;
    metaFacts: Array<{ label: string; value: string }>;
  };
  about: {
    kicker: string;
    heading: string;
    paragraphs: string[];
    portraitCaption: string;
    portraitPendingNote: string;
    factHeading: string;
    facts: Array<{ label: string; value: string }>;
  };
  profileLedger: {
    kicker: string;
    heading: string;
    subheading: string;
    columns: ProfileColumn[];
  };
  priorities: {
    kicker: string;
    heading: string;
    subheading: string;
    items: CivicPriorityItem[];
  };
  wardInfo: {
    kicker: string;
    heading: string;
    subheading: string;
    localities: LocalityDossier[];
  };
  concern: {
    kicker: string;
    heading: string;
    description: string;
    instructionsTitle: string;
    instructions: string[];
    privacyNote: string;
    form: {
      title: string;
      nameLabel: string;
      namePlaceholder: string;
      contactLabel: string;
      contactPlaceholder: string;
      localityLabel: string;
      localityOptions: Array<{ value: string; label: string }>;
      categoryLabel: string;
      categoryOptions: Array<{ value: string; label: string }>;
      messageLabel: string;
      messagePlaceholder: string;
      consentLabel: string;
      submitLabel: string;
      submittingLabel: string;
      resetLabel: string;
      successTitle: string;
      successBody: string;
      referenceLabel: string;
      errors: {
        nameRequired: string;
        contactRequired: string;
        contactInvalid: string;
        messageRequired: string;
        messageShort: string;
        consentRequired: string;
        genericError: string;
      };
    };
  };
  updates: {
    kicker: string;
    heading: string;
    subheading: string;
    filters: Array<{ key: 'all' | 'civic' | 'voter' | 'outreach'; label: string }>;
    readFullLabel: string;
    closeLabel: string;
    editionLabel: string;
    noPhotoLabel: string;
    items: PublicUpdateItem[];
  };
  gallery: {
    kicker: string;
    heading: string;
    subheading: string;
    emptyTitle: string;
    emptyBody: string;
    closeLightbox: string;
    previousPhoto: string;
    nextPhoto: string;
  };
  voting: {
    kicker: string;
    heading: string;
    subheading: string;
    officialBannerTitle: string;
    officialBannerNote: string;
    officialResourcesTitle: string;
    officialResources: Array<{
      authority: string;
      title: string;
      description: string;
      url: string;
      urlLabel: string;
    }>;
    guidanceTitle: string;
    guidanceBadge: string;
    guidanceIntro: string;
    checklist: Array<{ title: string; detail: string }>;
    helplineTitle: string;
    helplineNumber: string;
    helplineNote: string;
  };
  faq: {
    kicker: string;
    heading: string;
    subheading: string;
    items: FaqItem[];
  };
  contact: {
    kicker: string;
    heading: string;
    subheading: string;
    officeTitle: string;
    officeRows: Array<{ label: string; value: string }>;
    channelsTitle: string;
    channelsNote: string;
    socialHeading: string;
    directConcernCta: string;
  };
  footer: {
    aboutSummary: string;
    quickLinksTitle: string;
    wardResourcesTitle: string;
    contactTitle: string;
    privacyLink: string;
    disclaimerLink: string;
    copyright: string;
    privacyModalTitle: string;
    privacyModalParagraphs: string[];
    disclaimerModalTitle: string;
    disclaimerModalParagraphs: string[];
    closeModal: string;
  };
}

export const SITE_CONTENT: Record<LanguageCode, SiteContent> = {
  en: {
    langLabel: 'English',
    candidateName: 'Lakish',
    partyName: 'Shiromani Akali Dal',
    designation: 'Candidate Information Portal · Ward No. 32, Chandigarh',
    constituencyShort: 'Ward No. 32 · Sectors 44 & 51, Chandigarh',
    utilityBar: {
      location: 'Ward No. 32 (Sectors 44 & 51), Chandigarh',
      email: 'contact@lakishward32.in',
      helplineLabel: 'Resident Desk · Mon–Sat, 10:00 AM – 6:00 PM',
      languageLabel: 'Language',
    },
    nav: {
      home: 'Home',
      about: 'About',
      wardInfo: 'Ward Information',
      updates: 'Public Updates',
      gallery: 'Gallery',
      voting: 'Voting Information',
      contact: 'Contact',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    hero: {
      constituencyKicker: 'Ward No. 32 · Municipal Corporation Chandigarh · Sectors 44 & 51',
      headline: 'Lakish',
      roleLine: 'Shiromani Akali Dal · Ward No. 32, Chandigarh',
      intro:
        'Official candidate and public information portal for residents of Sector 44 and Sector 51. Review constituency civic priorities, access verified election resources, and share neighbourhood concerns directly with the ward desk.',
      primaryCta: 'Share Your Concern',
      secondaryCta: 'Voting Information',
      tertiaryLink: 'Know Your Candidate',
      portraitFrameLabel: 'Official Candidate Photograph',
      portraitCaption: 'Lakish — Shiromani Akali Dal, Ward No. 32, Chandigarh',
      portraitPendingNote:
        'Verified original portrait photograph will appear in this frame.',
      metaFacts: [
        { label: 'Constituency', value: 'Ward No. 32, Chandigarh' },
        { label: 'Localities Covered', value: 'Sector 44 & Sector 51' },
        { label: 'Political Affiliation', value: 'Shiromani Akali Dal' },
      ],
    },
    about: {
      kicker: 'Know Your Candidate',
      heading: 'Grounded public representation for Ward No. 32',
      paragraphs: [
        'This public information page introduces Lakish, associated with Shiromani Akali Dal, focused on civic representation and everyday municipal accountability across Ward No. 32 (Sectors 44 and 51) in Chandigarh.',
        'Municipal governance directly shapes daily life—from road maintenance, water supply pressure, and stormwater drainage to clean neighbourhood parks, orderly parking, and timely waste collection. The emphasis of this outreach is direct listening with resident welfare associations, shopkeepers, senior citizens, and families across both sectors.',
        'All factual details on this page are structured for transparency, clearly separating candidate-provided public information from official resources issued by the State Election Commission, Chandigarh and the Election Commission of India.',
      ],
      portraitCaption: 'Lakish · Ward No. 32, Chandigarh',
      portraitPendingNote: 'Original candidate photograph pending upload.',
      factHeading: 'Candidate Summary',
      facts: [
        { label: 'Candidate Name', value: 'Lakish' },
        { label: 'Political Party', value: 'Shiromani Akali Dal' },
        { label: 'Municipal Ward', value: 'Ward No. 32, Municipal Corporation Chandigarh' },
        { label: 'Primary Localities', value: 'Sector 44 and Sector 51, Chandigarh' },
        { label: 'Public Focus', value: 'Civic infrastructure, sanitation, parks, and resident grievance follow-up' },
      ],
    },
    profileLedger: {
      kicker: 'Background & Public Record',
      heading: 'Education, Profession & Public Profile',
      subheading:
        'A clear summary of candidate background, affiliation, and local civic engagement across Ward No. 32.',
      columns: [
        {
          key: 'education',
          title: 'Education',
          items: [
            {
              label: 'Academic Record',
              value: 'Formal education details are published in line with official candidate affidavit disclosures.',
            },
            {
              label: 'Languages Spoken',
              value: 'English, Punjabi, and Hindi for direct communication with Ward No. 32 residents.',
            },
            {
              label: 'Civic Awareness',
              value: 'Familiarity with Municipal Corporation Chandigarh (MCC) civic workflows and ward-level grievance redressal.',
            },
          ],
        },
        {
          key: 'profession',
          title: 'Profession',
          items: [
            {
              label: 'Professional Background',
              value: 'Active community and professional engagement rooted in Chandigarh.',
            },
            {
              label: 'Working Approach',
              value: 'Structured issue logging, documented follow-ups, and regular coordination with local residents.',
            },
            {
              label: 'Accessibility',
              value: 'Dedicated resident desk and online concern intake for Sector 44 and Sector 51.',
            },
          ],
        },
        {
          key: 'public',
          title: 'Political & Public Profile',
          items: [
            {
              label: 'Party Affiliation',
              value: 'Shiromani Akali Dal (SAD), Chandigarh unit.',
            },
            {
              label: 'Constituency Scope',
              value: 'Ward No. 32 covering residential pockets, cooperative societies, and markets of Sectors 44 & 51.',
            },
            {
              label: 'Community Outreach',
              value: 'Regular dialogue with Resident Welfare Associations (RWAs), market associations, and senior citizens.',
            },
          ],
        },
      ],
    },
    priorities: {
      kicker: 'Civic Agenda',
      heading: 'What Ward No. 32 Needs First',
      subheading:
        'Core municipal priorities identified through everyday neighbourhood needs across Sector 44 and Sector 51.',
      items: [
        {
          number: '01',
          title: 'Internal Roads, Recarpeting & Safe Footpaths',
          summary:
            'Timely repair of worn internal sector lanes, level manhole covers, and unobstructed pedestrian walkways around schools, dispensaries, and local markets.',
          scope: 'Sector 44 & Sector 51 internal roads',
        },
        {
          number: '02',
          title: 'Stormwater Drainage & Monsoon Preparedness',
          summary:
            'Pre-monsoon desilting of road gullies and storm drains to prevent water stagnation in low-lying residential streets and parking zones.',
          scope: 'Monsoon drainage maintenance',
        },
        {
          number: '03',
          title: 'Reliable Drinking Water & Supply Pressure',
          summary:
            'Consistent morning and evening water pressure across upper floors and prompt resolution of leaking pipelines or contaminated supply complaints.',
          scope: 'Municipal water supply network',
        },
        {
          number: '04',
          title: 'Sanitation & Door-to-Door Waste Collection',
          summary:
            'Dependable daily waste collection timings, regular sweeping of market back-lanes, and disciplined upkeep of local waste transfer points.',
          scope: 'Daily sanitation & MCC cleanliness',
        },
        {
          number: '05',
          title: 'Neighbourhood Parks, Green Belts & Streetlights',
          summary:
            'Upkeep of walking tracks, seating benches, children’s play areas, and functional LED streetlights to keep parks and lanes safe after dusk.',
          scope: 'Public greenery & evening safety',
        },
        {
          number: '06',
          title: 'Parking Discipline & Responsive MCC Redressal',
          summary:
            'Practical community parking coordination near crowded housing societies and markets, paired with transparent tracking of citizen complaints with MCC.',
          scope: 'Resident convenience & accountability',
        },
      ],
    },
    wardInfo: {
      kicker: 'Know Your Ward',
      heading: 'Two Sectors, Shared Civic Needs',
      subheading:
        'Ward No. 32 of the Municipal Corporation Chandigarh encompasses Sector 44 and Sector 51, each with distinct residential layouts and civic requirements.',
      localities: [
        {
          id: 'sector-44',
          name: 'Sector 44, Chandigarh',
          subhead: 'Established Residential Pockets, Markets & Institutional Facilities',
          overview:
            'Sector 44 is an established southern Chandigarh sector combining independent residential houses, cooperative flats, active neighbourhood markets, schools, and community parks.',
          rows: [
            {
              label: 'Residential Character',
              value: 'Mix of plotted independent houses, Chandigarh Housing Board (CHB) units, and multi-storey society blocks.',
            },
            {
              label: 'Key Public Spaces',
              value: 'Sector 44 main and inner markets, neighbourhood green belts, community centre, and educational institutions.',
            },
            {
              label: 'Priority Municipal Needs',
              value: 'Internal lane recarpeting, market parking organisation, park maintenance, and timely stormwater drain desilting.',
            },
            {
              label: 'Municipal Jurisdiction',
              value: 'Ward No. 32 · Municipal Corporation Chandigarh (MCC).',
            },
          ],
          ctaLabel: 'Share a Sector 44 Concern',
        },
        {
          id: 'sector-51',
          name: 'Sector 51, Chandigarh',
          subhead: 'Cooperative Housing Societies, Growing Families & Shared Amenities',
          overview:
            'Sector 51 is primarily known for its planned Chandigarh Housing Board complexes and cooperative group housing societies, requiring dependable shared infrastructure and maintenance.',
          rows: [
            {
              label: 'Residential Character',
              value: 'Dense clusters of cooperative group housing societies and CHB residential flats serving working families and senior citizens.',
            },
            {
              label: 'Key Public Spaces',
              value: 'Society-adjacent parks, local shopping booths, internal approach roads, and shared community spaces.',
            },
            {
              label: 'Priority Municipal Needs',
              value: 'Water pressure consistency for upper floors, structured visitor parking, LED streetlighting, and reliable waste collection.',
            },
            {
              label: 'Municipal Jurisdiction',
              value: 'Ward No. 32 · Municipal Corporation Chandigarh (MCC).',
            },
          ],
          ctaLabel: 'Share a Sector 51 Concern',
        },
      ],
    },
    concern: {
      kicker: 'Resident Voice',
      heading: 'Share Your Concern for Ward No. 32',
      description:
        'Residents of Sector 44 and Sector 51 can report civic issues, neighbourhood suggestions, or municipal service gaps directly through this form.',
      instructionsTitle: 'How your submission is handled',
      instructions: [
        'Describe the exact location (sector, block, house lane, or nearby landmark) and the civic issue clearly.',
        'Every valid submission receives a tracking reference number immediately for your personal record.',
        'Submitted concerns are reviewed by the Ward No. 32 resident desk for follow-up and civic representation.',
      ],
      privacyNote:
        'Privacy assurance: Only essential details needed to understand and follow up on your civic concern are collected. Your phone number or email is never sold or shared for commercial purposes.',
      form: {
        title: 'Ward No. 32 Civic Concern Form',
        nameLabel: 'Your Full Name',
        namePlaceholder: 'Enter your full name',
        contactLabel: 'Mobile Number or Email Address',
        contactPlaceholder: 'e.g., 9876543210 or name@example.com',
        localityLabel: 'Locality in Ward No. 32',
        localityOptions: [
          { value: 'sector-44', label: 'Sector 44, Chandigarh' },
          { value: 'sector-51', label: 'Sector 51, Chandigarh' },
          { value: 'ward-32-general', label: 'General / Both Sectors (Ward No. 32)' },
        ],
        categoryLabel: 'Civic Issue Category',
        categoryOptions: [
          { value: 'roads', label: 'Internal Roads & Footpaths' },
          { value: 'water', label: 'Drinking Water Supply & Pressure' },
          { value: 'drainage', label: 'Stormwater Drainage & Waterlogging' },
          { value: 'sanitation', label: 'Sanitation & Waste Collection' },
          { value: 'parks-lights', label: 'Parks, Green Belts & Streetlights' },
          { value: 'parking', label: 'Parking & Local Traffic' },
          { value: 'other', label: 'Other Ward Concern or Suggestion' },
        ],
        messageLabel: 'Concern Details & Location Landmark',
        messagePlaceholder:
          'Please mention the sector, block/society/lane, and details of the civic issue...',
        consentLabel:
          'I agree that my contact information may be used solely by the Ward No. 32 desk to respond regarding this civic concern.',
        submitLabel: 'Submit Ward Concern',
        submittingLabel: 'Submitting Concern...',
        resetLabel: 'Submit Another Concern',
        successTitle: 'Concern Recorded Successfully',
        successBody:
          'Thank you for sharing your neighbourhood concern. Your submission has been received for review and follow-up.',
        referenceLabel: 'Reference Number',
        errors: {
          nameRequired: 'Please enter your name (at least 2 characters).',
          contactRequired: 'Please provide a valid mobile number or email address.',
          contactInvalid: 'Enter a valid 10-digit Indian mobile number or email address.',
          messageRequired: 'Please describe your civic concern.',
          messageShort: 'Please provide at least 15 characters so the location and issue are clear.',
          consentRequired: 'Please confirm the privacy consent checkbox before submitting.',
          genericError: 'Unable to submit right now. Please check your entries and try again.',
        },
      },
    },
    updates: {
      kicker: 'From the Ward',
      heading: 'Public Updates & Civic Bulletins',
      subheading:
        'Verified public notices, voter advisories, and ward desk announcements for Ward No. 32 residents.',
      filters: [
        { key: 'all', label: 'All Updates' },
        { key: 'civic', label: 'Civic Notices' },
        { key: 'voter', label: 'Voter Advisories' },
        { key: 'outreach', label: 'Ward Outreach' },
      ],
      readFullLabel: 'Read full notice',
      closeLabel: 'Close notice',
      editionLabel: 'Ward No. 32 Public Bulletin',
      noPhotoLabel: 'Documentary Notice — No attached photograph',
      items: [
        {
          id: 'resident-concern-desk',
          imageKey: 'resident-concern-desk',
          category: 'outreach',
          categoryLabel: 'Ward Outreach',
          date: 'Ward Desk Notice',
          headline:
            'Online & In-Person Resident Concern Desk Open for Sectors 44 and 51',
          summary:
            'Residents of Ward No. 32 can submit neighbourhood road, water, drainage, sanitation, and streetlight issues directly through this portal in English, Punjabi, or Hindi.',
          body: [
            'To make neighbourhood communication straightforward for families, senior citizens, and shopkeepers in Sector 44 and Sector 51, the Ward No. 32 resident concern desk accepts submissions both online and during scheduled desk hours.',
            'Every submission through the Share Your Concern section is issued an immediate reference number so residents can keep a clear record of the issue raised.',
            'Residents are encouraged to include the sector, block or housing society name, and nearest landmark when reporting civic infrastructure concerns.',
          ],
          sourceNote: 'Issued by the Ward No. 32 Candidate Information Desk.',
        },
        {
          id: 'electoral-roll-advisory',
          imageKey: 'electoral-roll-advisory',
          category: 'voter',
          categoryLabel: 'Voter Advisory',
          date: 'Public Information',
          headline:
            'Verify Your Name & Polling Station Details on Official Election Portals',
          summary:
            'Eligible residents of Sector 44 and Sector 51 are advised to verify their voter registration and ward details directly on the State Election Commission, Chandigarh and ECI portals.',
          body: [
            'Before any municipal election schedule is notified, verifying your electoral roll entry ensures a smooth experience on polling day.',
            'Use the official Election Commission of India Voters’ Service Portal (voters.eci.gov.in) or State Election Commission, Chandigarh website (sec.chd.gov.in) to check your name, EPIC details, and designated polling booth.',
            'For official helpline assistance, citizens can also dial the National Voters’ Helpline at 1950.',
          ],
          sourceNote: 'Public civic advisory referencing official SEC Chandigarh & ECI resources.',
        },
        {
          id: 'monsoon-drainage-checklist',
          imageKey: 'monsoon-drainage-checklist',
          category: 'civic',
          categoryLabel: 'Civic Notice',
          date: 'Civic Advisory',
          headline:
            'Documenting Sector 44 & Sector 51 Road Gullies, Streetlights & Park Upkeep Needs',
          summary:
            'Compiling resident-reported maintenance locations across internal lanes, society approach roads, and neighbourhood parks for structured civic follow-up.',
          body: [
            'Maintaining internal roads, functional LED streetlights, and clear stormwater road gullies requires accurate street-level identification across both Sector 44 and Sector 51.',
            'Residents noticing blocked gullies, non-functional streetlight poles, or damaged park benches can log the exact location via the Share Your Concern form below.',
            'Urgent municipal emergencies—such as major water pipeline bursts or electrical hazards—should also be reported directly to the Municipal Corporation Chandigarh official helpline.',
          ],
          sourceNote: 'Ward No. 32 Civic Information Bulletin.',
        },
      ],
    },
    gallery: {
      kicker: 'In Pictures',
      heading: 'Documentary Photographs from Ward No. 32',
      subheading:
        'Authentic photographs from neighbourhood interactions, locality visits, and public events in Sectors 44 and 51.',
      emptyTitle: 'Original Photographs Pending Verification & Upload',
      emptyBody:
        'To maintain factual authenticity, this gallery displays only verified original photographs from Ward No. 32. No stock imagery or AI-generated political photographs are used on this portal.',
      closeLightbox: 'Close photograph viewer',
      previousPhoto: 'Previous photograph',
      nextPhoto: 'Next photograph',
    },
    voting: {
      kicker: 'Voting Information',
      heading: 'Official Election Resources & Voter Guidance',
      subheading:
        'Reliable links to statutory election authorities alongside practical voting readiness information for Ward No. 32 residents.',
      officialBannerTitle: 'Important Distinction: Official Authority vs. Candidate Information',
      officialBannerNote:
        'Election dates, electoral rolls, polling booth assignments, and official schedules are determined exclusively by the State Election Commission, Chandigarh and the Election Commission of India. Always verify official election dates and booth details directly on the government portals listed below.',
      officialResourcesTitle: 'Official Government & Election Portals',
      officialResources: [
        {
          authority: 'Statutory Authority',
          title: 'State Election Commission, Chandigarh',
          description:
            'Official portal for Municipal Corporation Chandigarh ward boundaries, municipal election notifications, electoral rolls, and polling notices.',
          url: 'https://sec.chd.gov.in/',
          urlLabel: 'Visit sec.chd.gov.in',
        },
        {
          authority: 'Election Commission of India',
          title: 'Voters’ Service Portal (ECI)',
          description:
            'Search your name in the electoral roll, apply for voter registration (Form 6), update address details (Form 8), and download e-EPIC.',
          url: 'https://voters.eci.gov.in/',
          urlLabel: 'Visit voters.eci.gov.in',
        },
        {
          authority: 'Municipal Body',
          title: 'Municipal Corporation Chandigarh (MCC)',
          description:
            'Official civic services portal for Chandigarh municipal ward administration, water supply, sanitation, and citizen grievance services.',
          url: 'https://mcchandigarh.gov.in/',
          urlLabel: 'Visit mcchandigarh.gov.in',
        },
      ],
      guidanceTitle: 'Voter Readiness Checklist',
      guidanceBadge: 'Candidate-Provided Public Guidance',
      guidanceIntro:
        'Helpful steps for residents of Sector 44 and Sector 51 preparing to exercise their vote.',
      checklist: [
        {
          title: 'Confirm Your Name in the Ward No. 32 Electoral Roll',
          detail:
            'Even if you hold a Voter ID (EPIC) card, verify online that your name appears in the active Ward No. 32 electoral roll before polling day.',
        },
        {
          title: 'Carry Valid Photo Identification',
          detail:
            'Carry your Voter ID (EPIC) card or an officially permitted alternative photo identity document notified by the Election Commission (such as Aadhaar Card, Passport, or Driving Licence).',
        },
        {
          title: 'Check Your Designated Polling Station & Part Number',
          detail:
            'Verify your exact school or community building polling booth location in Sector 44 or Sector 51 via your voter slip or official SEC/ECI lookup.',
        },
        {
          title: 'Senior Citizen & Accessibility Support',
          detail:
            'Polling stations provide designated ramps, wheelchairs, and priority queue assistance for senior citizens and persons with disabilities (PwD) as per Election Commission norms.',
        },
      ],
      helplineTitle: 'National Voters’ Helpline (Official ECI)',
      helplineNumber: '1950',
      helplineNote:
        'Toll-free official helpline operated by the Election Commission of India for voter registration and electoral roll queries.',
    },
    faq: {
      kicker: 'Frequently Asked Questions',
      heading: 'Common Questions About Ward No. 32 & This Portal',
      subheading:
        'Straightforward answers regarding ward coverage, resident concern submissions, language options, and official voter verification.',
      items: [
        {
          id: 'faq-sectors',
          question: 'Which areas of Chandigarh are covered under Ward No. 32?',
          answer:
            'Ward No. 32 of the Municipal Corporation Chandigarh primarily covers Sector 44 and Sector 51, including their residential pockets, cooperative housing societies, Chandigarh Housing Board complexes, local markets, and neighbourhood parks. Residents can confirm exact ward boundaries on the State Election Commission, Chandigarh website.',
        },
        {
          id: 'faq-submit-concern',
          question: 'How do I report a civic issue in Sector 44 or Sector 51?',
          answer:
            'Use the "Share Your Concern" form on this page. Select your locality (Sector 44 or Sector 51), choose the civic category, and provide clear location details. You will immediately receive a reference number for your record.',
        },
        {
          id: 'faq-privacy',
          question: 'How is my personal contact information handled when I submit a concern?',
          answer:
            'We collect only your name, contact detail (phone or email), locality, and concern description. This information is used solely to review and respond to your civic issue and is never shared with third-party marketers.',
        },
        {
          id: 'faq-official-dates',
          question: 'Where can I check official election dates and my exact polling booth?',
          answer:
            'All official municipal election schedules, ward voter lists, and polling booth assignments are published exclusively by the State Election Commission, Chandigarh (sec.chd.gov.in) and the Election Commission of India (voters.eci.gov.in). Direct links are provided in the Voting Information section above.',
        },
        {
          id: 'faq-languages',
          question: 'Is this website available in Punjabi and Hindi?',
          answer:
            'Yes. You can switch seamlessly between English, Punjabi (ਪੰਜਾਬੀ), and Hindi (हिन्दी) at any time using the language selector in the top utility bar or mobile navigation menu.',
        },
        {
          id: 'faq-official-mcc',
          question: 'Is this portal a replacement for official Municipal Corporation Chandigarh helplines?',
          answer:
            'No. This is a candidate public information and resident outreach portal for Ward No. 32. For urgent municipal emergencies such as water main bursts or live electrical faults, residents should also contact official Municipal Corporation Chandigarh (MCC) emergency services directly.',
        },
      ],
    },
    contact: {
      kicker: 'Contact & Outreach',
      heading: 'Reach the Ward No. 32 Desk',
      subheading:
        'Connect for civic discussions, resident welfare association meetings, or neighbourhood issue follow-ups in Sector 44 and Sector 51.',
      officeTitle: 'Ward Office & Public Desk Details',
      officeRows: [
        { label: 'Candidate', value: 'Lakish (Shiromani Akali Dal)' },
        { label: 'Constituency', value: 'Ward No. 32 — Sector 44 & Sector 51, Chandigarh' },
        { label: 'Public Desk Hours', value: 'Monday to Saturday, 10:00 AM – 6:00 PM' },
        { label: 'Email Correspondence', value: 'contact@lakishward32.in' },
        { label: 'Ward Office Location', value: 'Ward No. 32 Outreach Desk, Sector 44 / Sector 51, Chandigarh' },
      ],
      channelsTitle: 'Direct Communication Channels',
      channelsNote:
        'For documented civic issues—such as road repair, water pressure, drainage, or streetlights—please use the online concern form so a reference number is generated automatically.',
      socialHeading: 'Official Communication Links',
      directConcernCta: 'Open Concern Submission Form',
    },
    footer: {
      aboutSummary:
        'Official candidate and public civic information portal for Lakish (Shiromani Akali Dal), Ward No. 32 (Sectors 44 & 51), Chandigarh.',
      quickLinksTitle: 'Quick Navigation',
      wardResourcesTitle: 'Ward & Election Links',
      contactTitle: 'Ward No. 32 Desk',
      privacyLink: 'Privacy Policy',
      disclaimerLink: 'Public Information Disclaimer',
      copyright: '© 2026 Lakish — Ward No. 32, Chandigarh. All rights reserved.',
      privacyModalTitle: 'Privacy Policy',
      privacyModalParagraphs: [
        'This portal collects personal contact details only when a resident voluntarily submits a neighbourhood concern through the Share Your Concern form.',
        'Collected fields are limited to name, phone number or email address, locality, issue category, and concern description. No sensitive financial, Aadhaar, or unrelated personal data is requested.',
        'Submitted details are used solely to review, coordinate, and respond to the civic issue raised for Ward No. 32 (Sectors 44 & 51), Chandigarh, and are never sold or distributed to commercial third parties.',
      ],
      disclaimerModalTitle: 'Public Information Disclaimer',
      disclaimerModalParagraphs: [
        'This website is a candidate public information portal for Ward No. 32, Chandigarh, associated with Shiromani Akali Dal.',
        'It is NOT an official government website of the Municipal Corporation Chandigarh (MCC), the State Election Commission, Chandigarh, or the Election Commission of India.',
        'Links to statutory election and municipal websites are provided strictly for resident convenience. Residents must verify official polling dates, electoral roll status, and municipal notifications directly on official government portals.',
      ],
      closeModal: 'Close',
    },
  },

  pa: {
    langLabel: 'ਪੰਜਾਬੀ',
    candidateName: 'ਲਕਿਸ਼',
    partyName: 'ਸ਼੍ਰੋਮਣੀ ਅਕਾਲੀ ਦਲ',
    designation: 'ਉਮੀਦਵਾਰ ਜਾਣਕਾਰੀ ਪੋਰਟਲ · ਵਾਰਡ ਨੰ. 32, ਚੰਡੀਗੜ੍ਹ',
    constituencyShort: 'ਵਾਰਡ ਨੰ. 32 · ਸੈਕਟਰ 44 ਅਤੇ 51, ਚੰਡੀਗੜ੍ਹ',
    utilityBar: {
      location: 'ਵਾਰਡ ਨੰ. 32 (ਸੈਕਟਰ 44 ਅਤੇ 51), ਚੰਡੀਗੜ੍ਹ',
      email: 'contact@lakishward32.in',
      helplineLabel: 'ਨਿਵਾਸੀ ਡੈਸਕ · ਸੋਮ–ਸ਼ਨੀ, ਸਵੇਰੇ 10:00 – ਸ਼ਾਮ 6:00',
      languageLabel: 'ਭਾਸ਼ਾ',
    },
    nav: {
      home: 'ਮੁੱਖ ਪੰਨਾ',
      about: 'ਜਾਣ-ਪਛਾਣ',
      wardInfo: 'ਵਾਰਡ ਜਾਣਕਾਰੀ',
      updates: 'ਜਨਤਕ ਅੱਪਡੇਟ',
      gallery: 'ਗੈਲਰੀ',
      voting: 'ਵੋਟਿੰਗ ਜਾਣਕਾਰੀ',
      contact: 'ਸੰਪਰਕ',
      menuOpen: 'ਨੇਵੀਗੇਸ਼ਨ ਮੇਨੂ ਖੋਲ੍ਹੋ',
      menuClose: 'ਨੇਵੀਗੇਸ਼ਨ ਮੇਨੂ ਬੰਦ ਕਰੋ',
    },
    hero: {
      constituencyKicker: 'ਵਾਰਡ ਨੰ. 32 · ਨਗਰ ਨਿਗਮ ਚੰਡੀਗੜ੍ਹ · ਸੈਕਟਰ 44 ਅਤੇ 51',
      headline: 'ਲਕਿਸ਼',
      roleLine: 'ਸ਼੍ਰੋਮਣੀ ਅਕਾਲੀ ਦਲ · ਵਾਰਡ ਨੰ. 32, ਚੰਡੀਗੜ੍ਹ',
      intro:
        'ਸੈਕਟਰ 44 ਅਤੇ ਸੈਕਟਰ 51 ਦੇ ਨਿਵਾਸੀਆਂ ਲਈ ਅਧਿਕਾਰਤ ਉਮੀਦਵਾਰ ਅਤੇ ਜਨਤਕ ਜਾਣਕਾਰੀ ਪੋਰਟਲ। ਵਾਰਡ ਦੀਆਂ ਨਾਗਰਿਕ ਤਰਜੀਹਾਂ ਵੇਖੋ, ਪ੍ਰਮਾਣਿਤ ਚੋਣ ਸਰੋਤਾਂ ਤੱਕ ਪਹੁੰਚ ਕਰੋ, ਅਤੇ ਆਪਣੇ ਮੁਹੱਲੇ ਦੀਆਂ ਸਮੱਸਿਆਵਾਂ ਸਿੱਧੇ ਵਾਰਡ ਡੈਸਕ ਨਾਲ ਸਾਂਝੀਆਂ ਕਰੋ।',
      primaryCta: 'ਆਪਣੀ ਸਮੱਸਿਆ ਸਾਂਝੀ ਕਰੋ',
      secondaryCta: 'ਵੋਟਿੰਗ ਜਾਣਕਾਰੀ',
      tertiaryLink: 'ਉਮੀਦਵਾਰ ਬਾਰੇ ਜਾਣੋ',
      portraitFrameLabel: 'ਅਧਿਕਾਰਤ ਉਮੀਦਵਾਰ ਫੋਟੋ',
      portraitCaption: 'ਲਕਿਸ਼ — ਸ਼੍ਰੋਮਣੀ ਅਕਾਲੀ ਦਲ, ਵਾਰਡ ਨੰ. 32, ਚੰਡੀਗੜ੍ਹ',
      portraitPendingNote: 'ਪ੍ਰਮਾਣਿਤ ਅਸਲੀ ਉਮੀਦਵਾਰ ਫੋਟੋ ਇੱਥੇ ਦਿਖਾਈ ਦੇਵੇਗੀ।',
      metaFacts: [
        { label: 'ਹਲਕਾ / ਵਾਰਡ', value: 'ਵਾਰਡ ਨੰ. 32, ਚੰਡੀਗੜ੍ਹ' },
        { label: 'ਸ਼ਾਮਲ ਇਲਾਕੇ', value: 'ਸੈਕਟਰ 44 ਅਤੇ ਸੈਕਟਰ 51' },
        { label: 'ਰਾਜਨੀਤਿਕ ਪਾਰਟੀ', value: 'ਸ਼੍ਰੋਮਣੀ ਅਕਾਲੀ ਦਲ' },
      ],
    },
    about: {
      kicker: 'ਆਪਣੇ ਉਮੀਦਵਾਰ ਨੂੰ ਜਾਣੋ',
      heading: 'ਵਾਰਡ ਨੰ. 32 ਲਈ ਜ਼ਿੰਮੇਵਾਰ ਅਤੇ ਜਨਤਕ ਨੁਮਾਇੰਦਗੀ',
      paragraphs: [
        'ਇਹ ਜਨਤਕ ਜਾਣਕਾਰੀ ਪੰਨਾ ਸ਼੍ਰੋਮਣੀ ਅਕਾਲੀ ਦਲ ਨਾਲ ਜੁੜੇ ਲਕਿਸ਼ ਬਾਰੇ ਜਾਣਕਾਰੀ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ, ਜਿਨ੍ਹਾਂ ਦਾ ਧਿਆਨ ਚੰਡੀਗੜ੍ਹ ਦੇ ਵਾਰਡ ਨੰ. 32 (ਸੈਕਟਰ 44 ਅਤੇ ਸੈਕਟਰ 51) ਵਿੱਚ ਨਾਗਰਿਕ ਸਹੂਲਤਾਂ ਅਤੇ ਰੋਜ਼ਾਨਾ ਮਿਊਂਸਪਲ ਜਵਾਬਦੇਹੀ ਉੱਤੇ ਹੈ।',
        'ਨਗਰ ਨਿਗਮ ਦਾ ਪ੍ਰਬੰਧ ਰੋਜ਼ਾਨਾ ਜੀਵਨ ਨੂੰ ਸਿੱਧਾ ਪ੍ਰਭਾਵਿਤ ਕਰਦਾ ਹੈ — ਅੰਦਰੂਨੀ ਸੜਕਾਂ ਦੀ ਮੁਰੰਮਤ, ਪੀਣ ਵਾਲੇ ਪਾਣੀ ਦਾ ਪ੍ਰੈਸ਼ਰ, ਬਰਸਾਤੀ ਪਾਣੀ ਦੀ ਨਿਕਾਸੀ, ਸਾਫ਼ ਪਾਰਕ, ਸੁਚਾਰੂ ਪਾਰਕਿੰਗ ਅਤੇ ਸਮੇਂ ਸਿਰ ਕੂੜਾ ਚੁੱਕਣਾ। ਇਸ ਮੁਹਿੰਮ ਦਾ ਮੁੱਖ ਆਧਾਰ ਰੈਜ਼ੀਡੈਂਟ ਵੈਲਫੇਅਰ ਐਸੋਸੀਏਸ਼ਨਾਂ, ਦੁਕਾਨਦਾਰਾਂ, ਬਜ਼ੁਰਗਾਂ ਅਤੇ ਪਰਿਵਾਰਾਂ ਨਾਲ ਸਿੱਧਾ ਸੰਵਾਦ ਹੈ।',
        'ਇਸ ਪੰਨੇ ਉੱਤੇ ਦਿੱਤੀ ਗਈ ਸਾਰੀ ਜਾਣਕਾਰੀ ਪਾਰਦਰਸ਼ਤਾ ਲਈ ਤਿਆਰ ਕੀਤੀ ਗਈ ਹੈ, ਜਿਸ ਵਿੱਚ ਉਮੀਦਵਾਰ ਵੱਲੋਂ ਦਿੱਤੀ ਗਈ ਜਾਣਕਾਰੀ ਅਤੇ ਰਾਜ ਚੋਣ ਕਮਿਸ਼ਨ, ਚੰਡੀਗੜ੍ਹ ਦੇ ਅਧਿਕਾਰਤ ਸਰੋਤਾਂ ਨੂੰ ਸਪਸ਼ਟ ਤੌਰ ’ਤੇ ਵੱਖ ਰੱਖਿਆ ਗਿਆ ਹੈ।',
      ],
      portraitCaption: 'ਲਕਿਸ਼ · ਵਾਰਡ ਨੰ. 32, ਚੰਡੀਗੜ੍ਹ',
      portraitPendingNote: 'ਅਸਲੀ ਉਮੀਦਵਾਰ ਫੋਟੋ ਅੱਪਲੋਡ ਲਈ ਬਕਾਇਆ ਹੈ।',
      factHeading: 'ਉਮੀਦਵਾਰ ਸੰਖੇਪ',
      facts: [
        { label: 'ਉਮੀਦਵਾਰ ਦਾ ਨਾਮ', value: 'ਲਕਿਸ਼' },
        { label: 'ਰਾਜਨੀਤਿਕ ਪਾਰਟੀ', value: 'ਸ਼੍ਰੋਮਣੀ ਅਕਾਲੀ ਦਲ' },
        { label: 'ਨਗਰ ਨਿਗਮ ਵਾਰਡ', value: 'ਵਾਰਡ ਨੰ. 32, ਨਗਰ ਨਿਗਮ ਚੰਡੀਗੜ੍ਹ' },
        { label: 'ਮੁੱਖ ਇਲਾਕੇ', value: 'ਸੈਕਟਰ 44 ਅਤੇ ਸੈਕਟਰ 51, ਚੰਡੀਗੜ੍ਹ' },
        { label: 'ਜਨਤਕ ਧਿਆਨ', value: 'ਨਾਗਰਿਕ ਢਾਂਚਾ, ਸਫ਼ਾਈ, ਪਾਰਕ ਅਤੇ ਨਿਵਾਸੀ ਸ਼ਿਕਾਇਤਾਂ ਦੀ ਪੈਰਵੀ' },
      ],
    },
    profileLedger: {
      kicker: 'ਪਿਛੋਕੜ ਅਤੇ ਜਨਤਕ ਪ੍ਰੋਫਾਈਲ',
      heading: 'ਸਿੱਖਿਆ, ਪੇਸ਼ਾ ਅਤੇ ਜਨਤਕ ਪ੍ਰੋਫਾਈਲ',
      subheading:
        'ਵਾਰਡ ਨੰ. 32 ਵਿੱਚ ਉਮੀਦਵਾਰ ਦੇ ਪਿਛੋਕੜ, ਪਾਰਟੀ ਸਾਂਝ ਅਤੇ ਸਥਾਨਕ ਨਾਗਰਿਕ ਸਰਗਰਮੀ ਦਾ ਸਪਸ਼ਟ ਵੇਰਵਾ।',
      columns: [
        {
          key: 'education',
          title: 'ਸਿੱਖਿਆ',
          items: [
            {
              label: 'ਵਿੱਦਿਅਕ ਵੇਰਵਾ',
              value: 'ਅਧਿਕਾਰਤ ਉਮੀਦਵਾਰ ਹਲਫ਼ਨਾਮੇ ਅਨੁਸਾਰ ਵਿੱਦਿਅਕ ਜਾਣਕਾਰੀ ਪ੍ਰਕਾਸ਼ਿਤ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।',
            },
            {
              label: 'ਭਾਸ਼ਾਵਾਂ',
              value: 'ਵਾਰਡ ਨੰ. 32 ਦੇ ਨਿਵਾਸੀਆਂ ਨਾਲ ਸਿੱਧੇ ਸੰਵਾਦ ਲਈ ਪੰਜਾਬੀ, ਹਿੰਦੀ ਅਤੇ ਅੰਗਰੇਜ਼ੀ।',
            },
            {
              label: 'ਨਾਗਰਿਕ ਪ੍ਰਸ਼ਾਸਨ ਸਮਝ',
              value: 'ਨਗਰ ਨਿਗਮ ਚੰਡੀਗੜ੍ਹ (MCC) ਦੀਆਂ ਸੇਵਾਵਾਂ ਅਤੇ ਵਾਰਡ-ਪੱਧਰੀ ਸ਼ਿਕਾਇਤ ਨਿਵਾਰਣ ਪ੍ਰਕਿਰਿਆ ਦੀ ਜਾਣਕਾਰੀ।',
            },
          ],
        },
        {
          key: 'profession',
          title: 'ਪੇਸ਼ਾ',
          items: [
            {
              label: 'ਪੇਸ਼ੇਵਰ ਪਿਛੋਕੜ',
              value: 'ਚੰਡੀਗੜ੍ਹ ਵਿੱਚ ਸਰਗਰਮ ਸਮਾਜਿਕ ਅਤੇ ਪੇਸ਼ੇਵਰ ਸਾਂਝ।',
            },
            {
              label: 'ਕੰਮ ਕਰਨ ਦਾ ਢੰਗ',
              value: 'ਸਮੱਸਿਆਵਾਂ ਦੀ ਲਿਖਤੀ ਦਰਜਗੀ, ਨਿਯਮਿਤ ਪੈਰਵੀ ਅਤੇ ਸਥਾਨਕ ਨਿਵਾਸੀਆਂ ਨਾਲ ਤਾਲਮੇਲ।',
            },
            {
              label: 'ਪਹੁੰਚਯੋਗਤਾ',
              value: 'ਸੈਕਟਰ 44 ਅਤੇ ਸੈਕਟਰ 51 ਲਈ ਸਮਰਪਿਤ ਨਿਵਾਸੀ ਡੈਸਕ ਅਤੇ ਆਨਲਾਈਨ ਸ਼ਿਕਾਇਤ ਫਾਰਮ।',
            },
          ],
        },
        {
          key: 'public',
          title: 'ਰਾਜਨੀਤਿਕ ਅਤੇ ਜਨਤਕ ਪ੍ਰੋਫਾਈਲ',
          items: [
            {
              label: 'ਪਾਰਟੀ ਸਾਂਝ',
              value: 'ਸ਼੍ਰੋਮਣੀ ਅਕਾਲੀ ਦਲ (SAD), ਚੰਡੀਗੜ੍ਹ ਇਕਾਈ।',
            },
            {
              label: 'ਵਾਰਡ ਖੇਤਰ',
              value: 'ਵਾਰਡ ਨੰ. 32 — ਸੈਕਟਰ 44 ਅਤੇ 51 ਦੇ ਰਿਹਾਇਸ਼ੀ ਇਲਾਕੇ, ਸੁਸਾਇਟੀਆਂ ਅਤੇ ਬਜ਼ਾਰ।',
            },
            {
              label: 'ਭਾਈਚਾਰਕ ਸੰਪਰਕ',
              value: 'ਰੈਜ਼ੀਡੈਂਟ ਵੈਲਫੇਅਰ ਐਸੋਸੀਏਸ਼ਨਾਂ, ਮਾਰਕੀਟ ਐਸੋਸੀਏਸ਼ਨਾਂ ਅਤੇ ਬਜ਼ੁਰਗ ਨਿਵਾਸੀਆਂ ਨਾਲ ਨਿਯਮਿਤ ਮੁਲਾਕਾਤਾਂ।',
            },
          ],
        },
      ],
    },
    priorities: {
      kicker: 'ਨਾਗਰਿਕ ਤਰਜੀਹਾਂ',
      heading: 'ਵਾਰਡ ਨੰ. 32 ਦੀਆਂ ਮੁੱਖ ਲੋੜਾਂ',
      subheading:
        'ਸੈਕਟਰ 44 ਅਤੇ ਸੈਕਟਰ 51 ਦੇ ਨਿਵਾਸੀਆਂ ਦੀਆਂ ਰੋਜ਼ਾਨਾ ਨਾਗਰਿਕ ਜ਼ਰੂਰਤਾਂ ਦੇ ਆਧਾਰ ’ਤੇ ਮੁੱਖ ਮਿਊਂਸਪਲ ਤਰਜੀਹਾਂ।',
      items: [
        {
          number: '01',
          title: 'ਅੰਦਰੂਨੀ ਸੜਕਾਂ ਦੀ ਮੁਰੰਮਤ ਅਤੇ ਸੁਰੱਖਿਅਤ ਫੁੱਟਪਾਥ',
          summary:
            'ਟੁੱਟੀਆਂ ਅੰਦਰੂਨੀ ਸੜਕਾਂ ਦੀ ਸਮੇਂ ਸਿਰ ਰੀਕਾਰਪੇਟਿੰਗ, ਬਰਾਬਰ ਮੈਨਹੋਲ ਢੱਕਣ ਅਤੇ ਸਕੂਲਾਂ ਤੇ ਬਜ਼ਾਰਾਂ ਨੇੜੇ ਸਾਫ਼ ਫੁੱਟਪਾਥ।',
          scope: 'ਸੈਕਟਰ 44 ਅਤੇ 51 ਦੀਆਂ ਅੰਦਰੂਨੀ ਸੜਕਾਂ',
        },
        {
          number: '02',
          title: 'ਬਰਸਾਤੀ ਪਾਣੀ ਦੀ ਨਿਕਾਸੀ ਅਤੇ ਮਾਨਸੂਨ ਤਿਆਰੀ',
          summary:
            'ਬਰਸਾਤ ਤੋਂ ਪਹਿਲਾਂ ਰੋਡ ਗਲੀਆਂ ਅਤੇ ਸਟਾਰਮ ਡਰੇਨਾਂ ਦੀ ਸਫ਼ਾਈ ਤਾਂ ਜੋ ਨੀਵੇਂ ਇਲਾਕਿਆਂ ਵਿੱਚ ਪਾਣੀ ਖੜ੍ਹਾ ਨਾ ਹੋਵੇ।',
          scope: 'ਮਾਨਸੂਨ ਨਿਕਾਸੀ ਪ੍ਰਬੰਧ',
        },
        {
          number: '03',
          title: 'ਸਾਫ਼ ਪੀਣ ਵਾਲਾ ਪਾਣੀ ਅਤੇ ਸਹੀ ਪ੍ਰੈਸ਼ਰ',
          summary:
            'ਉੱਪਰਲੀਆਂ ਮੰਜ਼ਿਲਾਂ ਤੱਕ ਸਵੇਰ-ਸ਼ਾਮ ਪਾਣੀ ਦਾ ਸਹੀ ਪ੍ਰੈਸ਼ਰ ਅਤੇ ਲੀਕੇਜ ਜਾਂ ਗੰਦੇ ਪਾਣੀ ਦੀਆਂ ਸ਼ਿਕਾਇਤਾਂ ਦਾ ਤੁਰੰਤ ਹੱਲ।',
          scope: 'ਨਗਰ ਨਿਗਮ ਜਲ ਸਪਲਾਈ',
        },
        {
          number: '04',
          title: 'ਸਫ਼ਾਈ ਅਤੇ ਘਰ-ਘਰ ਤੋਂ ਕੂੜਾ ਇਕੱਠਾ ਕਰਨਾ',
          summary:
            'ਨਿਯਮਿਤ ਸਮੇਂ ’ਤੇ ਰੋਜ਼ਾਨਾ ਕੂੜਾ ਚੁੱਕਣਾ, ਮਾਰਕੀਟ ਦੀਆਂ ਪਿਛਲੀਆਂ ਗਲੀਆਂ ਦੀ ਸਫ਼ਾਈ ਅਤੇ ਕੂੜਾ ਕੇਂਦਰਾਂ ਦੀ ਸਹੀ ਸੰਭਾਲ।',
          scope: 'ਰੋਜ਼ਾਨਾ ਸਫ਼ਾਈ ਵਿਵਸਥਾ',
        },
        {
          number: '05',
          title: 'ਮੁਹੱਲਾ ਪਾਰਕ, ਗ੍ਰੀਨ ਬੈਲਟ ਅਤੇ ਸਟ੍ਰੀਟ ਲਾਈਟਾਂ',
          summary:
            'ਸੈਰ ਕਰਨ ਵਾਲੇ ਟਰੈਕ, ਬੈਂਚ, ਬੱਚਿਆਂ ਦੇ ਖੇਡ ਖੇਤਰ ਅਤੇ ਸ਼ਾਮ ਦੀ ਸੁਰੱਖਿਆ ਲਈ ਚਾਲੂ LED ਸਟ੍ਰੀਟ ਲਾਈਟਾਂ।',
          scope: 'ਪਾਰਕ ਅਤੇ ਸ਼ਾਮ ਦੀ ਸੁਰੱਖਿਆ',
        },
        {
          number: '06',
          title: 'ਪਾਰਕਿੰਗ ਵਿਵਸਥਾ ਅਤੇ ਜਵਾਬਦੇਹ MCC ਸੇਵਾਵਾਂ',
          summary:
            'ਸੁਸਾਇਟੀਆਂ ਅਤੇ ਬਜ਼ਾਰਾਂ ਨੇੜੇ ਸੁਚਾਰੂ ਪਾਰਕਿੰਗ ਤਾਲਮੇਲ ਅਤੇ ਨਗਰ ਨਿਗਮ ਸ਼ਿਕਾਇਤਾਂ ਦੀ ਪਾਰਦਰਸ਼ੀ ਪੈਰਵੀ।',
          scope: 'ਨਿਵਾਸੀ ਸਹੂਲਤ ਅਤੇ ਜਵਾਬਦੇਹੀ',
        },
      ],
    },
    wardInfo: {
      kicker: 'ਆਪਣੇ ਵਾਰਡ ਨੂੰ ਜਾਣੋ',
      heading: 'ਦੋ ਸੈਕਟਰ, ਸਾਂਝੀਆਂ ਨਾਗਰਿਕ ਲੋੜਾਂ',
      subheading:
        'ਨਗਰ ਨਿਗਮ ਚੰਡੀਗੜ੍ਹ ਦਾ ਵਾਰਡ ਨੰ. 32 ਸੈਕਟਰ 44 ਅਤੇ ਸੈਕਟਰ 51 ਨੂੰ ਸ਼ਾਮਲ ਕਰਦਾ ਹੈ, ਜਿਨ੍ਹਾਂ ਦੀਆਂ ਆਪਣੀਆਂ ਰਿਹਾਇਸ਼ੀ ਅਤੇ ਨਾਗਰਿਕ ਲੋੜਾਂ ਹਨ।',
      localities: [
        {
          id: 'sector-44',
          name: 'ਸੈਕਟਰ 44, ਚੰਡੀਗੜ੍ਹ',
          subhead: 'ਰਿਹਾਇਸ਼ੀ ਘਰ, ਸਰਗਰਮ ਬਜ਼ਾਰ ਅਤੇ ਵਿੱਦਿਅਕ ਸੰਸਥਾਵਾਂ',
          overview:
            'ਸੈਕਟਰ 44 ਦੱਖਣੀ ਚੰਡੀਗੜ੍ਹ ਦਾ ਪ੍ਰਮੁੱਖ ਸੈਕਟਰ ਹੈ ਜਿੱਥੇ ਸੁਤੰਤਰ ਘਰ, ਸੁਸਾਇਟੀ ਫਲੈਟ, ਸਥਾਨਕ ਬਜ਼ਾਰ, ਸਕੂਲ ਅਤੇ ਪਾਰਕ ਸਥਿਤ ਹਨ।',
          rows: [
            {
              label: 'ਰਿਹਾਇਸ਼ੀ ਢਾਂਚਾ',
              value: 'ਸੁਤੰਤਰ ਕੋਠੀਆਂ, ਚੰਡੀਗੜ੍ਹ ਹਾਊਸਿੰਗ ਬੋਰਡ (CHB) ਮਕਾਨ ਅਤੇ ਬਹੁ-ਮੰਜ਼ਿਲਾ ਸੁਸਾਇਟੀ ਬਲਾਕ।',
            },
            {
              label: 'ਮੁੱਖ ਜਨਤਕ ਥਾਵਾਂ',
              value: 'ਸੈਕਟਰ 44 ਮੁੱਖ ਅਤੇ ਅੰਦਰੂਨੀ ਮਾਰਕੀਟਾਂ, ਗ੍ਰੀਨ ਬੈਲਟ, ਕਮਿਊਨਿਟੀ ਸੈਂਟਰ ਅਤੇ ਸਕੂਲ।',
            },
            {
              label: 'ਮੁੱਖ ਮਿਊਂਸਪਲ ਲੋੜਾਂ',
              value: 'ਅੰਦਰੂਨੀ ਸੜਕਾਂ ਦੀ ਰੀਕਾਰਪੇਟਿੰਗ, ਮਾਰਕੀਟ ਪਾਰਕਿੰਗ ਪ੍ਰਬੰਧ, ਪਾਰਕਾਂ ਦੀ ਸੰਭਾਲ ਅਤੇ ਡਰੇਨ ਸਫ਼ਾਈ।',
            },
            {
              label: 'ਨਗਰ ਨਿਗਮ ਅਧਿਕਾਰ ਖੇਤਰ',
              value: 'ਵਾਰਡ ਨੰ. 32 · ਨਗਰ ਨਿਗਮ ਚੰਡੀਗੜ੍ਹ (MCC)।',
            },
          ],
          ctaLabel: 'ਸੈਕਟਰ 44 ਦੀ ਸਮੱਸਿਆ ਦਰਜ ਕਰੋ',
        },
        {
          id: 'sector-51',
          name: 'ਸੈਕਟਰ 51, ਚੰਡੀਗੜ੍ਹ',
          subhead: 'ਕੋਆਪਰੇਟਿਵ ਹਾਊਸਿੰਗ ਸੁਸਾਇਟੀਆਂ ਅਤੇ ਸਾਂਝੀਆਂ ਸਹੂਲਤਾਂ',
          overview:
            'ਸੈਕਟਰ 51 ਮੁੱਖ ਤੌਰ ’ਤੇ ਚੰਡੀਗੜ੍ਹ ਹਾਊਸਿੰਗ ਬੋਰਡ ਅਤੇ ਕੋਆਪਰੇਟਿਵ ਗਰੁੱਪ ਹਾਊਸਿੰਗ ਸੁਸਾਇਟੀਆਂ ਲਈ ਜਾਣਿਆ ਜਾਂਦਾ ਹੈ, ਜਿੱਥੇ ਸਾਂਝੇ ਢਾਂਚੇ ਦੀ ਮਜ਼ਬੂਤੀ ਜ਼ਰੂਰੀ ਹੈ।',
          rows: [
            {
              label: 'ਰਿਹਾਇਸ਼ੀ ਢਾਂਚਾ',
              value: 'ਕੋਆਪਰੇਟਿਵ ਗਰੁੱਪ ਹਾਊਸਿੰਗ ਸੁਸਾਇਟੀਆਂ ਅਤੇ CHB ਫਲੈਟਾਂ ਦੇ ਪਰਿਵਾਰਕ ਕੰਪਲੈਕਸ।',
            },
            {
              label: 'ਮੁੱਖ ਜਨਤਕ ਥਾਵਾਂ',
              value: 'ਸੁਸਾਇਟੀ ਪਾਰਕ, ਸਥਾਨਕ ਬੂਥ ਮਾਰਕੀਟਾਂ, ਅੰਦਰੂਨੀ ਸੜਕਾਂ ਅਤੇ ਸਾਂਝੀਆਂ ਥਾਵਾਂ।',
            },
            {
              label: 'ਮੁੱਖ ਮਿਊਂਸਪਲ ਲੋੜਾਂ',
              value: 'ਉੱਪਰਲੀਆਂ ਮੰਜ਼ਿਲਾਂ ਲਈ ਪਾਣੀ ਦਾ ਪ੍ਰੈਸ਼ਰ, ਸੁਚਾਰੂ ਪਾਰਕਿੰਗ, LED ਸਟ੍ਰੀਟ ਲਾਈਟਾਂ ਅਤੇ ਸਮੇਂ ਸਿਰ ਕੂੜਾ ਚੁੱਕਣਾ।',
            },
            {
              label: 'ਨਗਰ ਨਿਗਮ ਅਧਿਕਾਰ ਖੇਤਰ',
              value: 'ਵਾਰਡ ਨੰ. 32 · ਨਗਰ ਨਿਗਮ ਚੰਡੀਗੜ੍ਹ (MCC)।',
            },
          ],
          ctaLabel: 'ਸੈਕਟਰ 51 ਦੀ ਸਮੱਸਿਆ ਦਰਜ ਕਰੋ',
        },
      ],
    },
    concern: {
      kicker: 'ਨਿਵਾਸੀ ਆਵਾਜ਼',
      heading: 'ਵਾਰਡ ਨੰ. 32 ਲਈ ਆਪਣੀ ਸਮੱਸਿਆ ਸਾਂਝੀ ਕਰੋ',
      description:
        'ਸੈਕਟਰ 44 ਅਤੇ ਸੈਕਟਰ 51 ਦੇ ਨਿਵਾਸੀ ਨਾਗਰਿਕ ਸਮੱਸਿਆਵਾਂ, ਸੁਝਾਅ ਜਾਂ ਸੇਵਾ ਕਮੀਆਂ ਸਿੱਧੇ ਇਸ ਫਾਰਮ ਰਾਹੀਂ ਦਰਜ ਕਰਵਾ ਸਕਦੇ ਹਨ।',
      instructionsTitle: 'ਤੁਹਾਡੀ ਸ਼ਿਕਾਇਤ ਕਿਵੇਂ ਦਰਜ ਹੁੰਦੀ ਹੈ',
      instructions: [
        'ਸਹੀ ਟਿਕਾਣਾ (ਸੈਕਟਰ, ਬਲਾਕ, ਸੁਸਾਇਟੀ ਜਾਂ ਨੇੜਲੀ ਪਛਾਣ) ਅਤੇ ਸਮੱਸਿਆ ਸਪਸ਼ਟ ਰੂਪ ਵਿੱਚ ਲਿਖੋ।',
        'ਹਰ ਸਹੀ ਦਰਜ ਕੀਤੀ ਸਮੱਸਿਆ ਲਈ ਤੁਰੰਤ ਇੱਕ ਰੈਫਰੈਂਸ ਨੰਬਰ ਜਾਰੀ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।',
        'ਵਾਰਡ ਨੰ. 32 ਨਿਵਾਸੀ ਡੈਸਕ ਵੱਲੋਂ ਤੁਹਾਡੀ ਸਮੱਸਿਆ ਦੀ ਸਮੀਖਿਆ ਅਤੇ ਪੈਰਵੀ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।',
      ],
      privacyNote:
        'ਗੋਪਨੀਯਤਾ ਭਰੋਸਾ: ਸਿਰਫ਼ ਤੁਹਾਡੀ ਨਾਗਰਿਕ ਸਮੱਸਿਆ ’ਤੇ ਸੰਪਰਕ ਕਰਨ ਲਈ ਜ਼ਰੂਰੀ ਵੇਰਵੇ ਹੀ ਲਏ ਜਾਂਦੇ ਹਨ। ਤੁਹਾਡਾ ਫ਼ੋਨ ਨੰਬਰ ਜਾਂ ਈਮੇਲ ਕਿਸੇ ਵਪਾਰਕ ਉਦੇਸ਼ ਲਈ ਸਾਂਝਾ ਨਹੀਂ ਕੀਤਾ ਜਾਂਦਾ।',
      form: {
        title: 'ਵਾਰਡ ਨੰ. 32 ਨਾਗਰਿਕ ਸਮੱਸਿਆ ਫਾਰਮ',
        nameLabel: 'ਤੁਹਾਡਾ ਪੂਰਾ ਨਾਮ',
        namePlaceholder: 'ਆਪਣਾ ਪੂਰਾ ਨਾਮ ਲਿਖੋ',
        contactLabel: 'ਮੋਬਾਈਲ ਨੰਬਰ ਜਾਂ ਈਮੇਲ ਪਤਾ',
        contactPlaceholder: 'ਜਿਵੇਂ: 9876543210 ਜਾਂ name@example.com',
        localityLabel: 'ਵਾਰਡ ਨੰ. 32 ਵਿੱਚ ਇਲਾਕਾ',
        localityOptions: [
          { value: 'sector-44', label: 'ਸੈਕਟਰ 44, ਚੰਡੀਗੜ੍ਹ' },
          { value: 'sector-51', label: 'ਸੈਕਟਰ 51, ਚੰਡੀਗੜ੍ਹ' },
          { value: 'ward-32-general', label: 'ਦੋਵੇਂ ਸੈਕਟਰ / ਵਾਰਡ ਨੰ. 32 ਆਮ' },
        ],
        categoryLabel: 'ਨਾਗਰਿਕ ਸਮੱਸਿਆ ਦੀ ਸ਼੍ਰੇਣੀ',
        categoryOptions: [
          { value: 'roads', label: 'ਅੰਦਰੂਨੀ ਸੜਕਾਂ ਅਤੇ ਫੁੱਟਪਾਥ' },
          { value: 'water', label: 'ਪੀਣ ਵਾਲਾ ਪਾਣੀ ਅਤੇ ਪ੍ਰੈਸ਼ਰ' },
          { value: 'drainage', label: 'ਬਰਸਾਤੀ ਪਾਣੀ ਅਤੇ ਡਰੇਨੇਜ' },
          { value: 'sanitation', label: 'ਸਫ਼ਾਈ ਅਤੇ ਕੂੜਾ ਚੁੱਕਣਾ' },
          { value: 'parks-lights', label: 'ਪਾਰਕ, ਗ੍ਰੀਨ ਬੈਲਟ ਅਤੇ ਸਟ੍ਰੀਟ ਲਾਈਟਾਂ' },
          { value: 'parking', label: 'ਪਾਰਕਿੰਗ ਅਤੇ ਸਥਾਨਕ ਟਰੈਫਿਕ' },
          { value: 'other', label: 'ਹੋਰ ਵਾਰਡ ਸਮੱਸਿਆ ਜਾਂ ਸੁਝਾਅ' },
        ],
        messageLabel: 'ਸਮੱਸਿਆ ਦਾ ਵੇਰਵਾ ਅਤੇ ਨੇੜਲਾ ਟਿਕਾਣਾ',
        messagePlaceholder: 'ਕਿਰਪਾ ਕਰਕੇ ਸੈਕਟਰ, ਬਲਾਕ/ਸੁਸਾਇਟੀ ਅਤੇ ਸਮੱਸਿਆ ਦਾ ਵੇਰਵਾ ਲਿਖੋ...',
        consentLabel:
          'ਮੈਂ ਸਹਿਮਤ ਹਾਂ ਕਿ ਮੇਰੀ ਸੰਪਰਕ ਜਾਣਕਾਰੀ ਸਿਰਫ਼ ਇਸ ਨਾਗਰਿਕ ਸਮੱਸਿਆ ਬਾਰੇ ਜਵਾਬ ਦੇਣ ਲਈ ਵਾਰਡ ਨੰ. 32 ਡੈਸਕ ਵੱਲੋਂ ਵਰਤੀ ਜਾ ਸਕਦੀ ਹੈ।',
        submitLabel: 'ਸਮੱਸਿਆ ਦਰਜ ਕਰੋ',
        submittingLabel: 'ਦਰਜ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...',
        resetLabel: 'ਹੋਰ ਸਮੱਸਿਆ ਦਰਜ ਕਰੋ',
        successTitle: 'ਤੁਹਾਡੀ ਸਮੱਸਿਆ ਸਫਲਤਾਪੂਰਵਕ ਦਰਜ ਹੋ ਗਈ ਹੈ',
        successBody:
          'ਆਪਣੇ ਇਲਾਕੇ ਦੀ ਸਮੱਸਿਆ ਸਾਂਝੀ ਕਰਨ ਲਈ ਧੰਨਵਾਦ। ਤੁਹਾਡੀ ਸਮੱਸਿਆ ਸਮੀਖਿਆ ਅਤੇ ਅਗਲੀ ਕਾਰਵਾਈ ਲਈ ਦਰਜ ਕਰ ਲਈ ਗਈ ਹੈ।',
        referenceLabel: 'ਰੈਫਰੈਂਸ ਨੰਬਰ',
        errors: {
          nameRequired: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਨਾਮ ਦਰਜ ਕਰੋ (ਘੱਟੋ-ਘੱਟ 2 ਅੱਖਰ)।',
          contactRequired: 'ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਮੋਬਾਈਲ ਨੰਬਰ ਜਾਂ ਈਮੇਲ ਪਤਾ ਦਰਜ ਕਰੋ।',
          contactInvalid: 'ਸਹੀ 10-ਅੰਕਾਂ ਦਾ ਭਾਰਤੀ ਮੋਬਾਈਲ ਨੰਬਰ ਜਾਂ ਈਮੇਲ ਪਤਾ ਲਿਖੋ।',
          messageRequired: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੀ ਸਮੱਸਿਆ ਦਾ ਵੇਰਵਾ ਲਿਖੋ।',
          messageShort: 'ਕਿਰਪਾ ਕਰਕੇ ਘੱਟੋ-ਘੱਟ 15 ਅੱਖਰ ਲਿਖੋ ਤਾਂ ਜੋ ਟਿਕਾਣਾ ਅਤੇ ਸਮੱਸਿਆ ਸਪਸ਼ਟ ਹੋ ਸਕੇ।',
          consentRequired: 'ਜਮ੍ਹਾਂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਕਿਰਪਾ ਕਰਕੇ ਗੋਪਨੀਯਤਾ ਸਹਿਮਤੀ ਬਾਕਸ ਚੁਣੋ।',
          genericError: 'ਇਸ ਵੇਲੇ ਜਮ੍ਹਾਂ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਵੇਰਵੇ ਜਾਂਚ ਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
        },
      },
    },
    updates: {
      kicker: 'ਵਾਰਡ ਤੋਂ ਤਾਜ਼ਾ',
      heading: 'ਜਨਤਕ ਅੱਪਡੇਟ ਅਤੇ ਨਾਗਰਿਕ ਬੁਲੇਟਿਨ',
      subheading:
        'ਵਾਰਡ ਨੰ. 32 ਦੇ ਨਿਵਾਸੀਆਂ ਲਈ ਪ੍ਰਮਾਣਿਤ ਜਨਤਕ ਨੋਟਿਸ, ਵੋਟਰ ਸਲਾਹਾਂ ਅਤੇ ਵਾਰਡ ਡੈਸਕ ਸੂਚਨਾਵਾਂ।',
      filters: [
        { key: 'all', label: 'ਸਾਰੇ ਅੱਪਡੇਟ' },
        { key: 'civic', label: 'ਨਾਗਰਿਕ ਨੋਟਿਸ' },
        { key: 'voter', label: 'ਵੋਟਰ ਸਲਾਹ' },
        { key: 'outreach', label: 'ਵਾਰਡ ਸੰਪਰਕ' },
      ],
      readFullLabel: 'ਪੂਰਾ ਨੋਟਿਸ ਪੜ੍ਹੋ',
      closeLabel: 'ਨੋਟਿਸ ਬੰਦ ਕਰੋ',
      editionLabel: 'ਵਾਰਡ ਨੰ. 32 ਜਨਤਕ ਬੁਲੇਟਿਨ',
      noPhotoLabel: 'ਲਿਖਤੀ ਨੋਟਿਸ — ਕੋਈ ਫੋਟੋ ਨੱਥੀ ਨਹੀਂ',
      items: [
        {
          id: 'resident-concern-desk',
          imageKey: 'resident-concern-desk',
          category: 'outreach',
          categoryLabel: 'ਵਾਰਡ ਸੰਪਰਕ',
          date: 'ਵਾਰਡ ਡੈਸਕ ਨੋਟਿਸ',
          headline: 'ਸੈਕਟਰ 44 ਅਤੇ 51 ਲਈ ਆਨਲਾਈਨ ਅਤੇ ਸਿੱਧਾ ਨਿਵਾਸੀ ਸਮੱਸਿਆ ਡੈਸਕ ਸ਼ੁਰੂ',
          summary:
            'ਵਾਰਡ ਨੰ. 32 ਦੇ ਨਿਵਾਸੀ ਸੜਕਾਂ, ਪਾਣੀ, ਡਰੇਨੇਜ, ਸਫ਼ਾਈ ਅਤੇ ਸਟ੍ਰੀਟ ਲਾਈਟਾਂ ਦੀਆਂ ਸਮੱਸਿਆਵਾਂ ਪੰਜਾਬੀ, ਹਿੰਦੀ ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਸਿੱਧੇ ਇਸ ਪੋਰਟਲ ਰਾਹੀਂ ਦਰਜ ਕਰਵਾ ਸਕਦੇ ਹਨ।',
          body: [
            'ਸੈਕਟਰ 44 ਅਤੇ ਸੈਕਟਰ 51 ਦੇ ਪਰਿਵਾਰਾਂ, ਬਜ਼ੁਰਗਾਂ ਅਤੇ ਦੁਕਾਨਦਾਰਾਂ ਲਈ ਸੰਪਰਕ ਆਸਾਨ ਬਣਾਉਣ ਵਾਸਤੇ ਵਾਰਡ ਨੰ. 32 ਨਿਵਾਸੀ ਡੈਸਕ ਆਨਲਾਈਨ ਅਤੇ ਨਿਰਧਾਰਤ ਸਮੇਂ ਦੌਰਾਨ ਸ਼ਿਕਾਇਤਾਂ ਪ੍ਰਾਪਤ ਕਰਦਾ ਹੈ।',
            'ਆਪਣੀ ਸਮੱਸਿਆ ਸਾਂਝੀ ਕਰੋ ਫਾਰਮ ਰਾਹੀਂ ਹਰ ਦਰਜ ਸਮੱਸਿਆ ਲਈ ਤੁਰੰਤ ਰੈਫਰੈਂਸ ਨੰਬਰ ਜਾਰੀ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।',
            'ਨਿਵਾਸੀਆਂ ਨੂੰ ਬੇਨਤੀ ਹੈ ਕਿ ਸਮੱਸਿਆ ਦਰਜ ਕਰਦਿਆਂ ਸੈਕਟਰ, ਬਲਾਕ/ਸੁਸਾਇਟੀ ਅਤੇ ਨੇੜਲੀ ਪਛਾਣ ਜ਼ਰੂਰ ਲਿਖਣ।',
          ],
          sourceNote: 'ਵਾਰਡ ਨੰ. 32 ਉਮੀਦਵਾਰ ਜਾਣਕਾਰੀ ਡੈਸਕ ਵੱਲੋਂ ਜਾਰੀ।',
        },
        {
          id: 'electoral-roll-advisory',
          imageKey: 'electoral-roll-advisory',
          category: 'voter',
          categoryLabel: 'ਵੋਟਰ ਸਲਾਹ',
          date: 'ਜਨਤਕ ਜਾਣਕਾਰੀ',
          headline: 'ਅਧਿਕਾਰਤ ਚੋਣ ਪੋਰਟਲਾਂ ’ਤੇ ਆਪਣਾ ਨਾਮ ਅਤੇ ਪੋਲਿੰਗ ਬੂਥ ਵੇਰਵੇ ਜਾਂਚੋ',
          summary:
            'ਸੈਕਟਰ 44 ਅਤੇ ਸੈਕਟਰ 51 ਦੇ ਯੋਗ ਵੋਟਰਾਂ ਨੂੰ ਬੇਨਤੀ ਹੈ ਕਿ ਉਹ ਰਾਜ ਚੋਣ ਕਮਿਸ਼ਨ, ਚੰਡੀਗੜ੍ਹ ਅਤੇ ECI ਪੋਰਟਲ ’ਤੇ ਆਪਣੀ ਵੋਟਰ ਸੂਚੀ ਦੀ ਪੁਸ਼ਟੀ ਕਰਨ।',
          body: [
            'ਚੋਣ ਵਾਲੇ ਦਿਨ ਕਿਸੇ ਵੀ ਮੁਸ਼ਕਲ ਤੋਂ ਬਚਣ ਲਈ ਪਹਿਲਾਂ ਤੋਂ ਵੋਟਰ ਸੂਚੀ ਵਿੱਚ ਆਪਣਾ ਨਾਮ ਜਾਂਚਣਾ ਜ਼ਰੂਰੀ ਹੈ।',
            'ਭਾਰਤੀ ਚੋਣ ਕਮਿਸ਼ਨ ਦੇ ਵੋਟਰ ਸੇਵਾ ਪੋਰਟਲ (voters.eci.gov.in) ਜਾਂ ਰਾਜ ਚੋਣ ਕਮਿਸ਼ਨ, ਚੰਡੀਗੜ੍ਹ (sec.chd.gov.in) ’ਤੇ ਜਾ ਕੇ ਆਪਣਾ ਨਾਮ, EPIC ਵੇਰਵੇ ਅਤੇ ਪੋਲਿੰਗ ਬੂਥ ਵੇਖਿਆ ਜਾ ਸਕਦਾ ਹੈ।',
            'ਅਧਿਕਾਰਤ ਸਹਾਇਤਾ ਲਈ ਰਾਸ਼ਟਰੀ ਵੋਟਰ ਹੈਲਪਲਾਈਨ 1950 ’ਤੇ ਵੀ ਸੰਪਰਕ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।',
          ],
          sourceNote: 'ਅਧਿਕਾਰਤ SEC ਚੰਡੀਗੜ੍ਹ ਅਤੇ ECI ਸਰੋਤਾਂ ’ਤੇ ਆਧਾਰਤ ਜਨਤਕ ਸਲਾਹ।',
        },
        {
          id: 'monsoon-drainage-checklist',
          imageKey: 'monsoon-drainage-checklist',
          category: 'civic',
          categoryLabel: 'ਨਾਗਰਿਕ ਨੋਟਿਸ',
          date: 'ਨਾਗਰਿਕ ਸਲਾਹ',
          headline: 'ਸੈਕਟਰ 44 ਅਤੇ 51 ਵਿੱਚ ਰੋਡ ਗਲੀਆਂ, ਸਟ੍ਰੀਟ ਲਾਈਟਾਂ ਅਤੇ ਪਾਰਕਾਂ ਦੀਆਂ ਲੋੜਾਂ ਦੀ ਸੂਚੀ',
          summary:
            'ਅੰਦਰੂਨੀ ਗਲੀਆਂ, ਸੁਸਾਇਟੀ ਸੜਕਾਂ ਅਤੇ ਪਾਰਕਾਂ ਵਿੱਚ ਮੁਰੰਮਤ ਵਾਲੀਆਂ ਥਾਵਾਂ ਦੀ ਨਿਵਾਸੀ-ਆਧਾਰਤ ਸੂਚੀ ਤਿਆਰ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ।',
          body: [
            'ਅੰਦਰੂਨੀ ਸੜਕਾਂ, ਚਾਲੂ LED ਸਟ੍ਰੀਟ ਲਾਈਟਾਂ ਅਤੇ ਸਾਫ਼ ਬਰਸਾਤੀ ਗਲੀਆਂ ਲਈ ਗਲੀ-ਪੱਧਰ ਦੀ ਸਹੀ ਪਛਾਣ ਜ਼ਰੂਰੀ ਹੈ।',
            'ਬੰਦ ਰੋਡ ਗਲੀ, ਖ਼ਰਾਬ ਸਟ੍ਰੀਟ ਲਾਈਟ ਜਾਂ ਟੁੱਟੇ ਪਾਰਕ ਬੈਂਚ ਬਾਰੇ ਵੇਰਵੇ ਹੇਠਾਂ ਦਿੱਤੇ ਸਮੱਸਿਆ ਫਾਰਮ ਰਾਹੀਂ ਦਰਜ ਕੀਤੇ ਜਾ ਸਕਦੇ ਹਨ।',
            'ਤੁਰੰਤ ਐਮਰਜੈਂਸੀ (ਜਿਵੇਂ ਵੱਡੀ ਪਾਣੀ ਲਾਈਨ ਟੁੱਟਣਾ ਜਾਂ ਬਿਜਲੀ ਖ਼ਤਰਾ) ਲਈ ਨਗਰ ਨਿਗਮ ਚੰਡੀਗੜ੍ਹ ਦੀ ਅਧਿਕਾਰਤ ਹੈਲਪਲਾਈਨ ’ਤੇ ਵੀ ਸੂਚਿਤ ਕਰੋ।',
          ],
          sourceNote: 'ਵਾਰਡ ਨੰ. 32 ਨਾਗਰਿਕ ਜਾਣਕਾਰੀ ਬੁਲੇਟਿਨ।',
        },
      ],
    },
    gallery: {
      kicker: 'ਤਸਵੀਰਾਂ ਵਿੱਚ',
      heading: 'ਵਾਰਡ ਨੰ. 32 ਦੀਆਂ ਦਸਤਾਵੇਜ਼ੀ ਤਸਵੀਰਾਂ',
      subheading:
        'ਸੈਕਟਰ 44 ਅਤੇ ਸੈਕਟਰ 51 ਵਿੱਚ ਭਾਈਚਾਰਕ ਮੁਲਾਕਾਤਾਂ ਅਤੇ ਜਨਤਕ ਸਰਗਰਮੀਆਂ ਦੀਆਂ ਅਸਲੀ ਤਸਵੀਰਾਂ।',
      emptyTitle: 'ਅਸਲੀ ਤਸਵੀਰਾਂ ਪ੍ਰਮਾਣਿਕਤਾ ਅਤੇ ਅੱਪਲੋਡ ਲਈ ਬਕਾਇਆ ਹਨ',
      emptyBody:
        'ਤੱਥਾਂ ਦੀ ਸੱਚਾਈ ਬਣਾਈ ਰੱਖਣ ਲਈ ਇਸ ਗੈਲਰੀ ਵਿੱਚ ਸਿਰਫ਼ ਵਾਰਡ ਨੰ. 32 ਦੀਆਂ ਪ੍ਰਮਾਣਿਤ ਅਸਲੀ ਤਸਵੀਰਾਂ ਹੀ ਦਿਖਾਈਆਂ ਜਾਂਦੀਆਂ ਹਨ। ਇਸ ਪੋਰਟਲ ’ਤੇ ਕੋਈ ਨਕਲੀ ਜਾਂ AI-ਬਣਾਈਆਂ ਰਾਜਨੀਤਿਕ ਤਸਵੀਰਾਂ ਨਹੀਂ ਵਰਤੀਆਂ ਜਾਂਦੀਆਂ।',
      closeLightbox: 'ਫੋਟੋ ਵਿਊਅਰ ਬੰਦ ਕਰੋ',
      previousPhoto: 'ਪਿਛਲੀ ਤਸਵੀਰ',
      nextPhoto: 'ਅਗਲੀ ਤਸਵੀਰ',
    },
    voting: {
      kicker: 'ਵੋਟਿੰਗ ਜਾਣਕਾਰੀ',
      heading: 'ਅਧਿਕਾਰਤ ਚੋਣ ਸਰੋਤ ਅਤੇ ਵੋਟਰ ਮਾਰਗਦਰਸ਼ਨ',
      subheading:
        'ਵਾਰਡ ਨੰ. 32 ਦੇ ਨਿਵਾਸੀਆਂ ਲਈ ਸਰਕਾਰੀ ਚੋਣ ਅਥਾਰਟੀਆਂ ਦੇ ਭਰੋਸੇਯੋਗ ਲਿੰਕ ਅਤੇ ਵੋਟਿੰਗ ਤਿਆਰੀ ਜਾਣਕਾਰੀ।',
      officialBannerTitle: 'ਮਹੱਤਵਪੂਰਨ ਸਪਸ਼ਟੀਕਰਨ: ਸਰਕਾਰੀ ਅਥਾਰਟੀ ਬਨਾਮ ਉਮੀਦਵਾਰ ਜਾਣਕਾਰੀ',
      officialBannerNote:
        'ਚੋਣ ਤਾਰੀਖਾਂ, ਵੋਟਰ ਸੂਚੀਆਂ ਅਤੇ ਪੋਲਿੰਗ ਬੂਥਾਂ ਦੀ ਵੰਡ ਸਿਰਫ਼ ਰਾਜ ਚੋਣ ਕਮਿਸ਼ਨ, ਚੰਡੀਗੜ੍ਹ ਅਤੇ ਭਾਰਤੀ ਚੋਣ ਕਮਿਸ਼ਨ ਵੱਲੋਂ ਨਿਰਧਾਰਤ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਧਿਕਾਰਤ ਤਾਰੀਖਾਂ ਅਤੇ ਬੂਥ ਵੇਰਵਿਆਂ ਦੀ ਪੁਸ਼ਟੀ ਹਮੇਸ਼ਾ ਹੇਠਾਂ ਦਿੱਤੇ ਸਰਕਾਰੀ ਪੋਰਟਲਾਂ ’ਤੇ ਕਰੋ।',
      officialResourcesTitle: 'ਅਧਿਕਾਰਤ ਸਰਕਾਰੀ ਅਤੇ ਚੋਣ ਪੋਰਟਲ',
      officialResources: [
        {
          authority: 'ਸੰਵਿਧਾਨਕ ਅਥਾਰਟੀ',
          title: 'ਰਾਜ ਚੋਣ ਕਮਿਸ਼ਨ, ਚੰਡੀਗੜ੍ਹ',
          description:
            'ਨਗਰ ਨਿਗਮ ਚੰਡੀਗੜ੍ਹ ਦੇ ਵਾਰਡ ਨਕਸ਼ੇ, ਮਿਊਂਸਪਲ ਚੋਣ ਨੋਟੀਫਿਕੇਸ਼ਨ, ਵੋਟਰ ਸੂਚੀਆਂ ਅਤੇ ਪੋਲਿੰਗ ਸੂਚਨਾਵਾਂ ਲਈ ਅਧਿਕਾਰਤ ਪੋਰਟਲ।',
          url: 'https://sec.chd.gov.in/',
          urlLabel: 'sec.chd.gov.in ’ਤੇ ਜਾਓ',
        },
        {
          authority: 'ਭਾਰਤੀ ਚੋਣ ਕਮਿਸ਼ਨ',
          title: 'ਵੋਟਰ ਸੇਵਾ ਪੋਰਟਲ (ECI)',
          description:
            'ਵੋਟਰ ਸੂਚੀ ਵਿੱਚ ਆਪਣਾ ਨਾਮ ਲੱਭੋ, ਨਵੀਂ ਵੋਟ ਲਈ ਅਰਜ਼ੀ (ਫਾਰਮ 6), ਪਤਾ ਸੋਧ (ਫਾਰਮ 8) ਅਤੇ e-EPIC ਡਾਊਨਲੋਡ ਕਰੋ।',
          url: 'https://voters.eci.gov.in/',
          urlLabel: 'voters.eci.gov.in ’ਤੇ ਜਾਓ',
        },
        {
          authority: 'ਨਗਰ ਨਿਗਮ',
          title: 'ਨਗਰ ਨਿਗਮ ਚੰਡੀਗੜ੍ਹ (MCC)',
          description:
            'ਚੰਡੀਗੜ੍ਹ ਨਗਰ ਨਿਗਮ ਵਾਰਡ ਪ੍ਰਸ਼ਾਸਨ, ਪਾਣੀ ਸਪਲਾਈ, ਸਫ਼ਾਈ ਅਤੇ ਨਾਗਰਿਕ ਸ਼ਿਕਾਇਤਾਂ ਲਈ ਅਧਿਕਾਰਤ ਪੋਰਟਲ।',
          url: 'https://mcchandigarh.gov.in/',
          urlLabel: 'mcchandigarh.gov.in ’ਤੇ ਜਾਓ',
        },
      ],
      guidanceTitle: 'ਵੋਟਰ ਤਿਆਰੀ ਚੈੱਕਲਿਸਟ',
      guidanceBadge: 'ਉਮੀਦਵਾਰ ਵੱਲੋਂ ਜਨਤਕ ਮਾਰਗਦਰਸ਼ਨ',
      guidanceIntro:
        'ਸੈਕਟਰ 44 ਅਤੇ ਸੈਕਟਰ 51 ਦੇ ਨਿਵਾਸੀਆਂ ਲਈ ਵੋਟ ਪਾਉਣ ਦੀ ਤਿਆਰੀ ਵਾਸਤੇ ਜ਼ਰੂਰੀ ਕਦਮ।',
      checklist: [
        {
          title: 'ਵਾਰਡ ਨੰ. 32 ਦੀ ਵੋਟਰ ਸੂਚੀ ਵਿੱਚ ਆਪਣਾ ਨਾਮ ਜਾਂਚੋ',
          detail:
            'ਭਾਵੇਂ ਤੁਹਾਡੇ ਕੋਲ ਵੋਟਰ ਕਾਰਡ (EPIC) ਹੈ, ਪੋਲਿੰਗ ਤੋਂ ਪਹਿਲਾਂ ਆਨਲਾਈਨ ਪੁਸ਼ਟੀ ਕਰੋ ਕਿ ਤੁਹਾਡਾ ਨਾਮ ਵਾਰਡ ਨੰ. 32 ਦੀ ਸਰਗਰਮ ਸੂਚੀ ਵਿੱਚ ਦਰਜ ਹੈ।',
        },
        {
          title: 'ਪ੍ਰਮਾਣਿਤ ਫੋਟੋ ਪਛਾਣ ਪੱਤਰ ਨਾਲ ਰੱਖੋ',
          detail:
            'ਆਪਣਾ ਵੋਟਰ ਕਾਰਡ (EPIC) ਜਾਂ ਚੋਣ ਕਮਿਸ਼ਨ ਵੱਲੋਂ ਮਨਜ਼ੂਰਸ਼ੁਦਾ ਵਿਕਲਪਕ ਫੋਟੋ ਪਛਾਣ ਪੱਤਰ (ਜਿਵੇਂ ਆਧਾਰ ਕਾਰਡ, ਪਾਸਪੋਰਟ ਜਾਂ ਡਰਾਈਵਿੰਗ ਲਾਇਸੈਂਸ) ਨਾਲ ਲੈ ਕੇ ਜਾਓ।',
        },
        {
          title: 'ਆਪਣਾ ਪੋਲਿੰਗ ਸਟੇਸ਼ਨ ਅਤੇ ਭਾਗ ਨੰਬਰ ਵੇਖੋ',
          detail:
            'ਵੋਟਰ ਸਲਿੱਪ ਜਾਂ ਅਧਿਕਾਰਤ SEC/ECI ਪੋਰਟਲ ਰਾਹੀਂ ਸੈਕਟਰ 44 ਜਾਂ 51 ਵਿੱਚ ਆਪਣੇ ਸਹੀ ਪੋਲਿੰਗ ਬੂਥ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।',
        },
        {
          title: 'ਬਜ਼ੁਰਗਾਂ ਅਤੇ ਦਿਵਿਆਂਗ ਵੋਟਰਾਂ ਲਈ ਸਹੂਲਤਾਂ',
          detail:
            'ਚੋਣ ਕਮਿਸ਼ਨ ਦੇ ਨਿਯਮਾਂ ਅਨੁਸਾਰ ਪੋਲਿੰਗ ਸਟੇਸ਼ਨਾਂ ’ਤੇ ਰੈਂਪ, ਵ੍ਹੀਲਚੇਅਰ ਅਤੇ ਤਰਜੀਹੀ ਕਤਾਰ ਦੀ ਸਹੂਲਤ ਉਪਲਬਧ ਹੁੰਦੀ ਹੈ।',
        },
      ],
      helplineTitle: 'ਰਾਸ਼ਟਰੀ ਵੋਟਰ ਹੈਲਪਲਾਈਨ (ਅਧਿਕਾਰਤ ECI)',
      helplineNumber: '1950',
      helplineNote:
        'ਵੋਟਰ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਅਤੇ ਵੋਟਰ ਸੂਚੀ ਸੰਬੰਧੀ ਸਵਾਲਾਂ ਲਈ ਭਾਰਤੀ ਚੋਣ ਕਮਿਸ਼ਨ ਦੀ ਟੋਲ-ਫ੍ਰੀ ਹੈਲਪਲਾਈਨ।',
    },
    faq: {
      kicker: 'ਅਕਸਰ ਪੁੱਛੇ ਜਾਣ ਵਾਲੇ ਸਵਾਲ',
      heading: 'ਵਾਰਡ ਨੰ. 32 ਅਤੇ ਇਸ ਪੋਰਟਲ ਬਾਰੇ ਆਮ ਸਵਾਲ',
      subheading:
        'ਵਾਰਡ ਖੇਤਰ, ਸਮੱਸਿਆ ਦਰਜ ਕਰਨ, ਭਾਸ਼ਾ ਚੋਣ ਅਤੇ ਅਧਿਕਾਰਤ ਵੋਟਰ ਜਾਂਚ ਬਾਰੇ ਸਿੱਧੇ ਜਵਾਬ।',
      items: [
        {
          id: 'faq-sectors',
          question: 'ਚੰਡੀਗੜ੍ਹ ਦੇ ਕਿਹੜੇ ਇਲਾਕੇ ਵਾਰਡ ਨੰ. 32 ਵਿੱਚ ਆਉਂਦੇ ਹਨ?',
          answer:
            'ਨਗਰ ਨਿਗਮ ਚੰਡੀਗੜ੍ਹ ਦਾ ਵਾਰਡ ਨੰ. 32 ਮੁੱਖ ਤੌਰ ’ਤੇ ਸੈਕਟਰ 44 ਅਤੇ ਸੈਕਟਰ 51 ਨੂੰ ਸ਼ਾਮਲ ਕਰਦਾ ਹੈ, ਜਿਸ ਵਿੱਚ ਰਿਹਾਇਸ਼ੀ ਘਰ, ਕੋਆਪਰੇਟਿਵ ਸੁਸਾਇਟੀਆਂ, CHB ਕੰਪਲੈਕਸ, ਬਜ਼ਾਰ ਅਤੇ ਪਾਰਕ ਸ਼ਾਮਲ ਹਨ। ਸਹੀ ਵਾਰਡ ਹੱਦਾਂ ਦੀ ਪੁਸ਼ਟੀ ਰਾਜ ਚੋਣ ਕਮਿਸ਼ਨ, ਚੰਡੀਗੜ੍ਹ ਦੀ ਵੈੱਬਸਾਈਟ ’ਤੇ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ।',
        },
        {
          id: 'faq-submit-concern',
          question: 'ਸੈਕਟਰ 44 ਜਾਂ ਸੈਕਟਰ 51 ਦੀ ਨਾਗਰਿਕ ਸਮੱਸਿਆ ਕਿਵੇਂ ਦਰਜ ਕਰੀਏ?',
          answer:
            'ਇਸ ਪੰਨੇ ’ਤੇ "ਆਪਣੀ ਸਮੱਸਿਆ ਸਾਂਝੀ ਕਰੋ" ਫਾਰਮ ਦੀ ਵਰਤੋਂ ਕਰੋ। ਆਪਣਾ ਇਲਾਕਾ ਅਤੇ ਸ਼੍ਰੇਣੀ ਚੁਣੋ ਅਤੇ ਸਹੀ ਟਿਕਾਣੇ ਸਮੇਤ ਵੇਰਵਾ ਲਿਖੋ। ਜਮ੍ਹਾਂ ਕਰਨ ’ਤੇ ਤੁਰੰਤ ਰੈਫਰੈਂਸ ਨੰਬਰ ਮਿਲਦਾ ਹੈ।',
        },
        {
          id: 'faq-privacy',
          question: 'ਸਮੱਸਿਆ ਦਰਜ ਕਰਨ ’ਤੇ ਮੇਰੀ ਨਿੱਜੀ ਸੰਪਰਕ ਜਾਣਕਾਰੀ ਕਿਵੇਂ ਵਰਤੀ ਜਾਂਦੀ ਹੈ?',
          answer:
            'ਸਿਰਫ਼ ਤੁਹਾਡਾ ਨਾਮ, ਫ਼ੋਨ ਜਾਂ ਈਮੇਲ, ਇਲਾਕਾ ਅਤੇ ਸਮੱਸਿਆ ਦਾ ਵੇਰਵਾ ਹੀ ਲਿਆ ਜਾਂਦਾ ਹੈ। ਇਹ ਜਾਣਕਾਰੀ ਕੇਵਲ ਤੁਹਾਡੀ ਨਾਗਰਿਕ ਸਮੱਸਿਆ ਦੇ ਹੱਲ ਅਤੇ ਜਵਾਬ ਲਈ ਵਰਤੀ ਜਾਂਦੀ ਹੈ।',
        },
        {
          id: 'faq-official-dates',
          question: 'ਅਧਿਕਾਰਤ ਚੋਣ ਤਾਰੀਖਾਂ ਅਤੇ ਮੇਰਾ ਪੋਲਿੰਗ ਬੂਥ ਕਿੱਥੇ ਵੇਖਾਂ?',
          answer:
            'ਸਾਰੀਆਂ ਅਧਿਕਾਰਤ ਚੋਣ ਤਾਰੀਖਾਂ, ਵੋਟਰ ਸੂਚੀਆਂ ਅਤੇ ਪੋਲਿੰਗ ਬੂਥ ਰਾਜ ਚੋਣ ਕਮਿਸ਼ਨ, ਚੰਡੀਗੜ੍ਹ (sec.chd.gov.in) ਅਤੇ ਭਾਰਤੀ ਚੋਣ ਕਮਿਸ਼ਨ (voters.eci.gov.in) ਵੱਲੋਂ ਜਾਰੀ ਕੀਤੇ ਜਾਂਦੇ ਹਨ।',
        },
        {
          id: 'faq-languages',
          question: 'ਕੀ ਇਹ ਵੈੱਬਸਾਈਟ ਪੰਜਾਬੀ, ਹਿੰਦੀ ਅਤੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਉਪਲਬਧ ਹੈ?',
          answer:
            'ਹਾਂ। ਤੁਸੀਂ ਉੱਪਰਲੀ ਪੱਟੀ ਜਾਂ ਮੋਬਾਈਲ ਮੇਨੂ ਵਿੱਚ ਭਾਸ਼ਾ ਬਟਨ ਰਾਹੀਂ ਕਿਸੇ ਵੀ ਸਮੇਂ ਅੰਗਰੇਜ਼ੀ, ਪੰਜਾਬੀ ਅਤੇ ਹਿੰਦੀ ਵਿੱਚ ਬਦਲ ਸਕਦੇ ਹੋ।',
        },
        {
          id: 'faq-official-mcc',
          question: 'ਕੀ ਇਹ ਪੋਰਟਲ ਨਗਰ ਨਿਗਮ ਚੰਡੀਗੜ੍ਹ ਦੀ ਅਧਿਕਾਰਤ ਹੈਲਪਲਾਈਨ ਦਾ ਬਦਲ ਹੈ?',
          answer:
            'ਨਹੀਂ। ਇਹ ਵਾਰਡ ਨੰ. 32 ਲਈ ਉਮੀਦਵਾਰ ਜਨਤਕ ਜਾਣਕਾਰੀ ਅਤੇ ਨਿਵਾਸੀ ਸੰਪਰਕ ਪੋਰਟਲ ਹੈ। ਐਮਰਜੈਂਸੀ ਮਿਊਂਸਪਲ ਸੇਵਾਵਾਂ ਲਈ ਸਿੱਧੇ ਨਗਰ ਨਿਗਮ ਚੰਡੀਗੜ੍ਹ (MCC) ਨਾਲ ਵੀ ਸੰਪਰਕ ਕਰੋ।',
        },
      ],
    },
    contact: {
      kicker: 'ਸੰਪਰਕ ਅਤੇ ਡੈਸਕ',
      heading: 'ਵਾਰਡ ਨੰ. 32 ਡੈਸਕ ਨਾਲ ਸੰਪਰਕ ਕਰੋ',
      subheading:
        'ਸੈਕਟਰ 44 ਅਤੇ ਸੈਕਟਰ 51 ਵਿੱਚ ਨਾਗਰਿਕ ਵਿਚਾਰ-ਵਟਾਂਦਰੇ, RWA ਮੁਲਾਕਾਤਾਂ ਜਾਂ ਸਮੱਸਿਆਵਾਂ ਦੀ ਪੈਰਵੀ ਲਈ ਸੰਪਰਕ ਕਰੋ।',
      officeTitle: 'ਵਾਰਡ ਦਫ਼ਤਰ ਅਤੇ ਜਨਤਕ ਡੈਸਕ ਵੇਰਵੇ',
      officeRows: [
        { label: 'ਉਮੀਦਵਾਰ', value: 'ਲਕਿਸ਼ (ਸ਼੍ਰੋਮਣੀ ਅਕਾਲੀ ਦਲ)' },
        { label: 'ਹਲਕਾ / ਵਾਰਡ', value: 'ਵਾਰਡ ਨੰ. 32 — ਸੈਕਟਰ 44 ਅਤੇ ਸੈਕਟਰ 51, ਚੰਡੀਗੜ੍ਹ' },
        { label: 'ਜਨਤਕ ਡੈਸਕ ਸਮਾਂ', value: 'ਸੋਮਵਾਰ ਤੋਂ ਸ਼ਨੀਵਾਰ, ਸਵੇਰੇ 10:00 – ਸ਼ਾਮ 6:00' },
        { label: 'ਈਮੇਲ ਸੰਪਰਕ', value: 'contact@lakishward32.in' },
        { label: 'ਵਾਰਡ ਡੈਸਕ ਖੇਤਰ', value: 'ਵਾਰਡ ਨੰ. 32 ਸੰਪਰਕ ਡੈਸਕ, ਸੈਕਟਰ 44 / ਸੈਕਟਰ 51, ਚੰਡੀਗੜ੍ਹ' },
      ],
      channelsTitle: 'ਸਿੱਧੇ ਸੰਪਰਕ ਮਾਧਿਅਮ',
      channelsNote:
        'ਸੜਕ, ਪਾਣੀ, ਡਰੇਨੇਜ ਜਾਂ ਸਟ੍ਰੀਟ ਲਾਈਟ ਵਰਗੀਆਂ ਲਿਖਤੀ ਸਮੱਸਿਆਵਾਂ ਲਈ ਕਿਰਪਾ ਕਰਕੇ ਆਨਲਾਈਨ ਫਾਰਮ ਵਰਤੋ ਤਾਂ ਜੋ ਰੈਫਰੈਂਸ ਨੰਬਰ ਜਾਰੀ ਹੋ ਸਕੇ।',
      socialHeading: 'ਅਧਿਕਾਰਤ ਸੰਚਾਰ ਲਿੰਕ',
      directConcernCta: 'ਸਮੱਸਿਆ ਦਰਜ ਕਰਨ ਦਾ ਫਾਰਮ ਖੋਲ੍ਹੋ',
    },
    footer: {
      aboutSummary:
        'ਲਕਿਸ਼ (ਸ਼੍ਰੋਮਣੀ ਅਕਾਲੀ ਦਲ), ਵਾਰਡ ਨੰ. 32 (ਸੈਕਟਰ 44 ਅਤੇ 51), ਚੰਡੀਗੜ੍ਹ ਲਈ ਅਧਿਕਾਰਤ ਉਮੀਦਵਾਰ ਅਤੇ ਜਨਤਕ ਜਾਣਕਾਰੀ ਪੋਰਟਲ।',
      quickLinksTitle: 'ਤੁਰੰਤ ਨੇਵੀਗੇਸ਼ਨ',
      wardResourcesTitle: 'ਵਾਰਡ ਅਤੇ ਚੋਣ ਲਿੰਕ',
      contactTitle: 'ਵਾਰਡ ਨੰ. 32 ਡੈਸਕ',
      privacyLink: 'ਗੋਪਨੀਯਤਾ ਨੀਤੀ',
      disclaimerLink: 'ਜਨਤਕ ਜਾਣਕਾਰੀ ਬੇਦਾਅਵਾ',
      copyright: '© 2026 ਲਕਿਸ਼ — ਵਾਰਡ ਨੰ. 32, ਚੰਡੀਗੜ੍ਹ। ਸਾਰੇ ਹੱਕ ਰਾਖਵੇਂ ਹਨ।',
      privacyModalTitle: 'ਗੋਪਨੀਯਤਾ ਨੀਤੀ',
      privacyModalParagraphs: [
        'ਇਹ ਪੋਰਟਲ ਨਿੱਜੀ ਸੰਪਰਕ ਵੇਰਵੇ ਸਿਰਫ਼ ਤਦ ਹੀ ਇਕੱਠੇ ਕਰਦਾ ਹੈ ਜਦੋਂ ਕੋਈ ਨਿਵਾਸੀ ਆਪਣੀ ਮਰਜ਼ੀ ਨਾਲ ਸਮੱਸਿਆ ਫਾਰਮ ਭਰਦਾ ਹੈ।',
        'ਸਿਰਫ਼ ਨਾਮ, ਫ਼ੋਨ ਜਾਂ ਈਮੇਲ, ਇਲਾਕਾ, ਸ਼੍ਰੇਣੀ ਅਤੇ ਸਮੱਸਿਆ ਦਾ ਵੇਰਵਾ ਹੀ ਲਿਆ ਜਾਂਦਾ ਹੈ। ਕੋਈ ਵਿੱਤੀ ਜਾਂ ਆਧਾਰ ਜਾਣਕਾਰੀ ਨਹੀਂ ਮੰਗੀ ਜਾਂਦੀ।',
        'ਦਰਜ ਵੇਰਵੇ ਸਿਰਫ਼ ਵਾਰਡ ਨੰ. 32 ਦੀਆਂ ਨਾਗਰਿਕ ਸਮੱਸਿਆਵਾਂ ਦੇ ਜਵਾਬ ਅਤੇ ਪੈਰਵੀ ਲਈ ਵਰਤੇ ਜਾਂਦੇ ਹਨ।',
      ],
      disclaimerModalTitle: 'ਜਨਤਕ ਜਾਣਕਾਰੀ ਬੇਦਾਅਵਾ',
      disclaimerModalParagraphs: [
        'ਇਹ ਵੈੱਬਸਾਈਟ ਸ਼੍ਰੋਮਣੀ ਅਕਾਲੀ ਦਲ ਨਾਲ ਜੁੜੇ ਵਾਰਡ ਨੰ. 32, ਚੰਡੀਗੜ੍ਹ ਦਾ ਉਮੀਦਵਾਰ ਜਾਣਕਾਰੀ ਪੋਰਟਲ ਹੈ।',
        'ਇਹ ਨਗਰ ਨਿਗਮ ਚੰਡੀਗੜ੍ਹ (MCC), ਰਾਜ ਚੋਣ ਕਮਿਸ਼ਨ, ਚੰਡੀਗੜ੍ਹ ਜਾਂ ਭਾਰਤੀ ਚੋਣ ਕਮਿਸ਼ਨ ਦੀ ਸਰਕਾਰੀ ਵੈੱਬਸਾਈਟ ਨਹੀਂ ਹੈ।',
        'ਅਧਿਕਾਰਤ ਚੋਣ ਤਾਰੀਖਾਂ, ਵੋਟਰ ਸੂਚੀਆਂ ਅਤੇ ਸਰਕਾਰੀ ਸੂਚਨਾਵਾਂ ਦੀ ਪੁਸ਼ਟੀ ਹਮੇਸ਼ਾ ਸਰਕਾਰੀ ਪੋਰਟਲਾਂ ’ਤੇ ਕਰੋ।',
      ],
      closeModal: 'ਬੰਦ ਕਰੋ',
    },
  },

  hi: {
    langLabel: 'हिन्दी',
    candidateName: 'लकिश',
    partyName: 'शिरोमणि अकाली दल',
    designation: 'उम्मीदवार जानकारी पोर्टल · वार्ड नं. 32, चंडीगढ़',
    constituencyShort: 'वार्ड नं. 32 · सेक्टर 44 और 51, चंडीगढ़',
    utilityBar: {
      location: 'वार्ड नं. 32 (सेक्टर 44 और 51), चंडीगढ़',
      email: 'contact@lakishward32.in',
      helplineLabel: 'निवासी डेस्क · सोम–शनि, सुबह 10:00 – शाम 6:00',
      languageLabel: 'भाषा',
    },
    nav: {
      home: 'मुख्य पृष्ठ',
      about: 'परिचय',
      wardInfo: 'वार्ड जानकारी',
      updates: 'जनता अपडेट',
      gallery: 'गैलरी',
      voting: 'मतदान जानकारी',
      contact: 'संपर्क',
      menuOpen: 'नेविगेशन मेन्यू खोलें',
      menuClose: 'नेविगेशन मेन्यू बंद करें',
    },
    hero: {
      constituencyKicker: 'वार्ड नं. 32 · नगर निगम चंडीगढ़ · सेक्टर 44 और 51',
      headline: 'लकिश',
      roleLine: 'शिरोमणि अकाली दल · वार्ड नं. 32, चंडीगढ़',
      intro:
        'सेक्टर 44 और सेक्टर 51 के निवासियों के लिए आधिकारिक उम्मीदवार और जन-जानकारी पोर्टल। वार्ड की नागरिक प्राथमिकताएँ देखें, सत्यापित चुनाव संसाधनों तक पहुँचें और अपने क्षेत्र की समस्याएँ सीधे वार्ड डेस्क के साथ साझा करें।',
      primaryCta: 'अपनी समस्या साझा करें',
      secondaryCta: 'मतदान जानकारी',
      tertiaryLink: 'उम्मीदवार को जानें',
      portraitFrameLabel: 'आधिकारिक उम्मीदवार फ़ोटो',
      portraitCaption: 'लकिश — शिरोमणि अकाली दल, वार्ड नं. 32, चंडीगढ़',
      portraitPendingNote: 'सत्यापित मूल उम्मीदवार फ़ोटो यहाँ प्रदर्शित होगी।',
      metaFacts: [
        { label: 'क्षेत्र / वार्ड', value: 'वार्ड नं. 32, चंडीगढ़' },
        { label: 'शामिल क्षेत्र', value: 'सेक्टर 44 और सेक्टर 51' },
        { label: 'राजनीतिक दल', value: 'शिरोमणि अकाली दल' },
      ],
    },
    about: {
      kicker: 'अपने उम्मीदवार को जानें',
      heading: 'वार्ड नं. 32 के लिए जिम्मेदार जन-प्रतिनिधित्व',
      paragraphs: [
        'यह जन-जानकारी पृष्ठ शिरोमणि अकाली दल से जुड़े लकिश का परिचय प्रस्तुत करता है, जिनका उद्देश्य चंडीगढ़ के वार्ड नं. 32 (सेक्टर 44 और सेक्टर 51) में नागरिक सुविधाओं और दैनिक नगर निगम जवाबदेही को मजबूत करना है।',
        'नगर निगम का कार्य सीधे रोज़मर्रा के जीवन को प्रभावित करता है—सड़क मरम्मत, पेयजल प्रेशर, बरसाती जल निकासी, स्वच्छ पार्क, व्यवस्थित पार्किंग और समय पर कचरा संग्रहण। इस पहल का मुख्य आधार रेजिडेंट वेलफेयर एसोसिएशन, दुकानदारों, वरिष्ठ नागरिकों और परिवारों के साथ सीधा संवाद है।',
        'इस पृष्ठ पर सभी तथ्यात्मक जानकारी पारदर्शिता के साथ प्रस्तुत की गई है, जिसमें उम्मीदवार द्वारा प्रदत्त जानकारी और राज्य चुनाव आयोग, चंडीगढ़ के आधिकारिक स्रोतों को स्पष्ट रूप से अलग रखा गया है।',
      ],
      portraitCaption: 'लकिश · वार्ड नं. 32, चंडीगढ़',
      portraitPendingNote: 'मूल उम्मीदवार फ़ोटो अपलोड के लिए प्रतीक्षित है।',
      factHeading: 'उम्मीदवार सारांश',
      facts: [
        { label: 'उम्मीदवार का नाम', value: 'लकिश' },
        { label: 'राजनीतिक दल', value: 'शिरोमणि अकाली दल' },
        { label: 'नगर निगम वार्ड', value: 'वार्ड नं. 32, नगर निगम चंडीगढ़' },
        { label: 'प्रमुख क्षेत्र', value: 'सेक्टर 44 और सेक्टर 51, चंडीगढ़' },
        { label: 'जन-सरोकार', value: 'नागरिक ढांचा, स्वच्छता, पार्क और निवासी शिकायतों का अनुवर्तन' },
      ],
    },
    profileLedger: {
      kicker: 'पृष्ठभूमि एवं जन प्रोफ़ाइल',
      heading: 'शिक्षा, व्यवसाय और जन प्रोफ़ाइल',
      subheading:
        'वार्ड नं. 32 में उम्मीदवार की पृष्ठभूमि, दल से जुड़ाव और स्थानीय नागरिक संवाद का स्पष्ट विवरण।',
      columns: [
        {
          key: 'education',
          title: 'शिक्षा',
          items: [
            {
              label: 'शैक्षणिक विवरण',
              value: 'शैक्षणिक जानकारी आधिकारिक उम्मीदवार शपथ-पत्र के अनुरूप प्रकाशित की जाती है।',
            },
            {
              label: 'भाषाएँ',
              value: 'वार्ड नं. 32 के निवासियों के साथ सीधे संवाद के लिए हिन्दी, पंजाबी और अंग्रेज़ी।',
            },
            {
              label: 'नागरिक प्रक्रिया समझ',
              value: 'नगर निगम चंडीगढ़ (MCC) की सेवाओं और वार्ड-स्तरीय शिकायत निवारण की जानकारी।',
            },
          ],
        },
        {
          key: 'profession',
          title: 'व्यवसाय',
          items: [
            {
              label: 'व्यावसायिक पृष्ठभूमि',
              value: 'चंडीगढ़ में सक्रिय सामाजिक और व्यावसायिक सहभागिता।',
            },
            {
              label: 'कार्य प्रणाली',
              value: 'समस्याओं का व्यवस्थित पंजीकरण, नियमित फॉलो-अप और निवासियों के साथ समन्वय।',
            },
            {
              label: 'उपलब्धता',
              value: 'सेक्टर 44 और सेक्टर 51 के लिए समर्पित निवासी डेस्क और ऑनलाइन शिकायत फॉर्म।',
            },
          ],
        },
        {
          key: 'public',
          title: 'राजनीतिक एवं जन प्रोफ़ाइल',
          items: [
            {
              label: 'दल संबद्धता',
              value: 'शिरोमणि अकाली दल (SAD), चंडीगढ़ इकाई।',
            },
            {
              label: 'वार्ड क्षेत्र',
              value: 'वार्ड नं. 32 — सेक्टर 44 और 51 के आवासीय क्षेत्र, सोसाइटियाँ और बाज़ार।',
            },
            {
              label: 'सामुदायिक संपर्क',
              value: 'रेजिडेंट वेलफेयर एसोसिएशन (RWA), मार्केट एसोसिएशन और वरिष्ठ नागरिकों से नियमित संवाद।',
            },
          ],
        },
      ],
    },
    priorities: {
      kicker: 'नागरिक एजेंडा',
      heading: 'वार्ड नं. 32 की प्रमुख आवश्यकताएँ',
      subheading:
        'सेक्टर 44 और सेक्टर 51 के निवासियों की दैनिक नागरिक आवश्यकताओं के आधार पर मुख्य नगर निगम प्राथमिकताएँ।',
      items: [
        {
          number: '01',
          title: 'आंतरिक सड़कों की मरम्मत और सुरक्षित फुटपाथ',
          summary:
            'क्षतिग्रस्त आंतरिक सड़कों की समय पर रीकार्पेटिंग, समतल मैनहोल ढक्कन और स्कूलों व बाज़ारों के पास सुरक्षित पैदल मार्ग।',
          scope: 'सेक्टर 44 और 51 की आंतरिक सड़कें',
        },
        {
          number: '02',
          title: 'बरसाती जल निकासी और मानसून तैयारी',
          summary:
            'मानसून से पूर्व रोड गली और स्टॉर्म ड्रेन की सफाई ताकि निचले आवासीय क्षेत्रों और पार्किंग में जलभराव न हो।',
          scope: 'मानसून ड्रेनेज रखरखाव',
        },
        {
          number: '03',
          title: 'स्वच्छ पेयजल और स्थिर जल प्रेशर',
          summary:
            'ऊपरी मंजिलों तक सुबह-शाम संतुलित पानी का प्रेशर और पाइपलाइन लीकेज या दूषित पानी की शिकायतों का त्वरित समाधान।',
          scope: 'नगर निगम जल आपूर्ति नेटवर्क',
        },
        {
          number: '04',
          title: 'स्वच्छता और घर-घर कचरा संग्रहण',
          summary:
            'नियमित समय पर दैनिक कचरा संग्रहण, बाज़ार की पिछली गलियों की सफाई और कचरा केंद्रों का सुव्यवस्थित रखरखाव।',
          scope: 'दैनिक सफाई व्यवस्था',
        },
        {
          number: '05',
          title: 'पार्क, ग्रीन बेल्ट और स्ट्रीट लाइट',
          summary:
            'वॉकिंग ट्रैक, बैठने के बेंच, बच्चों के खेल क्षेत्र और शाम की सुरक्षा हेतु कार्यशील LED स्ट्रीट लाइटें।',
          scope: 'सार्वजनिक हरियाली और सुरक्षा',
        },
        {
          number: '06',
          title: 'पार्किंग प्रबंधन और जवाबदेह MCC निवारण',
          summary:
            'आवासीय सोसाइटियों और बाज़ारों के पास व्यावहारिक पार्किंग समन्वय और MCC शिकायतों की पारदर्शी निगरानी।',
          scope: 'निवासी सुविधा और जवाबदेही',
        },
      ],
    },
    wardInfo: {
      kicker: 'अपने वार्ड को जानें',
      heading: 'दो सेक्टर, साझा नागरिक आवश्यकताएँ',
      subheading:
        'नगर निगम चंडीगढ़ का वार्ड नं. 32 सेक्टर 44 और सेक्टर 51 को सम्मिलित करता है, जिनमें प्रत्येक की अपनी आवासीय और नागरिक आवश्यकताएँ हैं।',
      localities: [
        {
          id: 'sector-44',
          name: 'सेक्टर 44, चंडीगढ़',
          subhead: 'स्थापित आवासीय क्षेत्र, बाज़ार और शैक्षणिक संस्थान',
          overview:
            'सेक्टर 44 दक्षिण चंडीगढ़ का स्थापित सेक्टर है जिसमें स्वतंत्र आवास, कोऑपरेटिव फ्लैट्स, स्थानीय बाज़ार, विद्यालय और पार्क स्थित हैं।',
          rows: [
            {
              label: 'आवासीय स्वरूप',
              value: 'स्वतंत्र मकान, चंडीगढ़ हाउसिंग बोर्ड (CHB) आवास और बहु-मंजिला सोसाइटी ब्लॉक।',
            },
            {
              label: 'प्रमुख सार्वजनिक स्थल',
              value: 'सेक्टर 44 मुख्य व आंतरिक बाज़ार, ग्रीन बेल्ट, सामुदायिक केंद्र और विद्यालय।',
            },
            {
              label: 'मुख्य नगर निगम आवश्यकताएँ',
              value: 'आंतरिक सड़कों की रीकार्पेटिंग, बाज़ार पार्किंग व्यवस्था, पार्क रखरखाव और स्टॉर्म ड्रेन सफाई।',
            },
            {
              label: 'नगर निगम अधिकार क्षेत्र',
              value: 'वार्ड नं. 32 · नगर निगम चंडीगढ़ (MCC)।',
            },
          ],
          ctaLabel: 'सेक्टर 44 की समस्या दर्ज करें',
        },
        {
          id: 'sector-51',
          name: 'सेक्टर 51, चंडीगढ़',
          subhead: 'कोऑपरेटिव हाउसिंग सोसाइटियाँ और साझा सुविधाएँ',
          overview:
            'सेक्टर 51 मुख्य रूप से चंडीगढ़ हाउसिंग बोर्ड और कोऑपरेटिव ग्रुप हाउसिंग सोसाइटियों के लिए जाना जाता है, जहाँ विश्वसनीय साझा बुनियादी ढाँचा आवश्यक है।',
          rows: [
            {
              label: 'आवासीय स्वरूप',
              value: 'कोऑपरेटिव ग्रुप हाउसिंग सोसाइटियों और CHB आवासीय फ्लैट्स के समूह।',
            },
            {
              label: 'प्रमुख सार्वजनिक स्थल',
              value: 'सोसाइटी पार्क, स्थानीय बूथ बाज़ार, आंतरिक संपर्क सड़कें और साझा परिसर।',
            },
            {
              label: 'मुख्य नगर निगम आवश्यकताएँ',
              value: 'ऊपरी मंजिलों हेतु जल प्रेशर, व्यवस्थित पार्किंग, LED स्ट्रीट लाइटें और नियमित कचरा संग्रहण।',
            },
            {
              label: 'नगर निगम अधिकार क्षेत्र',
              value: 'वार्ड नं. 32 · नगर निगम चंडीगढ़ (MCC)।',
            },
          ],
          ctaLabel: 'सेक्टर 51 की समस्या दर्ज करें',
        },
      ],
    },
    concern: {
      kicker: 'निवासी संवाद',
      heading: 'वार्ड नं. 32 के लिए अपनी समस्या साझा करें',
      description:
        'सेक्टर 44 और सेक्टर 51 के निवासी नागरिक समस्याएँ, सुझाव या सेवा कमियाँ सीधे इस फॉर्म के माध्यम से दर्ज कर सकते हैं।',
      instructionsTitle: 'आपकी प्रविष्टि पर कार्यवाही कैसे होती है',
      instructions: [
        'सटीक स्थान (सेक्टर, ब्लॉक, सोसाइटी या नजदीकी पहचान) और नागरिक समस्या स्पष्ट रूप से लिखें।',
        'प्रत्येक वैध प्रविष्टि के बाद आपके रिकॉर्ड के लिए तुरंत संदर्भ संख्या (Reference Number) जारी की जाती है।',
        'दर्ज समस्याओं की समीक्षा और फॉलो-अप वार्ड नं. 32 निवासी डेस्क द्वारा किया जाता है।',
      ],
      privacyNote:
        'गोपनीयता आश्वासन: केवल आपकी नागरिक समस्या पर संपर्क करने हेतु आवश्यक विवरण ही लिए जाते हैं। आपका मोबाइल नंबर या ईमेल किसी व्यावसायिक उद्देश्य से साझा नहीं किया जाता।',
      form: {
        title: 'वार्ड नं. 32 नागरिक समस्या फॉर्म',
        nameLabel: 'आपका पूरा नाम',
        namePlaceholder: 'अपना पूरा नाम दर्ज करें',
        contactLabel: 'मोबाइल नंबर या ईमेल पता',
        contactPlaceholder: 'जैसे: 9876543210 या name@example.com',
        localityLabel: 'वार्ड नं. 32 में क्षेत्र',
        localityOptions: [
          { value: 'sector-44', label: 'सेक्टर 44, चंडीगढ़' },
          { value: 'sector-51', label: 'सेक्टर 51, चंडीगढ़' },
          { value: 'ward-32-general', label: 'दोनों सेक्टर / वार्ड नं. 32 सामान्य' },
        ],
        categoryLabel: 'नागरिक समस्या की श्रेणी',
        categoryOptions: [
          { value: 'roads', label: 'आंतरिक सड़कें और फुटपाथ' },
          { value: 'water', label: 'पेयजल आपूर्ति और प्रेशर' },
          { value: 'drainage', label: 'बरसाती जल निकासी और जलभराव' },
          { value: 'sanitation', label: 'स्वच्छता और कचरा संग्रहण' },
          { value: 'parks-lights', label: 'पार्क, ग्रीन बेल्ट और स्ट्रीट लाइट' },
          { value: 'parking', label: 'पार्किंग और स्थानीय यातायात' },
          { value: 'other', label: 'अन्य वार्ड समस्या या सुझाव' },
        ],
        messageLabel: 'समस्या का विवरण और नजदीकी स्थान',
        messagePlaceholder: 'कृपया सेक्टर, ब्लॉक/सोसाइटी और समस्या का स्पष्ट विवरण लिखें...',
        consentLabel:
          'मैं सहमत हूँ कि मेरी संपर्क जानकारी केवल इस नागरिक समस्या के उत्तर हेतु वार्ड नं. 32 डेस्क द्वारा उपयोग की जा सकती है।',
        submitLabel: 'समस्या दर्ज करें',
        submittingLabel: 'दर्ज किया जा रहा है...',
        resetLabel: 'अन्य समस्या दर्ज करें',
        successTitle: 'आपकी समस्या सफलतापूर्वक दर्ज हो गई है',
        successBody:
          'अपने क्षेत्र की समस्या साझा करने के लिए धन्यवाद। आपकी समस्या समीक्षा और आगे की कार्रवाई के लिए दर्ज कर ली गई है।',
        referenceLabel: 'संदर्भ संख्या',
        errors: {
          nameRequired: 'कृपया अपना नाम दर्ज करें (कम से कम 2 अक्षर)।',
          contactRequired: 'कृपया वैध मोबाइल नंबर या ईमेल पता दर्ज करें।',
          contactInvalid: 'वैध 10-अंकीय भारतीय मोबाइल नंबर या ईमेल पता लिखें।',
          messageRequired: 'कृपया अपनी नागरिक समस्या का विवरण लिखें।',
          messageShort: 'कृपया कम से कम 15 अक्षर लिखें ताकि स्थान और समस्या स्पष्ट हो सके।',
          consentRequired: 'जमा करने से पहले कृपया गोपनीयता सहमति बॉक्स चुनें।',
          genericError: 'अभी जमा नहीं किया जा सका। कृपया विवरण जांचें और पुनः प्रयास करें।',
        },
      },
    },
    updates: {
      kicker: 'वार्ड से समाचार',
      heading: 'जनता अपडेट और नागरिक बुलेटिन',
      subheading:
        'वार्ड नं. 32 के निवासियों के लिए सत्यापित सार्वजनिक सूचनाएँ, मतदाता सलाह और वार्ड डेस्क अपडेट।',
      filters: [
        { key: 'all', label: 'सभी अपडेट' },
        { key: 'civic', label: 'नागरिक सूचना' },
        { key: 'voter', label: 'मतदाता सलाह' },
        { key: 'outreach', label: 'वार्ड संपर्क' },
      ],
      readFullLabel: 'पूरी सूचना पढ़ें',
      closeLabel: 'सूचना बंद करें',
      editionLabel: 'वार्ड नं. 32 जन-बुलेटिन',
      noPhotoLabel: 'लिखित सूचना — कोई फ़ोटो संलग्न नहीं',
      items: [
        {
          id: 'resident-concern-desk',
          imageKey: 'resident-concern-desk',
          category: 'outreach',
          categoryLabel: 'वार्ड संपर्क',
          date: 'वार्ड डेस्क सूचना',
          headline: 'सेक्टर 44 और 51 के लिए ऑनलाइन व प्रत्यक्ष निवासी समस्या डेस्क सक्रिय',
          summary:
            'वार्ड नं. 32 के निवासी सड़क, पानी, ड्रेनेज, स्वच्छता और स्ट्रीट लाइट से जुड़ी समस्याएँ हिन्दी, पंजाबी या अंग्रेज़ी में सीधे इस पोर्टल पर दर्ज कर सकते हैं।',
          body: [
            'सेक्टर 44 और सेक्टर 51 के परिवारों, वरिष्ठ नागरिकों और व्यापारियों के लिए संवाद सरल बनाने हेतु वार्ड नं. 32 निवासी डेस्क ऑनलाइन और निर्धारित समय पर समस्याएँ प्राप्त करता है।',
            'अपनी समस्या साझा करें अनुभाग से प्रत्येक प्रविष्टि पर तुरंत संदर्भ संख्या जारी की जाती है।',
            'निवासियों से अनुरोध है कि नागरिक समस्या दर्ज करते समय सेक्टर, ब्लॉक या सोसाइटी का नाम और नजदीकी लैंडमार्क अवश्य लिखें।',
          ],
          sourceNote: 'वार्ड नं. 32 उम्मीदवार जानकारी डेस्क द्वारा जारी।',
        },
        {
          id: 'electoral-roll-advisory',
          imageKey: 'electoral-roll-advisory',
          category: 'voter',
          categoryLabel: 'मतदाता सलाह',
          date: 'जन-जानकारी',
          headline: 'आधिकारिक चुनाव पोर्टल पर अपना नाम और मतदान केंद्र विवरण सत्यापित करें',
          summary:
            'सेक्टर 44 और सेक्टर 51 के पात्र मतदाताओं को सलाह दी जाती है कि वे राज्य चुनाव आयोग, चंडीगढ़ और ECI पोर्टल पर अपना मतदाता विवरण जांचें।',
          body: [
            'मतदान दिवस पर किसी असुविधा से बचने के लिए मतदाता सूची में अपना नाम पहले से जांचना आवश्यक है।',
            'भारत निर्वाचन आयोग के वोटर सर्विस पोर्टल (voters.eci.gov.in) या राज्य चुनाव आयोग, चंडीगढ़ (sec.chd.gov.in) पर जाकर अपना नाम, EPIC विवरण और मतदान केंद्र देखा जा सकता है।',
            'आधिकारिक सहायता के लिए राष्ट्रीय मतदाता हेल्पलाइन 1950 पर भी संपर्क किया जा सकता है।',
          ],
          sourceNote: 'आधिकारिक SEC चंडीगढ़ एवं ECI संसाधनों पर आधारित जन सलाह।',
        },
        {
          id: 'monsoon-drainage-checklist',
          imageKey: 'monsoon-drainage-checklist',
          category: 'civic',
          categoryLabel: 'नागरिक सूचना',
          date: 'नागरिक सलाह',
          headline: 'सेक्टर 44 व 51 में रोड गली, स्ट्रीट लाइट और पार्क रखरखाव स्थानों का संकलन',
          summary:
            'आंतरिक सड़कों, सोसाइटी संपर्क मार्गों और पार्कों में मरम्मत की आवश्यकता वाले स्थानों का व्यवस्थित विवरण संकलित किया जा रहा है।',
          body: [
            'आंतरिक सड़कों, कार्यशील LED स्ट्रीट लाइटों और स्वच्छ स्टॉर्मवॉटर रोड गलियों के लिए सटीक स्थान की पहचान आवश्यक है।',
            'बंद गली, खराब स्ट्रीट लाइट या क्षतिग्रस्त पार्क बेंच का विवरण नीचे दिए गए समस्या फॉर्म में दर्ज किया जा सकता है।',
            'तत्काल नगर निगम आपात स्थिति (जैसे मुख्य पानी पाइपलाइन टूटना या विद्युत खतरा) के लिए नगर निगम चंडीगढ़ की आधिकारिक हेल्पलाइन पर भी सूचना दें।',
          ],
          sourceNote: 'वार्ड नं. 32 नागरिक जानकारी बुलेटिन।',
        },
      ],
    },
    gallery: {
      kicker: 'तस्वीरों में',
      heading: 'वार्ड नं. 32 की दस्तावेज़ी तस्वीरें',
      subheading:
        'सेक्टर 44 और सेक्टर 51 में सामुदायिक संवाद, क्षेत्र भ्रमण और जन-कार्यक्रमों की वास्तविक तस्वीरें।',
      emptyTitle: 'मूल तस्वीरें सत्यापन और अपलोड के लिए प्रतीक्षित हैं',
      emptyBody:
        'तथ्यात्मक प्रमाणिकता बनाए रखने के लिए इस गैलरी में केवल वार्ड नं. 32 की सत्यापित वास्तविक तस्वीरें ही प्रदर्शित की जाती हैं। इस पोर्टल पर कोई स्टॉक या AI-निर्मित राजनीतिक फ़ोटो उपयोग नहीं की जाती।',
      closeLightbox: 'फ़ोटो व्यूअर बंद करें',
      previousPhoto: 'पिछली तस्वीर',
      nextPhoto: 'अगली तस्वीर',
    },
    voting: {
      kicker: 'मतदान जानकारी',
      heading: 'आधिकारिक चुनाव संसाधन एवं मतदाता मार्गदर्शन',
      subheading:
        'वार्ड नं. 32 के निवासियों के लिए वैधानिक चुनाव प्राधिकरणों के विश्वसनीय लिंक और व्यावहारिक मतदान जानकारी।',
      officialBannerTitle: 'महत्वपूर्ण अंतर: आधिकारिक प्राधिकरण बनाम उम्मीदवार जानकारी',
      officialBannerNote:
        'चुनाव की तिथियाँ, मतदाता सूचियाँ और मतदान केंद्रों का निर्धारण केवल राज्य चुनाव आयोग, चंडीगढ़ और भारत निर्वाचन आयोग द्वारा किया जाता है। आधिकारिक तिथियों और बूथ विवरण की पुष्टि सदैव नीचे दिए गए सरकारी पोर्टलों पर करें।',
      officialResourcesTitle: 'आधिकारिक सरकारी एवं चुनाव पोर्टल',
      officialResources: [
        {
          authority: 'वैधानिक प्राधिकरण',
          title: 'राज्य चुनाव आयोग, चंडीगढ़',
          description:
            'नगर निगम चंडीगढ़ के वार्ड परिसीमन, नगर निगम चुनाव अधिसूचना, मतदाता सूची और मतदान सूचनाओं का आधिकारिक पोर्टल।',
          url: 'https://sec.chd.gov.in/',
          urlLabel: 'sec.chd.gov.in पर जाएं',
        },
        {
          authority: 'भारत निर्वाचन आयोग',
          title: 'मतदाता सेवा पोर्टल (ECI)',
          description:
            'मतदाता सूची में नाम खोजें, नए पंजीकरण (फॉर्म 6), पता सुधार (फॉर्म 8) और e-EPIC डाउनलोड के लिए आधिकारिक पोर्टल।',
          url: 'https://voters.eci.gov.in/',
          urlLabel: 'voters.eci.gov.in पर जाएं',
        },
        {
          authority: 'नगर निगम',
          title: 'नगर निगम चंडीगढ़ (MCC)',
          description:
            'चंडीगढ़ नगर निगम वार्ड प्रशासन, जल आपूर्ति, स्वच्छता और नागरिक शिकायत सेवाओं हेतु आधिकारिक पोर्टल।',
          url: 'https://mcchandigarh.gov.in/',
          urlLabel: 'mcchandigarh.gov.in पर जाएं',
        },
      ],
      guidanceTitle: 'मतदाता तैयारी चेकलिस्ट',
      guidanceBadge: 'उम्मीदवार द्वारा जन मार्गदर्शन',
      guidanceIntro:
        'सेक्टर 44 और सेक्टर 51 के निवासियों के लिए मतदान की तैयारी हेतु उपयोगी चरण।',
      checklist: [
        {
          title: 'वार्ड नं. 32 की मतदाता सूची में अपना नाम जांचें',
          detail:
            'मतदाता पहचान पत्र (EPIC) होने पर भी मतदान दिवस से पूर्व ऑनलाइन जांचें कि आपका नाम वार्ड नं. 32 की सक्रिय मतदाता सूची में दर्ज है।',
        },
        {
          title: 'मान्य फ़ोटो पहचान पत्र साथ रखें',
          detail:
            'अपना मतदाता पहचान पत्र (EPIC) या चुनाव आयोग द्वारा मान्य वैकल्पिक फ़ोटो पहचान पत्र (जैसे आधार कार्ड, पासपोर्ट या ड्राइविंग लाइसेंस) साथ ले जाएं।',
        },
        {
          title: 'अपना मतदान केंद्र और भाग संख्या जांचें',
          detail:
            'मतदाता पर्ची या आधिकारिक SEC/ECI पोर्टल पर सेक्टर 44 या 51 में अपने निर्धारित मतदान केंद्र की पुष्टि करें।',
        },
        {
          title: 'वरिष्ठ नागरिक एवं दिव्यांग मतदाता सुविधा',
          detail:
            'चुनाव आयोग के नियमों के अनुसार मतदान केंद्रों पर रैंप, व्हीलचेयर और प्राथमिकता कतार की सुविधा उपलब्ध होती है।',
        },
      ],
      helplineTitle: 'राष्ट्रीय मतदाता हेल्पलाइन (आधिकारिक ECI)',
      helplineNumber: '1950',
      helplineNote:
        'मतदाता पंजीकरण और मतदाता सूची से जुड़े प्रश्नों हेतु भारत निर्वाचन आयोग की टोल-फ्री हेल्पलाइन।',
    },
    faq: {
      kicker: 'अक्सर पूछे जाने वाले प्रश्न',
      heading: 'वार्ड नं. 32 और इस पोर्टल से जुड़े सामान्य प्रश्न',
      subheading:
        'वार्ड क्षेत्र, समस्या पंजीकरण, भाषा विकल्प और आधिकारिक मतदाता सत्यापन पर स्पष्ट उत्तर।',
      items: [
        {
          id: 'faq-sectors',
          question: 'चंडीगढ़ के कौन से क्षेत्र वार्ड नं. 32 के अंतर्गत आते हैं?',
          answer:
            'नगर निगम चंडीगढ़ का वार्ड नं. 32 मुख्य रूप से सेक्टर 44 और सेक्टर 51 को सम्मिलित करता है, जिसमें आवासीय मकान, कोऑपरेटिव सोसाइटियाँ, CHB परिसर, स्थानीय बाज़ार और पार्क शामिल हैं। सटीक वार्ड सीमा की पुष्टि राज्य चुनाव आयोग, चंडीगढ़ की वेबसाइट पर की जा सकती है।',
        },
        {
          id: 'faq-submit-concern',
          question: 'सेक्टर 44 या सेक्टर 51 की नागरिक समस्या कैसे दर्ज करें?',
          answer:
            'इस पृष्ठ पर "अपनी समस्या साझा करें" फॉर्म का उपयोग करें। अपना क्षेत्र और श्रेणी चुनें तथा स्पष्ट स्थान विवरण लिखें। सबमिट करने पर आपको तुरंत संदर्भ संख्या प्राप्त होगी।',
        },
        {
          id: 'faq-privacy',
          question: 'समस्या दर्ज करने पर मेरी व्यक्तिगत संपर्क जानकारी का उपयोग कैसे होता है?',
          answer:
            'केवल आपका नाम, फ़ोन या ईमेल, क्षेत्र और समस्या का विवरण लिया जाता है। इसका उपयोग केवल आपकी नागरिक समस्या के समाधान और उत्तर देने के लिए किया जाता है।',
        },
        {
          id: 'faq-official-dates',
          question: 'आधिकारिक चुनाव तिथियाँ और मेरा मतदान केंद्र कहाँ देख सकते हैं?',
          answer:
            'सभी आधिकारिक चुनाव तिथियाँ, मतदाता सूचियाँ और मतदान केंद्र केवल राज्य चुनाव आयोग, चंडीगढ़ (sec.chd.gov.in) और भारत निर्वाचन आयोग (voters.eci.gov.in) द्वारा प्रकाशित किए जाते हैं।',
        },
        {
          id: 'faq-languages',
          question: 'क्या यह वेबसाइट हिन्दी, पंजाबी और अंग्रेज़ी में उपलब्ध है?',
          answer:
            'हाँ। आप शीर्ष बार या मोबाइल मेन्यू के भाषा विकल्प से किसी भी समय अंग्रेज़ी, पंजाबी और हिन्दी के बीच स्विच कर सकते हैं।',
        },
        {
          id: 'faq-official-mcc',
          question: 'क्या यह पोर्टल नगर निगम चंडीगढ़ की आधिकारिक हेल्पलाइन का विकल्प है?',
          answer:
            'नहीं। यह वार्ड नं. 32 का उम्मीदवार जन-जानकारी और निवासी संवाद पोर्टल है। आपातकालीन नगर निगम सेवाओं के लिए सीधे नगर निगम चंडीगढ़ (MCC) से भी संपर्क करें।',
        },
      ],
    },
    contact: {
      kicker: 'संपर्क एवं संवाद',
      heading: 'वार्ड नं. 32 डेस्क से संपर्क करें',
      subheading:
        'सेक्टर 44 और सेक्टर 51 में नागरिक चर्चा, RWA बैठक या क्षेत्र की समस्याओं के अनुवर्तन हेतु संपर्क करें।',
      officeTitle: 'वार्ड कार्यालय और जन डेस्क विवरण',
      officeRows: [
        { label: 'उम्मीदवार', value: 'लकिश (शिरोमणि अकाली दल)' },
        { label: 'क्षेत्र / वार्ड', value: 'वार्ड नं. 32 — सेक्टर 44 और सेक्टर 51, चंडीगढ़' },
        { label: 'जन डेस्क समय', value: 'सोमवार से शनिवार, सुबह 10:00 – शाम 6:00' },
        { label: 'ईमेल संपर्क', value: 'contact@lakishward32.in' },
        { label: 'वार्ड डेस्क क्षेत्र', value: 'वार्ड नं. 32 संपर्क डेस्क, सेक्टर 44 / सेक्टर 51, चंडीगढ़' },
      ],
      channelsTitle: 'सीधे संपर्क माध्यम',
      channelsNote:
        'सड़क, पानी, ड्रेनेज या स्ट्रीट लाइट जैसी लिखित नागरिक समस्याओं के लिए कृपया ऑनलाइन फॉर्म का उपयोग करें ताकि संदर्भ संख्या स्वचालित रूप से जारी हो सके।',
      socialHeading: 'आधिकारिक संवाद लिंक',
      directConcernCta: 'समस्या पंजीकरण फॉर्म खोलें',
    },
    footer: {
      aboutSummary:
        'लकिश (शिरोमणि अकाली दल), वार्ड नं. 32 (सेक्टर 44 और 51), चंडीगढ़ के लिए आधिकारिक उम्मीदवार एवं जन-जानकारी पोर्टल।',
      quickLinksTitle: 'त्वरित नेविगेशन',
      wardResourcesTitle: 'वार्ड एवं चुनाव लिंक',
      contactTitle: 'वार्ड नं. 32 डेस्क',
      privacyLink: 'गोपनीयता नीति',
      disclaimerLink: 'जन-जानकारी अस्वीकरण',
      copyright: '© 2026 लकिश — वार्ड नं. 32, चंडीगढ़। सर्वाधिकार सुरक्षित।',
      privacyModalTitle: 'गोपनीयता नीति',
      privacyModalParagraphs: [
        'यह पोर्टल व्यक्तिगत संपर्क विवरण केवल तब एकत्र करता है जब कोई निवासी स्वेच्छा से समस्या फॉर्म जमा करता है।',
        'केवल नाम, फ़ोन या ईमेल, क्षेत्र, श्रेणी और समस्या का विवरण लिया जाता है। कोई वित्तीय या आधार विवरण नहीं मांगा जाता।',
        'दर्ज विवरण का उपयोग केवल वार्ड नं. 32 की नागरिक समस्याओं के उत्तर और समन्वय हेतु किया जाता है।',
      ],
      disclaimerModalTitle: 'जन-जानकारी अस्वीकरण',
      disclaimerModalParagraphs: [
        'यह वेबसाइट शिरोमणि अकाली दल से जुड़े वार्ड नं. 32, चंडीगढ़ का उम्मीदवार जन-जानकारी पोर्टल है।',
        'यह नगर निगम चंडीगढ़ (MCC), राज्य चुनाव आयोग, चंडीगढ़ या भारत निर्वाचन आयोग की आधिकारिक सरकारी वेबसाइट नहीं है।',
        'आधिकारिक मतदान तिथियों, मतदाता सूची और सरकारी अधिसूचनाओं की पुष्टि सदैव संबंधित सरकारी पोर्टलों पर करें।',
      ],
      closeModal: 'बंद करें',
    },
  },
};
