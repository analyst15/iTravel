import { VisaApplication, TravelPackage } from "./types";

export interface DestinationProfile {
  id: string;
  name: string;
  flag: string;
  embassyFee: string;
  consultationFee: string;
  processingTime: string;
  visaTypes: string[];
  checklist: string[];
  description: string;
}

export const DESTINATIONS: DestinationProfile[] = [
  {
    id: "usa",
    name: "United States (USA)",
    flag: "🇺🇸",
    embassyFee: "$185 (KES 24,050)",
    consultationFee: "KES 15,000",
    processingTime: "15 - 30 Business Days (Appointment dependent)",
    visaTypes: ["B1/B2 Visitor", "F1 Student Visa", "Transit Visa", "J1 Exchange"],
    description: "Specialized assistance for DS-160 processing, SEVIS fee, visa interview coaching, and scheduling. High appointment availability coordination.",
    checklist: [
      "Valid Current Passport (at least 6 months validity)",
      "DS-160 Confirmation Page",
      "One Digital & Printed Photo (2x2 inches, white background)",
      "Embassy Visa Fee Payment Receipt",
      "I-20 Form (For F1 Students only)",
      "SEVIS fee proof of payment (For Students)",
      "Bank statements showing minimum 6 months of consistent active funds",
      "Proof of ties (Employment contract, land title deeds, or marriage certificate)"
    ]
  },
  {
    id: "uk",
    name: "United Kingdom (UK)",
    flag: "🇬🇧",
    embassyFee: "£115 (KES 19,550) for 6 Months",
    consultationFee: "KES 15,000",
    processingTime: "10 - 15 Business Days (Standard)",
    visaTypes: ["Standard Visitor", "Student Visa", "Business Visit"],
    description: "Complete dossier preparation for UK Visas and Immigration (UKVI). Biometrics appointment scheduling at VFS Global Nairobi.",
    checklist: [
      "Valid Current Passport with blank pages",
      "Detailed Travel Itinerary (Do not purchase flights yet)",
      "Letter of Employment or business registration details",
      "Consistent 6 Months Bank Statements (Main factor)",
      "Tuberculosis test results (From IOM Nairobi for stays over 6 months)",
      "Proof of accommodation / Invitation card from UK host",
      "Detailed financial calculations showing affordability"
    ]
  },
  {
    id: "schengen",
    name: "Schengen States (France/Germany/Italy)",
    flag: "🇪🇺",
    embassyFee: "€90 (KES 12,600)",
    consultationFee: "KES 15,000",
    processingTime: "14 - 21 Calendar Days",
    visaTypes: ["Schengen Visitor (C-Type)", "Business Visa", "Study / Short Stay"],
    description: "Comprehensive assistance for TLScontact / VFS Global biometrics queue, compliant travel medical insurance (coverage €30,000), flight reservations, and non-prepaid hotel vouchers.",
    checklist: [
      "Completed & Signed Schengen Application Form",
      "Two biometric passport photos (3.5 x 4.5 cm)",
      "Compliant Travel Health Insurance (covers €30,000 minimum)",
      "Confirmed Flight Reservation (round trip booking)",
      "Confirmed Hotel Reservation or Host invitation (Attestation d'accueil)",
      "Active 3-6 Months certified Personal Bank Statements",
      "No Objection Letter from employer with lease/vacation dates",
      "Kenya Alien card or National ID copy"
    ]
  },
  {
    id: "canada",
    name: "Canada",
    flag: "🇨🇦",
    embassyFee: "$100 CAD + $85 CAD Biometrics (Total KES 17,500)",
    consultationFee: "KES 20,000",
    processingTime: "4 - 8 Weeks",
    visaTypes: ["Temporary Resident (Visitor)", "Study Permit", "Express Entry Consult"],
    description: "Detailed submission through the IRCC portal. Assistance inside GCKey, drafting of SOPs (Statement of Purpose), and family ties documentation.",
    checklist: [
      "Passport scan (include all historic visas / stamps)",
      "Family Information Form (IMM 5645)",
      "Purpose of Travel Statement (SOP Essay - crucial for Canada)",
      "Letter of Acceptance (LOA) from DLI (for Students)",
      "Letter of employment (showing salary, rank, and length)",
      "Averaged 4 months certified Bank statement showing clean balances",
      "Property ownership papers (Valuations, titles) - strong asset proof"
    ]
  },
  {
    id: "morocco",
    name: "Morocco",
    flag: "🇲🇦",
    embassyFee: "KES 4,500",
    consultationFee: "KES 10,000",
    processingTime: "5 - 8 Business Days",
    visaTypes: ["Tourist e-Visa", "Embassy Sticker Visa"],
    description: "Quick processing for both e-Visa eligibility for Kenyans with US/UK/Schengen valid entries, and direct consular sticker applications.",
    checklist: [
      "Original Passport plus copies",
      "E-visa approval (if using resident visa shortcut)",
      "Two recent passport photos on white background",
      "Detailed return air itinerary",
      "Certified bank statements (3 months minimal)",
      "Hotel ticket confirmations"
    ]
  },
  {
    id: "dubai",
    name: "Dubai (UAE)",
    flag: "🇦🇪",
    embassyFee: "$130 (KES 16,900)",
    consultationFee: "KES 5,000",
    processingTime: "2 - 3 Business Days (Express)",
    visaTypes: ["30-Day Single Entry", "90-Day Single Entry", "Transit e-Visa"],
    description: "Seamless single/multiple entry electronic visas. Minimal documentation required. 100% processing guarantee.",
    checklist: [
      "Clean Color scan of Passport Bio-Data page",
      "Recent passport photo with white background (digital scan)",
      "Confirmed return Flight Ticket with Emirates / FlyDubai",
      "National Identity Card copy"
    ]
  },
  {
    id: "australia",
    name: "Australia",
    flag: "🇦🇺",
    embassyFee: "$190 AUD (KES 16,500)",
    consultationFee: "KES 15,000",
    processingTime: "15 - 25 Business Days",
    visaTypes: ["Visitor Visa (Subclass 600)", "Student Visa (Subclass 500)"],
    description: "Expert guidance for Australian Department of Home Affairs (ImmiAccount) submission. Detailed ties and itinerary compilation.",
    checklist: [
      "Valid Current Passport scan",
      "National ID or Aliens Registration card copy",
      "Full family composition details (ImmiAccount)",
      "Detailed travel itinerary and proof of planned activities",
      "Certified bank statements (6-months consistent stream)",
      "Letter from employer confirming tenure and approved leave"
    ]
  }
];

export const TRAVEL_PACKAGES: TravelPackage[] = [
  {
    id: "mombasa-beach",
    title: "Mombasa Coastal Sands Extravaganza",
    destination: "Mombasa, Kenya",
    price: "KES 45,000",
    days: "5 Days / 4 Nights",
    imageUrl: "https://images.unsplash.com/photo-1540553016722-983e48a2cd10?auto=format&fit=crop&w=800&q=80",
    features: [
      "Luxury beachfront 4-star resort stay",
      "Daily gourmet half-board buffet",
      "SGR VIP trains roundtrip tickets included",
      "Dhow cruise with fresh seafood lunch",
      "Compliant travel coordinator guidance"
    ]
  },
  {
    id: "dubai-shopping",
    title: "Dubai Skyline & Safari Adventure",
    destination: "Dubai, UAE",
    price: "KES 145,000",
    days: "6 Days / 5 Nights",
    imageUrl: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    features: [
      "Dubai Tourist Visa processing included",
      "Return flight tickets from Nairobi (NBO)",
      "Desert Safari with BBQ dinner & belly dance",
      "Burj Khalifa observation deck tickets",
      "Daily guided shopping transfers"
    ]
  },
  {
    id: "paris-romance",
    title: "Parisienne Romance & Eiffel Lights",
    destination: "Paris, France",
    price: "KES 210000",
    days: "8 Days / 7 Nights",
    imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
    features: [
      "Compliant Schengen Visa Insurance included",
      "TLScontact biometrics appointment assistance",
      "4-star hotel in Paris CBD (La Défense area)",
      "Seine River night cruise with champagne",
      "Louvre Museum fast-track tickets"
    ]
  }
];

export const MOCK_APPLICATIONS: VisaApplication[] = [
  {
    id: "GTV-2026-WAM",
    applicantName: "Wambua Caleb Mwenza",
    email: "wambua.mwenza@gmail.com",
    phone: "+254 712 345 678",
    passportNumber: "AK4890213",
    destination: "United Kingdom (UK)",
    visaType: "Standard Visitor",
    status: "Vetting Documents",
    notes: "Client has provided 6 months bank statement showing solid regular salary deposits from Safaricom. Statement of purpose currently being audited by Lead Consultant Wycliffe. Biometrics date targeting VFS Global Nairobi on July 2nd.",
    createdAt: "2026-06-15T11:20:00Z",
    files: [
      { name: "Wambua_Passport_Scan.pdf", type: "Passport", uploaded: true },
      { name: "Salary_BankState_Safaricom_6M.pdf", type: "Bank Statement", uploaded: true },
      { name: "Mombasa_LandTitle_MutualTie.pdf", type: "Employment Letter", uploaded: true },
      { name: "Biometric_Photo_UKStyle.jpg", type: "Photo", uploaded: true }
    ],
    logs: [
      {
        status: "Received",
        date: "2026-06-15T11:20:00Z",
        description: "Visa submission payload received. Dossier registry #GT-9231 setup completed.",
        updatedBy: "System Automator"
      },
      {
        status: "In Review",
        date: "2026-06-15T14:35:00Z",
        description: "Consultant allocated. Initiated mandatory financial threshold review.",
        updatedBy: "Wycliffe N. (SVP Visas)"
      },
      {
        status: "Vetting Documents",
        date: "2026-06-16T09:15:00Z",
        description: "Checking authenticity of Safaricom Employment reference. Statements audited. Small issue with salary deposit dates was clarified by applicant's payslip. Added to dossier.",
        updatedBy: "Wycliffe N. (SVP Visas)"
      }
    ]
  },
  {
    id: "GTV-2026-KIP",
    applicantName: "Kiplagat Faith Jeruto",
    email: "f.jeruto@uonbi.ac.ke",
    phone: "+254 734 987 654",
    passportNumber: "AL2014890",
    destination: "Canada",
    visaType: "Study Permit",
    status: "Submitted to Embassy",
    notes: "Faith Jeruto has received full admission to the University of Alberta for MSc Bioinformatics. Funding holds a sponsor guarantee of KES 3.5 Million from Jeruto Farms Ltd with certified audited tax logs. Biometrics captured at VFS global Nairobi on June 5th. IRCC submission confirmed.",
    createdAt: "2026-05-20T08:00:00Z",
    files: [
      { name: "Jeruto_Passport.pdf", type: "Passport", uploaded: true },
      { name: "Jeruto_Farms_AuditedBank_3M.pdf", type: "Bank Statement", uploaded: true },
      { name: "Uni_Alberta_Admission_Letter.pdf", type: "Employment Letter", uploaded: true },
      { name: "Faith_Photo_IRCC.jpg", type: "Photo", uploaded: true }
    ],
    logs: [
      {
        status: "Received",
        date: "2026-05-20T08:00:00Z",
        description: "Canada Study permit dossier submitted.",
        updatedBy: "System Admin"
      },
      {
        status: "In Review",
        date: "2026-05-22T10:00:00Z",
        description: "GCKey portal entry drafted. SOP reviewed. Recommended some minor updates in family tie sections which were applied.",
        updatedBy: "Gladys A. (Lead Study Visa)"
      },
      {
        status: "Appointment Booked",
        date: "2026-05-28T14:00:00Z",
        description: "Biometrics appointment secured for June 5th at Canada Visa Application Centre (VFS Nairobi).",
        updatedBy: "Gladys A. (Lead Study Visa)"
      },
      {
        status: "Submitted to Embassy",
        date: "2026-06-08T16:12:00Z",
        description: "Visa application submitted into GCKey. Biometrics matched successfully. Application tracking portal (IRCC) updated to: IN PROCESSING.",
        updatedBy: "Gladys A. (Lead Study Visa)"
      }
    ]
  },
  {
    id: "GTV-2026-NYA",
    applicantName: "Nyambura Grace Wangari",
    email: "info.grace@conceptskenya.co.ke",
    phone: "+254 700 112 233",
    passportNumber: "AJ9043210",
    destination: "United States (USA)",
    visaType: "B1/B2 Visitor",
    status: "Approved & Passport Ready",
    notes: "Grace had business invitation for tech summit in Austin, Texas. Fully prepped through mock interview questions. Interview scheduled and passed at US Embassy Gigiri, Nairobi on June 12th. DHL pickup notification issued.",
    createdAt: "2026-04-10T15:30:00Z",
    files: [
      { name: "Wangari_Passport_Renewed.pdf", type: "Passport", uploaded: true },
      { name: "Austin_Summit_Invitation.pdf", type: "Employment Letter", uploaded: true },
      { name: "Grace_Digital_USPhoto.jpg", type: "Photo", uploaded: true }
    ],
    logs: [
      {
        status: "Received",
        date: "2026-04-10T15:30:00Z",
        description: "US B1/B2 Visa dossier recorded. Target: US Embassy Nairobi Gigiri.",
        updatedBy: "System"
      },
      {
        status: "In Review",
        date: "2026-04-12T11:15:00Z",
        description: "DS-160 setup completed. Client has solid corporate revenues in Nairobi (Concepts Kenya Ltd).",
        updatedBy: "Muli J. (Senior Associate)"
      },
      {
        status: "Appointment Booked",
        date: "2026-04-18T16:00:00Z",
        description: "Emergency appointment waitlist coordination successful. Appt scheduled for Friday June 12th at 08:30 AM in US Embassy Gigiri.",
        updatedBy: "Muli J. (Senior Associate)"
      },
      {
        status: "Submitted to Embassy",
        date: "2026-06-12T09:00:00Z",
        description: "Interview completed. Client reports Visa Approved! Passport retained for visa printing.",
        updatedBy: "Nyambura Grace (Self)"
      },
      {
        status: "Approved & Passport Ready",
        date: "2026-06-16T15:32:00Z",
        description: "Printed passport collected from Embassy by DHL courier. Visa issued successfully! Deliverable ready for client collection at our CBD hub.",
        updatedBy: "Muli J. (Senior Associate)"
      }
    ]
  }
];
