import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, type User } from "firebase/auth";
import { doc, getDocFromServer, getFirestore } from "firebase/firestore";
import firebaseConfig from "../firebase-applet-config.json";
import { isRetryableAuthOrPermissionError } from "./utils/adminAuth";

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

export const PRIMARY_ADMIN_EMAIL = "yogendrachaudhary1011@gmail.com";

export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo: Array<{
      providerId?: string | null;
      email?: string | null;
    }>;
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid ?? null,
      email: auth.currentUser?.email ?? null,
      emailVerified: auth.currentUser?.emailVerified ?? null,
      isAnonymous: auth.currentUser?.isAnonymous ?? null,
      tenantId: auth.currentUser?.tenantId ?? null,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) ?? [],
    },
    operationType,
    path,
  };
  console.error("Firestore Error: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function requireVerifiedAdminUser(forceRefresh = false): Promise<User> {
  await auth.authStateReady();
  const currentUser = auth.currentUser;
  if (!currentUser) {
    throw new Error("Not authenticated. Please sign in with your Google admin account.");
  }
  if (!currentUser.emailVerified) {
    await currentUser.reload();
  }
  if (!currentUser.emailVerified) {
    throw new Error("Your Google account email is not verified.");
  }
  await currentUser.getIdToken(forceRefresh);
  return currentUser;
}

export async function withAdminWriteRetry<T>(
  operation: (uid: string) => Promise<T>
): Promise<T> {
  const user = await requireVerifiedAdminUser(false);
  try {
    return await operation(user.uid);
  } catch (err) {
    if (!isRetryableAuthOrPermissionError(err)) {
      throw err;
    }
    // Refresh the Firebase ID token once and retry in case the session token went stale
    const refreshedUser = await requireVerifiedAdminUser(true);
    return await operation(refreshedUser.uid);
  }
}

export async function testConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, "test", "connection"));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes("the client is offline")) {
      console.error("Please check your Firebase configuration.");
    }
    return false;
  }
}

void testConnection();
