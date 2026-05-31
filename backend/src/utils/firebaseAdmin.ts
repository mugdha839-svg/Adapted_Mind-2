/**
 * Firebase Admin SDK Initialization
 */
import admin from 'firebase-admin';
import * as fs from 'fs';
import * as path from 'path';

function initializeFirebaseAdmin(): admin.app.App {
  if (admin.apps.length > 0) {
    return admin.apps[0]!;
  }

  const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;

  if (serviceAccountPath) {
    const resolvedPath = path.resolve(serviceAccountPath);
    if (fs.existsSync(resolvedPath)) {
      const serviceAccount = JSON.parse(
        fs.readFileSync(resolvedPath, 'utf-8')
      );
      return admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
    }
  }

  // Fallback: use individual env vars (for cloud deployments)
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

  if (projectId && clientEmail && privateKey) {
    return admin.initializeApp({
      credential: admin.credential.cert({
        projectId,
        clientEmail,
        privateKey,
      }),
    });
  }

  // Final fallback: Application Default Credentials
  console.warn('⚠️ Using Application Default Credentials for Firebase Admin');
  return admin.initializeApp();
}

const firebaseApp = initializeFirebaseAdmin();
const adminAuth = admin.auth();
const adminDb = admin.firestore();
const adminStorage = admin.storage();

export { firebaseApp, adminAuth, adminDb, adminStorage };
