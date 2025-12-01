const razorpay = require('../config/razorpay');
const Payment = require('../models/Payment');
const Project = require('../models/Project');
const User = require('../models/User');
const crypto = require('crypto');

// Create Razorpay order
const createOrder = async (req, res) => {
  try {
    const { 
      projectId, 
      freelancerId, 
      amount, 
      paymentMethod, 
      milestone,
      autoRelease = false,
      autoReleaseDays = 7
    } = req.body;
    
    // Verify project exists and user is the client
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    
    if (project.client.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }
    
    // Verify freelancer exists
    const freelancer = await User.findById(freelancerId);
    if (!freelancer) {
      return res.status(404).json({ message: "Freelancer not found" });
    }
    
    // Calculate fees (example: 5% platform fee, 2.9% + ₹30 processing fee for Razorpay)
    const platformFee = amount * 0.05;
    const processingFee = (amount * 0.029) + 30; // Razorpay charges 2.9% + ₹30
    const freelancerAmount = amount - platformFee - processingFee;
    
    // Create payment record first
    const payment = new Payment({
      project: projectId,
      client: req.userId,
      freelancer: freelancerId,
      amount,
      currency: 'INR', // Razorpay primarily works with INR
      paymentMethod: 'Razorpay',
      milestone: milestone ? {
        title: milestone.title,
        description: milestone.description,
        amount: milestone.amount || amount,
        dueDate: milestone.dueDate ? new Date(milestone.dueDate) : null
      } : null,
      fees: {
        platformFee,
        processingFee,
        freelancerAmount
      },
      releaseConditions: {
        autoRelease,
        autoReleaseDays,
        requiresApproval: !autoRelease
      },
      status: "Pending"
    });
    
    await payment.save();
    
    // Create Razorpay order
    const options = {
      amount: Math.round(amount * 100), // Razorpay expects amount in paise
      currency: 'INR',
      receipt: `payment_${payment._id}`,
      notes: {
        paymentId: payment._id.toString(),
        projectId: projectId,
        freelancerId: freelancerId,
        clientId: req.userId.toString(),
        milestone: milestone ? milestone.title : 'Full Payment'
      }
    };
    
    const order = await razorpay.orders.create(options);
    
    // Update payment with Razorpay order ID
    payment.razorpayOrderId = order.id;
    payment.history.push({
      action: "Razorpay Order Created",
      description: `Razorpay order created with ID: ${order.id}`,
      performedBy: req.userId,
      timestamp: new Date(),
      metadata: { orderId: order.id }
    });
    
    await payment.save();
    
    res.status(201).json({
      payment,
      order,
      razorpayKeyId: process.env.RAZORPAY_KEY_ID
    });
  } catch (err) {
    console.error("❌ Create Razorpay order error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Verify Razorpay payment
const verifyPayment = async (req, res) => {
  try {
    const { paymentId, orderId, signature } = req.body;
    
    // Verify signature
    const body = orderId + "|" + paymentId;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest('hex');
    
    if (expectedSignature !== signature) {
      return res.status(400).json({ message: "Invalid signature" });
    }
    
    // Find payment by Razorpay order ID
    const payment = await Payment.findOne({ razorpayOrderId: orderId });
    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }
    
    // Verify user is the client
    if (payment.client.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }
    
    // Update payment status
    payment.status = "Escrowed";
    payment.razorpayPaymentId = paymentId;
    payment.razorpaySignature = signature;
    payment.escrowReleaseDate = new Date(Date.now() + (payment.releaseConditions.autoReleaseDays * 24 * 60 * 60 * 1000));
    
    // Add to history
    payment.history.push({
      action: "Payment Verified",
      description: `Payment verified and funds escrowed via Razorpay`,
      performedBy: req.userId,
      timestamp: new Date(),
      metadata: { paymentId, orderId, signature }
    });
    
    await payment.save();
    
    res.json({
      message: "Payment verified successfully",
      payment
    });
  } catch (err) {
    console.error("❌ Verify payment error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Capture Razorpay payment (for manual capture if needed)
const capturePayment = async (req, res) => {
  try {
    const { paymentId, amount } = req.body;
    
    const capture = await razorpay.payments.capture(paymentId, amount * 100, 'INR');
    
    res.json({
      message: "Payment captured successfully",
      capture
    });
  } catch (err) {
    console.error("❌ Capture payment error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Refund Razorpay payment
const refundPayment = async (req, res) => {
  try {
    const { paymentId } = req.params;
    const { amount, reason } = req.body;
    
    const payment = await Payment.findById(paymentId);
    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }
    
    // Verify user is the client
    if (payment.client.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }
    
    if (!payment.razorpayPaymentId) {
      return res.status(400).json({ message: "No Razorpay payment ID found" });
    }
    
    // Create refund in Razorpay
    const refundOptions = {
      payment_id: payment.razorpayPaymentId,
      amount: amount ? Math.round(amount * 100) : Math.round(payment.amount * 100),
      notes: {
        reason: reason || 'Refund requested by client',
        paymentId: paymentId
      }
    };
    
    const refund = await razorpay.payments.refund(payment.razorpayPaymentId, refundOptions);
    
    // Update payment status
    payment.status = "Refunded";
    payment.refund = {
      razorpayRefundId: refund.id,
      amount: refund.amount / 100,
      status: refund.status,
      reason: reason
    };
    
    // Add to history
    payment.history.push({
      action: "Payment Refunded",
      description: `Payment refunded via Razorpay. Refund ID: ${refund.id}`,
      performedBy: req.userId,
      timestamp: new Date(),
      metadata: { refundId: refund.id, amount: refund.amount / 100 }
    });
    
    await payment.save();
    
    res.json({
      message: "Refund processed successfully",
      refund,
      payment
    });
  } catch (err) {
    console.error("❌ Refund payment error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Get Razorpay payment details
const getPaymentDetails = async (req, res) => {
  try {
    const { paymentId } = req.params;
    
    const payment = await Payment.findById(paymentId)
      .populate("project", "title description category")
      .populate("client", "name email avatarUrl")
      .populate("freelancer", "name email avatarUrl");
    
    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }
    
    // Verify user has access to this payment
    if (payment.client._id.toString() !== req.userId.toString() && 
        payment.freelancer._id.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }
    
    // If Razorpay payment ID exists, get additional details from Razorpay
    let razorpayDetails = null;
    if (payment.razorpayPaymentId) {
      try {
        razorpayDetails = await razorpay.payments.fetch(payment.razorpayPaymentId);
      } catch (err) {
        console.log("Could not fetch Razorpay details:", err.message);
      }
    }
    
    res.json({
      payment,
      razorpayDetails
    });
  } catch (err) {
    console.error("❌ Get payment details error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  createOrder,
  verifyPayment,
  capturePayment,
  refundPayment,
  getPaymentDetails
};    