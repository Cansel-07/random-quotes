import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Quote from '@/models/Quote';

const defaultQuotes = [
  { text: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt", userId: "system" },
  { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein", userId: "system" },
  { text: "Whether you think you can or you think you can't, you're right.", author: "Henry Ford", userId: "system" }
];

export async function GET() {
  try {
    await dbConnect();
    
    const count = await Quote.countDocuments();
    if (count === 0) {
      await Quote.insertMany(defaultQuotes);
    }

    const quotes = await Quote.find({}).sort({ createdAt: -1 });
    return NextResponse.json(quotes);
  } catch {
    return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    const body = await request.json();
    const newQuote = await Quote.create(body);
    return NextResponse.json(newQuote, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to create quote' }, { status: 500 });
  }
}