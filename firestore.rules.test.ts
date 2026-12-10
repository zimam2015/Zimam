/**
 * Security Rule Verification Harness for Eagle Eye CCTV Network
 * Verifies the 12 "Dirty Dozen" adversarial payloads against firestore.rules.
 */
export const dirtyDozenCases = [
  { name: 'Unauthenticated Product Create', path: 'products/hack-cam', expected: 'PERMISSION_DENIED' },
  { name: 'Non-Admin Signed-In Product Create', path: 'products/fake-cam', expected: 'PERMISSION_DENIED' },
  { name: 'Spoofed Unverified Admin Email', path: 'products/spoof-cam', expected: 'PERMISSION_DENIED' },
  { name: 'Shadow Field Injection on Product', path: 'products/cam-1', expected: 'PERMISSION_DENIED' },
  { name: 'Oversized String Injection', path: 'products/cam-1', expected: 'PERMISSION_DENIED' },
  { name: 'ID Poisoning', path: 'products/bad$id!@#', expected: 'PERMISSION_DENIED' },
  { name: 'Unbounded Array Injection', path: 'products/cam-1', expected: 'PERMISSION_DENIED' },
  { name: 'Unpublished Product List Scrape', path: 'products', expected: 'PERMISSION_DENIED' },
  { name: 'PII Leak via Enquiry Read', path: 'enquiries/e1', expected: 'PERMISSION_DENIED' },
  { name: 'Enquiry Status Spoofing on Create', path: 'enquiries/e1', expected: 'PERMISSION_DENIED' },
  { name: 'Backdated Timestamp Injection', path: 'enquiries/e1', expected: 'PERMISSION_DENIED' },
  { name: 'Privilege Escalation to Admins', path: 'admins/attacker', expected: 'PERMISSION_DENIED' },
];
