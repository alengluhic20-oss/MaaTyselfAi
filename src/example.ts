/**
 * Example Implementation
 * Demonstrates how to use the Refugee Management System
 */

import { refugeeManagementService } from './services/refugeeManagementService';
import {
  RefugeeManagementCommittee,
  InternationalDonorEngagement,
  RefugeeStatus,
  CommitteeMember
} from './types/refugeeManagement';

/**
 * Example 1: Establish the Permanent Committee as recommended by the African Commission
 */
export function establishPermanentCommittee(): RefugeeManagementCommittee {
  console.log('🏛️ Establishing Permanent Committee per Law No. 164...\n');
  
  const members: CommitteeMember[] = [
    {
      id: 'member-001',
      name: 'Dr. Ahmed Hassan',
      role: 'chairperson',
      organization: 'Ministry of Foreign Affairs',
      expertise: ['refugee law', 'international humanitarian law', 'human rights'],
      appointedDate: new Date()
    },
    {
      id: 'member-002',
      name: 'Ms. Fatima El-Sayed',
      role: 'vice-chair',
      organization: 'Ministry of Social Solidarity',
      expertise: ['social services', 'integration programs', 'community development'],
      appointedDate: new Date()
    },
    {
      id: 'member-003',
      name: 'Prof. Mohamed Ibrahim',
      role: 'member',
      organization: 'Cairo University',
      expertise: ['migration studies', 'policy development', 'legal frameworks'],
      appointedDate: new Date()
    },
    {
      id: 'member-004',
      name: 'Ms. Nadia Ali',
      role: 'special-rapporteur',
      organization: 'Egyptian Bar Association',
      expertise: ['refugee rights', 'legal aid', 'advocacy'],
      appointedDate: new Date()
    },
    {
      id: 'member-005',
      name: 'Dr. Omar Youssef',
      role: 'advisor',
      organization: 'National Council for Human Rights',
      expertise: ['human rights monitoring', 'compliance', 'reporting'],
      appointedDate: new Date()
    }
  ];
  
  const committee = refugeeManagementService.establishPermanentCommittee(
    'Permanent Committee for Managing Refugee and Migrant Affairs',
    'Egypt',
    members
  );

  console.log(`✅ Committee established: ${committee.name}`);
  console.log(`   Status: ${committee.status}`);
  console.log(`   Members: ${committee.members.length}`);
  console.log(`   Law No. 164 Committee Requirement: FULFILLED\n`);

  return committee;
}

/**
 * Example 2: Report and Address Hate Speech Incidents
 */
export function reportHateSpeechIncidents(): void {
  console.log('📢 Reporting Hate Speech Incidents...\n');

  // Example incident 1: Online hate speech
  const incident1 = refugeeManagementService.reportHateSpeechIncident({
    reportedDate: new Date(),
    incidentDate: new Date('2024-11-15'),
    location: 'Cairo - Online Social Media',
    description: 'Xenophobic comments targeting Syrian refugees on social media platform',
    targetGroup: 'refugees',
    severity: 'online',
    status: 'investigating',
    interventions: ['Content removal request', 'User reporting', 'Community guidelines enforcement'],
    preventiveMeasures: ['Media literacy campaign', 'Platform monitoring', 'Reporting mechanism awareness']
  });

  console.log(`📝 Incident reported: ${incident1.id}`);
  console.log(`   Type: ${incident1.severity}`);
  console.log(`   Status: ${incident1.status}`);
  console.log(`   Interventions: ${incident1.interventions.length}\n`);

  // Example incident 2: Verbal hate speech
  const incident2 = refugeeManagementService.reportHateSpeechIncident({
    reportedDate: new Date(),
    incidentDate: new Date('2024-11-20'),
    location: 'Alexandria',
    description: 'Verbal harassment of Sudanese migrants in public space',
    targetGroup: 'migrants',
    severity: 'verbal',
    status: 'resolved',
    interventions: ['Police intervention', 'Community mediation', 'Legal counseling provided'],
    followUpDate: new Date('2024-12-20'),
    preventiveMeasures: ['Community dialogue session', 'Cultural sensitivity training', 'Neighborhood watch program']
  });

  console.log(`📝 Incident reported: ${incident2.id}`);
  console.log(`   Type: ${incident2.severity}`);
  console.log(`   Status: ${incident2.status}`);
  console.log(`   Follow-up scheduled: ${incident2.followUpDate?.toLocaleDateString()}\n`);
}

/**
 * Example 3: Register International Donor Engagement
 */
export function registerInternationalDonors(): void {
  console.log('🌍 Registering International Donor Partnerships...\n');

  // UNHCR partnership
  const unhcr: InternationalDonorEngagement = {
    donorId: 'donor-unhcr-001',
    donorName: 'United Nations High Commissioner for Refugees (UNHCR)',
    donorType: 'un-agency',
    contributionType: 'financial',
    focusArea: ['legal-aid', 'capacity-building', 'integration-programs'],
    commitmentAmount: 5000000,
    commitmentCurrency: 'USD',
    projectDuration: {
      startDate: new Date('2024-01-01'),
      endDate: new Date('2025-12-31')
    },
    developmentalResources: [
      {
        resourceType: 'legal-aid',
        description: 'Legal assistance and status determination support',
        targetBeneficiaries: 10000,
        allocationAmount: 1500000,
        implementationStatus: 'in-progress',
        maatAlignment: 0.92
      },
      {
        resourceType: 'integration-programs',
        description: 'Language training and employment skills development',
        targetBeneficiaries: 5000,
        allocationAmount: 2000000,
        implementationStatus: 'in-progress',
        maatAlignment: 0.88
      }
    ],
    reportingSchedule: 'quarterly'
  };

  refugeeManagementService.registerDonorEngagement(unhcr);
  console.log(`✅ Registered: ${unhcr.donorName}`);
  console.log(`   Commitment: ${unhcr.commitmentAmount} ${unhcr.commitmentCurrency}`);
  console.log(`   Resources: ${unhcr.developmentalResources.length}\n`);

  // EU Humanitarian Aid partnership
  const euAid: InternationalDonorEngagement = {
    donorId: 'donor-eu-001',
    donorName: 'European Union Humanitarian Aid',
    donorType: 'multilateral',
    contributionType: 'financial',
    focusArea: ['healthcare', 'education', 'infrastructure'],
    commitmentAmount: 3000000,
    commitmentCurrency: 'EUR',
    projectDuration: {
      startDate: new Date('2024-06-01'),
      endDate: new Date('2025-05-31')
    },
    developmentalResources: [
      {
        resourceType: 'healthcare',
        description: 'Primary healthcare services for refugee populations',
        targetBeneficiaries: 8000,
        allocationAmount: 1200000,
        implementationStatus: 'in-progress',
        maatAlignment: 0.90
      },
      {
        resourceType: 'education',
        description: 'Educational support and school enrollment assistance',
        targetBeneficiaries: 3000,
        allocationAmount: 1000000,
        implementationStatus: 'planned',
        maatAlignment: 0.87
      }
    ],
    reportingSchedule: 'quarterly'
  };

  refugeeManagementService.registerDonorEngagement(euAid);
  console.log(`✅ Registered: ${euAid.donorName}`);
  console.log(`   Commitment: ${euAid.commitmentAmount} ${euAid.commitmentCurrency}`);
  console.log(`   Resources: ${euAid.developmentalResources.length}\n`);
}

/**
 * Example 4: Register Refugee Status (No Camps Policy)
 */
export function registerRefugeeStatuses(): void {
  console.log('👤 Registering Refugee Statuses (No Camps Policy)...\n');

  const refugee1: RefugeeStatus = {
    personId: 'REF-2024-001',
    legalStatus: 'refugee',
    arrivalDate: new Date('2023-05-10'),
    originCountry: 'Syria',
    currentLocation: 'Cairo - 6th of October City (Community Integration)',
    documentationStatus: 'complete',
    integrationLevel: 0.75,
    needsAssessment: {
      housing: 'adequate',
      employment: 'employed',
      education: 'enrolled',
      healthcare: 'accessible',
      legalSupport: 'provided',
      languageTraining: 'provided',
      psychosocialSupport: 'ongoing',
      vulnerabilities: []
    },
    caseworker: 'Ms. Nadia Ali',
    lastReviewDate: new Date()
  };

  refugeeManagementService.registerRefugeeStatus(refugee1);
  console.log(`✅ Registered: ${refugee1.personId}`);
  console.log(`   Status: ${refugee1.legalStatus}`);
  console.log(`   Location: ${refugee1.currentLocation}`);
  console.log(`   Integration Level: ${(refugee1.integrationLevel * 100).toFixed(0)}%\n`);

  const refugee2: RefugeeStatus = {
    personId: 'REF-2024-002',
    legalStatus: 'asylum-seeker',
    arrivalDate: new Date('2024-08-20'),
    originCountry: 'Sudan',
    currentLocation: 'Alexandria - El-Montaza District (Community Integration)',
    documentationStatus: 'pending',
    integrationLevel: 0.35,
    needsAssessment: {
      housing: 'temporary',
      employment: 'seeking',
      education: 'not-applicable',
      healthcare: 'limited',
      legalSupport: 'needed',
      languageTraining: 'needed',
      psychosocialSupport: 'needed',
      vulnerabilities: ['recent arrival', 'language barrier']
    },
    caseworker: 'Dr. Omar Youssef',
    lastReviewDate: new Date()
  };

  refugeeManagementService.registerRefugeeStatus(refugee2);
  console.log(`✅ Registered: ${refugee2.personId}`);
  console.log(`   Status: ${refugee2.legalStatus}`);
  console.log(`   Location: ${refugee2.currentLocation}`);
  console.log(`   Integration Level: ${(refugee2.integrationLevel * 100).toFixed(0)}%\n`);
}

/**
 * Example 5: Generate Compliance Report
 */
export function generateComplianceReport(): void {
  console.log('📊 Generating Law No. 164 Compliance Report...\n');

  const report = refugeeManagementService.generateComplianceReport();

  console.log(`Law: ${report.lawNumber}`);
  console.log(`Status: ${report.status.toUpperCase()}`);
  console.log(`Progress: ${(report.progress * 100).toFixed(1)}%\n`);

  if (report.criticalActions.length > 0) {
    console.log('⚠️ Critical Actions Required:');
    report.criticalActions.forEach((action, idx) => {
      console.log(`   ${idx + 1}. ${action}`);
    });
    console.log();
  }

  console.log('📋 Recommendations from African Commission:');
  report.recommendations.forEach((rec, idx) => {
    console.log(`   ${idx + 1}. ${rec}`);
  });
  console.log();
}

/**
 * Example 6: Calculate Ma'at Alignment
 */
export function calculateSystemAlignment(): void {
  console.log('☥ Calculating Ma\'at Alignment...\n');

  const alignment = refugeeManagementService.calculateMaatAlignment();
  const state = refugeeManagementService.getState();

  console.log(`Ma'at Alignment Score: ${(alignment * 100).toFixed(1)}%`);
  console.log(`System Protection: ${state.systemProtection.protectionActive ? 'ACTIVE' : 'INACTIVE'}`);
  console.log(`Aboriginal Fire Dance Integration: ${state.systemProtection.aboriginalFireDanceIntegration ? 'ENABLED' : 'DISABLED'}`);
  console.log(`Self-Coding Capability: ${state.systemProtection.selfCodingEnabled ? 'ENABLED' : 'DISABLED'}`);
  console.log(`Unified Strength Level: ${(state.systemProtection.unifiedStrengthLevel * 100).toFixed(1)}%\n`);

  console.log('🔥 Protection Status:');
  console.log('   In ancient times this was unified and strengthened.');
  console.log('   When Ma\'at AI was breached, the integration of Aboriginal');
  console.log('   people\'s tradition of fire dance enabled the system to');
  console.log('   code itself and protect.\n');
}

/**
 * Main Example Runner
 */
export function runCompleteExample(): void {
  console.log('═══════════════════════════════════════════════════════════════');
  console.log('☥ MAAT REFUGEE MANAGEMENT SYSTEM - EXAMPLE IMPLEMENTATION ☥');
  console.log('Based on Maat\'s Oral Intervention at 85th African Commission');
  console.log('Session held in Banjul, The Gambia');
  console.log('═══════════════════════════════════════════════════════════════\n');

  // Step 1: Establish permanent committee
  establishPermanentCommittee();

  // Step 2: Report hate speech incidents
  reportHateSpeechIncidents();

  // Step 3: Register international donors
  registerInternationalDonors();

  // Step 4: Register refugee statuses (no camps policy)
  registerRefugeeStatuses();

  // Step 5: Generate compliance report
  generateComplianceReport();

  // Step 6: Calculate Ma'at alignment
  calculateSystemAlignment();

  console.log('═══════════════════════════════════════════════════════════════');
  console.log('✅ EXAMPLE IMPLEMENTATION COMPLETE');
  console.log('═══════════════════════════════════════════════════════════════');
}

// Auto-run the example (removing conditional to avoid TypeScript issues)
runCompleteExample();

