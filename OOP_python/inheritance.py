class Animal:
    def __init__(selft, name):
        selft.name = name

    def eat(selft):
        print(f"{selft.name} is eating...")

class Dog(Animal):
    def barks(selft):
        print(f"{selft.name} is barking...")

dog1 = Dog("Buddy")
dog2 = Animal("Generic Animal")
dog1.eat()  # Inherited method from Animal class
dog1.barks()  # Method from Dog class
dog2.eat()  # Method from Animal class
#dog2.barks()  # This will raise an AttributeError since dog2 is an instance of Animal, not Dog


# Types of Inheritance

# 1. Single Inheritance: A class inherits from a single parent class.
class Parent:
    def show(self):
        print("This is the parent class.")

class Child(Parent):
    def display(self):
        print("This is the child class.") 

p = Parent()
c = Child()
p.show()  # Output: This is the parent class.
c.show()  # Output: This is the parent class. (Inherited from Parent)
c.display()  # Output: This is the child class.

# 2. Multiple Inheritance: A class inherits from more than one parent class.

