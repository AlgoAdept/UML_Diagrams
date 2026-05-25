"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Database_1 = require("./singleton/Database");
const NotificationFactory_1 = require("./factory/NotificationFactory");
const MealBuilder_1 = require("./builder/MealBuilder");
function demoSingleton() {
    console.log('\n-- Singleton: Database Connection --');
    const db1 = Database_1.Database.getInstance('postgres://user@localhost/db');
    const db2 = Database_1.Database.getInstance();
    console.log(db1 === db2 ? 'Same instance' : 'Different instances');
    console.log(db1.query('SELECT * FROM users'));
}
function demoFactory() {
    console.log('\n-- Factory: Notifications --');
    const email = NotificationFactory_1.NotificationFactory.create('email');
    const sms = NotificationFactory_1.NotificationFactory.create('sms');
    console.log(email.send('alice@example.com', 'Welcome!'));
    console.log(sms.send('+123456789', 'Your code is 1234'));
}
function demoBuilder() {
    console.log('\n-- Builder: Meal Construction --');
    const meal = new MealBuilder_1.MealBuilder().addBurger().addFries().addDrink().build();
    console.log(meal.describe());
}
function main() {
    demoSingleton();
    demoFactory();
    demoBuilder();
}
main();
