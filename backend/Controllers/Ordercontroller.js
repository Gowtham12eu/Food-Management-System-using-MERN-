const orderModel = require('../Modules/OrderModel'); // make sure path is correct

exports.createOrder = async (req, res, next) => {
    try {
        const cartItems = req.body; // frontend sends [{ product: {...}, qty: 2 }, ...]
        const status = 'pending';

        // Calculate total amount correctly
        const amount = cartItems.reduce((acc, item) => {
            const price = item.product.menu[0]?.price || 0; // take first menu item's price
            return acc + price * item.qty;
        }, 0);

        // Prepare items array for order schema
        const items = cartItems.map(item => ({
            productId: item.product._id,
            name: item.product.name,
            price: item.product.menu[0]?.price || 0,
            qty: item.qty
        }));

        const order = await orderModel.create({
            items,
            amount,
            status,
            createdAt: new Date()
        });

        res.json({
            success: true,
            order
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: 'Something went wrong'
        });
    }
};
