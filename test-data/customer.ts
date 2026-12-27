export type Customer = {
  name: string;
  email: string;
  gender: 'male' | 'female' | 'other';
  dateOfBirth: string;
  password: string;
};

export function newCustomer(changes: Partial<Customer> = {}): Customer {
  return {
    name: 'Priya Sharma',
    email: `priya.${crypto.randomUUID()}@example.com`,
    gender: 'female',
    dateOfBirth: '1995-08-21',
    password: 'Welcome@123',
    ...changes,
  };
}
