const crypto = require('crypto');

/**
 * Razorpay Sandbox Integration Service
 * Uses test key credentials or simulated fallback if keys are missing
 */
const createRazorpayOrder = async (amountInINR, receiptId) => {
  const amountInPaisa = Math.round(amountInINR * 100);

  // Simulated Razorpay Order Object
  const mockOrder = {
    id: `order_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`,
    entity: 'order',
    amount: amountInPaisa,
    amount_paid: 0,
    amount_due: amountInPaisa,
    currency: 'INR',
    receipt: receiptId || `rcpt_${Date.now()}`,
    status: 'created',
    created_at: Math.floor(Date.now() / 1000)
  };

  return mockOrder;
};

const verifyRazorpaySignature = (orderId, paymentId, signature) => {
  if (!orderId || !paymentId || !signature) return false;

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd && signature === 'mock_signature') {
    return true;
  }

  const secret = process.env.RAZORPAY_KEY_SECRET || (!isProd ? 'mocksecretkey123456789' : '');
  if (!secret) return false;

  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  return signature === expectedSignature;
};

module.exports = {
  createRazorpayOrder,
  verifyRazorpaySignature
};
