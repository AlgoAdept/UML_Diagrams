export interface PaymentProcessor {
  pay(amount: number): string;
}
