import { type User, type InsertUser, type Order, type InsertOrder } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Orders
  createOrder(order: InsertOrder): Promise<Order>;
  getOrder(id: string): Promise<Order | undefined>;
  updateOrderPaymentStatus(
    id: string, 
    status: string, 
    mercadoPagoData: {
      mercadoPagoId?: string;
      mercadoPagoStatus?: string;
      pixQrCode?: string;
      pixQrCodeBase64?: string;
      pixCopyPaste?: string;
      boletoUrl?: string;
      boletoBarcode?: string;
    }
  ): Promise<Order | undefined>;
  getOrdersByEmail(email: string): Promise<Order[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private orders: Map<string, Order>;

  constructor() {
    this.users = new Map();
    this.orders = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = {
      ...insertOrder,
      complement: insertOrder.complement ?? null,
      pixQrCode: insertOrder.pixQrCode ?? null,
      pixQrCodeBase64: insertOrder.pixQrCodeBase64 ?? null,
      pixCopyPaste: insertOrder.pixCopyPaste ?? null,
      boletoUrl: insertOrder.boletoUrl ?? null,
      boletoBarcode: insertOrder.boletoBarcode ?? null,
      mercadoPagoId: insertOrder.mercadoPagoId ?? null,
      mercadoPagoStatus: insertOrder.mercadoPagoStatus ?? null,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.orders.set(id, order);
    return order;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async updateOrderPaymentStatus(
    id: string,
    status: string,
    mercadoPagoData: {
      mercadoPagoId?: string;
      mercadoPagoStatus?: string;
      pixQrCode?: string;
      pixQrCodeBase64?: string;
      pixCopyPaste?: string;
      boletoUrl?: string;
      boletoBarcode?: string;
    }
  ): Promise<Order | undefined> {
    const order = this.orders.get(id);
    if (!order) return undefined;

    const updatedOrder: Order = {
      ...order,
      paymentStatus: status,
      ...mercadoPagoData,
      updatedAt: new Date(),
    };

    this.orders.set(id, updatedOrder);
    return updatedOrder;
  }

  async getOrdersByEmail(email: string): Promise<Order[]> {
    return Array.from(this.orders.values()).filter(
      (order) => order.customerEmail === email
    );
  }
}

export const storage = new MemStorage();
