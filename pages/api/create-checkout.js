// pages/api/create-checkout.js
// This is the server-side Stripe payment handler

import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { cvData, template } = req.body
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
    const price = parseInt(process.env.NEXT_PUBLIC_CV_PRICE || '700') // $7.00 in cents

    // Create a Stripe Checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Professional CV — PDF Download',
              description: `${template.charAt(0).toUpperCase() + template.slice(1)} template · Instant PDF download`,
              images: [`${siteUrl}/cv-preview.png`],
            },
            unit_amount: price,
          },
          quantity: 1,
        },
      ],
      // Store the CV data in metadata so we can retrieve it after payment
      metadata: {
        cvName: cvData.name || 'CV',
        template,
        // We store a key here; the full CV data is stored in session storage on the client
      },
      success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/builder`,
    })

    res.status(200).json({ url: session.url, sessionId: session.id })
  } catch (error) {
    console.error('Stripe error:', error)
    res.status(500).json({ error: error.message })
  }
}
