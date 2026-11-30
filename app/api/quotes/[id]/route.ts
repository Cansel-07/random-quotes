import { NextResponse, NextRequest } from "next/server";
import clientPromise from "@/lib/mongodb";
import { getSession } from "@auth0/nextjs-auth0";
import { ObjectId } from "mongodb";

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const response = new NextResponse();
    const session = await getSession(request, response);
    
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const client = await clientPromise;
    const db = client.db();

    const quote = await db.collection("quotes").findOne({ _id: new ObjectId(params.id) });

    if (!quote) {
      return NextResponse.json({ error: "Quote not found" }, { status: 404 });
    }

    if (quote.createdBy !== session.user.sub) {
      return NextResponse.json({ error: "Forbidden: You can only delete your own quotes" }, { status: 403 });
    }

    await db.collection("quotes").deleteOne({ _id: new ObjectId(params.id) });
    return NextResponse.json({ message: "Quote deleted successfully" });
  } catch (error) {
    console.error("DELETE Quote error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}