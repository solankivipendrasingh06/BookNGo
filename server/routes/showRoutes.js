import express from 'express';
import Movie from '../models/Movie.js';
import Show from '../models/Show.js';
import { cacheGet, cacheSet } from '../utils/cache.js';

const router = express.Router();
router.get('/', async (req, res) => {
  try {
    const cached = await cacheGet('bookngo:shows');
    if (cached) return res.json(cached);
    const [shows, movies] = await Promise.all([
      Show.find({ showDateTime: { $gte: new Date() } }).populate('movieId').sort({ showDateTime: 1 }),
      Movie.find({}).sort({ releaseDate: -1 }),
    ]);
    const response = { success: true, shows, movies };
    await cacheSet('bookngo:shows', response);
    res.json(response);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
router.get('/:movieId', async (req, res) => {
  try {
    const movie = await Movie.findOne({ tmdbId: req.params.movieId });
    if (!movie) return res.status(404).json({ success: false, message: 'Movie not found' });
    const shows = await Show.find({ movieId: movie._id }).sort({ showDateTime: 1 });
    res.json({ success: true, movie, shows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
export default router;
