class Car:
    #constructor

    # In Python's object creation process, two methods work together:
    # __new__ (The Real Constructor): This method actually creates the object in memory and returns it.
    # __init__ (The Initializer): This method receives the object created by __new__ (as the self argument) and sets its attributes.

    def __init__(self, color, name, price): 
        self.color = color
        self.name = name
        self.price = price
    
    def display(self):
        print(f"car color : {self.color}")
        print(f"car name : {self.name}")
        print(f"car price : {self.price}")

car1 = Car("Red", "Audi", 100000000)
car2 = Car("Black", "Thar", 1800000)

car1.display()
print("-----------------")
car2.display()