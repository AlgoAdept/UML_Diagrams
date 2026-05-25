import express from 'express';
import path from 'path';

import { Database } from './creational/singleton/Database';
import { NotificationFactory } from './creational/factory/NotificationFactory';
import { MealBuilder } from './creational/builder/MealBuilder';

// Adapter imports
import { PayPalGateway } from './structural/adapter/PayPalGateway';
import { StripeGateway } from './structural/adapter/StripeGateway';
import { PayPalAdapter } from './structural/adapter/PayPalAdapter';
import { StripeAdapter } from './structural/adapter/StripeAdapter';

// Decorator imports
import { SimpleCoffee } from './structural/decorator/SimpleCoffee';
import { MilkDecorator } from './structural/decorator/MilkDecorator';
import { SugarDecorator } from './structural/decorator/SugarDecorator';
// Behavioral imports
import { Subject } from './behavioral/observer/Subject';
import { ConsoleObserver } from './behavioral/observer/ConsoleObserver';
import { NoDiscountStrategy } from './behavioral/strategy/NoDiscountStrategy';
import { PercentageDiscountStrategy } from './behavioral/strategy/PercentageDiscountStrategy';
import { FixedDiscountStrategy } from './behavioral/strategy/FixedDiscountStrategy';

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/api/demo/singleton', (req, res) => {
  try {
    const db1 = Database.getInstance('postgres://user@localhost/db');
    const db2 = Database.getInstance();
    const same = db1 === db2;
    const q = db1.query('SELECT * FROM users');
    res.json({ ok: true, output: ['Same instance: ' + same, q] });
  } catch (err: any) {
    res.json({ ok: false, error: err.message });
  }
});

app.get('/api/demo/factory', (req, res) => {
  const type = (req.query.type as string) || 'email';
  const recipient = (req.query.recipient as string) || (type === 'email' ? 'alice@example.com' : '+123456789');
  const message = (req.query.message as string) || (type === 'email' ? 'Welcome!' : 'Your code is 1234');
  try {
    const notifier = NotificationFactory.create(type as 'email' | 'sms');
    res.json({ ok: true, output: [notifier.send(recipient, message)] });
  } catch (err: any) {
    res.json({ ok: false, error: err.message });
  }
});

app.get('/api/demo/builder', (req, res) => {
  const burger = req.query.burger === '1' || req.query.burger === 'true';
  const fries = req.query.fries === '1' || req.query.fries === 'true';
  const drink = req.query.drink === '1' || req.query.drink === 'true';
  const builder = new MealBuilder();
  if (burger) builder.addBurger();
  if (fries) builder.addFries();
  if (drink) builder.addDrink();
  const meal = builder.build();
  res.json({ ok: true, output: [meal.describe()] });
});

app.get('/api/demo/adapter', (req, res) => {
  const gateway = (req.query.gateway as string) || 'both'; // 'stripe' | 'paypal' | 'both'
  const amount = Number(req.query.amount || '9.99');
  const outputs: string[] = [];
  if (gateway === 'stripe' || gateway === 'both') {
    const stripe = new StripeGateway('sk_test_123');
    const stripeAdapter = new StripeAdapter(stripe);
    outputs.push(stripeAdapter.pay(amount));
  }
  if (gateway === 'paypal' || gateway === 'both') {
    const paypal = new PayPalGateway('client_abc');
    const paypalAdapter = new PayPalAdapter(paypal);
    outputs.push(paypalAdapter.pay(amount));
  }
  res.json({ ok: true, output: outputs });
});

app.get('/api/demo/decorator', (req, res) => {
  const milk = req.query.milk === '1' || req.query.milk === 'true';
  const sugar = req.query.sugar === '1' || req.query.sugar === 'true';
  let beverage = new SimpleCoffee();
  if (milk) beverage = new MilkDecorator(beverage);
  if (sugar) beverage = new SugarDecorator(beverage);
  res.json({ ok: true, output: [`${beverage.getDescription()} - $${beverage.cost().toFixed(2)}`] });
});

app.get('/api/demo/observer', (req, res) => {
  // Demonstrate creating a subject and observers, then notifying
  const obsCount = Number(req.query.count || '3');
  const subject = new Subject();
  const observers = [];
  for (let i = 1; i <= obsCount; i++) {
    const o = new ConsoleObserver(String(i));
    observers.push(o);
    subject.subscribe(o);
  }
  const message = (req.query.message as string) || 'Hello observers';
  const outputs = subject.notify(message);
  res.json({ ok: true, output: outputs });
});

app.get('/api/demo/strategy', (req, res) => {
  const strategy = (req.query.strategy as string) || 'none';
  const amount = Number(req.query.amount || '100');
  let impl;
  switch (strategy) {
    case 'percent':
      impl = new PercentageDiscountStrategy();
      break;
    case 'fixed':
      impl = new FixedDiscountStrategy();
      break;
    default:
      impl = new NoDiscountStrategy();
  }
  const final = impl.calculate(amount, Number(req.query.value || '10'));
  res.json({ ok: true, output: [`Original: ${amount}`, `Final: ${final.toFixed(2)}`, `Strategy: ${strategy}`] });
});

app.listen(PORT, () => {
  console.log(`Design patterns demo server listening on http://localhost:${PORT}`);
});
