import Link from 'next/link';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Privacy | Doxie Dynasty', alternates: { canonical: '/privacy' } };
export default function Privacy() {
  return <main className="commerce-shell" style={{ padding: '48px 24px', maxWidth: 800, margin: 'auto' }}>
    <Link href="/">← Doxie Dynasty</Link><h1>Privacy</h1>
    <h2>Orders and payments</h2><p>Stripe processes payments and stores the contact, payment, delivery, and gift-note details you provide. We use order details to fulfill your purchase and provide support.</p>
    <h2>Optional Google measurement</h2><p>If you choose Allow, we use Google measurement cookies to understand which visits and Google product listings lead to purchases. Google receives purchase amounts, currency, product IDs, quantities, and an anonymous transaction reference, along with browser and attribution information. Our purchase tracking does not send your name, email, shipping address, gift note, or payment details. We do not enable personalized advertising or enhanced conversions.</p>
    <p>You can decline without affecting checkout, or change your choice using Cookie choices. We respect Do Not Track and Global Privacy Control signals. Your browser stores your choice and anonymous transaction references to avoid counting a purchase again when you refresh.</p>
    <p>See <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites using its services</a>. Purchases made on Amazon are handled under Amazon’s policies and are not measured as purchases by this website.</p>
    <h2>Contact</h2><p>For questions about your information, email <a href="mailto:david.eagan@gmail.com">david.eagan@gmail.com</a>.</p>
  </main>;
}
