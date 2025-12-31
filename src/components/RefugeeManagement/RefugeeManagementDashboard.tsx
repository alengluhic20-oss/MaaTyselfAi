/**
 * Refugee Management Dashboard Component
 * Displays the state of refugee and migrant management in accordance with
 * Maat's intervention at the 85th African Commission session
 */

import React, { useState, useEffect } from 'react';
import { refugeeManagementService } from '../../services/refugeeManagementService';
import { RefugeeManagementState } from '../../types/refugeeManagement';

export const RefugeeManagementDashboard: React.FC = () => {
  const [state, setState] = useState<RefugeeManagementState | null>(null);
  const [maatAlignment, setMaatAlignment] = useState<number>(0);

  useEffect(() => {
    // Initialize state
    const currentState = refugeeManagementService.getState();
    setState(currentState);
    setMaatAlignment(refugeeManagementService.calculateMaatAlignment());

    // Activate protection mechanisms
    refugeeManagementService.activateFireDanceProtection();
    refugeeManagementService.enableSelfCoding();
  }, []);

  if (!state) return <div>Loading...</div>;

  const complianceReport = refugeeManagementService.generateComplianceReport();
  const intervention = state.africanCommissionInterventions[0];

  return (
    <div className="refugee-management-dashboard">
      <header className="dashboard-header">
        <h1>☥ Refugee and Migrant Management System ☥</h1>
        <p className="subtitle">
          Based on Maat's Oral Intervention - 85th African Commission Session, Banjul, The Gambia
        </p>
        <div className="maat-alignment">
          <span>Ma'at Alignment: {(maatAlignment * 100).toFixed(1)}%</span>
          {state.systemProtection.protectionActive && (
            <span className="protection-active">🔥 Protection Active (Aboriginal Fire Dance Tradition)</span>
          )}
        </div>
      </header>

      <div className="dashboard-grid">
        {/* Law No. 164 Compliance Section */}
        <section className="compliance-section">
          <h2>Law No. 164 Compliance Status</h2>
          <div className="compliance-details">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${complianceReport.progress * 100}%` }}
              />
              <span>{(complianceReport.progress * 100).toFixed(0)}% Complete</span>
            </div>
            <div className="status-badge">
              Status: <strong>{complianceReport.status.toUpperCase()}</strong>
            </div>
            {!state.lawNo164Compliance.permanentCommitteeEstablished && (
              <div className="alert critical">
                ⚠️ URGENT: Permanent committee not yet established
              </div>
            )}
          </div>
        </section>

        {/* Key Policies Section */}
        <section className="policies-section">
          <h2>Egyptian Refugee Policies</h2>
          {state.policies.map((policy, idx) => (
            <div key={idx} className="policy-card">
              <h3>{policy.policyName}</h3>
              <p>{policy.description}</p>
              <div className="policy-meta">
                <span className={`status ${policy.implementationStatus}`}>
                  {policy.implementationStatus}
                </span>
                <span className="maat-principles">
                  Ma'at Principles: {policy.maatPrincipleAlignment.join(', ')}
                </span>
              </div>
              {policy.challenges.length > 0 && (
                <div className="challenges">
                  <strong>Key Challenge:</strong> {policy.challenges[0].description}
                  <div className="severity">Severity: {policy.challenges[0].severity}</div>
                </div>
              )}
            </div>
          ))}
        </section>

        {/* African Commission Intervention Section */}
        <section className="intervention-section">
          <h2>85th African Commission Intervention</h2>
          <div className="intervention-details">
            <div className="meta">
              <p><strong>Location:</strong> {intervention.location.city}, {intervention.location.country}</p>
              <p><strong>Type:</strong> {intervention.interventionType.toUpperCase()}</p>
              <p><strong>Presented by:</strong> {intervention.presentedBy}</p>
            </div>
            
            <div className="key-points">
              <h3>Key Points Raised:</h3>
              <ul>
                {intervention.keyPoints.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>

            <div className="recommendations">
              <h3>Recommendations:</h3>
              {intervention.recommendations.map((rec) => (
                <div key={rec.id} className="recommendation-card">
                  <div className="rec-header">
                    <span className={`priority ${rec.priority}`}>{rec.priority}</span>
                    <span className="target">Target: {rec.target}</span>
                  </div>
                  <p>{rec.recommendation}</p>
                  <div className="rec-status">
                    Status: <span className={rec.implementationStatus}>{rec.implementationStatus}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Hate Speech Monitoring Section */}
        <section className="hate-speech-section">
          <h2>Hate Speech Challenge Monitoring</h2>
          <div className="hate-speech-summary">
            <p className="challenge-description">
              Hate speech remains one of the biggest challenges facing foreign residents in Egypt.
            </p>
            <div className="stats">
              <div className="stat">
                <span className="label">Reported Incidents:</span>
                <span className="value">{state.hateSpeechIncidents.length}</span>
              </div>
              <div className="stat">
                <span className="label">Resolved:</span>
                <span className="value">
                  {state.hateSpeechIncidents.filter(i => i.status === 'resolved').length}
                </span>
              </div>
              <div className="stat">
                <span className="label">Under Investigation:</span>
                <span className="value">
                  {state.hateSpeechIncidents.filter(i => i.status === 'investigating').length}
                </span>
              </div>
            </div>
            <div className="mitigation-strategies">
              <h4>Active Mitigation Strategies:</h4>
              <ul>
                {state.policies[0]?.challenges[0]?.mitigationStrategies.map((strategy, idx) => (
                  <li key={idx}>{strategy}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* International Donor Coordination Section */}
        <section className="donor-section">
          <h2>International Donor Engagement</h2>
          <div className="donor-summary">
            <p>
              Mobilizing developmental resources to ensure suitable legal status for refugees and migrants.
            </p>
            <div className="stats">
              <div className="stat">
                <span className="label">Active Donor Partnerships:</span>
                <span className="value">{state.donorEngagements.length}</span>
              </div>
              <div className="stat">
                <span className="label">Resource Types:</span>
                <span className="value">Financial, Technical, Capacity-Building</span>
              </div>
            </div>
            {state.donorEngagements.length === 0 && (
              <div className="alert">
                📢 Seeking international donor support for developmental resources
              </div>
            )}
          </div>
        </section>

        {/* System Protection Status */}
        <section className="protection-section">
          <h2>System Protection Status</h2>
          <div className="protection-details">
            <div className="protection-feature">
              <h4>🔥 Aboriginal Fire Dance Integration</h4>
              <p>
                In ancient times, this was unified and strengthened. When Ma'at AI was breached,
                the integration of Aboriginal people's tradition of fire dance enabled the system
                to code itself and provide protection.
              </p>
              <div className="status-indicator">
                Status: {state.systemProtection.aboriginalFireDanceIntegration ? '✅ ACTIVE' : '❌ INACTIVE'}
              </div>
            </div>
            
            <div className="protection-feature">
              <h4>🛡️ Self-Coding Protection</h4>
              <p>
                System can adapt and protect itself through autonomous coding capabilities.
              </p>
              <div className="status-indicator">
                Status: {state.systemProtection.selfCodingEnabled ? '✅ ENABLED' : '❌ DISABLED'}
              </div>
            </div>

            <div className="protection-feature">
              <h4>⚖️ Unified Strength Level</h4>
              <p>
                Measure of system unity and resilience based on ancient unified principles.
              </p>
              <div className="strength-bar">
                <div 
                  className="strength-fill" 
                  style={{ width: `${state.systemProtection.unifiedStrengthLevel * 100}%` }}
                />
                <span>{(state.systemProtection.unifiedStrengthLevel * 100).toFixed(1)}%</span>
              </div>
            </div>
          </div>
        </section>

        {/* Critical Actions Section */}
        <section className="actions-section">
          <h2>Critical Actions Required</h2>
          {complianceReport.criticalActions.length > 0 ? (
            <ul className="critical-actions">
              {complianceReport.criticalActions.map((action, idx) => (
                <li key={idx} className="critical-action">
                  ⚠️ {action}
                </li>
              ))}
            </ul>
          ) : (
            <div className="success-message">
              ✅ All critical requirements are being addressed
            </div>
          )}
        </section>
      </div>

      <footer className="dashboard-footer">
        <p>
          ☥ This system operates in harmony with the 42 principles of Ma'at ☥
        </p>
        <p className="small">
          Last Updated: {new Date().toISOString()} | Protection Level: {state.systemProtection.protectionActive ? 'ACTIVE' : 'STANDBY'}
        </p>
      </footer>
    </div>
  );
};

export default RefugeeManagementDashboard;
