import React, { useState } from 'react';
import { formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';

const PAYMENT_OPTIONS = [
  {
    id: 'UPI Instant Pay',
    label: 'UPI Instant Pay',
    sub: 'GPay, PhonePe, Paytm or any BHIM UPI ID',
    icon: 'qr_code_2',
  },
  {
    id: 'Credit / Debit Card',
    label: 'Credit / Debit Card',
    sub: 'Visa, Mastercard, RuPay • 256-bit Encrypted',
    icon: 'credit_card',
  },
  {
    id: 'Cash on Delivery',
    label: 'Cash on Delivery',
    sub: 'Pay at doorstep (+₹49 insured COD handling)',
    icon: 'payments',
  },
];

export default function CheckoutPage() {
  const { bag, subtotal, discount, shippingFee, totalAmount, placeOrder, navigate } = useStore();
  const [address, setAddress] = useState({
    fullName: 'Ananya Sen',
    phone: '9820412345',
    pincode: '400050',
    line1: '14 Palm Grove, Bandra West',
    city: 'Mumbai',
    state: 'Maharashtra',
  });
  const [paymentMethod, setPaymentMethod] = useState('UPI Instant Pay');
  const [upiId, setUpiId] = useState('ananya@okhdfcbank');
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [error, setError] = useState('');

  const codFee = paymentMethod === 'Cash on Delivery' ? 49 : 0;
  const payableTotal = totalAmount + codFee;

  if (confirmedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-margin-mobile py-space-lg flex flex-col gap-space-md">
        <div className="p-space-lg rounded-xl bg-surface-container-low shadow-sm flex flex-col items-center text-center gap-3">
          <div className="w-16 h-16 rounded-full bg-secondary-container text-secondary flex items-center justify-center">
            <span className="material-symbols-outlined text-[36px] filled">verified</span>
          </div>
          <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-secondary">
            Atelier Order Confirmed
          </span>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
            Thank You for Choosing Nature
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
            Your handcrafted botanical pieces are entering our sunlit studio quality check.
          </p>
          <div className="mt-2 px-4 py-2 rounded-full bg-surface-container-high font-label-caps text-label-caps text-on-surface tracking-widest">
            Order ID: {confirmedOrder.id}
          </div>
        </div>

        {/* Tracking Timeline */}
        <div className="p-space-md rounded-xl bg-surface-container flex flex-col gap-3">
          <span className="font-label-caps text-label-caps uppercase tracking-widest text-primary font-semibold">
            Insured Dispatch Journey
          </span>
          <div className="flex flex-col gap-3">
            {[
              { icon: 'check_circle', title: 'Order Received & Verified', sub: confirmedOrder.date, active: true },
              { icon: 'spa', title: 'Artisan Polish & Seed-Paper Boxing', sub: 'Within 24–48 atelier hours', active: true },
              { icon: 'local_shipping', title: 'PAN India Insured Express Transit', sub: `Delivering to ${confirmedOrder.address}`, active: false },
            ].map((step) => (
              <div key={step.title} className="flex items-start gap-3">
                <span
                  className={`material-symbols-outlined text-[20px] mt-0.5 ${
                    step.active ? 'text-secondary filled' : 'text-outline'
                  }`}
                >
                  {step.icon}
                </span>
                <div className="flex flex-col">
                  <span className="font-body-md text-body-md font-medium text-on-surface">
                    {step.title}
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    {step.sub}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Items Summary */}
        <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="font-title-editorial text-title-editorial text-on-surface">
              Curated Pieces ({confirmedOrder.items.length})
            </span>
            <span className="font-price-lg text-[20px] text-primary font-semibold">
              {formatINR(confirmedOrder.total)}
            </span>
          </div>
          {confirmedOrder.items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 pt-2 border-t border-outline-variant/30">
              <img
                src={item.image}
                alt={item.name}
                className="w-14 h-16 rounded-lg object-cover bg-surface-container"
              />
              <div className="flex flex-col flex-grow min-w-0">
                <span className="font-title-editorial text-[15px] text-on-surface truncate">
                  {item.name}
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  {item.variant} • Qty {item.qty}
                </span>
              </div>
              <span className="font-body-md text-body-md font-semibold text-on-surface">
                {formatINR(item.price * item.qty)}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm pt-2">
          <button
            type="button"
            onClick={() => navigate('account')}
            className="py-3.5 px-6 rounded-full bg-surface-container-high text-on-surface font-label-caps text-label-caps uppercase tracking-widest"
          >
            View in My Account
          </button>
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="py-3.5 px-6 rounded-full bg-inverse-surface text-inverse-on-surface font-label-caps text-label-caps uppercase tracking-widest shadow-md"
          >
            Continue Exploring
          </button>
        </div>
      </div>
    );
  }

  if (bag.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-margin-mobile py-space-xl text-center flex flex-col items-center gap-4">
        <span className="material-symbols-outlined text-primary text-[40px]">shopping_bag</span>
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
          No Items to Checkout
        </h1>
        <button
          type="button"
          onClick={() => navigate('shop')}
          className="px-8 py-3 rounded-full bg-inverse-surface text-inverse-on-surface font-label-caps text-label-caps uppercase tracking-widest"
        >
          Browse Botanical Pieces
        </button>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!address.fullName.trim() || !/^\d{6}$/.test(address.pincode.trim()) || !address.line1.trim()) {
      setError('Please enter your full name, street address, and a valid 6-digit pincode.');
      return;
    }
    setError('');
    const created = placeOrder({ address, paymentMethod });
    setConfirmedOrder(created);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-5xl mx-auto px-margin-mobile pt-space-md pb-28 flex flex-col gap-space-md"
    >
      <div className="flex flex-col gap-1">
        <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-primary">
          Insured PAN India Dispatch
        </span>
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
          Complete Your Order
        </h1>
      </div>

      <div className="md:grid md:grid-cols-12 md:gap-space-lg flex flex-col gap-space-md">
        <div className="md:col-span-7 flex flex-col gap-space-md">
          {/* Delivery Address */}
          <section className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-3 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">pin_drop</span>
              <h2 className="font-title-editorial text-title-editorial text-on-surface">
                Delivery Address
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={address.fullName}
                  onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                  className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  value={address.phone}
                  onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                  className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                Street Address &amp; Apartment
              </label>
              <input
                type="text"
                required
                value={address.line1}
                onChange={(e) => setAddress({ ...address, line1: e.target.value })}
                className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="flex flex-col gap-1">
                <label className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                  Pincode
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={address.pincode}
                  onChange={(e) =>
                    setAddress({ ...address, pincode: e.target.value.replace(/\D/g, '') })
                  }
                  className="px-3 py-2.5 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                  City
                </label>
                <input
                  type="text"
                  required
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  className="px-3 py-2.5 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                  State
                </label>
                <input
                  type="text"
                  required
                  value={address.state}
                  onChange={(e) => setAddress({ ...address, state: e.target.value })}
                  className="px-3 py-2.5 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
          </section>

          {/* Payment Method */}
          <section className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-3 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">lock</span>
              <h2 className="font-title-editorial text-title-editorial text-on-surface">
                Payment Method
              </h2>
            </div>

            <div className="flex flex-col gap-2">
              {PAYMENT_OPTIONS.map((opt) => {
                const selected = paymentMethod === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id)}
                    className={`p-3 rounded-DEFAULT flex items-center justify-between text-left transition-all ${
                      selected
                        ? 'bg-surface-container-lowest ring-1 ring-primary shadow-sm'
                        : 'bg-surface-container/60 hover:bg-surface-container'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary text-[22px]">
                        {opt.icon}
                      </span>
                      <div className="flex flex-col">
                        <span className="font-body-md text-body-md font-medium text-on-surface">
                          {opt.label}
                        </span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                          {opt.sub}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        selected ? 'border-primary' : 'border-outline'
                      }`}
                    >
                      {selected && <span className="w-2.5 h-2.5 rounded-full bg-primary" />}
                    </span>
                  </button>
                );
              })}
            </div>

            {paymentMethod === 'UPI Instant Pay' && (
              <div className="flex flex-col gap-1 pt-1">
                <label className="font-label-micro text-label-micro uppercase text-on-surface-variant">
                  UPI ID
                </label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="name@bank"
                  className="px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest text-body-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            )}
          </section>
        </div>

        {/* Order Review */}
        <div className="md:col-span-5 flex flex-col gap-space-md">
          <section className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-3 shadow-sm">
            <h2 className="font-title-editorial text-title-editorial text-on-surface">
              Order Review ({bag.length})
            </h2>
            <div className="flex flex-col gap-2.5">
              {bag.map((item) => (
                <div key={item.key} className="flex items-center gap-3">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-12 h-14 rounded object-cover bg-surface-container"
                  />
                  <div className="flex flex-col flex-grow min-w-0">
                    <span className="font-body-md text-body-md font-medium text-on-surface truncate">
                      {item.product.name}
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                      Qty {item.qty} • {item.finish}
                    </span>
                  </div>
                  <span className="font-body-md text-body-md font-semibold text-on-surface">
                    {formatINR(item.product.price * item.qty)}
                  </span>
                </div>
              ))}
            </div>

            <div className="h-px bg-surface-container-high my-1" />

            <div className="flex justify-between text-body-sm text-on-surface-variant">
              <span>Subtotal</span>
              <span>{formatINR(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-body-sm text-secondary">
                <span>Privilege Discount</span>
                <span>-{formatINR(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-body-sm text-on-surface-variant">
              <span>Insured Express Shipping</span>
              <span className="text-secondary font-medium">
                {shippingFee === 0 ? 'FREE' : formatINR(shippingFee)}
              </span>
            </div>
            {codFee > 0 && (
              <div className="flex justify-between text-body-sm text-on-surface-variant">
                <span>COD Handling</span>
                <span>{formatINR(codFee)}</span>
              </div>
            )}
            <div className="h-px bg-surface-container-high my-1" />
            <div className="flex items-baseline justify-between">
              <span className="font-title-editorial text-title-editorial text-on-surface font-semibold">
                Payable Total
              </span>
              <span className="font-headline-sm text-headline-sm text-primary font-bold">
                {formatINR(payableTotal)}
              </span>
            </div>

            {error && (
              <p className="font-body-sm text-body-sm text-error bg-error-container/50 p-2 rounded">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full mt-2 py-4 px-6 rounded-full bg-on-surface text-surface font-label-caps text-label-caps tracking-[0.16em] uppercase font-bold shadow-[0_12px_28px_rgba(31,27,23,0.18)] hover:bg-on-surface-variant transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px] text-tertiary-fixed">
                lock
              </span>
              <span>Place Insured Order • {formatINR(payableTotal)}</span>
            </button>
          </section>
        </div>
      </div>
    </form>
  );
}
