
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../store';
import { OrderStatus, PaymentMethodType } from '../types';
// Added CheckCircle to imports
import { User, Smartphone, MapPin, Truck, AlertCircle, ShieldCheck, Banknote, CheckCircle } from 'lucide-react';

const Checkout: React.FC = () => {
  const { productId } = useParams();
  const { products, addOrder, user, settings, orders } = useAppContext();
  const navigate = useNavigate();
  
  const product = products.find(p => p.id === productId);
  const activeGateways = settings.paymentGateways.filter(g => g.isActive);
  const [selectedGatewayId, setSelectedGatewayId] = useState(activeGateways[0]?.id || '');
  const [trxId, setTrxId] = useState('');
  const [shippingAreaId, setShippingAreaId] = useState(settings.shippingAreas[0]?.id || '');
  const [ipAddress, setIpAddress] = useState('0.0.0.0');
  
  const [customerDetails, setCustomerDetails] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetch('https://api.ipify.org?format=json')
      .then(res => res.json())
      .then(data => setIpAddress(data.ip))
      .catch(() => {});
  }, []);

  if (!product) return <div className="pt-32 text-center text-slate-400">প্রোডাক্ট পাওয়া যায়নি।</div>;

  const selectedShipping = settings.shippingAreas.find(s => s.id === shippingAreaId);
  const selectedGateway = activeGateways.find(g => g.id === selectedGatewayId);
  const totalAmount = product.price + (selectedShipping?.cost || 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedGateway?.type === PaymentMethodType.MANUAL && !trxId) return alert('অনুগ্রহ করে Transaction ID প্রদান করুন');
    if (!customerDetails.phone || !customerDetails.address) return alert('ফোন এবং ঠিকানা প্রদান করুন');
    
    setIsSubmitting(true);
    
    setTimeout(() => {
      const newOrder = {
        id: 'ord-' + Math.random().toString(36).substr(2, 9),
        customerId: user?.id || 'guest',
        productId: product.id,
        amount: totalAmount,
        shippingCost: selectedShipping?.cost || 0,
        status: OrderStatus.PENDING,
        paymentMethodId: selectedGatewayId,
        paymentMethodName: selectedGateway?.name || 'Unknown',
        transactionId: trxId || 'GATEWAY-TXN-' + Date.now(),
        createdAt: new Date().toISOString(),
        productName: product.name,
        customerName: customerDetails.name,
        customerPhone: customerDetails.phone,
        customerAddress: customerDetails.address,
        ipAddress: ipAddress
      };
      
      addOrder(newOrder);
      navigate(`/thank-you?orderId=${newOrder.id}`);
    }, 1500);
  };

  return (
    <div className="pt-32 pb-20 px-4 max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-10">
        <h1 className="text-4xl font-black gradient-text">অর্ডার রিভিউ</h1>
        <div className="h-px flex-1 bg-white/5"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping Info */}
          <div className="glass p-8 rounded-[2.5rem] space-y-6 border-white/5 shadow-2xl">
            <h2 className="text-xl font-bold flex items-center gap-2"><User className="w-5 h-5 text-sky-400"/> শিপিং তথ্য</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase ml-1">নাম</label>
                <input type="text" className="w-full bg-slate-900 border border-white/10 rounded-2xl px-5 py-4 focus:border-sky-500 transition-all outline-none" value={customerDetails.name} onChange={e => setCustomerDetails({...customerDetails, name: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase ml-1">ফোন</label>
                <input type="text" className="w-full bg-slate-900 border border-white/10 rounded-2xl px-5 py-4 focus:border-sky-500 transition-all outline-none" value={customerDetails.phone} onChange={e => setCustomerDetails({...customerDetails, phone: e.target.value})} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-black text-slate-500 uppercase ml-1">শিপিং এরিয়া</label>
                <div className="grid grid-cols-2 gap-4">
                  {settings.shippingAreas.map(area => (
                    <button key={area.id} type="button" onClick={() => setShippingAreaId(area.id)} className={`p-4 rounded-2xl border transition-all text-left ${shippingAreaId === area.id ? 'bg-sky-500/10 border-sky-500 text-sky-400' : 'bg-slate-900 border-white/5 text-slate-400 hover:border-white/20'}`}>
                      <div className="font-bold text-sm">{area.name}</div>
                      <div className="text-xs opacity-60">৳{area.cost}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-black text-slate-500 uppercase ml-1">ঠিকানা</label>
                <textarea className="w-full bg-slate-900 border border-white/10 rounded-2xl px-5 py-4 focus:border-sky-500 transition-all h-24" value={customerDetails.address} onChange={e => setCustomerDetails({...customerDetails, address: e.target.value})} />
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="glass p-8 rounded-[2.5rem] space-y-8 border-white/5 shadow-2xl">
            <h2 className="text-xl font-bold flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-sky-400"/> পেমেন্ট মেথড</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {activeGateways.map(gateway => (
                 <button key={gateway.id} onClick={() => setSelectedGatewayId(gateway.id)} className={`relative p-6 rounded-2xl border transition-all flex flex-col items-center gap-3 ${selectedGatewayId === gateway.id ? 'bg-sky-500/10 border-sky-500 scale-105 shadow-xl' : 'bg-slate-900 border-white/5 opacity-60 hover:opacity-100'}`}>
                    <img src={gateway.logo} className="h-10 w-auto object-contain" alt={gateway.name} />
                    <span className="text-[10px] font-black uppercase text-center leading-tight">{gateway.name}</span>
                    {selectedGatewayId === gateway.id && <div className="absolute -top-2 -right-2 bg-sky-500 text-white rounded-full p-1"><CheckCircle className="w-4 h-4" /></div>}
                 </button>
               ))}
            </div>
            
            {selectedGateway && (
               <div className="p-8 bg-slate-950/50 rounded-[2rem] border border-white/5 space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-bold">পেমেন্ট ডিটেইলস:</span>
                    <span className="font-black text-2xl text-white tracking-widest">{selectedGateway.accountNumber || 'Automatic Gateway'}</span>
                  </div>
                  {selectedGateway.type === PaymentMethodType.MANUAL && (
                    <div className="space-y-4">
                       <p className="text-xs text-amber-500 font-bold">নির্দেশিকা: {selectedGateway.instructions}</p>
                       <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase text-slate-500">ট্রানজেকশন আইডি (TRX ID)</label>
                          <input type="text" placeholder="Ex: 9J8B7C6D" className="w-full bg-slate-900 border border-white/10 rounded-2xl px-5 py-4 font-mono focus:border-sky-500 transition-all outline-none" value={trxId} onChange={e => setTrxId(e.target.value)} />
                       </div>
                    </div>
                  )}
                  {selectedGateway.type === PaymentMethodType.GATEWAY && (
                    <div className="text-center py-4 text-sky-400 text-sm font-bold animate-pulse flex items-center justify-center gap-2">
                       <ShieldCheck className="w-4 h-4" /> পেমেন্ট কনফার্ম করার পর রিডাইরেক্ট হবে
                    </div>
                  )}
               </div>
            )}
          </div>
        </div>

        {/* Sidebar Summary */}
        <div className="space-y-6">
          <div className="glass p-8 rounded-[2.5rem] space-y-6 border-white/5 shadow-2xl sticky top-32">
            <h2 className="text-xl font-bold">অর্ডার সামারি</h2>
            <div className="flex gap-4 items-center bg-white/5 p-4 rounded-2xl">
               <img src={product.image} className="w-16 h-16 rounded-xl object-cover" />
               <div className="flex-1 min-w-0"><div className="font-bold truncate text-sm">{product.name}</div><div className="text-sky-400 font-black">৳{product.price}</div></div>
            </div>
            <div className="space-y-3 pt-4 border-t border-white/5">
              <div className="flex justify-between text-sm text-slate-400"><span>সাবটোটাল</span><span>৳{product.price}</span></div>
              <div className="flex justify-between text-sm text-slate-400"><span>শিপিং</span><span>৳{selectedShipping?.cost || 0}</span></div>
              <div className="flex justify-between text-xl font-black text-white pt-3 border-t border-white/5"><span>মোট</span><span>৳{totalAmount}</span></div>
            </div>
            <button onClick={handleSubmit} disabled={isSubmitting} className="w-full gradient-bg py-5 rounded-2xl font-black text-xl mt-4 shadow-2xl shadow-sky-500/30 hover:scale-[1.02] transition-all disabled:opacity-50">
               {isSubmitting ? 'প্রসেসিং হচ্ছে...' : 'অর্ডার কনফার্ম'}
            </button>
            <p className="text-[9px] text-center text-slate-500 italic">IP Address Tracked: {ipAddress}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
