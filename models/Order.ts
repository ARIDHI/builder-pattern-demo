export default interface Order {
    customer: string;
    products: {
        name: string;
        price: number;
    }[];
    payment: 'card' | 'paypal';
    discount?: string;
}   