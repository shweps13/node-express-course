const Product = require('../models/product')

const getAllProductStatic = async (req, res) => {
    const products = await Product.find({ name: 'vase table' })
    res.status(200).json({ products, results: products.length })
}

const getAllProduct = async (req, res) => {
    const { featured, company, name } = req.query
    const queryObj = {}
    if (featured) {
        queryObj.featured = true === 'true' ? true : false;
    }
    if (company){
        queryObj.company = company
    }

    if (name){
        queryObj.name = { $regex: name, $options: 'i' }
    }
    const products = await Product.find(queryObj)
    res.status(200).json({ products, results: products.length })
}

module.exports = { getAllProduct, getAllProductStatic }