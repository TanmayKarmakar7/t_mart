import Orders from '../models/order.model.js';
import sendEmail from '../utils/sendEmail.js';

// Create a new order
export const createOrder = async (req, res) => {
    try {
        const { items, totalAmount, address, paymentId } = req.body;

        if (!Array.isArray(items) || items.length === 0 || typeof totalAmount !== 'number' || totalAmount <= 0 || !address) { 
            return res.status(400).json({
                message: 'Invalid order details'
            });
        }

        const order = await Orders.create({
            user: req.user._id,
            items,
            totalAmount,
            address,
            paymentId
        });

        const emailMessage = `Dear ${req.user.name}, \n\nThank you for your order! \nYour order with ID - ${order._id} has been successfully placed. \nTotal amount: ${totalAmount}.\n\nThank you for shopping with us!\n\nBest regards,\nT-Mart Team`;

        await sendEmail(req.user.email, 'Order Created', emailMessage);

        return res.status(201).json({
            message: 'Order created successfully',
            order
        });

    } catch (error) {
        console.error("Error creating order:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};


// Get my orders
export const myOrders = async (req, res) => {
    try {
        const orders = await Orders.find({ user: req.user._id }).populate('items.productId', 'name price image').sort({ createdAt: -1 });

        return res.status(200).json({ 
            message: 'My Orders fetched successfully',
            orders
        });

    } catch (error) {
        console.error("Error fetching my orders:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};


// Get all orders (admin only)
export const getOrders = async (req, res) => {
    try {
        const orders = await Orders.find()
            .populate('user', 'name email')
            .populate('items.productId', 'name image')
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: 'All Orders fetched successfully',
            orders
        });
    }
    catch (error) {
        console.error("Error fetching all orders:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}


// Update order status (admin only)
export const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const order = await Orders.findById(req.params.id);

        if(order){
            order.status = status;

            await order.save();

            return res.status(200).json({
                message: 'Order status updated successfully',
                order
            });
        }
        else {
            return res.status(404).json({
                message: 'Order not found'
            });
        }

    } catch (error) {
        console.error("Error updating order status:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};
