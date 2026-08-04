import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Quote from '@/models/Quote';

/* eslint-disable @typescript-eslint/no-explicit-any */

export async function PUT(request: NextRequest, { params }: any) {
  try {
    await dbConnect();
    const { id } = await params;
    const body = await request.json();
    const updatedQuote = await Quote.findByIdAndUpdate(id, { text: body.text }, { new: true });
    return NextResponse.json(updatedQuote);
  } catch {
    return NextResponse.json({ error: 'Failed to update quote' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: any) {
  try {
    await dbConnect();
    const { id } = await params;
    await Quote.findByIdAndDelete(id);
    return NextResponse.json({ message: 'Quote deleted successfully' });
  } catch {
    return NextResponse.json({ error: 'Failed to delete quote' }, { status: 500 });
  }
}