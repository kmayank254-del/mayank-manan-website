import "server-only";
import { applicationDefault, getApp, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
import firebaseConfig from "../../firebase-applet-config.json";

export const ADMIN_EMAIL = "kmayank254@gmail.com";

function getAdminApp() {
  if (getApps().length > 0) return getApp();
  return initializeApp({
    credential: applicationDefault(),
    projectId: firebaseConfig.projectId,
  });
}

export function getAdminDb() {
  return getFirestore(getAdminApp(), firebaseConfig.firestoreDatabaseId);
}

export async function verifyAdminIdToken(idToken: string) {
  if (!idToken) throw new Error("Missing authentication token.");
  const decoded = await getAuth(getAdminApp()).verifyIdToken(idToken);
  if (!decoded.email_verified || decoded.email !== ADMIN_EMAIL) {
    throw new Error("Unauthorized: admin access is restricted.");
  }
  return { uid: decoded.uid, email: decoded.email };
}
