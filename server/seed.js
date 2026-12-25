import 'dotenv/config';
import bcrypt from 'bcryptjs';
import connectDB from './db.js';
import User from './models/User.js';
import Movie from './models/Movie.js';
import Show from './models/Show.js';
import Booking from './models/Booking.js';
import Session from './models/Session.js';

const movies = [
  { tmdbId:'324544', title:'In the Lost Lands', overview:'A queen sends a powerful sorceress to the ghostly Lost Lands.', posterPath:'https://image.tmdb.org/t/p/original/dDlfjR7gllmr8HTeN6rfrYhTdwX.jpg', backdropPath:'https://image.tmdb.org/t/p/original/op3qmNhvwEvyT7UFyPbIfQmKriB.jpg', genres:['Action','Fantasy','Adventure'], runtime:102, releaseDate:'2025-02-27', rating:6.4, trailerUrl:'https://www.youtube.com/watch?v=HMny1h8l3Z4' },
  { tmdbId:'1232546', title:'Until Dawn', overview:'A group of friends relive one terrifying night repeatedly.', posterPath:'https://image.tmdb.org/t/p/original/juA4IWO52Fecx8lhAsxmDgy3M3.jpg', backdropPath:'https://image.tmdb.org/t/p/original/icFWIk1KfkWLZnugZAJEDauNZ94.jpg', genres:['Horror','Mystery'], runtime:103, releaseDate:'2025-04-23', rating:6.4, trailerUrl:'https://www.youtube.com/watch?v=2bWpOJ73c48' },
  { tmdbId:'552524', title:'Lilo & Stitch', overview:'A lonely Hawaiian girl meets a runaway alien.', posterPath:'https://image.tmdb.org/t/p/original/mKKqV23MQ0uakJS8OCE2TfV5jNS.jpg', backdropPath:'https://image.tmdb.org/t/p/original/7Zx3wDG5bBtcfk8lcnCWDOLM4Y4.jpg', genres:['Family','Comedy','Science Fiction'], runtime:108, releaseDate:'2025-05-17', rating:7.1, trailerUrl:'https://www.youtube.com/watch?v=VWqJifEic9c' },
  { tmdbId:'668489', title:'Havoc', overview:'A detective fights through a criminal underworld.', posterPath:'https://image.tmdb.org/t/p/original/r46leE6PSzLR3pnVzaxx5Qrw7Lr.jpg', backdropPath:'https://image.tmdb.org/t/p/original/kULAMeJU3E4K7Vv6f9c0.jpg', genres:['Action','Crime','Thriller'], runtime:107, releaseDate:'2025-04-25', rating:6.5, trailerUrl:'https://www.youtube.com/watch?v=9fnS-XnKhXk' },
];

await connectDB();
await Promise.all([User.deleteMany({}), Movie.deleteMany({}), Show.deleteMany({}), Booking.deleteMany({}), Session.deleteMany({})]);
const admin = await User.create({ name:'Admin', email:'admin@bookngo.com', passwordHash:await bcrypt.hash('admin123',12), role:'admin' });
await User.create({ name:'Guest User', email:'user@bookngo.com', passwordHash:await bcrypt.hash('user123',12), role:'user' });
const createdMovies = await Movie.insertMany(movies);
const shows = [];
for (const movie of createdMovies) {
  for (let day = 0; day < 4; day++) {
    for (const hour of [12, 15, 18, 21]) {
      const date = new Date();
      date.setDate(date.getDate() + day);
      date.setHours(hour, 0, 0, 0);
      shows.push({ movieId: movie._id, showDateTime: date, ticketPrice: 12 + Number(movie.rating), occupiedSeats: {} });
    }
  }
}
await Show.insertMany(shows);
console.log(`Seeded ${createdMovies.length} movies and ${shows.length} shows`);
console.log(`Admin: admin@bookngo.com / admin123`);
process.exit(0);
