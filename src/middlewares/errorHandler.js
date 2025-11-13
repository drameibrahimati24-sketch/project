export const errorHandler = (err, req, res, next) => {
    console.error(err.stack);
    if (req.originalUrl.startsWith('/api')) {
        res.status(500).json({ message: 'Internal Server Error' });
    } else {
        res.status(500).render('500', { title: 'Error', message: err.message });
    }
};
