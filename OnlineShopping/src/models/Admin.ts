import { User } from "./User.js";
import { ProductOperations } from "../interfaces/ProductOperations.js";

export class Admin extends User implements ProductOperations {

    displayRole(): void {
        console.log(this.name + " is an Admin");
    }

    addProduct(): void {
        console.log("Admin added a product");
    }

    updateProduct(): void {
        console.log("Admin updated a product");
    }

    deleteProduct(): void {
        console.log("Admin deleted a product");
    }
}