import { orders as sampleOrders } from "../data/orders.js";

const STORAGE_KEY = "relatos-de-papel.orders";

function readStoredOrders() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

function getAllOrders() {
  const storedOrders = readStoredOrders();
  const storedIds = new Set(storedOrders.map((order) => order.id));

  return [
    ...storedOrders,
    ...sampleOrders.filter((order) => !storedIds.has(order.id)),
  ];
}

export const orderService = {
  async getByUserId(userId) {
    return getAllOrders()
      .filter((order) => order.userId === userId)
      .sort((first, second) => second.date.localeCompare(first.date));
  },

  async create(order) {
    const storedOrders = readStoredOrders();
    const updatedOrders = [
      ...storedOrders.filter((storedOrder) => storedOrder.id !== order.id),
      order,
    ];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedOrders));
    return order;
  },
};
