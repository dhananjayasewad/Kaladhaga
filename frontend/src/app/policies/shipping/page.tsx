import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default function ShippingPolicy() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-sm p-6 sm:p-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Shipping Policy</h1>
            <p className="text-sm text-gray-500 mb-8">Last Updated: November 1, 2025</p>

            <div className="space-y-8 text-gray-700">
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Delivery Timeline</h2>
                <p className="mb-4">
                  At Kaladhaga, we strive to deliver your orders as quickly as possible. Our standard delivery timelines are:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Metro Cities:</strong> 3-5 business days</li>
                  <li><strong>Other Cities:</strong> 5-7 business days</li>
                  <li><strong>Remote Areas:</strong> 7-10 business days</li>
                </ul>
                <p className="mt-4">
                  Please note that delivery times may vary during festive seasons, sales, or due to unforeseen circumstances.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Shipping Charges</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Free Shipping:</strong> On all orders above ₹999</li>
                  <li><strong>Standard Shipping:</strong> ₹99 for orders below ₹999</li>
                  <li><strong>Express Shipping:</strong> ₹199 (delivery within 2-3 business days in select cities)</li>
                </ul>
                <p className="mt-4">
                  Shipping charges are calculated at checkout based on your delivery location and order value.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Delivery Partners</h2>
                <p>
                  We partner with trusted courier services including Blue Dart, Delhivery, DTDC, and India Post to ensure
                  safe and timely delivery of your orders across India and internationally.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Order Tracking</h2>
                <p className="mb-4">
                  Once your order is shipped, you will receive:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Shipping confirmation email with tracking number</li>
                  <li>SMS updates on order status</li>
                  <li>Real-time tracking through your account dashboard</li>
                </ul>
                <p className="mt-4">
                  You can track your order anytime using the tracking link provided in your email or by logging into your account.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">International Shipping</h2>
                <p className="mb-4">
                  We currently ship to select international destinations including:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>USA, Canada</li>
                  <li>UK, Europe</li>
                  <li>UAE, Saudi Arabia, Qatar</li>
                  <li>Australia, Singapore</li>
                </ul>
                <p className="mt-4">
                  International shipping charges and delivery timelines vary by destination. Custom duties and taxes
                  (if applicable) are the responsibility of the customer. Delivery typically takes 10-15 business days.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Packaging</h2>
                <p>
                  All our products are carefully packaged to ensure they reach you in perfect condition. We use
                  eco-friendly packaging materials wherever possible and ensure that delicate items like sarees and
                  embellished garments are wrapped with extra care.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Delivery Issues</h2>
                <p className="mb-4">
                  If you face any issues with delivery:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Non-delivery:</strong> Contact us within 7 days of expected delivery date</li>
                  <li><strong>Damaged Package:</strong> Do not accept the delivery and inform us immediately</li>
                  <li><strong>Incorrect Address:</strong> Ensure your shipping address is correct before placing order.
                  Address changes after dispatch may incur additional charges</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Us</h2>
                <p>
                  For any shipping-related queries, please reach out to our customer support:
                </p>
                <ul className="mt-4 space-y-2">
                  <li><strong>Email:</strong> support@kaladhaga.com</li>
                  <li><strong>Phone:</strong> +91 1800-123-4567 (Mon-Sat, 10 AM - 6 PM IST)</li>
                  <li><strong>WhatsApp:</strong> +91 98765-43210</li>
                </ul>
              </section>

              <div className="mt-12 p-6 bg-primary-50 rounded-lg border border-primary-100">
                <p className="text-sm text-gray-700">
                  <strong>Note:</strong> This shipping policy is subject to change. Please check this page regularly
                  for updates. For specific queries about your order, please contact our customer support team.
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
