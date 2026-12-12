import { User } from "./User.js";

export class Customer extends User {

    displayRole(): void {
        console.log(this.name + " is a Customer");
    }

    placeOrder(productName: string): void;

    placeOrder(productName: string, quantity: number): void;

    placeOrder(productName: string, quantity: number, couponCode: string): void;

    placeOrder(
        productName: string,
        quantity?: number,
        couponCode?: string
    ): void {

        console.log("Product:", productName);
        console.log("Quantity:", quantity ?? 1);

        if (couponCode) {
            console.log("Coupon Code:", couponCode);
        }

        console.log("Order placed successfully");
    }
}