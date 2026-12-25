import { Industry } from "@/types";

export const industriesData: Industry[] = [
  {
    id: "manufacturing",
    slug: "manufacturing",
    name: "Manufacturing & Industrial",
    icon: "Factory",
    headline: "Ruggedized Infrastructure for Heavy Industry",
    description: "Multi-acre fiber optic networks, harsh-environment IP67 surveillance, AI worker safety monitoring, and seamless ERP machine integration.",
    keyBenefits: [
      "Armored fiber backbones immune to electrical EMI interference",
      "Thermal and flame-detection AI cameras in critical boiler zones",
      "Shift-based biometric turnstiles syncing with plant payroll"
    ],
    solutionsProvided: [
      "Plant-wide Structured Cabling",
      "Industrial NVR/DVR Setup",
      "Perimeter Intrusion Radar",
      "Comprehensive Annual Maintenance"
    ],
    image: "/images/industries/manufacturing-industrial.png"
  },
  {
    id: "financial-services",
    slug: "financial-services",
    name: "Banking & Financial Services",
    icon: "Building2",
    headline: "Ultra-Low Latency & Tier-4 Network Security",
    description: "Zero-loss data conduits, multi-factor vault access control, 24/7 forensic recording, and encrypted inter-branch connectivity.",
    keyBenefits: [
      "Strict network segmentation compliant with RBI/financial mandates",
      "Multi-custodian biometric and dual-key digital vault access",
      "180-day forensic CCTV retention with tamper-evident hashing"
    ],
    solutionsProvided: [
      "Zero-Latency Core Switching",
      "Next-Gen UTM Firewalls",
      "Vault Biometrics & EM Locks",
      "Disaster Recovery Mirroring"
    ],
    image: "/images/industries/banking-financial.png"
  },
  {
    id: "healthcare",
    slug: "healthcare",
    name: "Healthcare & Pharmaceuticals",
    icon: "HeartPulse",
    headline: "High-Availability Hospital IT & Patient Security",
    description: "Cleanroom-grade structured cabling, sensitive patient record encryption, maternity ward RFID security, and medical imaging storage.",
    keyBenefits: [
      "24/7 zero-packet-drop networks for real-time telemetry and surgical suites",
      "Strict access control for restricted medicine pharmacies & labs",
      "HIPAA/NABH-aligned data privacy and backup protocols"
    ],
    solutionsProvided: [
      "Medical Grade Wi-Fi 6",
      "Access Control for OT/ICU",
      "High-Density SAN Storage",
      "Nurse-Call Intercom Integration"
    ],
    image: "/images/industries/healthcare-pharma.png"
  },
  {
    id: "real-estate",
    slug: "real-estate",
    name: "Commercial & Residential Real Estate",
    icon: "Building",
    headline: "Smart Townships & Luxury Residential Security",
    description: "IP video door phone infrastructure, automated ANPR vehicle barrier gates, clubhouse biometric access, and perimeter surveillance.",
    keyBenefits: [
      "Direct resident mobile app audio-video visitor verification",
      "Automated license plate recognition for barrier gate opening",
      "Central security console monitoring all towers from one dashboard"
    ],
    solutionsProvided: [
      "IP Video Door Phone (VDP)",
      "ANPR Boom Barriers",
      "Basement & Lobby CCTV",
      "Resident Intercom Networks"
    ],
    image: "/images/industries/commercial-residential.png"
  },
  {
    id: "corporate",
    slug: "corporate",
    name: "Corporate Headquarters & IT Parks",
    icon: "Briefcase",
    headline: "Seamless Collaboration & Hybrid Workforce Networks",
    description: "High-density enterprise Wi-Fi, intelligent boardroom conferencing, SD-WAN multi-branch links, and full ITFMS facility management.",
    keyBenefits: [
      "Zero-configuration seamless roaming across multi-story campuses",
      "Dedicated on-site resident engineers for rapid ticket resolution",
      "Comprehensive Annual Maintenance Contracts (AMC)"
    ],
    solutionsProvided: [
      "Enterprise Wi-Fi & Switching",
      "Smart Boardroom AV Systems",
      "Workstation & Laptop Supply",
      "IT Facility Management (ITFMS)"
    ],
    image: "/images/industries/corporate-headquarters.png"
  }
];
