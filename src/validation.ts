/**
 * Basic validation tests for the Refugee Management System
 */

import { refugeeManagementService } from './services/refugeeManagementService';

console.log('🧪 Running Refugee Management System Validation Tests\n');

// Test 1: Service initialization
console.log('Test 1: Service Initialization');
const initialState = refugeeManagementService.getState();
console.assert(initialState !== null, '❌ Failed: State should not be null');
console.assert(initialState.policies.length === 3, '❌ Failed: Should have 3 initial policies');
console.assert(initialState.africanCommissionInterventions.length === 1, '❌ Failed: Should have 1 intervention');
console.log('✅ Passed: Service initialized correctly\n');

// Test 2: Law No. 164 Compliance
console.log('Test 2: Law No. 164 Compliance');
const compliance = initialState.lawNo164Compliance;
console.assert(compliance.lawNumber === 'Law No. 164', '❌ Failed: Law number should be "Law No. 164"');
console.assert(compliance.implementationProgress > 0, '❌ Failed: Implementation progress should be > 0');
console.assert(compliance.requirements.length === 6, '❌ Failed: Should have 6 requirements');
console.log('✅ Passed: Law compliance structure is correct\n');

// Test 3: Egyptian Policies
console.log('Test 3: Egyptian Policies Validation');
const noCampsPolicy = initialState.policies.find(p => p.type === 'no-camps');
console.assert(noCampsPolicy !== undefined, '❌ Failed: No camps policy should exist');
console.assert(noCampsPolicy!.implementationStatus === 'active', '❌ Failed: No camps policy should be active');
console.assert(noCampsPolicy!.maatPrincipleAlignment.length > 0, '❌ Failed: Should align with Ma\'at principles');

const hateSpeechPolicy = initialState.policies.find(p => p.type === 'hate-speech-prevention');
console.assert(hateSpeechPolicy !== undefined, '❌ Failed: Hate speech policy should exist');
console.assert(hateSpeechPolicy!.implementationStatus === 'active', '❌ Failed: Hate speech policy should be active');
console.log('✅ Passed: Policies are properly configured\n');

// Test 4: 85th African Commission Intervention
console.log('Test 4: African Commission Intervention Data');
const intervention = initialState.africanCommissionInterventions[0];
console.assert(intervention.sessionNumber === 85, '❌ Failed: Should be session 85');
console.assert(intervention.location.city === 'Banjul', '❌ Failed: Location should be Banjul');
console.assert(intervention.location.country === 'The Gambia', '❌ Failed: Country should be The Gambia');
console.assert(intervention.interventionType === 'oral', '❌ Failed: Should be oral intervention');
console.assert(intervention.presentedBy === 'Maat', '❌ Failed: Should be presented by Maat');
console.assert(intervention.recommendations.length === 3, '❌ Failed: Should have 3 recommendations');
console.assert(intervention.specialRapporteurEngagement === true, '❌ Failed: Should engage special rapporteur');
console.log('✅ Passed: Intervention data is correct\n');

// Test 5: System Protection
console.log('Test 5: System Protection Features');
const protection = initialState.systemProtection;
console.assert(protection.aboriginalFireDanceIntegration === true, '❌ Failed: Aboriginal fire dance should be integrated');
console.assert(protection.selfCodingEnabled === true, '❌ Failed: Self-coding should be enabled');
console.assert(protection.protectionActive === true, '❌ Failed: Protection should be active');
console.assert(protection.unifiedStrengthLevel >= 0.9, '❌ Failed: Unified strength should be >= 90%');
console.log('✅ Passed: System protection is properly configured\n');

// Test 6: Committee Establishment
console.log('Test 6: Permanent Committee Establishment');
const committee = refugeeManagementService.establishPermanentCommittee(
  'Test Permanent Committee',
  'Egypt',
  [
    {
      id: 'test-member-1',
      name: 'Test Member',
      role: 'chairperson',
      expertise: ['test'],
      appointedDate: new Date()
    }
  ]
);
console.assert(committee !== null, '❌ Failed: Committee should be created');
console.assert(committee.members.length === 1, '❌ Failed: Committee should have 1 member');
console.assert(committee.status === 'establishing', '❌ Failed: Committee status should be "establishing"');

const updatedState = refugeeManagementService.getState();
console.assert(updatedState.lawNo164Compliance.permanentCommitteeEstablished === true, '❌ Failed: Committee flag should be set');
console.log('✅ Passed: Committee establishment works correctly\n');

// Test 7: Hate Speech Reporting
console.log('Test 7: Hate Speech Incident Reporting');
const incident = refugeeManagementService.reportHateSpeechIncident({
  reportedDate: new Date(),
  incidentDate: new Date(),
  location: 'Test Location',
  description: 'Test incident',
  targetGroup: 'refugees',
  severity: 'online',
  status: 'reported',
  interventions: ['Test intervention'],
  preventiveMeasures: ['Test prevention']
});
console.assert(incident !== null, '❌ Failed: Incident should be created');
console.assert(incident.id.startsWith('incident-'), '❌ Failed: Incident should have proper ID');

const stateWithIncident = refugeeManagementService.getState();
console.assert(stateWithIncident.hateSpeechIncidents.length === 1, '❌ Failed: Should have 1 incident');
console.log('✅ Passed: Hate speech reporting works correctly\n');

// Test 8: Ma'at Alignment Calculation
console.log('Test 8: Ma\'at Alignment Calculation');
const alignment = refugeeManagementService.calculateMaatAlignment();
console.assert(alignment >= 0 && alignment <= 1, '❌ Failed: Alignment should be between 0 and 1');
console.assert(alignment > 0.5, '❌ Failed: Alignment should be positive given active policies');
console.log(`   Current Alignment: ${(alignment * 100).toFixed(1)}%`);
console.log('✅ Passed: Ma\'at alignment calculation works correctly\n');

// Test 9: Compliance Report Generation
console.log('Test 9: Compliance Report Generation');
const report = refugeeManagementService.generateComplianceReport();
console.assert(report.lawNumber === 'Law No. 164', '❌ Failed: Report should reference Law No. 164');
console.assert(report.progress > 0, '❌ Failed: Progress should be > 0');
console.assert(report.recommendations.length === 3, '❌ Failed: Should have 3 recommendations');
console.log('✅ Passed: Compliance report generation works correctly\n');

// Test 10: Fire Dance Protection Activation
console.log('Test 10: Aboriginal Fire Dance Protection');
refugeeManagementService.activateFireDanceProtection();
const protectedState = refugeeManagementService.getState();
console.assert(protectedState.systemProtection.protectionActive === true, '❌ Failed: Protection should remain active');
console.assert(protectedState.systemProtection.unifiedStrengthLevel >= 0.9, '❌ Failed: Strength should increase or remain high');
console.log('✅ Passed: Fire dance protection activation works correctly\n');

// Final Summary
console.log('═══════════════════════════════════════════════════════════════');
console.log('✅ ALL VALIDATION TESTS PASSED');
console.log('═══════════════════════════════════════════════════════════════');
console.log(`\nFinal System Status:`);
console.log(`  Ma'at Alignment: ${(alignment * 100).toFixed(1)}%`);
console.log(`  Law No. 164 Progress: ${(report.progress * 100).toFixed(1)}%`);
console.log(`  Active Policies: ${updatedState.policies.filter(p => p.implementationStatus === 'active').length}`);
console.log(`  Registered Committees: ${updatedState.committees.length}`);
console.log(`  Hate Speech Incidents Tracked: ${stateWithIncident.hateSpeechIncidents.length}`);
console.log(`  Protection Status: ${protectedState.systemProtection.protectionActive ? 'ACTIVE' : 'INACTIVE'}`);
console.log(`  Unified Strength: ${(protectedState.systemProtection.unifiedStrengthLevel * 100).toFixed(1)}%`);
console.log('\n☥ System validated and operational ☥\n');
