// =============================================
// 🛍️ E-commerce Catalog with Nested Documents
// Using Node.js, Express.js, and MongoDB (Mongoose)
// =============================================

const mongoose = require("mongoose");

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/ecommerceDB", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  console.log("✅ Connected to MongoDB");

  // ===============================
  // 🧠 Product Schema
  // ===============================
  const variantSchema = new mongoose.Schema({
    color: String,
    size: String,
    stock: Number,
  });

  const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    variants: [variantSchema],
  });

  const Product = mongoose.model("Product", productSchema);

  // ===============================
  // 🛒 Insert Sample Products
  // ===============================
  await Product.deleteMany(); // clear previous data

  await Product.insertMany([
    {
      name: "T-Shirt",
      price: 499,
      category: "Clothing",
      variants: [
        { color: "Red", size: "M", stock: 20 },
        { color: "Blue", size: "L", stock: 15 },
      ],
    },
    {
      name: "Sneakers",
      price: 2499,
      category: "Footwear",
      variants: [
        { color: "Black", size: "9", stock: 10 },
        { color: "White", size: "8", stock: 5 },
      ],
    },
    {
      name: "Jeans",
      price: 1599,
      category: "Clothing",
      variants: [
        { color: "Blue", size: "32", stock: 8 },
        { color: "Black", size: "34", stock: 12 },
      ],
    },
  ]);

  console.log("✅ Sample Products Inserted");

  // ===============================
  // 🔍 Queries
  // ===============================

  // 1️⃣ Retrieve all products
  const allProducts = await Product.find();
  console.log("\n📦 All Products:");
  console.log(allProducts);

  // 2️⃣ Filter by category
  const clothingProducts = await Product.find({ category: "Clothing" });
  console.log("\n👕 Products in 'Clothing' Category:");
  console.log(clothingProducts);

  // 3️⃣ Project only product name and variant details
  const variantDetails = await Product.find({}, { name: 1, variants: 1, _id: 0 });
  console.log("\n🎨 Product Names with Variants:");
  console.log(variantDetails);

  // 4️⃣ Find all variants with low stock (< 10)
  const lowStock = await Product.find({ "variants.stock": { $lt: 10 } });
  console.log("\n⚠️ Low Stock Variants (<10):");
  console.log(lowStock);

  await mongoose.connection.close();
  console.log("\n🚪 Connection Closed");
}

main().catch((err) => console.error(err));
