import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID,
  measurementId: process.env.FIREBASE_MEASUREMENT_ID
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const industries = [
  { name: "Healthcare & MedTech", icon: "HeartPulse", order: 1 },
  { name: "FinTech & Banking", icon: "Building2", order: 2 },
  { name: "E-Commerce & Retail", icon: "ShoppingCart", order: 3 },
  { name: "EdTech & E-Learning", icon: "GraduationCap", order: 4 },
  { name: "Logistics & Supply", icon: "Truck", order: 5 },
  { name: "SaaS & B2B Software", icon: "Briefcase", order: 6 },
];

async function seed() {
  console.log("Starting to seed industries...");
  for (const industry of industries) {
    await addDoc(collection(db, "industries"), industry);
    console.log(`Added industry: ${industry.name}`);
  }
  console.log("Done seeding industries.");
  process.exit(0);
}

seed();
