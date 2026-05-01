const express = require('express');
const router = express.Router();
const categoriesRoutes = require("./categories.routes");
const productsRoutes = require("./products.routes");
const reviewsRoutes = require("./reviews.routes")
const userRoutes = require("./auth.routes");

router.use("/categories", categoriesRoutes);
router.use("/products", productsRoutes);
router.use("/reviews", reviewsRoutes)
router.use("/users", userRoutes)

module.exports = router;