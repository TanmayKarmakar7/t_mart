import Razorpay from "razorpay";
import crypto from "crypto";

// Create razorpay order
export const createOrder = async (req, res) => {
    try {
        const { amount } = req.body;

        if (!amount || isNaN(amount) || Number(amount) <= 0) {
            return res.status(400).json({
                message: "Invalid payment amount"
            });
        }

        const instance = new Razorpay({
            key_id: process.env.RAZORPAY_KEY_ID,
            key_secret: process.env.RAZORPAY_KEY_SECRET
        });

        const options = {
            amount: Math.round(Number(amount) * 100),
            currency: "INR",
            receipt: crypto.randomBytes(10).toString("hex")
        };

        const order = await instance.orders.create(options);

        if(!order){
            return res.status(500).json({message: "Payment order failed"})
        }

        return res.status(200).json({
            message: "Order Created Successfully",
            order
        });

    } catch (error) {
        console.error("Razorpay Create Order Error:", error);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};


// Verify razorpay payment
export const verifyPayment = async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body

        const generated_signature = crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET).update(razorpay_order_id + "|" + razorpay_payment_id).digest("hex")

        if(generated_signature === razorpay_signature){
            return res.status(200).json({
                message: "Payment verification successfully"
            })
        }
        else {
            return res.status(400).json({
                message: "Payment verification failed"
            })
        } 
        
    } catch (error) {
        console.error("Razorpay Payment Verify Error:", error);

        return res.status(500).json({ message: "Internal Server Error" });
    }
}





// ------------------------------------Improved Version of this code------------------------------------

// import Razorpay from "razorpay";
// import crypto from "crypto";

// // Initialize Razorpay instance once
// const razorpay = new Razorpay({
//     key_id: process.env.RAZORPAY_KEY_ID,
//     key_secret: process.env.RAZORPAY_KEY_SECRET
// });

// // Create Razorpay Order
// export const createOrder = async (req, res) => {
//     try {
//         const { amount } = req.body;

//         // Validate amount
//         if (
//             amount === undefined ||
//             amount === null ||
//             amount === "" ||
//             !Number.isFinite(Number(amount)) ||
//             Number(amount) <= 0
//         ) {
//             return res.status(400).json({
//                 message: "Invalid payment amount"
//             });
//         }

//         // Convert INR to paise
//         const amountInPaise = Math.round(Number(amount) * 100);

//         const options = {
//             amount: amountInPaise,
//             currency: "INR",
//             receipt: crypto.randomBytes(10).toString("hex")
//         };

//         const order = await razorpay.orders.create(options);

//         return res.status(200).json({
//             success: true,
//             message: "Order created successfully",
//             order
//         });

//     } catch (error) {
//         console.error("Razorpay Order Error:", error);

//         return res.status(500).json({
//             success: false,
//             message: "Unable to create order"
//         });
//     }
// };


// // Verify Razorpay Payment
// export const verifyPayment = async (req, res) => {
//     try {
//         const {
//             razorpay_order_id,
//             razorpay_payment_id,
//             razorpay_signature
//         } = req.body;

//         // Validate required fields
//         if (
//             !razorpay_order_id ||
//             !razorpay_payment_id ||
//             !razorpay_signature
//         ) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Missing payment verification details"
//             });
//         }

//         // Generate signature
//         const generatedSignature = crypto
//             .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
//             .update(`${razorpay_order_id}|${razorpay_payment_id}`)
//             .digest("hex");

//         // Compare signatures safely
//         const signatureBuffer = Buffer.from(
//             generatedSignature,
//             "hex"
//         );

//         const receivedSignatureBuffer = Buffer.from(
//             razorpay_signature,
//             "hex"
//         );

//         if (
//             signatureBuffer.length !== receivedSignatureBuffer.length ||
//             !crypto.timingSafeEqual(
//                 signatureBuffer,
//                 receivedSignatureBuffer
//             )
//         ) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Payment verification failed"
//             });
//         }

//         return res.status(200).json({
//             success: true,
//             message: "Payment verified successfully"
//         });

//     } catch (error) {
//         console.error("Razorpay Payment Verify Error:", error);

//         return res.status(500).json({
//             success: false,
//             message: "Internal Server Error"
//         });
//     }
// };
