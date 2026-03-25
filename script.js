class Car {
    #mark;

    constructor(mark, model, color, year, charging, capacity) {
        this.#mark = mark;
        this.model = model;
        this.color = color;
        this.year = year;
        this.charging = charging;
        this.capacity = capacity;
    }

    getMark() {
        return this.#mark;
    }
}

class ElectroCar extends Car {
    constructor(mark, model, color, year, charging, capacity, powerPercent) {
        super(mark, model, color, year, charging, capacity);
        this.powerPercent = powerPercent;
    }

    electroCapacity() {
        console.log(`${this.getMark()}'s electro capacity is ${this.capacity}. Drive by electricity.`);
    }
}

class FuelCar extends Car {
    constructor(mark, model, color, year, charging, capacity, miles) {
        super(mark, model, color, year, charging, capacity);
        this.miles = miles;
    }

    fuelCapacity() {
        console.log(`${this.getMark()}'s fuel capacity is ${this.capacity}. Drive by fuel.`);
    }
}


const car1 = new ElectroCar("Tesla", "Model S", "black", 2023, "electric", 100, 80);
const car2 = new FuelCar("Toyota", "Camry", "white", 2022, "fuel", 60, 500);
const car3 = new FuelCar("BMW", "X5", "gray", 2021, "fuel", 70, 600);

car1.electroCapacity();
car2.fuelCapacity();
car3.fuelCapacity();