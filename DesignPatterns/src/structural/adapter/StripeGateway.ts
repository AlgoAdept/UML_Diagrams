// Third-party vendor B - incompatible interface
export class StripeGateway {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  makeCharge(amountCents: number) {
    return `Stripe charged ${amountCents} cents with key ${this.apiKey}`;
  }
}
