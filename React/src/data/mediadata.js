
const mediaData = [

    // MOVIES

    {
        id: "m1",
        type: "movie",
        title: "Interstellar",
        genre: "Sci-Fi",
        year: 2014,
        rating: 8.7,
        trailerUrl: "https://www.youtube.com/embed/zSWdZVtXT7E",
        thumbnail: "https://s3.amazonaws.com/nightjarprod/content/uploads/sites/130/2021/08/19085635/gEU2QniE6E77NI6lCU6MxlNBvIx-scaled.jpg"
    },
    {
        id: "m2",
        type: "movie",
        title: "SherShaah",
        genre: "Action",
        year: 2021,
        rating: 8.3,
        trailerUrl: "https://www.youtube.com/embed/V0EQJzfgXvY",
        thumbnail: "https://m.media-amazon.com/images/M/MV5BMjk1NzcwMDUtNDU4ZC00MzlhLTkzZjAtM2MxMTRjZGE0ODdhXkEyXkFqcGdeQXVyODE5NzE3OTE@._V1_.jpg",
        cast: ["Sidharth Malhotra", "Kiara Advani"]
    },
    {
        id: "m3",
        type: "movie",
        title: "Home Alone",
        genre: "Drama",
        year: 1990,
        rating: 7.7,
        trailerUrl: "https://www.youtube.com/embed/dzdpqRGA1qc",
        thumbnail: "https://image.tmdb.org/t/p/original/r2kJFsLB4znZmAzreiMg1Bpv0cz.jpg"
    },
    {
        id: "m4",
        type: "movie",
        title: "Avengers: The Endgame",
        genre: "Action",
        year: 2019,
        rating: 8.4,
        trailerUrl: "https://www.youtube.com/embed/TcMBFSGVi1c",
        thumbnail: "https://images.wallpapersden.com/image/download/avengers-endgame-2019-movie_64330_1940x2320.jpg"
    },
    {
        id: "m5",
        type: "movie",
        title: "Drishyam 2",
        genre: "Thriller",
        year: 2022,
        rating: 8.2,
        trailerUrl: "https://www.youtube.com/embed/tOdJlNKquls",
        thumbnail: "https://assetscdn1.paytm.com/images/cinema/Drishyam-min-f607e2e0-4d39-11ed-a279-f56421cde6f2.jpg?format=webp",
        cast: [
            "Ajay Devgn",
            "Tabu",
            "Akshaye Khanna",
            "Shriya Saran",
            "Ishita Dutta",
            "Rajat Kapoor"
        ],
        leadActor: "Ajay Devgn",
        leadActress: "Tabu"
    },
    {
        id: "m6",
        type: "movie",
        title: "The Dark Knight",
        genre: "Thriller",
        year: 2008,
        rating: 9.0,
        trailerUrl: "https://www.youtube.com/embed/EXeTwQWrcwY",
        thumbnail: "https://media.themoviedb.org/t/p/w440_and_h660_face/xQPgyZOBhaz1GdCQIPf5A5VeFzO.jpg"
    },
    {
        id: "m7",
        type: "movie",
        title: "Ra-One",
        genre: "Sci-Fi",
        year: 2011,
        rating: 4.7,
        trailerUrl: "https://www.youtube.com/embed/o8sXsbI2dXE",
        thumbnail: "https://images.static-bluray.com/products/20/9053_3_front.jpg"
    },
    {
        id: "m8",
        type: "movie",
        title: "Mad Max: Fury Road",
        genre: "Action",
        year: 2015,
        rating: 8.1,
        trailerUrl: "https://www.youtube.com/embed/hEJnMQG9ev8",
        thumbnail: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/e3585170042969.5b96d5b6bab8d.jpg"
    },
    {
        id: "m9",
        type: "movie",
        title: "URI",
        genre: "Action",
        year: 2019,
        rating: 8.2,
        trailerUrl: "https://www.youtube.com/embed/6SSbCbudN3o",
        thumbnail: "https://tse1.mm.bing.net/th/id/OIP.0YiAUUdX_dDaxGQhwsYnoAHaJQ?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
        id: "m10",
        type: "movie",
        title: "Kick",
        genre: "Drama",
        year: 2014,
        rating: 5.3,
        trailerUrl: "https://www.youtube.com/embed/u-j1nx_HY5o",
        thumbnail: "https://static.moviecrow.com/gallery/20140701/38031-fl1-001.jpg"
    },
    {
        id: "m11",
        type: "movie",
        title: "SpiderMan",
        genre: "Adventure",
        year: 2002,
        rating: 7.4,
        trailerUrl: "https://www.youtube.com/embed/8wNgphPi5VM",
        thumbnail: "https://tse2.mm.bing.net/th/id/OIP.ztjFBG7xvkj3aYUQrS4zzAHaLH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
        id: "m12",
        type: "movie",
        title: "Inception",
        genre: "Sci-Fi",
        year: 2010,
        rating: 8.8,
        trailerUrl: "https://www.youtube.com/embed/YoHD9XEInc0",
        thumbnail: "https://tse2.mm.bing.net/th/id/OIP.vnJImFIy1GEoBBAjyZ-tfQHaK-?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
    },

    // SERIES

    {
        id: "s1",
        type: "series",
        title: "Stranger Things",
        genre: "Mystery",
        year: 2016,
        rating: 8.7,
        trailerUrl: "https://www.youtube.com/embed/b9EkMc79ZSU",
        thumbnail: "https://static1.srcdn.com/wordpress/wp-content/uploads/2025/06/03112487_poster_w780.jpg"
    },
    {
        id: "s2",
        type: "series",
        title: "Peaky Blinders",
        genre: "Crime",
        year: 2013,
        rating: 8.7,
        trailerUrl: "https://www.youtube.com/embed/oVzVdvGIC7U",
        thumbnail: "https://artworks.thetvdb.com/banners/v4/series/270915/posters/64b454ab22442.jpg"
    },
    {
        id: "s3",
        type: "series",
        title: "The Crown",
        genre: "Drama",
        year: 2016,
        rating: 8.6,
        trailerUrl: "https://www.youtube.com/embed/JWtnJjn6ng0",
        thumbnail: "https://www.themoviedb.org/t/p/original/xoRYlOQMCooz3jcwdtt348qB9oj.jpg"
    },
    {
        id: "s4",
        type: "series",
        title: "Sherlock",
        genre: "Crime",
        year: 2010,
        rating: 9.1,
        trailerUrl: "https://www.youtube.com/embed/4Vq4s8n8vxw",
        thumbnail: "https://i.pinimg.com/originals/d2/04/24/d204240200856ccb56f0ade18b19158d.jpg"
    },
    {
        id: "s5",
        type: "series",
        title: "Panchayat",
        genre: "Drama",
        year: 2020,
        rating: 8.9,
        trailerUrl: "https://www.youtube.com/embed/mojZJ7oeD_g",
        thumbnail: "https://images.justwatch.com/poster/316699631/s718/season-4.jpg"
    },
    {
        id: "s6",
        type: "series",
        title: "Loki",
        genre: "Fantasy",
        year: 2021,
        rating: 8.2,
        trailerUrl: "https://www.youtube.com/embed/nW948Va-l10",
        thumbnail: "https://images.thedirect.com/media/photos/loki-tosa.jpg"
    },
    {
        id: "s7",
        type: "series",
        title: "Lost",
        genre: "Sci-Fi",
        year: 2004,
        rating: 8.3,
        trailerUrl: "https://www.youtube.com/embed/KTu8iDynwNc",
        thumbnail: "https://images.plex.tv/photo?size=large-1280&scale=1&url=https:%2F%2Fimage.tmdb.org%2Ft%2Fp%2Foriginal%2FpoGAFZaSrl1Gf57neIEsbmFt2zb.jpg"
    },
    {
        id: "s8",
        type: "series",
        title: "Wednesday",
        genre: "Fantasy",
        year: 2022,
        rating: 8.0,
        trailerUrl: "https://www.youtube.com/embed/Di310WS8zLk",
        thumbnail: "https://image.tmdb.org/t/p/original/kKwy8QiXyQocbDj4haUG0uD1SbF.jpg",
        cast: ["Hunter Doohan", "Jenna Ortega"]
    },
    {
        id: "s9",
        type: "series",
        title: "The Last of Us",
        genre: "Mystery",
        year: 2023,
        rating: 8.7,
        trailerUrl: "https://www.youtube.com/embed/uLtkt8BonwM",
        thumbnail: "https://tse1.mm.bing.net/th/id/OIP.CgVy6fDvOGTCGNsuhu2bNwHaLH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        cast: ["Pedro Pascal", "Bella Ramsey"]
    },
    {
        id: "s10",
        type: "series",
        title: "House of the Dragon",
        genre: "Fantasy",
        year: 2022,
        rating: 8.4,
        trailerUrl: "https://www.youtube.com/embed/DotnJ7tTA34",
        thumbnail: "https://static1.colliderimages.com/wordpress/wp-content/uploads/sharedimages/2025/06/03165325_poster_w780-1.jpg"
    },
    {
        id: "s11",
        type: "series",
        title: "Harry Potter and the Philosopher's Stone",
        genre: "Drama",
        year: 2001,
        rating: 7.6,
        trailerUrl: "https://www.youtube.com/embed/l91Km49W9qI",
        thumbnail: "https://image.tmdb.org/t/p/original/7OKkzHV4ouyRggS8gEX7N9WwS66.jpg"
    },
    {
        id: "s12",
        type: "series",
        title: "The 100",
        genre: "Sci-Fi",
        year: 2014,
        rating: 7.6,
        trailerUrl: "https://www.youtube.com/embed/aDrsItJ_HU4",
        thumbnail: "https://www.themoviedb.org/t/p/original/85mbrmA5M810qu2NNyM7nSzshGi.jpg"
    }

];

export default mediaData;
