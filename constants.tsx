
import React from 'react';
import { ShoppingBag, ShieldCheck, Headphones, Download } from 'lucide-react';

export const UI_STRINGS = {
  APP_NAME: 'LEXONAC',
  HOME: 'হোম',
  HERO_TITLE: 'আপনার ডিজিটাল সাফল্যের সঙ্গী',
  HERO_SUBTITLE: 'প্রিমিয়াম ওয়ার্ডপ্রেস থিম, প্লাগইন এবং ডিজিটাল সার্ভিস - সব এক প্ল্যাটফর্মে।',
  ORDER_NOW: 'অর্ডার করুন',
  PRODUCTS: 'প্রোডাক্টস',
  SERVICES: 'সার্ভিস',
  BECOME_VENDOR: 'বিক্রেতা হোন',
  DASHBOARD: 'ড্যাশবোর্ড',
  ADMIN_PANEL: 'অ্যাডমিন প্যানেল',
  VENDOR_PANEL: 'ভেন্ডর প্যানেল',
  MY_ORDERS: 'আমার অর্ডার',
  PAYMENT_INSTRUCTIONS: 'পেমেন্ট নির্দেশিকা',
  TRANSACTION_ID: 'ট্রানজেকশন আইডি',
  SUBMIT_PAYMENT: 'পেমেন্ট সাবমিট করুন',
  THANK_YOU: 'ধন্যবাদ আপনার অর্ডারের জন্য',
  VERIFYING_PAYMENT: 'আমরা আপনার পেমেন্ট যাচাই করছি। যাচাই সম্পন্ন হলে আপনাকে জানানো হবে।',
  FOOTER_INTRO: 'Digital Solutions | Creative Designs | Based in Bangladesh',
  COPYRIGHT: '© ২০২৪ LEXONAC. সর্বস্বত্ব সংরক্ষিত।'
};

export const FEATURES = [
  { icon: <ShoppingBag className="w-6 h-6" />, title: 'সহজ কেনাকাটা', desc: 'সহজেই বেছে নিন আপনার কাঙ্ক্ষিত প্রোডাক্ট' },
  { icon: <ShieldCheck className="w-6 h-6" />, title: 'নিরাপদ পেমেন্ট', desc: 'ম্যানুয়াল ভেরিফিকেশনের মাধ্যমে সর্বোচ্চ নিরাপত্তা' },
  { icon: <Download className="w-6 h-6" />, title: 'ইনস্ট্যান্ট ডাউনলোড', desc: 'অর্ডার অনুমোদনের পর সাথে সাথে ডাউনলোড' },
  { icon: <Headphones className="w-6 h-6" />, title: '২৪/৭ সাপোর্ট', desc: 'যেকোনো প্রয়োজনে আমরা আছি আপনার পাশে' }
];
