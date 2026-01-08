
import React from 'react';
import { useStore } from '../store';

const PrivacyPolicyPage: React.FC = () => {
  const { setPage } = useStore();

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="mb-12">
        <button 
          onClick={() => setPage('home')}
          className="text-sm font-bold text-orange-600 uppercase tracking-widest hover:underline mb-8 block"
        >
          ← Back to Shop
        </button>
        <h1 className="text-4xl font-black text-gray-900 uppercase tracking-tighter mb-4">
          Privacy <span className="text-[#f68b1e]">Policy</span>
        </h1>
        <p className="text-gray-500 italic">Last Updated: May 2024</p>
      </div>

      <div className="prose prose-orange max-w-none space-y-8 text-gray-700 leading-relaxed">
        <section>
          <p>
            Your privacy is important to us. This Privacy Policy explains how we collect, use, protect, and handle your personal information when you visit our e-commerce website, especially when creating an account or logging in.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 uppercase tracking-tight mb-4 border-b pb-2">Information We Collect</h2>
          <p>When you register, log in, or make a purchase on our website, we may collect the following information:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Full name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Delivery address</li>
            <li>Login credentials</li>
            <li>Payment and transaction details (processed securely by trusted payment providers)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 uppercase tracking-tight mb-4 border-b pb-2">How We Use Your Information</h2>
          <p>We use your information to:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Create and manage your user account</li>
            <li>Process orders and payments</li>
            <li>Deliver purchased products</li>
            <li>Communicate order updates and customer support</li>
            <li>Improve our website, services, and user experience</li>
            <li>Prevent fraud and ensure account security</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 uppercase tracking-tight mb-4 border-b pb-2">Data Protection & Security</h2>
          <p>
            We take appropriate security measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. Your login details are encrypted, and sensitive payment information is handled through secure third-party payment gateways.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 uppercase tracking-tight mb-4 border-b pb-2">Sharing of Information</h2>
          <p>
            We do not sell, trade, or rent your personal information to third parties. Your data may only be shared with trusted service providers (such as delivery partners or payment processors) strictly for the purpose of fulfilling your orders and services.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 uppercase tracking-tight mb-4 border-b pb-2">Cookies & Tracking</h2>
          <p>
            Our website may use cookies to enhance your browsing experience, remember login sessions, and analyze site traffic. You can choose to disable cookies in your browser settings, but some features may not function properly.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 uppercase tracking-tight mb-4 border-b pb-2">Your Rights</h2>
          <p>You have the right to:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Access, update, or correct your personal information</li>
            <li>Request deletion of your account and data (subject to legal obligations)</li>
            <li>Opt out of promotional communications at any time</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 uppercase tracking-tight mb-4 border-b pb-2">Consent</h2>
          <p>
            By creating an account, logging in, or using our website, you consent to this Privacy Policy and agree to the collection and use of your information as described.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900 uppercase tracking-tight mb-4 border-b pb-2">Updates to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Any changes will be posted on this page.
          </p>
        </section>
      </div>

      <div className="mt-16 pt-8 border-t text-center">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-xs font-bold text-gray-400 uppercase tracking-[0.3em] hover:text-black transition-colors"
        >
          Return to Top
        </button>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
