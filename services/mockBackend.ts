/**
 * This service simulates a real backend API.
 * In a production app, these calculations would happen on the server
 * to prevent tampering with prices.
 */

import { DocumentData } from "../types";

// Price: R$ 100,00 per 1000 characters (or part thereof)
const PRICE_PER_BLOCK = 100;
const BLOCK_SIZE = 1000;

export const backendCalculateQuote = async (textLength: number): Promise<{ price: number; days: number }> => {
  // Simulate network latency
  await new Promise(resolve => setTimeout(resolve, 600));

  const blocks = Math.ceil(textLength / BLOCK_SIZE);
  const price = Math.max(blocks * PRICE_PER_BLOCK, 100); // Minimum R$ 100
  
  // Logic: 1 day for every 5000 chars, min 3 days
  const days = Math.max(3, Math.ceil(textLength / 5000));

  return { price, days };
};

export const backendProcessPayment = async (orderId: string): Promise<{ success: boolean; orderNumber: string }> => {
  // Simulate payment processing time
  await new Promise(resolve => setTimeout(resolve, 2500));

  return {
    success: true,
    orderNumber: `ORD-${new Date().getFullYear()}-${Math.floor(Math.random() * 100000)}`
  };
};