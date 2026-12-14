import "dotenv/config";
import {
  applicationDefault,
  cert,
  getApps,
  initializeApp,
} from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const credential = process.env.FIREBASE_SERVICE_ACCOUNT
  ? cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT))
  : applicationDefault();

const firebaseApp =
  getApps()[0] ??
  initializeApp({
    credential,
    projectId: process.env.FIREBASE_PROJECT_ID,
  });

export const db = getFirestore(firebaseApp);