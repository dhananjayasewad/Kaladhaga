import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default function PrivacyPolicy() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-sm p-6 sm:p-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
            <p className="text-sm text-gray-500 mb-8">Last Updated: November 1, 2025</p>

            <div className="space-y-8 text-gray-700">
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Introduction</h2>
                <p>
                  At Kaladhaga, we are committed to protecting your privacy and ensuring the security of your personal
                  information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information
                  when you visit our website or make a purchase.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Information We Collect</h2>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Personal Information</h3>
                <p className="mb-4">We collect the following personal information when you:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Create an Account:</strong> Name, email address, phone number, password</li>
                  <li><strong>Place an Order:</strong> Billing and shipping addresses, payment information</li>
                  <li><strong>Contact Us:</strong> Name, email, phone number, message content</li>
                  <li><strong>Subscribe to Newsletter:</strong> Email address, preferences</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Automatically Collected Information</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>IP address and device information</li>
                  <li>Browser type and version</li>
                  <li>Pages visited, time spent, and clickstream data</li>
                  <li>Cookies and similar tracking technologies</li>
                  <li>Referring website addresses</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">How We Use Your Information</h2>
                <p className="mb-4">We use your information to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Process and fulfill your orders</li>
                  <li>Communicate about orders, deliveries, and customer service</li>
                  <li>Send promotional emails and marketing communications (with your consent)</li>
                  <li>Improve our website, products, and services</li>
                  <li>Personalize your shopping experience</li>
                  <li>Detect and prevent fraud or security issues</li>
                  <li>Comply with legal obligations</li>
                  <li>Analyze website usage and trends</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Information Sharing and Disclosure</h2>
                <p className="mb-4">We may share your information with:</p>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Service Providers</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Payment processors (Razorpay, PayPal, Stripe)</li>
                  <li>Shipping and logistics partners (Blue Dart, Delhivery, DTDC)</li>
                  <li>Cloud storage providers (AWS, Google Cloud)</li>
                  <li>Email service providers (SendGrid, Mailchimp)</li>
                  <li>Analytics providers (Google Analytics)</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Legal Requirements</h3>
                <p>We may disclose your information if required by law, court order, or government request, or to protect our rights and safety.</p>

                <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Business Transfers</h3>
                <p>In case of merger, acquisition, or sale of assets, your information may be transferred to the new entity.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Cookies and Tracking Technologies</h2>
                <p className="mb-4">We use cookies and similar technologies to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Remember your preferences and settings</li>
                  <li>Understand how you use our website</li>
                  <li>Provide personalized content and ads</li>
                  <li>Analyze site traffic and performance</li>
                </ul>
                <p className="mt-4">
                  You can control cookies through your browser settings. However, disabling cookies may affect your
                  ability to use certain features of our website.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Data Security</h2>
                <p className="mb-4">We implement appropriate security measures to protect your information:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>SSL/TLS encryption for data transmission</li>
                  <li>Secure server infrastructure</li>
                  <li>Regular security audits and updates</li>
                  <li>Access controls and authentication</li>
                  <li>Payment information is processed through PCI-DSS compliant gateways</li>
                </ul>
                <p className="mt-4">
                  While we strive to protect your data, no method of transmission over the internet is 100% secure.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Your Rights and Choices</h2>
                <p className="mb-4">You have the right to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Access:</strong> Request a copy of your personal information</li>
                  <li><strong>Update:</strong> Correct or update your information through your account</li>
                  <li><strong>Delete:</strong> Request deletion of your account and data</li>
                  <li><strong>Opt-out:</strong> Unsubscribe from marketing emails at any time</li>
                  <li><strong>Restrict:</strong> Limit how we process your information</li>
                  <li><strong>Data Portability:</strong> Request your data in a machine-readable format</li>
                </ul>
                <p className="mt-4">
                  To exercise these rights, contact us at <strong>privacy@kaladhaga.com</strong>
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Children's Privacy</h2>
                <p>
                  Our website is not intended for children under 18 years of age. We do not knowingly collect personal
                  information from children. If you believe we have collected information from a child, please contact us
                  immediately.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">International Data Transfers</h2>
                <p>
                  Your information may be transferred to and processed in countries other than India. We ensure appropriate
                  safeguards are in place to protect your information in accordance with this Privacy Policy.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Third-Party Links</h2>
                <p>
                  Our website may contain links to third-party websites. We are not responsible for the privacy practices
                  of these websites. We encourage you to read their privacy policies.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Updates to Privacy Policy</h2>
                <p>
                  We may update this Privacy Policy periodically. Changes will be posted on this page with an updated
                  "Last Updated" date. We encourage you to review this policy regularly.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Us</h2>
                <p className="mb-4">For privacy-related questions or concerns, contact us at:</p>
                <ul className="space-y-2">
                  <li><strong>Email:</strong> privacy@kaladhaga.com</li>
                  <li><strong>Phone:</strong> +91 1800-123-4567</li>
                  <li><strong>Address:</strong> Kaladhaga Fashion Pvt. Ltd., Mumbai, Maharashtra, India</li>
                </ul>
              </section>

              <div className="mt-12 p-6 bg-primary-50 rounded-lg border border-primary-100">
                <p className="text-sm text-gray-700">
                  <strong>Consent:</strong> By using our website and services, you consent to the collection and use
                  of your information as described in this Privacy Policy. If you do not agree with this policy, please
                  do not use our website.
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
