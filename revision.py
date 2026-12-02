# EXERCICE 1

prenom = input("Entrez votre prénom:")
age = int(input("Entrez votre âge:"))
etudiant = input("Êtes-vous étudiant ?:")

if age < 12:
    prix = 5
elif age >= 65:
    prix = 6
elif etudiant :
    prix = 7
else:
    prix = 10

print(prenom,",votre place coûte",prix,"euros.")

# EXERCICE 2

nombre = int(input("Entrez un nombre entier : "))

for i in range(1, 11):
    print(nombre,"x",i,"=", nombre*i)

somme = 0

for i in range(1, 51):
    if i % 2 == 0:
        somme += i

print("La somme des nombres pairs est:", somme)

for i in range(1, 31):
    if i % 3 == 0 and i % 5 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)
        
# EXERCICE 