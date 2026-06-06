
import type{ Order, Transaction, OpeningHours, Profile } from './types';

export const INITIAL_PROFILE: Profile = {
  name: 'lokesh',
  username: 'lokesh',
  phone: '9999999991',
  avatar: 'L'
};

export const INITIAL_OPENING_HOURS: OpeningHours = {
  open: '09:00',
  close: '21:00'
};

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-89312',
    username: 'Test User',
    avatar: 'T',
    status: 'NEW',
    price: 114.08,
    medicine: 'Medicine Order',
    address: '123 Test Street',
    phone: '+918369741489',
    email: 'test@example.com',
    createdAt: '2026-06-05 12:30',
    items: ['Paracetamol 500mg (x2)', 'Vitamin C Chewables (x1)']
  },
  {
    id: 'ORD-74123',
    username: 'Ananya Sharma',
    avatar: 'A',
    status: 'CURRENT',
    price: 450.50,
    medicine: 'Diabetes Care pack',
    address: '456 Green Glen, Outer Ring Rd, Bangalore',
    phone: '+919876543210',
    email: 'ananya@example.com',
    createdAt: '2026-06-05 11:15',
    items: ['Metformin 500mg (x30)', 'Blood Sugar Test Strips (x50)']
  },
  {
    id: 'ORD-65201',
    username: 'Rohan Verma',
    avatar: 'R',
    status: 'DELIVERED',
    price: 320.00,
    medicine: 'Cough & Cold Kit',
    address: 'Block C3, Prestige Shantiniketan, Whitefield',
    phone: '+919900887766',
    email: 'rohan.v@example.com',
    createdAt: '2026-06-05 09:45',
    items: ['Cough Syrup 100ml (x1)', 'Antihistamine Tablet Pack (x2)']
  },
  {
    id: 'ORD-54122',
    username: 'Sarah Jones',
    avatar: 'S',
    status: 'CANCELLED',
    price: 185.00,
    medicine: 'Antiseptic Solution',
    address: '9th Cross, HSR Layout, Sector 4',
    phone: '+918887776665',
    email: 'sarah.j@example.com',
    createdAt: '2026-06-04 18:20',
    items: ['Dettol Liquid 250ml (x1)', 'Cotton Roll 100g (x2)']
  },
  {
    id: 'ORD-98762',
    username: 'Vikram Rao',
    avatar: 'V',
    status: 'ACCEPTED',
    price: 612.00,
    medicine: 'Asthma Inhaler & MultiVits',
    address: 'Apt 402, Sobha Primrose, Sarjapur Road',
    phone: '+919845012345',
    email: 'vikram.rao@example.com',
    createdAt: '2026-06-05 10:00',
    items: ['Salbutamol Inhaler 100mcg (x1)', 'Zinc + Vitamin D3 Tablets (x30)']
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'TXN-90203',
    username: 'Rohan Verma',
    amount: 320.00,
    status: 'Paid',
    paidAt: '2026-06-05 09:50'
  },
  {
    id: 'TXN-88121',
    username: 'Priyan Sen',
    amount: 580.40,
    status: 'Paid',
    paidAt: '2026-06-04 16:35'
  },
  {
    id: 'TXN-54911',
    username: 'Meera Nair',
    amount: 1250.00,
    status: 'Paid',
    paidAt: '2026-06-04 14:10'
  }
];

export const APP_INFO_SECTIONS = [
  {
    title: 'Welcome to Partner App',
    content: 'The Linkk. Vendor application allows medical centers, pharmacies, and licensed healthcare partners to manage medication dispatches, process digital prescriptions, monitor real-time sales revenue, and handle customers on the go. Designed for high-speed, local-focused delivery integration.'
  },
  {
    title: 'Order Standard Guidelines',
    content: 'All orders must be verified against digital signatures. Opening times dictate the operational periods during which users can request medicine dispatches from your specific branch. Ensure opening hours are accurate at all times to prevent customer friction.'
  },
  {
    title: 'Commissions & Sales Settlement',
    content: 'Sales Settlement cycle completes every Saturday. Commission is automatically computed per transaction according to your signed agreement (typically ranging between 5% and 12%). Contact regional support if you detect deviations in your ledger.'
  },
  {
    title: 'Need Help?',
    content: 'For immediate order dispatches or medical verification emergency support: Call Toll-Free 1800-LIN-KKMD or write to provider-relations@linkk.co.'
  }
];
