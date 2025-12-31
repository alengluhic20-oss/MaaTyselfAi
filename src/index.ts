/**
 * Maat Refugee Management System
 * Main Entry Point
 * 
 * Based on Maat's oral intervention at the 85th African Commission session
 * in Banjul, The Gambia
 */

// Export types
export * from './types/refugeeManagement';

// Export services
export { refugeeManagementService, RefugeeManagementService } from './services/refugeeManagementService';

// Export components
export { RefugeeManagementDashboard } from './components/RefugeeManagement/RefugeeManagementDashboard';

// Re-export for convenience
export { default as Dashboard } from './components/RefugeeManagement/RefugeeManagementDashboard';
