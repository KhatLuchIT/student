// ✅ Import Product Model
import Product  from "../models/products.js";

// ===========================================
// 🟢 READ: ទាញយកផលិតផលទាំងអស់
// ===========================================
export const getProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({
      message: "Error fetching products",
      error: err.message,
    });
  }
};

// ===========================================
// 🟢 READ BY ID: ទាញយកផលិតផលតាម ID
// ===========================================
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    res.status(200).json(product);
  } catch (err) {
    res.status(500).json({
      message: "Error fetching product",
      error: err.message,
    });
  }
};

// ===========================================
// 🟢 CREATE: បង្កើតផលិតផលថ្មី
// ===========================================
export const createProduct = async (req, res) => {
  try {
    const {
      product_name,
      import_price,
      quantity,
      discount,
      amount,
      stock_qty,
      sell_price,
      discount_sell,
      category,
    } = req.body;

    // optional image URL (if using file upload)
    const image_url = req.file ? `uploads/${req.file.filename}` : null;

    const newProduct = await Product.create({
      product_name,
      import_price,
      quantity,
      discount,
      amount,
      stock_qty,
      sell_price,
      discount_sell,
      category,
      image_url,
    });

    res.status(201).json({
      message: "Product created successfully ✅",
      data: newProduct,
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to create product ❌",
      error: err.message,
    });
  }
};

// ===========================================
// 🟢 UPDATE: កែប្រែផលិតផលតាម ID
// ===========================================
export const updateProduct = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const data = { ...req.body };

    if (req.file) {
      data.image_url = `uploads/${req.file.filename}`;
    }

    const [updated] = await Product.update(data, { where: { id } });

    if (updated === 0)
      return res.status(404).json({ message: "Product not found ❌" });

    const updatedProduct = await Product.findByPk(id);

    res.status(200).json({
      message: "Product updated successfully ✅",
      data: updatedProduct,
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to update product ❌",
      error: err.message,
    });
  }
};

// ===========================================
// 🟢 DELETE ALL: លុបផលិតផលទាំងអស់
// ===========================================
export const deleteAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll({ attributes: ["id", "product_name"] });

    if (products.length === 0) {
      return res.status(404).json({ message: "No products found to delete ❌" });
    }

    await Product.destroy({ where: {}, truncate: true });

    res.status(200).json({
      message: "All products deleted successfully ✅",
      deletedCount: products.length,
      deletedProducts: products,
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to delete all products ❌",
      error: err.message,
    });
  }
};

// ===========================================
// 🟢 DELETE BY ID: លុបផលិតផលតាម ID
// ===========================================
export const deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const product = await Product.findByPk(id);

    if (!product)
      return res.status(404).json({ message: `Product with ID ${id} not found ❌` });

    const productName = product.product_name;

    await Product.destroy({ where: { id } });

    res.status(200).json({
      message: "Product deleted successfully ✅",
      deletedProduct: {
        id,
        product_name: productName,
      },
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to delete product ❌",
      error: err.message,
    });
  }
};
