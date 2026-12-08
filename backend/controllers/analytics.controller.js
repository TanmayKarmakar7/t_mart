import Orders from "../models/order.model.js";
import Products from "../models/product.model.js";
import Users from "../models/user.model.js";


export const getAdminStats = async (req, res) => {
    try {
        const totalUsers = await Users.countDocuments({ role: "user" });
        const totalOrders = await Orders.countDocuments();
        const totalProducts = await Products.countDocuments();

        const orders = await Orders.find();

        const totalEarnings = orders.reduce((acc, order) => acc + order.totalAmount, 0);

        return res.json({
            totalUsers,
            totalOrders,
            totalProducts,
            totalEarnings
        });

    } catch (error) {
        console.error("Admin stats error:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};