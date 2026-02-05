export interface DishMutation {
    title: string;
    price: number;
    image: string;
}

export interface Dish extends DishMutation {
    id: string;
}

export interface ApiDishesList {
    [id: string]: DishMutation;
}

export interface CartDish {
    dish: Dish;
    amount: number;
}

export interface Customer {
    name: string;
    address: string;
    phone: string;
}

export interface ApiOrderDishes {
    [dishId: string]: number;
}

export interface OrderMutation {
    customer: Customer;
    dishes: ApiOrderDishes;
}

export interface Order extends OrderMutation {
    id: string;
    totalPrice: number;
}

export interface ApiOrdersList {
    [id: string]: OrderMutation;
}