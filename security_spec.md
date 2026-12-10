# Security Specification — Eagle Eye CCTV Network

## 1. Data Invariants
1. **Default Deny**: All unspecified paths under `/databases/{database}/documents` are denied read and write access.
2. **Product Catalog Integrity**: Only verified administrators (`isAdmin()`) may create, update, or delete `/products/{productId}`. Unauthenticated visitors may `get` valid product documents and `list` only products where `resource.data.isPublished == true`.
3. **Strict Schema & Bounds**: Every string field enforces explicit `.size()` boundaries (`name <= 140`, `shortDescription <= 280`, `fullDescription <= 2000`, `imageUrl <= 600`, `specs.size() <= 8`), and document IDs must match `^[a-zA-Z0-9_\-]+$` (`<= 128` chars).
4. **PII Isolation on Enquiries**: `/enquiries/{enquiryId}` contains customer PII (`name`, `phone`, `email`). Public visitors may only `create` with `status == 'new'` and server timestamps (`createdAt == request.time && updatedAt == request.time`); `get`, `list`, `update`, and `delete` are strictly restricted to `isAdmin()`.
5. **Email Spoofing Defense**: Admin identity checks strictly require `request.auth.token.email_verified == true`.
6. **Immutability & Temporal Integrity**: `createdAt` is immutable on update (`incoming().createdAt == existing().createdAt`), and `updatedAt` must equal `request.time`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Product Create**: Anonymous client creates `/products/hack-cam` -> `PERMISSION_DENIED`.
2. **Non-Admin Signed-In Product Create**: Standard Google user (not admin) attempts to create `/products/fake-cam` -> `PERMISSION_DENIED`.
3. **Spoofed Unverified Admin Email**: Auth token with `email == 'mzimamammar@gmail.com'` and `email_verified == false` attempts product write -> `PERMISSION_DENIED`.
4. **Shadow Field Injection on Product**: Admin writes `/products/cam-1` with extra field `discountOverride: 99` -> `PERMISSION_DENIED`.
5. **Oversized String / Denial-of-Wallet**: Admin writes `/products/cam-1` with `fullDescription` > 2000 chars or `imageUrl` > 600 chars -> `PERMISSION_DENIED`.
6. **ID Poisoning**: Client attempts `/products/bad$id!@#` or 200-char ID -> `PERMISSION_DENIED`.
7. **Unbounded Array Injection**: Admin writes `/products/cam-1` with 25 items in `specs` (limit 8) or non-string first element -> `PERMISSION_DENIED`.
8. **Unpublished Product List Scrape**: Unauthenticated user queries `/products` without `where('isPublished', '==', true)` -> `PERMISSION_DENIED`.
9. **PII Leak via Enquiry Read**: Non-admin authenticated user attempts `get` or `list` on `/enquiries` -> `PERMISSION_DENIED`.
10. **Enquiry Status Spoofing on Create**: Visitor submits `/enquiries/e1` with `status: 'resolved'` instead of `'new'` -> `PERMISSION_DENIED`.
11. **Backdated Timestamp Injection**: Visitor submits `/enquiries/e1` with client-forged `createdAt` != `request.time` -> `PERMISSION_DENIED`.
12. **Privilege Escalation**: Non-admin attempts to create `/admins/{uid}` to grant self admin access -> `PERMISSION_DENIED`.
