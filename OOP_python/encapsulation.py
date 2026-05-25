# Example 1

class Bank:
    def __init__(self, account_holder, balance):
        self.__account_holder = account_holder  # Private attribute
        self.__balance = balance  # Private attribute

    def get_balance(self):
        return self.__balance
    
    def get_account_holder(self):
        return self.__account_holder
    
    def set_balance(self, amount):
        if amount >= 0:
            self.__balance = amount
        else:
            print("Balance cannot be negative.")

obj1 = Bank("Alice", 1000)
print(f"Account Holder: {obj1.get_account_holder()}")  # Accessing private attribute using getter
print(f"Balance before deposit: {obj1.get_balance()}")  # Accessing balance using getter
obj1.set_balance(1500)  # Updating balance using setter
print(f"Balance after deposit: {obj1.get_balance()}")  # Accessing updated

# Example 2

class PaymentProcessor:
    def __init__(self, card_number, amount):
        self.__card_number = self.__mask_card_number(card_number)
        self.__amount = amount

    def __mask_card_number(self, card_number):
        return "****-****-****-" + card_number[-4:]

    def process_payment(self):
        print(f"Processing payment of {self.__amount} for card {self.__card_number}")

# Usage
payment = PaymentProcessor("1234567812345678", 250.00)
payment.process_payment()