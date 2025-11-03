import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default function TermsAndConditions() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-sm p-6 sm:p-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Terms & Conditions</h1>
            <p className="text-sm text-gray-500 mb-8">Last Updated: November 1, 2025</p>

            <div className="space-y-8 text-gray-700">
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Agreement to Terms</h2>
                <p>
                  Welcome to Kaladhaga. By accessing or using our website (www.kaladhaga.com), you agree to be bound by
                  these Terms and Conditions. If you do not agree with any part of these terms, please do not use our
                  website or services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Use of Website</h2>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Eligibility</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>You must be at least 18 years old to use our services</li>
                  <li>You must provide accurate and complete information when creating an account</li>
                  <li>You are responsible for maintaining the confidentiality of your account credentials</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Prohibited Uses</h3>
                <p className="mb-4">You agree not to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Use the website for any unlawful purpose</li>
                  <li>Attempt to gain unauthorized access to our systems</li>
                  <li>Upload or transmit viruses or malicious code</li>
                  <li>Harass, abuse, or harm other users</li>
                  <li>Scrape, copy, or duplicate website content without permission</li>
                  <li>Use automated systems or bots to access the website</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Products and Services</h2>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Product Information</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>We strive to display product colors and images as accurately as possible</li>
                  <li>Actual colors may vary due to screen settings and lighting</li>
                  <li>Product descriptions are provided for informational purposes</li>
                  <li>We reserve the right to modify product information without notice</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Pricing</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>All prices are in Indian Rupees (INR) unless otherwise stated</li>
                  <li>Prices are subject to change without notice</li>
                  <li>We reserve the right to correct pricing errors</li>
                  <li>Applicable taxes and shipping charges will be added at checkout</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Availability</h3>
                <p>
                  Product availability is subject to change. We reserve the right to limit quantities or discontinue
                  products. In case of unavailability after order placement, we will notify you and offer a full refund.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Orders and Payments</h2>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Order Acceptance</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Order confirmation does not constitute acceptance of your order</li>
                  <li>We reserve the right to accept or reject any order</li>
                  <li>Orders may be cancelled for reasons including product unavailability, pricing errors, or
                  suspected fraud</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Payment</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Payment must be received before order processing</li>
                  <li>We accept credit cards, debit cards, UPI, net banking, and wallets</li>
                  <li>All transactions are processed securely through trusted payment gateways</li>
                  <li>You authorize us to charge your payment method for the total amount</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Order Cancellation</h3>
                <p className="mb-4">You may cancel your order:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Before shipment: Free cancellation with full refund</li>
                  <li>After shipment: Subject to return policy terms</li>
                  <li>Cancellation requests can be made through your account or customer support</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Intellectual Property</h2>
                <p className="mb-4">
                  All content on this website, including but not limited to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Text, graphics, logos, images, and videos</li>
                  <li>Product designs and descriptions</li>
                  <li>Software and code</li>
                  <li>Trademarks and brand names</li>
                </ul>
                <p className="mt-4">
                  are the property of Kaladhaga or its licensors and are protected by copyright, trademark, and other
                  intellectual property laws. Unauthorized use is strictly prohibited.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">User-Generated Content</h2>
                <p className="mb-4">By submitting reviews, comments, or other content, you:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Grant us a non-exclusive, royalty-free license to use, reproduce, and display your content</li>
                  <li>Represent that you own the rights to the content</li>
                  <li>Agree not to submit offensive, defamatory, or illegal content</li>
                  <li>Acknowledge that we may remove or edit content at our discretion</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Limitation of Liability</h2>
                <p className="mb-4">
                  To the maximum extent permitted by law, Kaladhaga shall not be liable for:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Indirect, incidental, or consequential damages</li>
                  <li>Loss of profits, revenue, or data</li>
                  <li>Service interruptions or technical issues</li>
                  <li>Errors or omissions in content</li>
                  <li>Unauthorized access to your account or information</li>
                </ul>
                <p className="mt-4">
                  Our total liability shall not exceed the amount you paid for the product or service in question.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Indemnification</h2>
                <p>
                  You agree to indemnify and hold harmless Kaladhaga, its affiliates, and employees from any claims,
                  damages, or expenses arising from your use of our services, violation of these terms, or infringement
                  of any rights.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Dispute Resolution</h2>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Governing Law</h3>
                <p>
                  These terms are governed by the laws of India. Any disputes shall be subject to the exclusive
                  jurisdiction of courts in Mumbai, Maharashtra.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Arbitration</h3>
                <p>
                  Any disputes arising from these terms will first be resolved through good-faith negotiations. If
                  unresolved, disputes may be settled through binding arbitration in accordance with Indian Arbitration
                  and Conciliation Act, 1996.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Modifications to Terms</h2>
                <p>
                  We reserve the right to modify these Terms and Conditions at any time. Changes will be effective
                  immediately upon posting. Your continued use of the website constitutes acceptance of the modified terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Termination</h2>
                <p>
                  We reserve the right to suspend or terminate your account and access to our services at our sole
                  discretion, without notice, for violation of these terms or any other reason.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Severability</h2>
                <p>
                  If any provision of these terms is found to be invalid or unenforceable, the remaining provisions
                  shall continue in full force and effect.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Information</h2>
                <p className="mb-4">For questions about these Terms and Conditions, contact us at:</p>
                <ul className="space-y-2">
                  <li><strong>Email:</strong> legal@kaladhaga.com</li>
                  <li><strong>Phone:</strong> +91 1800-123-4567</li>
                  <li><strong>Address:</strong> Kaladhaga Fashion Pvt. Ltd., Mumbai, Maharashtra, India</li>
                </ul>
              </section>

              <div className="mt-12 p-6 bg-primary-50 rounded-lg border border-primary-100">
                <p className="text-sm text-gray-700">
                  <strong>Acknowledgment:</strong> By using our website and services, you acknowledge that you have
                  read, understood, and agree to be bound by these Terms and Conditions.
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
