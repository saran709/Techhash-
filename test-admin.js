import { initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import fs from 'fs';

const config = JSON.parse(fs.readFileSync('./firebase-applet-config.json', 'utf8'));

const app = initializeApp({ projectId: config.projectId });
const db = getFirestore(app, config.firestoreDatabaseId);

async function test() {
  try {
    const res = await db.collection('products').limit(1).get();
    console.log("Success! Admin SDK works for products.", res.size);
  } catch(e) {
    console.error("Failed:", e.message);
  }
}
test();
