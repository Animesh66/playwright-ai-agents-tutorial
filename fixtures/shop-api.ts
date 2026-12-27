import type { APIRequestContext } from '@playwright/test';
import { newCustomer, type Customer } from '../test-data/customer';

export type Session = { token: string; user: { id: string; name: string; email: string } };

export class ShopApi {
  private readonly url = 'http://localhost:3000/api/';

  constructor(private readonly request: APIRequestContext) {}

  async register(customer: Customer = newCustomer()): Promise<Customer> {
    const response = await this.request.post(`${this.url}auth/register`, { data: customer });
    if (!response.ok()) throw new Error(`Register failed: ${response.status()} ${await response.text()}`);
    return customer;
  }

  async login({ email, password }: Customer): Promise<Session> {
    const response = await this.request.post(`${this.url}auth/login`, { data: { email, password } });
    if (!response.ok()) throw new Error(`Login failed: ${response.status()} ${await response.text()}`);
    return response.json();
  }
}
