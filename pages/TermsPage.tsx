
import React from 'react';
import { useStore } from '../store';

const TermsPage: React.FC = () => {
  const { setPage } = useStore();

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="mb-12">
        <button 
          onClick={() => setPage('home')}
          className="text-sm font-black text-[#7D0A99] uppercase tracking-widest hover:underline mb-8 block"
        >
          ← Back to Shop
        </button>
        <h1 className="text-4xl font-black text-gray-900 uppercase tracking-tighter mb-4">
          Terms & <span className="text-[#7D0A99]">Conditions</span>
        </h1>
        <p className="text-gray-500 italic">Effective Date: October 2024</p>
      </div>

      <div className="prose prose-purple max-w-none space-y-8 text-gray-700 leading-relaxed font-medium">
        <section>
          <h2 className="text-2xl font-black text-gray-900 mb-4">Jojo Luxecraft</h2>
          <p>
            Welcome to Jojo Luxecraft. By accessing or using our website, creating an account, or making a purchase, you agree to comply with and be bound by the following Terms & Conditions. Please read them carefully.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#7D0A99] uppercase tracking-tight mb-4 border-b border-purple-100 pb-2">1. General Use</h2>
          <p>
            Jojo Luxecraft is an e-commerce platform that sells handcrafted and luxury products. By using this website, you confirm that you are at least 18 years old or accessing the site under the supervision of a parent or legal guardian.
          </p>
          <p className="mt-2">
            We reserve the right to update, modify, or discontinue any part of the website or these terms at any time without prior notice.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#7D0A99] uppercase tracking-tight mb-4 border-b border-purple-100 pb-2">2. Account Registration</h2>
          <p>To access certain features, you may be required to create an account. You agree to:</p>
          <ul className="list-disc pl-5 mt-2 space-y-2">
            <li>Provide accurate and complete information</li>
            <li>Keep your login credentials confidential</li>
            <li>Be responsible for all activities under your account</li>
          </ul>
          <p className="mt-2">Jojo Luxecraft is not liable for any loss resulting from unauthorized account access due to user negligence.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#7D0A99] uppercase tracking-tight mb-4 border-b border-purple-100 pb-2">3. Products & Descriptions</h2>
          <p>We make every effort to display product details, images, and prices accurately. However:</p>
          <ul className="list-disc pl-5 mt-2 space-y-2">
            <li>Slight variations may occur due to handmade craftsmanship</li>
            <li>Colors may vary depending on device display</li>
            <li>Product availability is subject to change without notice</li>
          </ul>
          <p className="mt-2">We reserve the right to limit quantities or discontinue products at any time.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#7D0A99] uppercase tracking-tight mb-4 border-b border-purple-100 pb-2">4. Pricing & Payments</h2>
          <p>All prices are listed in the applicable currency and are subject to change without notice.</p>
          <p className="mt-2">Payments are processed securely through trusted third-party payment providers. Jojo Luxecraft does not store your full payment card details.</p>
          <p className="mt-2">Orders will only be confirmed after successful payment.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#7D0A99] uppercase tracking-tight mb-4 border-b border-purple-100 pb-2">5. Orders & Cancellations</h2>
          <p>Once an order is placed and confirmed, it may not be canceled if production or delivery has already started.</p>
          <p className="mt-2">We reserve the right to refuse or cancel orders due to pricing errors, suspected fraud, or stock issues.</p>
          <p className="mt-2">If your order is canceled, any payment made will be refunded accordingly.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#7D0A99] uppercase tracking-tight mb-4 border-b border-purple-100 pb-2">6. Shipping & Delivery</h2>
          <p>Jojo Luxecraft works with delivery partners to ensure timely delivery. Delivery times are estimates and may vary due to location, logistics, or unforeseen circumstances.</p>
          <p className="mt-2">We are not responsible for delays caused by third-party delivery services once the item has been dispatched.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#7D0A99] uppercase tracking-tight mb-4 border-b border-purple-100 pb-2">7. Returns & Refunds</h2>
          <p>Returns and refunds are subject to our Return Policy, which forms part of these Terms.</p>
          <p className="mt-2">Custom-made or personalized items may not be eligible for return unless defective.</p>
          <p className="mt-2">Please contact customer support before initiating any return.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#7D0A99] uppercase tracking-tight mb-4 border-b border-purple-100 pb-2">8. Intellectual Property</h2>
          <p>All content on this website — including logos, images, designs, text, and product concepts — is the property of Jojo Luxecraft and is protected by intellectual property laws.</p>
          <p className="mt-2">You may not copy, reproduce, distribute, or use any content without written permission.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#7D0A99] uppercase tracking-tight mb-4 border-b border-purple-100 pb-2">9. User Conduct</h2>
          <p>You agree not to:</p>
          <ul className="list-disc pl-5 mt-2 space-y-2">
            <li>Use the website for unlawful purposes</li>
            <li>Attempt to breach site security</li>
            <li>Upload harmful or malicious content</li>
            <li>Misuse or abuse the platform</li>
          </ul>
          <p className="mt-2">Violation may result in account suspension or termination.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#7D0A99] uppercase tracking-tight mb-4 border-b border-purple-100 pb-2">10. Privacy</h2>
          <p>Your use of this website is also governed by our Privacy Policy, which explains how we collect, use, and protect your personal information.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#7D0A99] uppercase tracking-tight mb-4 border-b border-purple-100 pb-2">11. Limitation of Liability</h2>
          <p>Jojo Luxecraft shall not be liable for:</p>
          <ul className="list-disc pl-5 mt-2 space-y-2">
            <li>Indirect or consequential damages</li>
            <li>Loss arising from misuse of the website</li>
            <li>Delays or failures beyond our reasonable control</li>
          </ul>
          <p className="mt-2">Our total liability, if any, shall not exceed the value of the order placed.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#7D0A99] uppercase tracking-tight mb-4 border-b border-purple-100 pb-2">12. Governing Law</h2>
          <p>These Terms & Conditions shall be governed by and interpreted in accordance with applicable local laws.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#7D0A99] uppercase tracking-tight mb-4 border-b border-purple-100 pb-2">13. Contact Information</h2>
          <p>For questions, concerns, or support, please contact us through the official channels provided on our website.</p>
        </section>

        <section className="pt-10 border-t border-purple-100 text-center">
          <p className="font-black text-gray-900">
            By using Jojo Luxecraft, you acknowledge that you have read, understood, and agreed to these Terms & Conditions.
          </p>
        </section>
      </div>

      <div className="mt-16 pt-8 border-t text-center">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] hover:text-[#7D0A99] transition-colors"
        >
          Return to Top
        </button>
      </div>
    </div>
  );
};

export default TermsPage;
