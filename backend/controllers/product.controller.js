import Product from '../models/product.model.js';
import cloudinary from '../config/cloudinary.js';

const uploadToCloudinary = (buffer) =>
    new Promise((resolve, reject) => {
        cloudinary.uploader
            .upload_stream((error, result) => {
                if (error) reject(error);
                else resolve(result);
            })
            .end(buffer);
    });

// Get all products
export const getProducts = async (req, res) => {
    try {
        const products = await Product.find();

        return res.status(200).json({
            message: "Products fetched successfully",
            products
        });

    } catch (error) {
        console.error("Error fetching products:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};


// Get a single product by ID
export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        return res.status(200).json({
            message: "Product fetched successfully",
            product
        });

    } catch (error) {
        console.error("Error fetching product:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};


// Create a new product
export const createProduct = async (req, res) => {
    try {
        const { name, description, price, category, stock, rating, numReviews } = req.body;
        
        if (!name || !description || price === undefined || !category || stock === undefined) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        let image = null;

        if (req.file) {
            // const result = await cloudinary.uploader.upload(req.file.path)
            const result = await uploadToCloudinary(req.file.buffer);
            image = result.secure_url;
        }

        const product = await Product.create({
            name,
            description,
            price,
            category,
            image,
            stock,
            rating,
            numReviews
        })

        return res.status(201).json({
            message: "Product created successfully",
            product
        });

    } catch (error) {
        console.error("Error creating product:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};


// Update an existing product
export const updateProduct = async (req, res) => {
    try {
        const { name, description, price, category, stock, rating, numReviews } = req.body;
        
        const product = await Product.findById(req.params.id);
        
        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        if (name !== undefined) product.name = name;
        if (description !== undefined) product.description = description;
        if (price !== undefined) product.price = price;
        if (category !== undefined) product.category = category;
        if (stock !== undefined) product.stock = stock;
        if (rating !== undefined) product.rating = rating;
        if (numReviews !== undefined) product.numReviews = numReviews;
            
        if (req.file) {
            // const result = await cloudinary.uploader.upload(req.file.path);
            const result = await uploadToCloudinary(req.file.buffer);
            product.image = result.secure_url;
        }
            
        const updatedProduct = await product.save();
            
        return res.status(200).json({
            message: "Product updated successfully",
            product: updatedProduct
        });

    } catch (error) {
        console.error("Error updating product:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};


// Delete a product
export const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        return res.status(200).json({
            message: "Product deleted successfully"
        });
        
    } catch (error) {
        console.error("Error deleting product:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};
