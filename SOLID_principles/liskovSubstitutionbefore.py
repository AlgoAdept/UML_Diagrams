# Liskov Substitution Principle (LSP) states that objects of a superclass should be replaceable with objects of a subclass without affecting the correctness of the program. In other words, if class B is a subclass of class A, then we should be able to replace A with B without breaking the functionality of the program. This principle helps to ensure that a subclass can be used in place of its superclass without causing any issues, which promotes code reusability and maintainability. for example here we have a payment processor class which has two methods for credit and debit card payments. If we want to add a new payment method like PayPal, we would need to modify the existing PaymentProcessor class, which violates the Liskov Substitution Principle. Instead, we can create separate classes for each payment method that inherit from a common interface or abstract class, allowing us to add new payment methods without modifying existing code.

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
    def pay(self, order, security_code):
        pass

class CreditPaymentProcessor(PaymentProcessor):
    def pay(self, order, security_code):
        print(f"Processing credit card payment for {order.calculate_total()}")
        print(f"Verifying security code: {security_code}")
        order.status = "paid"

class DebitPaymentProcessor(PaymentProcessor):
    def pay(self, order, security_code):
        print(f"Processing debit card payment for {order.calculate_total()}")
        print(f"Verifying security code: {security_code}")
        order.status = "paid"

class PayPalPaymentProcessor(PaymentProcessor):
    def pay(self, order, security_code):
        print(f"Processing PayPal payment for {order.calculate_total()}")
        print(f"Verifying security code: {security_code}")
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
pay_pal_payment_processor.pay(order1, "9012")