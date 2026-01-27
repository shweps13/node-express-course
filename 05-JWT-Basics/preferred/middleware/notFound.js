const notFound = (req, res) => {
    res.status(404).send('Do not exist!')
}

module.exports = notFound
