# After applying Single Responsibility Principle

class Order: 
    # This class is responsible for managing the order details and calculations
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
    
class PaymentProcessor: 
    # This class is responsible for processing payments and is separate from the Order class

    def pay_credit(self, order, security_code):
        print(f"Processing credit card payment for {order.calculate_total()}")
        print(f"Verifying security code: {security_code}")
        order.status = "paid"

    def pay_debit(self, order, security_code):
        print(f"Processing debit card payment for {order.calculate_total()}")
        print(f"Verifying security code: {security_code}")
        order.status = "paid"

order1 = Order()

order1.add_item("Laptop", 1, 1000)
order1.add_item("Mouse", 2, 50) 
order1.add_item("Keyboard", 1, 80)

payment_processor = PaymentProcessor()
payment_processor.pay_credit(order1, "1234")
payment_processor.pay_debit(order1, "5678")