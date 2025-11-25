import { MongoClient, ObjectId } from "mongodb";

const uri = "mongodb+srv://2215031_db_user:CJCJ1234@cluster0.tfxwdvg.mongodb.net/?appName=Cluster0"; // Make sure .env.local contains MONGODB_URI
const options = {};

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

declare global {
  var _mongoClientPromise: Promise<MongoClient>;
}

// Reuse connection in development
if (!global._mongoClientPromise) {
  client = new MongoClient(uri, options);
  global._mongoClientPromise = client.connect();
}
clientPromise = global._mongoClientPromise;

// ---------------------- COLLECTION ----------------------

async function getCollection() {
  const client = await clientPromise;
  const db = client.db("lead_management_db");      // Database name
  return db.collection("leads");                   // Collection name
}

// ---------------------- ACTIONS ----------------------

// CREATE LEAD
export async function addLeadAction(lead: any) {
  const collection = await getCollection();

  const newLead = {
    ...lead,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  await collection.insertOne(newLead);
  return { success: true };
}

// GET LEADS WITH SEARCH & FILTERS
export async function getLeadsAction(
  searchTerm: string,
  filters: { status?: string; leadSource?: string; counselorAssigned?: string }
) {
  const collection = await getCollection();

  const query: any = {};

  // Search by name, phone, email, course
  if (searchTerm) {
    const regex = new RegExp(searchTerm, "i");
    query.$or = [
      { name: regex },
      { email: regex },
      { phone: regex },
      { interestedCourse: regex }
    ];
  }

  // Filters
  if (filters.status) query.status = filters.status;
  if (filters.leadSource) query.leadSource = filters.leadSource;
  if (filters.counselorAssigned) query.counselorAssigned = filters.counselorAssigned;

  const leads = await collection
    .find(query)
    .sort({ createdAt: -1 }) // Latest first
    .toArray();

  return JSON.parse(JSON.stringify(leads)); // Safe for Next.js
}

// UPDATE LEAD STATUS OR ANY FIELD
export async function updateLeadAction(id: string, updateData: any) {
  const collection = await getCollection();

  await collection.updateOne(
    { _id: new ObjectId(id) },
    { $set: { ...updateData, updatedAt: new Date() } }
  );

  return { success: true };
}

// DELETE LEAD
export async function deleteLeadAction(id: string) {
  const collection = await getCollection();
  await collection.deleteOne({ _id: new ObjectId(id) });

  return { success: true };
}

export default clientPromise;
