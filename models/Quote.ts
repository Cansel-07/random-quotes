import mongoose from 'mongoose';

const QuoteSchema = new mongoose.Schema(
  {
    text: { type: String, required: true },
    author: { type: String, required: true },
    userId: { type: String, required: true },
  }, 
  { timestamps: true }
);

export default mongoose.models.Quote || mongoose.model('Quote', QuoteSchema);