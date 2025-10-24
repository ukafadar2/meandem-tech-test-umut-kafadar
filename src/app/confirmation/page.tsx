'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useOrder } from '../OrderProvider';
import { getConsentFromCookie } from '@/lib/consent';
import { hashEmail } from '@/lib/pii';


export default function ConfirmationPage() {
  const { lastOrder } = useOrder();

  const sentRef = useRef(false);


  useEffect(() => {
    if (!lastOrder) return;
    if (sentRef.current) return;        
    sentRef.current = true;

    const consent = getConsentFromCookie();
    if (!consent.analytics) return; 

    (async () => {
      const email_sha256 = await hashEmail(lastOrder.email ?? null);

      const payload = {
        event_type: 'checkout_success',
        page_url: location.href,     
        order_id: lastOrder.order_id,
        total: (lastOrder as any)?.total ?? 0, 
        email: email_sha256,               
        address: {
          line1: lastOrder.address.line1,
          line2: lastOrder.address.street,   
          city: lastOrder.address.city,
          postcode: lastOrder.address.postcode,
          country: lastOrder.address.country,
        },
      };

      const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
      if (!navigator.sendBeacon?.('/api/analytics', blob)) {
        fetch('/api/analytics', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          keepalive: true,
          body: JSON.stringify(payload),
        }).catch(() => {});
      }
    })();
  }, [lastOrder]);

  if (!lastOrder) {
    return (
      <main className="p-8">
        <h1 className="text-2xl font-bold mb-4">Order Confirmation</h1>
        <div className="bg-white rounded shadow p-6 mb-6">
          <h2 className="text-lg font-semibold mb-2">No order found.</h2>
        </div>
        <Link href="/" className="text-blue-600 underline">Back to Products</Link>
      </main>
    );
  }
  const { order_id, email, address, card } = lastOrder;
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Order Confirmation</h1>
      <div className="bg-white rounded shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-2">Thank you for your order!</h2>
        <div className="mb-4">
          <strong>Order ID:</strong> {order_id}
        </div>
        <div className="mb-4">
          <strong>Email:</strong> {email}
        </div>
        <div className="mb-4">
          <strong>Shipping Address:</strong><br />
          {address.line1}<br />
          {address.street}<br />
          {address.city}, {address.state}<br />
          {address.postcode}<br />
          {address.country}
        </div>
        <div className="mb-4">
          <strong>Card (last 4 digits):</strong> {card.slice(-4)}
        </div>
      </div>
      <Link href="/" className="text-blue-600 underline">Back to Products</Link>
    </main>
  );
}
