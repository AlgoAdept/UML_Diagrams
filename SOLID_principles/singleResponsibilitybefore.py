# Single Responsibility Principle states that a class should have only one reason to change, meaning it should have only one responsibility or job. This principle helps to create more maintainable and flexible code by ensuring that each class has a clear and focused purpose.

# Before applying Single Responsibility Principle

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
    
    def process_payment(self, order, payment_method):
        if payment_method == "credit_card":
            print(f"Processing credit card payment for {order.calculate_total()}")
        elif payment_method == "paypal":
            print(f"Processing PayPal payment for {order.calculate_total()}")
        else:
            print("Unsupported payment method")

order1 = Order()

order1.add_item("Laptop", 1, 1000)
order1.add_item("Mouse", 2, 50) 
order1.add_item("Keyboard", 1, 80)

order1.process_payment(order1, "credit_card")
order1.process_payment(order1, "paypal")