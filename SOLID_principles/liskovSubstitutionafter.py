
from abc import ABC, abstractmethod

class Order: 
    orders = []
    quantities = []
    prices = []
    status = "open"

    def add_item(self, item, quantity, price):
        self.orders.append(item)
        self.quantities.append(quantity)
        self.prices.append(price)

    def calculate_total(self):
        total = 0
        for i in range(len(self.prices)):
            total += self.quantities[i] * self.prices[i]
        return total
    
class PaymentProcessor(ABC): 

    @abstractmethod
    def pay(self, order):
        pass

class CreditPaymentProcessor(PaymentProcessor):
    def __init__(self, security_code):
            self.security_code = security_code

    def pay(self, order):
        print(f"Processing credit card payment for {order.calculate_total()}")
        print(f"Verifying security code: {self.security_code}")
        order.status = "paid"

class DebitPaymentProcessor(PaymentProcessor):
    def __init__(self, security_code):
            self.security_code = security_code

    def pay(self, order):
        print(f"Processing debit card payment for {order.calculate_total()}")
        print(f"Verifying security code: {self.security_code}")
        order.status = "paid"

class PayPalPaymentProcessor(PaymentProcessor):
    def __init__(self, email):
            self.email = email
            
    def pay(self, order):
        print(f"Processing PayPal payment for {order.calculate_total()}")
        print(f"Verifying email: {self.email}")
        order.status = "paid"

order1 = Order()

order1.add_item("Laptop", 1, 1000)
order1.add_item("Mouse", 2, 50) 
order1.add_item("Keyboard", 1, 80)

credit_payment_processor = CreditPaymentProcessor()
debit_payment_processor = DebitPaymentProcessor()
pay_pal_payment_processor = PayPalPaymentProcessor()

credit_payment_processor.pay(order1, "1234")
debit_payment_processor.pay(order1, "5678")
pay_pal_payment_processor.pay(order1, "abc@gmail.com")