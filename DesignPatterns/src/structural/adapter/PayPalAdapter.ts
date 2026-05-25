import { PaymentProcessor } from './PaymentProcessor';
import { PayPalGateway } from './PayPalGateway';

export class PayPalAdapter implements PaymentProcessor {
  private gateway: PayPalGateway;

  constructor(gateway: PayPalGateway) {
    this.gateway = gateway;
  }

  pay(amount: number) {
    return this.gateway.sendPayment({ amount, currency: 'USD' });
  }
}
