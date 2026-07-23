import { Platform } from '@/types'

export const PLATFORMS: Platform[] = [
  { id: 'uber', name: 'Uber', icon: '🚗', color: '#000000' },
  { id: 'doordash', name: 'DoorDash', icon: '🍔', color: '#FF3008' },
  { id: 'instacart', name: 'Instacart', icon: '🛒', color: '#43B02A' },
  { id: 'upwork', name: 'Upwork', icon: '💻', color: '#14A800' },
  { id: 'fiverr', name: 'Fiverr', icon: '🎨', color: '#1DBF73' },
  { id: 'etsy', name: 'Etsy', icon: '🛍️', color: '#F1641E' },
  { id: 'airbnb', name: 'Airbnb', icon: '🏠', color: '#FF5A5F' },
  { id: 'stripe', name: 'Stripe', icon: '💳', color: '#635BFF' },
  { id: 'paypal', name: 'PayPal', icon: '💰', color: '#003087' },
  { id: 'other', name: 'Other', icon: '📋', color: '#6B7280' },
]

export interface ExpenseCategory {
  id: string
  name: string
  scheduleCLine: string
  icon: string
}

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  { id: 'car_vehicle', name: 'Car & Vehicle', scheduleCLine: 'Line 9', icon: '🚗' },
  { id: 'home_office', name: 'Home Office', scheduleCLine: 'Line 30', icon: '🏠' },
  { id: 'supplies', name: 'Office Supplies', scheduleCLine: 'Line 22', icon: '📦' },
  { id: 'equipment', name: 'Equipment', scheduleCLine: 'Line 13', icon: '💻' },
  { id: 'insurance', name: 'Insurance', scheduleCLine: 'Line 15', icon: '🛡️' },
  { id: 'professional_services', name: 'Professional Services', scheduleCLine: 'Line 17', icon: '👔' },
  { id: 'marketing', name: 'Marketing & Ads', scheduleCLine: 'Line 8', icon: '📣' },
  { id: 'software', name: 'Software & Subscriptions', scheduleCLine: 'Line 18', icon: '💿' },
  { id: 'travel', name: 'Travel', scheduleCLine: 'Lines 24a-b', icon: '✈️' },
  { id: 'education', name: 'Training & Education', scheduleCLine: 'Line 27a', icon: '📚' },
  { id: 'internet_phone', name: 'Internet & Phone', scheduleCLine: 'Line 25', icon: '📱' },
  { id: 'bank_fees', name: 'Bank & Payment Fees', scheduleCLine: 'Line 10', icon: '🏦' },
  { id: 'shipping', name: 'Shipping', scheduleCLine: 'Line 27a', icon: '📮' },
  { id: 'mileage', name: 'Mileage', scheduleCLine: 'Line 9', icon: '🛣️' },
  { id: 'other', name: 'Other', scheduleCLine: 'Line 27a', icon: '📋' },
]

export const QUICK_ADD_AMOUNTS = [10, 25, 50, 100, 250, 500]
