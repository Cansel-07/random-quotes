"use server";

import clientPromise from "@/lib/mongodb";
import { ObjectId, Document } from "mongodb";
import { revalidatePath } from "next/cache";

export async function toggleLikeAction(quoteId: string, userId: string) {
  if (!userId) throw new Error("Unauthorized: Please log in to like quotes.");

  const client = await clientPromise;
  const db = client.db();

  const quote = await db.collection("quotes").findOne({ _id: new ObjectId(quoteId) });
  if (!quote) throw new Error("Quote not found");

  const likedByArray: string[] = quote.likedBy || [];
  const hasLiked = likedByArray.includes(userId);

  if (hasLiked) {
    await db.collection("quotes").updateOne(
      { _id: new ObjectId(quoteId) },
      { $pull: { likedBy: userId }, $inc: { likes: -1 } } as Document
    );
  } else {
    await db.collection("quotes").updateOne(
      { _id: new ObjectId(quoteId) },
      { $addToSet: { likedBy: userId }, $inc: { likes: 1 } } as Document
    );
  }
  
  revalidatePath("/");
}