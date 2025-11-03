import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default function ReturnsPolicy() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-sm p-6 sm:p-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Return & Exchange Policy</h1>
            <p className="text-sm text-gray-500 mb-8">Last Updated: November 1, 2025</p>

            <div className="space-y-8 text-gray-700">
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Commitment</h2>
                <p>
                  At Kaladhaga, your satisfaction is our priority. We want you to love every purchase. If you're not
                  completely satisfied, we offer easy returns and exchanges within 7 days of delivery.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Return Window</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Standard Items:</strong> 7 days from delivery date</li>
                  <li><strong>Sale Items:</strong> 7 days from delivery date</li>
                  <li><strong>Custom/Personalized Items:</strong> Non-returnable (unless defective)</li>
                </ul>
                <p className="mt-4">
                  Return requests must be initiated within the specified timeframe through your account dashboard
                  or by contacting customer support.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Eligibility for Returns</h2>
                <p className="mb-4">Products must meet the following conditions:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Item must be unused, unwashed, and in original condition</li>
                  <li>All original tags and labels must be intact</li>
                  <li>Original packaging should be retained</li>
                  <li>No signs of wear, alterations, or damage</li>
                  <li>Must include original invoice/receipt</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Non-Returnable Items</h2>
                <p className="mb-4">The following items cannot be returned for hygiene and safety reasons:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Inner wear, lingerie, and shapewear</li>
                  <li>Customized or personalized products</li>
                  <li>Products with broken seals (perfumes, cosmetics)</li>
                  <li>Discounted items marked as "Final Sale"</li>
                  <li>Gift cards and vouchers</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Exchange Policy</h2>
                <p className="mb-4">
                  We offer exchanges for size, color, or style within 7 days of delivery, subject to availability.
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Same Price Exchange:</strong> Free exchange (we'll arrange reverse pickup)</li>
                  <li><strong>Higher Price Item:</strong> Pay the difference amount</li>
                  <li><strong>Lower Price Item:</strong> Difference will be credited to your Kaladhaga wallet</li>
                </ul>
                <p className="mt-4">
                  Exchange items will be shipped once we receive and verify the returned product.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">How to Initiate a Return/Exchange</h2>
                <ol className="list-decimal pl-6 space-y-3">
                  <li>
                    <strong>Login to Your Account:</strong> Go to "My Orders" section
                  </li>
                  <li>
                    <strong>Select Order:</strong> Choose the item you wish to return/exchange
                  </li>
                  <li>
                    <strong>Choose Reason:</strong> Select the reason for return/exchange from dropdown
                  </li>
                  <li>
                    <strong>Schedule Pickup:</strong> We'll arrange a free reverse pickup from your address
                  </li>
                  <li>
                    <strong>Pack the Item:</strong> Pack securely in original packaging with all tags intact
                  </li>
                  <li>
                    <strong>Hand Over to Courier:</strong> Our partner will collect the package at scheduled time
                  </li>
                </ol>
                <p className="mt-4">
                  Alternatively, you can contact our customer support at <strong>support@kaladhaga.com</strong> or
                  call <strong>+91 1800-123-4567</strong> for assistance.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Return Shipping</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Defective/Wrong Item:</strong> Free reverse pickup</li>
                  <li><strong>Change of Mind:</strong> Free reverse pickup within India</li>
                  <li><strong>International Returns:</strong> Customer bears return shipping cost</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Refund Process</h2>
                <p className="mb-4">
                  Once we receive and inspect your returned item:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Quality Check:</strong> 2-3 business days</li>
                  <li><strong>Refund Initiation:</strong> 1-2 business days after approval</li>
                  <li><strong>Refund Credit:</strong> 5-7 business days to your original payment method</li>
                </ul>
                <p className="mt-4">
                  You will receive email notifications at each step of the return process. For immediate store credit,
                  opt for Kaladhaga Wallet refund (instant credit).
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Damaged or Defective Products</h2>
                <p className="mb-4">
                  If you receive a damaged or defective product:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Contact us within 48 hours of delivery</li>
                  <li>Provide photos/videos of the defect</li>
                  <li>We'll arrange immediate replacement or full refund</li>
                  <li>No questions asked - free reverse pickup</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Wrong Item Delivered</h2>
                <p>
                  If you receive a wrong item, please contact us immediately at <strong>support@kaladhaga.com</strong>.
                  We will arrange for the correct item to be delivered and pick up the wrong item at no additional cost.
                </p>
              </section>

              <div className="mt-12 p-6 bg-primary-50 rounded-lg border border-primary-100">
                <p className="text-sm text-gray-700">
                  <strong>Important:</strong> Products purchased during special sales/promotions are subject to the
                  same return policy unless explicitly mentioned otherwise. Please read product descriptions carefully
                  before purchasing. For any clarifications, contact our customer support team.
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
