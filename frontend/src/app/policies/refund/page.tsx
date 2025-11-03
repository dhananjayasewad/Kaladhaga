import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default function RefundPolicy() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-sm p-6 sm:p-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Refund Policy</h1>
            <p className="text-sm text-gray-500 mb-8">Last Updated: November 1, 2025</p>

            <div className="space-y-8 text-gray-700">
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Refund Commitment</h2>
                <p>
                  At Kaladhaga, customer satisfaction is our top priority. We offer hassle-free refunds for eligible
                  returns within 7 days of delivery. This policy outlines the terms and conditions for refunds.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Eligibility for Refunds</h2>
                <p className="mb-4">You are eligible for a refund if:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Product is returned within 7 days of delivery</li>
                  <li>Product is unused, unwashed, and in original condition with tags intact</li>
                  <li>Product packaging and labels are intact</li>
                  <li>You have the original invoice or order confirmation</li>
                  <li>Product is not on the non-returnable items list</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Refund Methods</h2>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">1. Original Payment Method</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Credit/Debit Cards:</strong> 5-7 business days</li>
                  <li><strong>Net Banking:</strong> 5-7 business days</li>
                  <li><strong>UPI:</strong> 3-5 business days</li>
                  <li><strong>Wallets:</strong> 3-5 business days</li>
                  <li><strong>Cash on Delivery:</strong> Bank transfer within 7-10 business days (requires bank details)</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">2. Kaladhaga Wallet (Instant Credit)</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Instant credit upon return approval</li>
                  <li>Use for future purchases on Kaladhaga</li>
                  <li>No expiry date</li>
                  <li>Additional 5% bonus credit (optional promotional offer)</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">3. Bank Transfer</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Available for all refund amounts</li>
                  <li>Requires providing bank account details</li>
                  <li>Processing time: 5-7 business days</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Refund Processing Timeline</h2>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Step 1: Return Initiation</h3>
                <p>Initiate return request through your account or customer support</p>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Step 2: Product Pickup</h3>
                <p>Our courier partner will collect the product from your address (1-2 business days)</p>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Step 3: Quality Check</h3>
                <p>
                  Once we receive the product, our team will inspect it to ensure it meets return criteria (2-3 business days)
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Step 4: Refund Approval</h3>
                <p>
                  If the product passes quality check, refund will be initiated (1-2 business days)
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Step 5: Refund Credit</h3>
                <p>
                  Refund will be credited to your account based on the chosen refund method
                </p>

                <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-lg">
                  <p className="text-sm text-blue-900">
                    <strong>Total Timeline:</strong> Typically 10-15 business days from return pickup to refund credit
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Partial Refunds</h2>
                <p className="mb-4">Partial refunds may be issued in the following cases:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Product shows signs of use or minor damage</li>
                  <li>Tags or labels are missing (up to 20% deduction)</li>
                  <li>Original packaging is damaged or missing</li>
                  <li>Product returned after 7 days but within 14 days (30% deduction)</li>
                </ul>
                <p className="mt-4">
                  Partial refund decisions are made at our discretion after quality inspection.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Non-Refundable Items</h2>
                <p className="mb-4">The following items are non-refundable:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Inner wear, lingerie, and undergarments (hygiene reasons)</li>
                  <li>Customized or personalized products</li>
                  <li>Products marked as "Final Sale" or "Non-Returnable"</li>
                  <li>Gift cards and vouchers</li>
                  <li>Products with broken seals (perfumes, cosmetics)</li>
                  <li>Free gifts or promotional items</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Cancellation Refunds</h2>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Before Shipment</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>100% refund within 3-5 business days</li>
                  <li>No cancellation charges</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">After Shipment</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Return shipping charges may apply (₹99-₹199)</li>
                  <li>Refund processed after product return and quality check</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Order Cancelled by Kaladhaga</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Full refund within 3-5 business days</li>
                  <li>Additional compensation (if applicable)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Failed Delivery Refunds</h2>
                <p className="mb-4">If delivery fails due to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Incorrect Address:</strong> Re-delivery charges apply or full refund minus shipping costs</li>
                  <li><strong>Customer Unavailable:</strong> After 3 failed attempts, product returned and refund initiated
                  minus return shipping charges</li>
                  <li><strong>Customer Refusal:</strong> Product returned and refund initiated minus both-way shipping charges</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Defective or Wrong Product Refund</h2>
                <p className="mb-4">For defective or wrong products:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Report within 48 hours of delivery</li>
                  <li>Provide photos/videos as proof</li>
                  <li>Choose replacement or full refund (including shipping charges)</li>
                  <li>Free reverse pickup arranged immediately</li>
                  <li>Expedited refund processing (3-5 business days)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Refund Status Tracking</h2>
                <p className="mb-4">Track your refund status:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Login to your account and check "My Orders"</li>
                  <li>View detailed refund timeline and status updates</li>
                  <li>Receive email and SMS notifications at each stage</li>
                  <li>Contact customer support for status inquiries</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">International Order Refunds</h2>
                <p>
                  International orders are refunded in the original currency paid. Exchange rate fluctuations may result
                  in minor differences. Refund processing time may be longer (10-21 business days) due to international
                  banking procedures.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Promotional Discount Refunds</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>If you used a coupon code, the refund will be for the amount paid</li>
                  <li>Coupon code cannot be reused once order is placed</li>
                  <li>If minimum order value is not met after partial return, discount may be adjusted</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact for Refund Queries</h2>
                <p className="mb-4">For refund-related questions or issues:</p>
                <ul className="space-y-2">
                  <li><strong>Email:</strong> refunds@kaladhaga.com</li>
                  <li><strong>Phone:</strong> +91 1800-123-4567 (Mon-Sat, 10 AM - 6 PM IST)</li>
                  <li><strong>WhatsApp:</strong> +91 98765-43210</li>
                  <li><strong>Live Chat:</strong> Available on website during business hours</li>
                </ul>
              </section>

              <div className="mt-12 p-6 bg-primary-50 rounded-lg border border-primary-100">
                <p className="text-sm text-gray-700">
                  <strong>Important:</strong> Refund processing times are estimates and may vary based on your bank or
                  payment provider. We will notify you via email once the refund has been initiated. If you don't receive
                  your refund within the specified timeframe, please contact your bank or our customer support team.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
