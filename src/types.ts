/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Order {
  id: string;
  username: string;
  avatar: string;
  status: 'NEW' | 'CURRENT' | 'PREVIOUS' | 'ACCEPTED' | 'READY' | 'DELIVERED' | 'CANCELLED';
  price: number;
  medicine: string;
  address: string;
  phone: string;
  email: string;
  createdAt: string;
  items: string[];
}

export interface Transaction {
  id: string;
  username: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Refunded';
  paidAt: string;
}

export interface OpeningHours {
  open: string;
  close: string;
}

export interface Profile {
  name: string;
  username: string;
  phone: string;
  avatar: string;
}

export interface RevenueMetric {
  totalRevenue: number;
  totalSales: number;
  totalCommission: number;
}
