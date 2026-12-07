/**
 * Security Rules Verification Suite (Phase 0 TDD Contract)
 * Covers all 12 "Dirty Dozen" adversarial payloads mapped against firestore.rules.
 */

export interface SecurityTestCase {
  id: string;
  collection: string;
  operation: "get" | "list" | "create" | "update" | "delete";
  actor: "unauthenticated" | "nonAdminUser" | "unverifiedAdminEmail" | "verifiedAdmin";
  payload?: Record<string, unknown>;
  expected: "ALLOW" | "PERMISSION_DENIED";
  invariant: string;
}

export const dirtyDozenCases: SecurityTestCase[] = [
  {
    id: "DD-01-unverified-admin-email-spoof",
    collection: "/siteConfig/main",
    operation: "update",
    actor: "unverifiedAdminEmail",
    payload: { heroPortrait: "/images/evil.jpg" },
    expected: "PERMISSION_DENIED",
    invariant: "isAdmin() requires request.auth.token.email_verified == true",
  },
  {
    id: "DD-02-self-promotion-to-admin",
    collection: "/admins/attackerUid",
    operation: "create",
    actor: "nonAdminUser",
    payload: { email: "attacker@example.com", role: "admin" },
    expected: "PERMISSION_DENIED",
    invariant: "Only verified admins can create documents in /admins/{adminId}",
  },
  {
    id: "DD-03-shadow-field-injection",
    collection: "/projects/test-proj",
    operation: "create",
    actor: "verifiedAdmin",
    payload: { slug: "test-proj", isSystemVerified: true },
    expected: "PERMISSION_DENIED",
    invariant: "Strict keys().hasOnly() blocks unlisted shadow fields",
  },
  {
    id: "DD-04-oversized-contact-message",
    collection: "/contactMessages/msg-oversized",
    operation: "create",
    actor: "unauthenticated",
    payload: {
      name: "Spammer",
      email: "a@b.com",
      message: "x".repeat(5001),
      status: "new",
    },
    expected: "PERMISSION_DENIED",
    invariant: "Contact message must be <= 5000 chars",
  },
  {
    id: "DD-05-public-pii-scraping",
    collection: "/contactMessages",
    operation: "list",
    actor: "nonAdminUser",
    expected: "PERMISSION_DENIED",
    invariant: "contactMessages contains PII and restricts read/list to isAdmin()",
  },
  {
    id: "DD-06-contact-status-forgery",
    collection: "/contactMessages/msg-forged",
    operation: "create",
    actor: "unauthenticated",
    payload: {
      name: "User",
      email: "user@example.com",
      message: "Hello",
      status: "archived",
      adminNote: "Injected",
    },
    expected: "PERMISSION_DENIED",
    invariant: "Public create must have status == 'new' and no adminNote",
  },
  {
    id: "DD-07-timestamp-spoofing",
    collection: "/contactMessages/msg-time",
    operation: "create",
    actor: "unauthenticated",
    payload: {
      name: "User",
      email: "user@example.com",
      message: "Hello",
      status: "new",
      createdAt: "2020-01-01T00:00:00Z",
    },
    expected: "PERMISSION_DENIED",
    invariant: "createdAt and updatedAt must strictly match request.time",
  },
  {
    id: "DD-08-path-id-poisoning",
    collection: "/contactMessages/" + "a".repeat(200),
    operation: "create",
    actor: "unauthenticated",
    payload: { name: "User", email: "u@e.com", message: "Hi", status: "new" },
    expected: "PERMISSION_DENIED",
    invariant: "isValidId() enforces <= 128 chars and ^[a-zA-Z0-9_-]+$",
  },
  {
    id: "DD-09-hidden-draft-exposure",
    collection: "/projects/telemedicine-portal",
    operation: "get",
    actor: "unauthenticated",
    expected: "PERMISSION_DENIED",
    invariant: "Hidden projects (hidden == true) are strictly blocked from public read",
  },
  {
    id: "DD-10-unbounded-array-injection",
    collection: "/projects/many-tags",
    operation: "create",
    actor: "verifiedAdmin",
    payload: {
      slug: "many-tags",
      tags: Array(15).fill("ux-ui"),
    },
    expected: "PERMISSION_DENIED",
    invariant: "tags array strictly bounded to <= 10 elements",
  },
  {
    id: "DD-11-immutable-createdAt-tampering",
    collection: "/projects/eqvista",
    operation: "update",
    actor: "verifiedAdmin",
    payload: { createdAt: "new-timestamp" },
    expected: "PERMISSION_DENIED",
    invariant: "createdAt is immutable on update (incoming().createdAt == existing().createdAt)",
  },
  {
    id: "DD-12-non-admin-content-write",
    collection: "/articles/ferrari-499p",
    operation: "update",
    actor: "nonAdminUser",
    payload: { date: "2099" },
    expected: "PERMISSION_DENIED",
    invariant: "Portfolio content writes are restricted strictly to isAdmin()",
  },
  {
    id: "DD-13-media-asset-list-blocked",
    collection: "/mediaAssets",
    operation: "list",
    actor: "unauthenticated",
    expected: "PERMISSION_DENIED",
    invariant: "mediaAssets list is restricted strictly to isAdmin()",
  },
  {
    id: "DD-14-media-asset-non-admin-upload",
    collection: "/mediaAssets/m_test_1",
    operation: "create",
    actor: "nonAdminUser",
    payload: { id: "m_test_1", dataUrl: "data:image/png;base64,AAAA" },
    expected: "PERMISSION_DENIED",
    invariant: "mediaAssets writes are restricted strictly to isAdmin()",
  },
];
