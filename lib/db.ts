import { Collection, MongoClient } from "mongodb";

// Orders live in MongoDB Atlas. Set MONGODB_URI in .env.local (see README).

export interface OrderLine {
  id: string;
  name: string;
  price: number; // INR, at the time of the order
  qty: number;
}

export interface Customer {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pin: string;
}

export interface Order {
  number: string; // public order number, also the order page's URL
  status: "pending" | "paid";
  items: OrderLine[];
  total: number; // INR
  customer: Customer;
  razorpayOrderId: string;
  razorpayPaymentId?: string;
  createdAt: Date;
  paidAt?: Date;
}

declare global {
  // Reused across hot reloads and warm serverless calls
  // eslint-disable-next-line no-var
  var _aarohiMongo: Promise<MongoClient> | undefined;
}

export const dbReady = () => Boolean(process.env.MONGODB_URI);

export async function ordersCollection(): Promise<Collection<Order>> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");
  if (!global._aarohiMongo) {
    global._aarohiMongo = new MongoClient(uri).connect().catch((err) => {
      global._aarohiMongo = undefined; // try again on the next request
      throw err;
    });
  }
  const client = await global._aarohiMongo;
  return client.db(process.env.MONGODB_DB || "aarohi").collection<Order>("orders");
}
