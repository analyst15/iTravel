export type VisaStatus =
  | "Received"
  | "In Review"
  | "Vetting Documents"
  | "Appointment Booked"
  | "Submitted to Embassy"
  | "Embassy Processing"
  | "Approved & Passport Ready"
  | "Closed & Dispatched";

export interface TimelineLog {
  status: VisaStatus;
  date: string;
  description: string;
  updatedBy: string;
}

export interface VisaApplication {
  id: string; // e.g. GTV-729-NARO
  applicantName: string;
  email: string;
  phone: string;
  passportNumber: string;
  destination: string; // e.g. "Schengen - France"
  visaType: string;    // e.g. "Tourist Visa"
  status: VisaStatus;
  notes: string;
  createdAt: string;
  logs: TimelineLog[];
  // Mock file attachments data
  files: {
    name: string;
    type: "Passport" | "Bank Statement" | "Photo" | "Employment Letter" | "Flight Booking";
    uploaded: boolean;
  }[];
}

export interface CounselorMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface TravelPackage {
  id: string;
  title: string;
  destination: string;
  price: string;
  days: string;
  imageUrl: string;
  features: string[];
}
