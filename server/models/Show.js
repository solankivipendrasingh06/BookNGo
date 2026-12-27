import mongoose from 'mongoose';

const showSchema = new mongoose.Schema({
  movieId: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie', required: true },
  showDateTime: { type: Date, required: true },
  ticketPrice: { type: Number, required: true },
  occupiedSeats: { type: Map, of: String, default: {} },
}, { timestamps: true });

showSchema.index({ movieId: 1, showDateTime: 1 });
showSchema.index({ showDateTime: 1 });

export default mongoose.model('Show', showSchema);
