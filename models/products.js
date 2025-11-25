// =======================================================
// ✅ នាំចូលការភ្ជាប់ Database (Sequelize Instance)
// =======================================================
import { connection } from "../database/connection.js";

// =======================================================
// ✅ នាំចូលប្រភេទទិន្នន័យពី Sequelize
// =======================================================
import { STRING, INTEGER, FLOAT } from "sequelize";

// =======================================================
// 📦 បង្កើត Model ឈ្មោះ 'Product'
//     Sequelize នឹងបង្កើតតារាងឈ្មោះ "products"
// =======================================================
const Product = connection.define('product', {

    // 🆔 id (Primary Key)
    id: {
        type: INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
    },

    // 🏷 product_name (ឈ្មោះផលិតផល)
    product_name: {
        type: STRING,
        allowNull: false
    },

    // 💰 import_price (តម្លៃទិញចូល)
    import_price: {
        type: FLOAT,
        allowNull: false
    },

    // 📦 quantity (បរិមាណទិញ)
    quantity: {
        type: INTEGER,
        allowNull: false
    },

    // 💵 discount (បញ្ចុះតម្លៃទិញ)
    discount: {
        type: FLOAT,
        allowNull: true,
        defaultValue: null
    },

    // 💲 amount (ថ្លៃសរុប)
    amount: {
        type: FLOAT,
        allowNull: true,
        defaultValue: null
    },

    // 🏪 stock_qty (ចំនួននៅក្នុងស្តុក)
    stock_qty: {
        type: INTEGER,
        allowNull: true,
        defaultValue: null
    },

    // 💸 sell_price (តម្លៃលក់)
    sell_price: {
        type: FLOAT,
        allowNull: false
    },

    // 🎉 discount_sell (បញ្ចុះតម្លៃពេលលក់)
    discount_sell: {
        type: FLOAT,
        allowNull: true,
        defaultValue: null
    },

    // 🗂 category (ប្រភេទ)
    category: {
        type: STRING,
        allowNull: true,
        defaultValue: null
    },

    // 🖼 image_url (URL រូបភាព)
    image_url: {
        type: STRING,
        allowNull: true,
        defaultValue: null
    }
});

// =======================================================
// ✅ Export Model ឲ្យអាចប្រើនៅ Router
// =======================================================
export default Product;
