export interface ConsultationFormData {
  fullName: string;
  phone: string;
  email: string;
  preferredContact: 'Text' | 'Phone' | 'Email';
  tattooType: 'New Custom Piece' | 'Cover-Up' | 'Touch-Up / Extension' | 'Piercing Consultation';
  style: string;
  preferredArtist: string;
  placement: string;
  approxSize: string;
  colorType: 'Black & Grey' | 'Full Color' | 'Not Sure Yet';
  conceptDescription: string;
  preferredDays: string[];
  referenceImages: string[];
  consentGiven: boolean;
}

export interface ConsultationLead extends ConsultationFormData {
  id: string;
  submittedAt: string;
  status: 'New' | 'Artist Reviewing' | 'Contacted' | 'Booked';
  urgencyScore: 'Standard' | 'High' | 'Walk-In Priority';
  routingTag: string;
}

export interface StudioStatus {
  walkInsActive: boolean;
  walkInMessage: string;
  chairsAvailable: number;
  announcement: string;
}
