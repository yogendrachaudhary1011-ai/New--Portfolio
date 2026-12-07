# Security Specification (`firestore.rules`)

## 1. Data Invariants
1. **Master Admin Authority**: Only verified admins (`request.auth != null && request.auth.token.email_verified == true` AND either email matches bootstrapped owner `yogendrachaudhary1011@gmail.com` or `exists(/databases/$(database)/documents/admins/$(request.auth.uid))`) may write to `siteConfig`, `projects`, `articles`, `personalItems`, or `admins`, or read/list/update/delete `contactMessages`.
2. **PII Isolation**: `contactMessages` (containing visitor `email`, `name`, `message`) and `admins` (containing admin `email`) MUST NEVER be readable or listable by unauthenticated visitors or non-admin signed-in users.
3. **Public Submission Hygiene**: Anonymous/public visitors may `create` documents in `contactMessages/{messageId}` ONLY with `status == 'new'`, valid string length boundaries, no `adminNote`, and `createdAt == request.time && updatedAt == request.time`.
4. **Path & Slug Integrity**: All document IDs (`adminId`, `configId`, `projectId`, `articleId`, `itemId`, `messageId`) must match `^[a-zA-Z0-9_-]+$` and `<= 128` chars. `projects/{projectId}` and `articles/{articleId}` require `slug == docId`.
5. **Temporal Integrity & Immutability**: `createdAt` must equal `request.time` on `create` and must remain unchanged (`incoming().createdAt == existing().createdAt`) on `update`; `updatedAt` must always equal `request.time`.
6. **Public Visibility Enforcement on Read & List**: Hidden `projects`, `articles`, and `personalItems` (`hidden == true`) cannot be read or listed by non-admins (`allow get, list: if existing().hidden != true || isAdmin()`).
7. **Media Asset Upload & Retrieval Hygiene**: `/mediaAssets/{assetId}` allows single-document `get` by `assetId` for public rendering, restricts `list`, `create`, `update`, and `delete` strictly to `isAdmin()`, bounds `dataUrl` & `byteSize <= 950000`, restricts `dataUrl` prefixes to `data:image/` or `data:video/`, and binds `uploadedBy == request.auth.uid`.

## 2. "Dirty Dozen" Attack Payloads (All Must Return `PERMISSION_DENIED`)
1. **Unverified Admin Email Spoof**: Signed-in user with `email: "yogendrachaudhary1011@gmail.com"` and `email_verified: false` attempts `update` on `/siteConfig/main`.
2. **Self-Promotion to Admin**: Non-admin user attempts `create` on `/admins/{theirUid}` with `{ email: "attacker@example.com", role: "admin", createdAt: serverTimestamp }`.
3. **Shadow Field Injection on Project**: Admin attempts `create` on `/projects/new-case` including an unlisted key `isSystemVerified: true`.
4. **Oversized String DoS on Contact**: Visitor submits `/contactMessages/msg1` with `message` > 5,000 chars.
5. **Public PII Scraping**: Non-admin authenticated user issues `list` or `get` on `/contactMessages` or `/contactMessages/msg1`.
6. **Contact Status Forgery on Create**: Visitor submits `/contactMessages/msg2` with `status: "archived"` or `adminNote: "approved"`.
7. **Timestamp Spoofing**: Visitor submits `/contactMessages/msg3` with backdated `createdAt: "2020-01-01T00:00:00Z"`.
8. **Path ID Poisoning**: User attempts `create` on `/contactMessages/bad..%2Fpath` or 300-character ID.
9. **Hidden Draft Exposure**: Unauthenticated visitor attempts `get` on `/projects/telemedicine-portal` where `hidden == true`.
10. **Unbounded Array Injection**: Admin attempts `create` on `/projects/test` with `tags` array size > 10 or `gallery` array size > 50.
11. **Immutable `createdAt` Tampering**: Admin attempts `update` on `/projects/eqvista` changing `createdAt` to `request.time`.
12. **Public Write to Portfolio Content**: Non-admin authenticated user attempts `update` on `/articles/ferrari-499p` or `/personalItems/item1`.
