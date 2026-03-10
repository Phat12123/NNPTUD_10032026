var express = require('express');
var router = express.Router();
let productModel = require('../schemas/products')

/* READ ALL */
router.get('/', async function(req, res) {
  try {
    let result = await productModel.find({})
    res.send(result)
  } catch (error) {
    res.status(500).send(error)
  }
})

/* READ ONE */
router.get('/:id', async function(req, res) {
  try {
    let result = await productModel.findById(req.params.id)
    res.send(result)
  } catch (error) {
    res.status(500).send(error)
  }
})

/* CREATE */
router.post('/', async function(req, res) {
  try {
    let newProduct = new productModel({
      name: req.body.name,
      price: req.body.price,
      quantity: req.body.quantity
    })

    let result = await newProduct.save()
    res.send(result)
  } catch (error) {
    res.status(500).send(error)
  }
})

/* UPDATE */
router.put('/:id', async function(req, res) {
  try {
    let result = await productModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )
    res.send(result)
  } catch (error) {
    res.status(500).send(error)
  }
})

/* DELETE */
router.delete('/:id', async function(req, res) {
  try {
    let result = await productModel.findByIdAndDelete(req.params.id)
    res.send(result)
  } catch (error) {
    res.status(500).send(error)
  }
})

module.exports = router;