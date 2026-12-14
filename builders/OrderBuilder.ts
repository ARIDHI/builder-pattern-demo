
import Order from '../models/Order.js';

export default class OrderBuilder {
    private customer = '';
    private products: { name: string; price: number }[] = [];
    private payment: 'card' | 'paypal' = 'card';
    private discount?: string;

    withCustomer(customer: string): this {
        this.customer = customer;
        return this;
    }

    withProduct(name: string, price: number): this {
        this.products.push({ name, price });
        return this;
    }

    withPayment(payment: 'card' | 'paypal'): this {
        this.payment = payment;
        return this;
    }

    withDiscount(discount: string): this {
        this.discount = discount;
        return this;
    }

    build(): Order {
        if (!this.customer) {
            throw new Error('Customer is required');
        }

        if (this.products.length === 0) {
            throw new Error('At least one product is required');
        }

        return {
            customer: this.customer,
            products: [...this.products],
            payment: this.payment,
            ...(this.discount ? { discount: this.discount } : {})
        };
    }
}
