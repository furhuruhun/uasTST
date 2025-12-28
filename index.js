const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000; 

app.use(cors());
app.use(bodyParser.json());

// bonus
const API_KEY = "uas-sukses-tst";

const authenticate = (req, res, next) => {
    const userKey = req.headers['uas-api-key'];
    if (userKey && userKey === API_KEY) {
        next();
    } else {
        res.status(403).json({
            status: "error",
            message: "Akses Ditolak: API Key tidak valid."
        });
    }
};

// isi ripiuw
let reviews = [
    {
        id: 1,
        book_id: 101, 
        reviewer: "Joan Melkior",
        rating: 4.5,
        comment: "Alur ceritanya sangat menyentuh, tapi endingnya agak menggantung.",
        date: "2025-11-20",
        tags: ["drama", "sedih", "plot-twist"],
        helpful_count: 12,
        contains_spoiler: false
    },
    {
        id: 2,
        book_id: 101,
        reviewer: "Joko Anwar",
        rating: 5.0,
        comment: "Masterpiece! Karakterisasinya sangat kuat.",
        date: "2025-11-25",
        tags: ["best-seller", "wajib-baca"],
        helpful_count: 45,
        contains_spoiler: false
    },
    {
        id: 3,
        book_id: 102,
        reviewer: "Budi Utomo",
        rating: 3.0,
        comment: "Bagus untuk pemula, tapi terlalu teknis di bab pertengahan.",
        date: "2025-12-01",
        tags: ["edukasi", "teknis"],
        helpful_count: 3,
        contains_spoiler: false
    }, 
    {
        id: 4,
        book_id: 103,
        reviewer: "Darryl Rizqi ",
        rating: 4.5,
        comment: "Mantap, tapi butuh lebih banyak gambar.",
        date: "2025-12-05",
        tags: ["self-development", "wajib-baca"],
        helpful_count: 3,
        contains_spoiler: false
    },
    {
        id: 5,
        book_id: 104,
        reviewer: "Hugatama R",
        rating: 4.0,
        comment: "Bagus, tapi butuh lebih banyak gambar.",
        date: "2025-12-05",
        tags: ["Thriller", "wajib-baca"],
        helpful_count: 5,
        contains_spoiler: false
    }
];

// 1. Public Info
app.get('/', (req, res) => {
    res.json({
        service: "Book Review Service",
        description: "Data penyedia ulasan dan rating buku",
        features: ["Rating", "Tags", "Spoiler Alert"],
        maintainer: "Muhammad Farhan"
    });
});

// 2. Get All Reviews (Priv)
app.get('/reviews', authenticate, (req, res) => {
    res.json({
        status: "success",
        total_data: reviews.length,
        data: reviews
    });
});

// 3. Get Reviews by Book ID (Filter & priv)
app.get('/reviews/book/:bookId', authenticate, (req, res) => {
    const bookId = parseInt(req.params.bookId);
    const filteredReviews = reviews.filter(r => r.book_id === bookId);
    
    res.json({
        book_id: bookId,
        average_rating: filteredReviews.reduce((a, b) => a + b.rating, 0) / filteredReviews.length || 0,
        reviews: filteredReviews
    });
});

// 4. Add Review (priv)
app.post('/reviews', authenticate, (req, res) => {
    const data = req.body;
    
    // Validasi Input
    if (!data.book_id || !data.reviewer || !data.rating) {
        return res.status(400).json({ message: "Data tidak lengkap (book_id, reviewer, rating wajib)" });
    }

    const newReview = {
        id: reviews.length + 1,
        book_id: data.book_id,
        reviewer: data.reviewer,
        rating: data.rating,
        comment: data.comment || "",
        date: new Date().toISOString().split('T')[0],
        tags: data.tags || [],
        helpful_count: 0,
        contains_spoiler: data.contains_spoiler || false
    };

    reviews.push(newReview);
    res.status(201).json({
        status: "success",
        message: "Ulasan berhasil ditambahkan",
        data: newReview
    });
});

app.listen(PORT, () => {
    console.log(`API Review Buku berjalan di port ${PORT}`);
});