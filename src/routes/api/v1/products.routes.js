const express = require("express");
const router = express.Router();

// Get all products
router.get('/getAllProducts', (req, res) => {
    console.log("req : ", req);
    res.end("Get all products");
});

// Add a new product
router.post('/addProduct', (req, res) => {
    console.log("req.body : ", req.body);
    res.status(201).json({
        success: true,
        data: req.body,
        message: "Product added successfully"
    });
});

// Update a product
router.put("/updateProduct/:id", (req, res) => {
    console.log("req : params : ", req.params);
    res.send("product updated successfully")
});

// Delete a product
router.delete("/deleteProduct/:id", (req, res) => {
    console.log("req : params : ", req.params);
    res.send("product deleted successfully")
});

module.exports = router;