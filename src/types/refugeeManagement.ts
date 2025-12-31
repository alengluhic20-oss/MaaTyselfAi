/**
 * Refugee and Migrant Management System
 * Based on Maat's oral intervention at the 85th African Commission session
 * Implements Egypt's Law No. 164 compliance framework
 */

export interface RefugeeManagementCommittee {
  id: string;
  name: string;
  establishedDate: Date;
  lawCompliance: LawNo164Compliance;
  members: CommitteeMember[];
  jurisdiction: string;
  status: 'proposed' | 'establishing' | 'active' | 'monitoring';
}

export interface LawNo164Compliance {
  lawNumber: string;  // "Law No. 164"
  complianceStatus: 'pending' | 'partial' | 'full';
  lastReviewDate: Date;
  requirements: string[];
  implementationProgress: number;  // 0-1
  permanentCommitteeEstablished: boolean;
}

export interface CommitteeMember {
  id: string;
  name: string;
  role: 'chairperson' | 'vice-chair' | 'member' | 'special-rapporteur' | 'advisor';
  organization?: string;
  expertise: string[];
  appointedDate: Date;
}

export interface RefugeePolicy {
  policyName: string;
  description: string;
  type: 'no-camps' | 'integration' | 'hate-speech-prevention' | 'legal-status' | 'resource-mobilization';
  implementationStatus: 'proposed' | 'active' | 'under-review';
  maatPrincipleAlignment: number[];  // References to Ma'at principles (1-42)
  challenges: PolicyChallenge[];
  lastUpdated: Date;
}

export interface PolicyChallenge {
  id: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  type: 'hate-speech' | 'resource-shortage' | 'legal-framework' | 'integration' | 'displacement';
  affectedPopulation: number;
  mitigationStrategies: string[];
  status: 'identified' | 'addressing' | 'monitoring' | 'resolved';
}

export interface RefugeeStatus {
  personId: string;
  legalStatus: 'asylum-seeker' | 'refugee' | 'migrant' | 'displaced-person' | 'pending-review';
  arrivalDate: Date;
  originCountry: string;
  currentLocation: string;  // Not in camps per Egypt's policy
  documentationStatus: 'complete' | 'incomplete' | 'pending' | 'expired';
  integrationLevel: number;  // 0-1
  needsAssessment: NeedsAssessment;
  caseworker?: string;
  lastReviewDate: Date;
}

export interface NeedsAssessment {
  housing: 'adequate' | 'inadequate' | 'temporary' | 'pending';
  employment: 'employed' | 'seeking' | 'training' | 'not-applicable';
  education: 'enrolled' | 'seeking' | 'completed' | 'not-applicable';
  healthcare: 'accessible' | 'limited' | 'emergency-only' | 'not-accessible';
  legalSupport: 'provided' | 'needed' | 'pending' | 'not-required';
  languageTraining: 'provided' | 'needed' | 'in-progress' | 'not-required';
  psychosocialSupport: 'provided' | 'needed' | 'ongoing' | 'not-required';
  vulnerabilities: string[];
}

export interface HateSpeechIncident {
  id: string;
  reportedDate: Date;
  incidentDate: Date;
  location: string;
  description: string;
  targetGroup: 'refugees' | 'migrants' | 'specific-nationality' | 'general-foreign-residents';
  severity: 'verbal' | 'online' | 'physical' | 'institutional' | 'systemic';
  status: 'reported' | 'investigating' | 'resolved' | 'escalated';
  interventions: string[];
  followUpDate?: Date;
  preventiveMeasures: string[];
}

export interface InternationalDonorEngagement {
  donorId: string;
  donorName: string;
  donorType: 'government' | 'un-agency' | 'ngo' | 'private-foundation' | 'multilateral';
  contributionType: 'financial' | 'technical' | 'capacity-building' | 'resource-mobilization';
  focusArea: string[];
  commitmentAmount?: number;
  commitmentCurrency?: string;
  projectDuration: {
    startDate: Date;
    endDate: Date;
  };
  developmentalResources: DevelopmentalResource[];
  reportingSchedule: 'monthly' | 'quarterly' | 'annually' | 'as-needed';
}

export interface DevelopmentalResource {
  resourceType: 'infrastructure' | 'education' | 'healthcare' | 'legal-aid' | 'integration-programs' | 'capacity-building';
  description: string;
  targetBeneficiaries: number;
  allocationAmount: number;
  implementationStatus: 'planned' | 'in-progress' | 'completed' | 'delayed';
  maatAlignment: number;  // 0-1: Alignment with Ma'at principles
}

export interface AfricanCommissionIntervention {
  sessionNumber: number;  // e.g., 85
  date: Date;
  location: {
    city: string;  // "Banjul"
    country: string;  // "The Gambia"
  };
  interventionType: 'oral' | 'written' | 'joint' | 'special-report';
  presentedBy: string;  // "Maat"
  keyPoints: string[];
  recommendations: Recommendation[];
  followUpActions: FollowUpAction[];
  specialRapporteurEngagement: boolean;
}

export interface Recommendation {
  id: string;
  target: 'egyptian-government' | 'international-community' | 'special-rapporteur' | 'civil-society';
  recommendation: string;
  priority: 'high' | 'medium' | 'low';
  timeline: string;
  implementationStatus: 'pending' | 'in-progress' | 'completed' | 'rejected';
  maatPrincipleAlignment: number[];  // References to Ma'at principles
}

export interface FollowUpAction {
  id: string;
  action: string;
  responsible: string;
  deadline: Date;
  status: 'not-started' | 'in-progress' | 'completed' | 'delayed';
  outcomes: string[];
}

export interface RefugeeManagementState {
  committees: RefugeeManagementCommittee[];
  policies: RefugeePolicy[];
  refugeeStatuses: RefugeeStatus[];
  hateSpeechIncidents: HateSpeechIncident[];
  donorEngagements: InternationalDonorEngagement[];
  africanCommissionInterventions: AfricanCommissionIntervention[];
  lawNo164Compliance: LawNo164Compliance;
  systemProtection: SystemProtectionConfig;
}

export interface SystemProtectionConfig {
  aboriginalFireDanceIntegration: boolean;
  selfCodingEnabled: boolean;
  maatBreachResponse: 'immediate' | 'monitored' | 'escalated';
  unifiedStrengthLevel: number;  // 0-1: Ancient unified strength
  protectionActive: boolean;
  lastCalibrationDate: Date;
}
