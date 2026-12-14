
import OrderBuilder from '../builders/OrderBuilder.js';
import { expect } from 'expect-webdriverio';

describe('Builder Pattern - E-commerce Order', () => {

    it('should build an order with all details', async () => {
        const order = new OrderBuilder()
            .withCustomer('Hichem')
            .withProduct('Laptop', 1200)
            .withProduct('Mouse', 50)
            .withPayment('paypal')
            .withDiscount('WELCOME10')
            .build();

        expect(order.customer).toBe('Hichem');
        expect(order.products).toHaveLength(2);
        expect(order.payment).toBe('paypal');
        expect(order.discount).toBe('WELCOME10');
    });

    it('should reject an order without a customer', async () => {
        expect(() => new OrderBuilder()
            .withProduct('Laptop', 1200)
            .build()
        ).toThrow('Customer is required');
    });

    it('should reject an order without products', async () => {
        expect(() => new OrderBuilder()
            .withCustomer('Hichem')
            .build()
        ).toThrow('At least one product is required');
    });
});
