
export interface Education {
  period: string;
  institution: string;
  degree: string;
  score: string;
}

export interface Experience {
  company: string;
  position: string;
  period: string;
  points: string[];
}

export interface Project {
  name: string;
  description: string;
  points: string[];
  tools?: string[];
  playStore?: string;
  appStore?: string;
}

export interface PortfolioData {
  personalInfo: {
    name: string;
    title: string;
    phone: string;
    email: string;
    address: string;
    linkedin: string;
    github?: string;
  };
  profileSummary: string;
  homeSummary: string;
  education: Education[];
  experience: Experience[];
  skills: string[];
  projects: Project[];
  tools: string[];
}

const portfolioData: PortfolioData = {
  personalInfo: {
    name: "SABARINATHAN S",
    title: "Flutter Developer | Immediate Joiner",
    phone: "+91 9345772036",
    email: "sabarivirat2@gmail.com",
    address: "Bengaluru, Karnataka",
    linkedin: "sabarinathan-s-aaa86437b",
    github: "viratsabari18"
  },

  profileSummary:
    "Flutter Developer with 1 year and 10 months of experience building and deploying production-ready Android and iOS applications. Experienced in REST API integration, Firebase, state management, Clean Architecture, payment gateway integration, deep linking, and performance optimization. Hands-on experience delivering mobile applications published on Google Play Store and Apple App Store. Passionate about building scalable, maintainable, and user-friendly mobile applications.",

  homeSummary:
    "I build scalable, high-performance mobile applications using Flutter and Dart. With hands-on experience in production applications, payment integrations, real-time notifications, secure authentication, and offline-first architectures, I focus on delivering seamless user experiences across Android and iOS platforms.",

  education: [
    {
      period: "2021 - 2024",
      institution: "GOVERNMENT COLLEGE OF ENGINEERING, SRIRANGAM",
      degree: "Bachelor of Engineering - Computer Science and Engineering",
      score: "78%"
    },
    {
      period: "2018 - 2021",
      institution: "GOVERNMENT POLYTECHNIC COLLEGE, TRICHY",
      degree: "Diploma in Computer Science",
      score: "83%"
    }
  ],

  experience: [
    {
      company: "BigEye Global Solutions Pvt. Ltd.",
      position: "Flutter Developer",
      period: "Sep 2026 - Dec 2026",
      points: [
        "Developed and delivered Freight Engage Global Network, a production-ready freight forwarding and logistics networking mobile application using Flutter and Dart.",
        "Implemented core business modules including freight quotations, agent networking, company directory, events, job listings, social feeds, and user profile management.",
        "Integrated Razorpay payment gateway for subscription plans, payment verification, and invoice management.",
        "Implemented Firebase Cloud Messaging (FCM), push notifications, deep linking, and referral workflows.",
        "Integrated REST APIs, JWT authentication, secure storage, and Provider state management.",
        "Implemented subscription-based feature access for Basic, Standard, and Elite membership plans.",
        "Optimized application performance using image caching, pagination, debounced search, and reusable widgets.",
        "Managed Android release builds, application testing, debugging, and Google Play Console deployment."
      ]
    },

    {
      company: "IMM Recruitments",
      position: "Flutter Developer Intern",
      period: "Apr 2026 - Jun 2026",
      points: [
        "Developed and enhanced 10+ production-ready features and modules for Android and iOS applications using Flutter and Dart.",
        "Collaborated with a 5-member cross-functional team of developers and QA engineers to deliver production features.",
        "Built 15+ reusable Flutter widgets following Clean Architecture principles to reduce code duplication and accelerate feature development.",
        "Optimized UI rendering and API handling to improve application responsiveness.",
        "Participated in code reviews, debugging, and QA testing to support stable application deployments."
      ]
    },

    {
      company: "BrewsZilla Technologies",
      position: "Software Engineer — Flutter Developer",
      period: "Aug 2024 - Jan 2026",
      points: [
        "Developed and enhanced 15+ production features, improving application stability and responsiveness.",
        "Designed and implemented 50+ responsive UI screens ensuring consistent user experience across Android and iOS devices.",
        "Integrated 20+ REST API endpoints and implemented Keycloak-based Role-Based Access Control (RBAC) authentication.",
        "Improved application security and user access management through robust authentication workflows.",
        "Collaborated with 5+ cross-functional team members, including designers, QA engineers, and backend developers.",
        "Built 40+ reusable Flutter widgets and adaptive layouts to reduce code duplication and improve development efficiency.",
        "Contributed to production application releases on Google Play Store and Apple App Store."
      ]
    }
  ],

  skills: [
    "Flutter",
    "Dart",
    "Android Development",
    "iOS Development",

    // State Management
    "BLoC",
    "Provider",
    "GetX",
    "Riverpod",

    // Backend & API Integration
    "REST APIs",
    "GraphQL",
    "Hasura",
    "Firebase",
    "Cloud Firestore",
    "Firebase Authentication",
    "Firebase Cloud Messaging",

    // Third-party Integrations
    "Razorpay",
    "Payment Gateway Integration",
    "Deep Linking",
    "Push Notifications",
    "Secure Storage",

    // Authentication
    "Keycloak",
    "JWT Authentication",
    "Role-Based Access Control",

    // Databases
    "Hive",
    "SQL",

    // Architecture
    "Clean Architecture",
    "MVVM",
    "Repository Pattern",

    // Performance Optimization
    "Image Caching",
    "Pagination",
    "Debounced Search",
    "Reusable Widgets",
    "Offline-First Architecture",

    // Version Control & Deployment
    "Git",
    "GitHub",
    "GitHub Actions",
    "Google Play Console"
  ],

  projects: [
    {
      name: "Freight Engage Global Network",
      description:
        "Production-ready freight forwarding and global logistics networking platform published on Google Play Store.",

      points: [
        "Developed a Flutter-based logistics networking application connecting freight forwarders, global agents, and logistics companies.",
        "Implemented freight quotation management, including quotation creation, package details, service selection, and submission workflows.",
        "Developed freight agent networking, company directory, events, job listings, and social feed modules.",
        "Integrated Razorpay payment gateway for subscription purchases, payment verification, and invoice management.",
        "Implemented Basic, Standard, and Elite subscription plans with feature-based access control.",
        "Integrated Firebase Cloud Messaging for real-time push notifications and application updates.",
        "Implemented deep linking and referral workflows for seamless user onboarding.",
        "Integrated REST APIs, JWT authentication, secure storage, and Provider state management.",
        "Improved application performance through image caching, pagination, debounced search, and reusable UI components.",
        "Managed Android release builds and Google Play Console deployment."
      ],

      tools: [
        "Flutter",
        "Dart",
        "Provider",
        "REST APIs",
        "Firebase",
        "FCM",
        "Razorpay",
        "JWT Authentication",
        "Secure Storage",
        "Deep Linking",
        "Git",
        "Google Play Console"
      ],

      playStore:
        "https://play.google.com/store/apps/details?id=com.bigeyeglobal.freightengage_app"
    },

    {
      name: "Unfazzed Service Booking App",
      description:
        "Production-ready mobile application for booking and managing on-demand services.",

      points: [
        "Engineered a Flutter application enabling customers to book and manage on-demand services.",
        "Integrated OTP authentication, Firebase services, and 15+ REST APIs for booking, profile, and support functionalities.",
        "Implemented push notifications for booking updates and customer communication.",
        "Improved application performance through image caching and reusable widget architecture.",
        "Collaborated with backend developers to deliver production-ready features and support smooth deployments."
      ],

      tools: [
        "Flutter",
        "Dart",
        "Firebase",
        "Firebase Authentication",
        "FCM",
        "REST APIs",
        "Provider",
        "SharedPreferences"
      ]
    },

    {
      name: "Unfazzed Professional Provider App",
      description:
        "Mobile platform enabling service professionals to manage bookings, schedules, and customer interactions.",

      points: [
        "Built a Flutter-based provider platform enabling service professionals to manage bookings, schedules, and customer interactions.",
        "Implemented OTP authentication and Firebase services for secure onboarding and communication.",
        "Integrated push notifications for booking requests and service updates.",
        "Developed real-time booking and earnings management workflows to improve operational efficiency.",
        "Implemented Provider state management for real-time updates and optimized UI performance."
      ],

      tools: [
        "Flutter",
        "Dart",
        "Firebase",
        "Firebase Authentication",
        "FCM",
        "REST APIs",
        "Provider"
      ]
    },

    {
      name: "BrewsZilla App",
      description:
        "Production-ready mobile application published on Google Play Store and Apple App Store.",

      points: [
        "Developed production-ready Flutter applications supporting business operations and customer engagement across multiple platforms.",
        "Configured Keycloak authentication and Role-Based Access Control for secure access management.",
        "Integrated REST APIs and GraphQL for efficient communication with backend services.",
        "Built 40+ reusable Flutter widgets and adaptive layouts while maintaining consistent UI standards.",
        "Worked closely with designers, QA engineers, and backend developers in Agile environments.",
        "Contributed to Android and iOS application releases."
      ],

      tools: [
        "Flutter",
        "Dart",
        "GraphQL",
        "REST APIs",
        "Firebase",
        "Keycloak",
        "Provider"
      ],

      playStore:
        "https://play.google.com/store/apps/details?id=com.bz.brewszilla",

      appStore:
        "https://apps.apple.com/in/app/brewszilla/id6759702114"
    },

    {
      name: "FieldForce Offline First App",
      description:
        "Offline-first task management application with automatic cloud synchronization.",

      points: [
        "Developed an offline-first Flutter application enabling seamless task management with automatic background synchronization.",
        "Designed a queue-based synchronization architecture supporting CREATE, UPDATE, and DELETE operations.",
        "Integrated Hive and Firebase Firestore to support offline functionality and cloud synchronization.",
        "Built a SyncManager service to process queued operations and improve synchronization reliability.",
        "Implemented reactive UI updates using GetX, including live synchronization status indicators and dynamic filtering."
      ],

      tools: [
        "Flutter",
        "Dart",
        "Hive",
        "Firebase Firestore",
        "GetX",
        "BLoC"
      ]
    }
  ],

  tools: [
    "Flutter",
    "Dart",
    "Firebase",
    "Cloud Firestore",
    "Firebase Cloud Messaging",
    "GraphQL",
    "Hasura",
    "REST APIs",
    "Hive",
    "BLoC",
    "Provider",
    "GetX",
    "Riverpod",
    "Razorpay",
    "Keycloak",
    "JWT Authentication",
    "Flutter Secure Storage",
    "Git",
    "GitHub",
    "GitHub Actions",
    "Google Play Console",
    "Postman",
    "Bruno",
    "Android Studio",
    "VS Code",
    "Draw.io",
    "PgAdmin"
  ]
};

export default portfolioData;
