// Third-party vendor A - incompatible interface
export class PayPalGateway {
  private clientId: string;

  constructor(clientId: string) {
    this.clientId = clientId;
  }

  sendPayment(payload: { amount: number; currency: string }) {
    return `PayPal processed ${payload.amount} ${payload.currency} with client ${this.clientId}`;
  }
}
