import { NextResponse, NextRequest } from "next/server";
import clientPromise from "@/lib/mongodb";
import { getSession } from "@auth0/nextjs-auth0";
import { z } from "zod";

const quoteSchema = z.object({
  quoteText: z.string().trim().min(10),
  author: z.string().trim().min(3),
});

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db();
    
    const quotes = await db.collection("quotes").find({}).sort({ createdAt: -1 }).toArray();
    return NextResponse.json(quotes);
  } catch (error) {
    console.error("Database fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch quotes" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    // ÇÖZÜM: Next.js cookie çakışmasını önlemek için request ve boş bir response ekliyoruz
    const response = new NextResponse();
    const session = await getSession(request, response);
    
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validated = quoteSchema.safeParse(body);

    if (!validated.success) {
      return NextResponse.json({ error: "Invalid input data", details: validated.error.flatten() }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();

    const newQuote = {
      ...validated.data,
      createdBy: session.user.sub,
      likes: 0,
      likedBy: [],
      createdAt: new Date(),
    };

    const result = await db.collection("quotes").insertOne(newQuote);

    return NextResponse.json({ _id: result.insertedId, ...newQuote }, { status: 201 });
  } catch (error) {
    console.error("Database insert error:", error);
    return NextResponse.json({ error: "Failed to create quote" }, { status: 500 });
  }
}