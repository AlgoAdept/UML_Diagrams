import { PaymentProcessor } from './PaymentProcessor';
import { StripeGateway } from './StripeGateway';

export class StripeAdapter implements PaymentProcessor {
  private gateway: StripeGateway;

  constructor(gateway: StripeGateway) {
    this.gateway = gateway;
  }

  pay(amount: number) {
    const cents = Math.round(amount * 100);
    return this.gateway.makeCharge(cents);
  }
}
