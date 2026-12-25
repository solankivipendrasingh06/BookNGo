import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema({
  tmdbId: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  overview: { type: String, required: true },
  posterPath: { type: String, required: true },
  backdropPath: { type: String, required: true },
  genres: [{ type: String }],
  runtime: { type: Number, required: true },
  releaseDate: { type: String, required: true },
  rating: { type: Number, required: true },
  trailerUrl: { type: String, default: '' },
}, { timestamps: true });

export default mongoose.model('Movie', movieSchema);
