import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import crypto from "crypto";
import Razorpay from "razorpay";
import fs from "fs";
import nodemailer from "nodemailer";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore, FieldValue } from "firebase-admin/firestore";

dotenv.config();

// Initialize Firebase Admin
let db: FirebaseFirestore.Firestore | null = null;
if (process.env.FIREBASE_SERVICE_ACCOUNT) {
  try {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
    const credential = cert(serviceAccount);
    
    let config: any = {};
    if (fs.existsSync('./firebase-applet-config.json')) {
      config = JSON.parse(fs.readFileSync('./firebase-applet-config.json', 'utf8'));
    }

    const app = initializeApp({
      credential,
      projectId: config.projectId || process.env.FIREBASE_PROJECT_ID
    });
    
    if (config.firestoreDatabaseId && config.firestoreDatabaseId !== '(default)') {
      db = getFirestore(app, config.firestoreDatabaseId);
    } else {
      db = getFirestore(app);
    }
    console.log("Firebase Admin SDK initialized successfully.");
  } catch (error) {
    console.error("Failed to initialize Firebase Admin SDK:", error);
    db = null;
  }
} else {
  console.log("Firebase Admin SDK: No FIREBASE_SERVICE_ACCOUNT found in .env (client-side Firebase SDK handles direct Firestore operations).");
}

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'dummy_key_id',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'dummy_key_secret',
});

// Helper function to send email notification to company
async function sendContactNotificationEmail(data: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  product_interest?: string;
  message: string;
}) {
  const companyEmail = process.env.COMPANY_EMAIL || "trusthashsolution@gmail.com";
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
  const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);

  const htmlContent = `
    <div style="font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #0A0B0E; color: #E0E0E0; padding: 32px; border-radius: 16px; max-width: 600px; margin: 0 auto; border: 1px solid #22252D;">
      <div style="text-align: center; margin-bottom: 24px; padding-bottom: 16px; border-bottom: 1px solid #22252D;">
        <h2 style="color: #3B82F6; margin: 0; font-size: 22px; font-weight: 700; letter-spacing: -0.5px;">TrustHash Solutions</h2>
        <p style="color: #888888; font-size: 13px; margin: 6px 0 0 0; text-transform: uppercase; letter-spacing: 1px;">New Contact Lead Received</p>
      </div>

      <div style="background-color: #12141A; padding: 20px; border-radius: 12px; border: 1px solid #22252D; margin-bottom: 20px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; color: #888888; width: 140px;"><strong>Client Name:</strong></td>
            <td style="padding: 8px 0; color: #FFFFFF; font-weight: 600;">${data.name}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #888888;"><strong>Email Address:</strong></td>
            <td style="padding: 8px 0;"><a href="mailto:${data.email}" style="color: #3B82F6; text-decoration: none; font-weight: 500;">${data.email}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #888888;"><strong>Phone:</strong></td>
            <td style="padding: 8px 0; color: #FFFFFF;">${data.phone || 'Not provided'}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #888888;"><strong>Company:</strong></td>
            <td style="padding: 8px 0; color: #FFFFFF;">${data.company || 'Not provided'}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #888888;"><strong>Product Interest:</strong></td>
            <td style="padding: 8px 0;"><span style="background-color: rgba(59,130,246,0.15); color: #3B82F6; padding: 4px 10px; border-radius: 6px; font-size: 12px; font-weight: 600;">${data.product_interest || 'General Inquiry'}</span></td>
          </tr>
        </table>
      </div>

      <div style="background-color: #12141A; padding: 20px; border-radius: 12px; border: 1px solid #22252D; margin-bottom: 20px;">
        <div style="color: #888888; font-size: 11px; text-transform: uppercase; font-weight: 700; letter-spacing: 1px; margin-bottom: 8px;">Message Content:</div>
        <p style="color: #E0E0E0; font-size: 14px; line-height: 1.6; margin: 0; white-space: pre-wrap;">${data.message}</p>
      </div>

      <div style="text-align: center; font-size: 12px; color: #555555; padding-top: 12px;">
        <p style="margin: 0;">Inquiry submitted via TrustHash Solutions Website Contact Form</p>
      </div>
    </div>
  `;

  if (smtpUser && smtpPass) {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const info = await transporter.sendMail({
      from: `"TrustHash Contact" <${smtpUser}>`,
      to: companyEmail,
      replyTo: data.email,
      subject: `New Lead: ${data.name} - ${data.product_interest || 'Inquiry'}`,
      text: `New Contact Us Submission\n\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || 'N/A'}\nCompany: ${data.company || 'N/A'}\nProduct: ${data.product_interest || 'General Inquiry'}\n\nMessage:\n${data.message}`,
      html: htmlContent,
    });
    console.log("✅ Email notification dispatched successfully to company email:", info.messageId);
    return { sent: true, messageId: info.messageId };
  } else {
    console.log("------------------------------------------------------------------");
    console.log("📧 [CONTACT FORM NOTIFICATION EMAIL DISPATCH]");
    console.log(`To: ${companyEmail}`);
    console.log(`From User: ${data.name} <${data.email}>`);
    console.log(`Phone: ${data.phone || 'N/A'} | Company: ${data.company || 'N/A'}`);
    console.log(`Product Interest: ${data.product_interest || 'General Inquiry'}`);
    console.log(`Message: ${data.message}`);
    console.log("ℹ️ [Note: Configure SMTP_USER and SMTP_PASS in .env to deliver real live emails]");
    console.log("------------------------------------------------------------------");
    return { sent: false, note: "Logged to server console. Provide SMTP_USER and SMTP_PASS in .env for external email sending." };
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Use raw body for webhooks, JSON for everything else
  app.use(express.json({
    verify: (req: any, res, buf) => {
      req.rawBody = buf;
    }
  }));

  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, phone, company, product_interest, message } = req.body;

      if (!name || !email || !message) {
        return res.status(400).json({ error: "Name, email, and message are required." });
      }

      const leadData = {
        name,
        email,
        phone: phone || "",
        company: company || "",
        product_interest: product_interest || "General Inquiry",
        message,
        status: "New",
        source: "Contact Form",
        created_at: FieldValue ? FieldValue.serverTimestamp() : new Date(),
      };

      let leadId = null;
      if (db) {
        try {
          const docRef = await db.collection("leads").add(leadData);
          leadId = docRef.id;
        } catch (dbErr) {
          console.error("Firestore Admin save lead error:", dbErr);
        }
      }

      const emailResult = await sendContactNotificationEmail({
        name,
        email,
        phone,
        company,
        product_interest,
        message,
      });

      return res.json({
        success: true,
        leadId,
        emailStatus: emailResult,
      });
    } catch (error: any) {
      console.error("Contact API error:", error);
      return res.status(500).json({ error: error.message || "Failed to process contact form." });
    }
  });

  // Create an order
  app.post("/api/payment/create-order", async (req, res) => {
    try {
      const { productId, userId, isBusiness, gstin, companyName, planType } = req.body;
      
      if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
        return res.status(500).json({ error: "Razorpay credentials not configured." });
      }

      if (!db) {
        return res.status(500).json({ error: "Database not connected." });
      }

      // Securely fetch product price
      const productRef = db.collection('products').doc(productId);
      const productSnap = await productRef.get();
      
      if (!productSnap.exists) {
        return res.status(404).json({ error: "Product not found" });
      }

      const product = productSnap.data();
      const basePrice = product?.price || 0;
      const gstAmount = basePrice * 0.18;
      const totalAmount = basePrice + gstAmount;

      // Ensure amount is in paise
      const amountInPaise = Math.round(totalAmount * 100);

      if (planType === 'monthly') {
        // Create Subscription
        // Note: Razorpay subscriptions require a plan_id. We assume product.razorpay_plan_id exists in a real setup.
        // For this implementation, since we need to support both and standard Razorpay Subscriptions require pre-created plans on Razorpay dashboard,
        // we'll use Razorpay Orders for everything in this example, or fallback to an Order if plan is missing.
        // The SRS says "Starter recurring monthly subscription". Let's try to create a Razorpay Subscription if plan_id exists, 
        // otherwise we just create an order (as a fallback).
        if (product?.razorpay_plan_id) {
           const subscription = await razorpay.subscriptions.create({
             plan_id: product.razorpay_plan_id,
             customer_notify: 1,
             total_count: 120, // 10 years
             notes: {
               userId,
               productId,
               isBusiness: isBusiness ? 'true' : 'false',
               gstin: gstin || '',
               companyName: companyName || '',
               type: 'subscription'
             }
           });
           
           // Store pending subscription in DB
           await db.collection('orders').doc(subscription.id).set({
             user_id: userId,
             product_id: productId,
             status: 'pending',
             amount: totalAmount,
             type: 'subscription',
             razorpay_subscription_id: subscription.id,
             created_at: FieldValue.serverTimestamp()
           });

           return res.json({ 
             type: 'subscription',
             id: subscription.id, 
             currency: 'INR',
             amount: amountInPaise
           });
        }
      }

      // Create One-Time Order
      const order = await razorpay.orders.create({
        amount: amountInPaise,
        currency: "INR",
        receipt: `rcpt_${Date.now()}`,
        notes: {
          userId,
          productId,
          isBusiness: isBusiness ? 'true' : 'false',
          gstin: gstin || '',
          companyName: companyName || '',
          type: 'order'
        }
      });

      // Save pending order in Firestore
      await db.collection('orders').doc(order.id).set({
        user_id: userId,
        product_id: productId,
        status: 'pending',
        amount: totalAmount,
        type: 'order',
        razorpay_order_id: order.id,
        created_at: FieldValue.serverTimestamp()
      });

      res.json({ 
        type: 'order',
        id: order.id, 
        currency: order.currency, 
        amount: order.amount 
      });

    } catch (error: any) {
      console.error("Create order error:", error);
      res.status(500).json({ error: error.message || "Failed to create order" });
    }
  });

  // Verify payment endpoint (Frontend initiates this immediately after payment)
  app.post("/api/payment/verify", async (req, res) => {
    try {
      const { razorpay_order_id, razorpay_payment_id, razorpay_signature, razorpay_subscription_id } = req.body;
      
      const idToVerify = razorpay_order_id || razorpay_subscription_id;
      const secret = process.env.RAZORPAY_KEY_SECRET || '';

      const generated_signature = crypto
        .createHmac("sha256", secret)
        .update(idToVerify + "|" + razorpay_payment_id)
        .digest("hex");

      if (generated_signature !== razorpay_signature) {
        return res.status(400).json({ error: "Invalid signature" });
      }

      // Return success to frontend (Webhook will handle actual DB updates to prevent duplicate fulfillment)
      res.json({ status: "success" });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Razorpay Webhook listener (The source of truth)
  app.post("/api/webhooks/razorpay", async (req: any, res) => {
    try {
      const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
      if (!webhookSecret) {
        return res.status(500).json({ error: "Webhook secret not configured" });
      }

      const signature = req.headers["x-razorpay-signature"];
      const generatedSignature = crypto
        .createHmac("sha256", webhookSecret)
        .update(req.rawBody)
        .digest("hex");

      if (generatedSignature !== signature) {
        return res.status(400).json({ error: "Invalid signature" });
      }

      const event = req.body;
      const payment = event.payload.payment.entity;

      if (!db) {
        return res.status(500).json({ error: "Database not connected" });
      }

      if (event.event === "payment.captured" || event.event === "payment.authorized") {
        const orderId = payment.order_id;
        const subId = payment.subscription_id;
        const referenceId = orderId || subId;
        
        if (!referenceId) {
            return res.json({ status: "ignored" });
        }
        
        const notes = payment.notes || {};
        
        const orderRef = db.collection('orders').doc(referenceId);
        
        await db.runTransaction(async (t) => {
          const orderSnap = await t.get(orderRef);
          
          if (!orderSnap.exists) {
            console.log("Order not found in DB:", referenceId);
            return;
          }
          
          const orderData = orderSnap.data()!;
          if (orderData.status === "active" || orderData.status === "paid") {
             // Prevent duplicate fulfillment
             return;
          }

          const baseAmount = orderData.amount / 1.18;
          const gstAmount = orderData.amount - baseAmount;
          
          // Update order status
          t.update(orderRef, {
             status: 'active',
             payment_id: payment.id,
             start_date: FieldValue.serverTimestamp(),
             renewal_date: orderData.type === 'subscription' ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) : null
          });

          // Create invoice
          const invoiceRef = db.collection('invoices').doc();
          t.set(invoiceRef, {
             user_id: orderData.user_id,
             order_id: referenceId,
             invoice_number: `INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
             base_amount: baseAmount,
             gst_amount: gstAmount,
             total_amount: orderData.amount,
             gstin: notes.gstin || null,
             company: notes.companyName || null,
             issued_at: FieldValue.serverTimestamp()
          });
        });
      } else if (event.event === "payment.failed") {
        const orderId = payment.order_id || payment.subscription_id;
        if (orderId) {
          await db.collection('orders').doc(orderId).update({
            status: 'failed',
            failure_reason: payment.error_description
          });
        }
      } else if (event.event === "subscription.cancelled") {
         const subId = event.payload.subscription.entity.id;
         await db.collection('orders').doc(subId).update({
            status: 'cancelled',
            cancelled_at: FieldValue.serverTimestamp()
         });
      }

      res.json({ status: "ok" });
    } catch (error: any) {
      console.error("Webhook error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Cancel subscription API
  app.post("/api/payment/cancel-subscription", async (req, res) => {
    try {
      const { subscriptionId } = req.body;
      if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
        return res.status(500).json({ error: "Razorpay credentials not configured." });
      }

      await razorpay.subscriptions.cancel(subscriptionId);
      
      // Update local db immediately just in case webhook is slow
      if (db) {
         await db.collection('orders').doc(subscriptionId).update({
            status: 'cancelled',
            cancelled_at: FieldValue.serverTimestamp()
         });
      }

      res.json({ status: "success" });
    } catch (error: any) {
      console.error("Cancel subscription error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
