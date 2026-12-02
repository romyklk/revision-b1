# EXERCICE 1

prenom = input("Quel est votre prenom?")
age = int(input("Quel est votre age?"))
etudiant = input("Etes-vous etudiant(e)?").lower()
prix = 10

if age<12:
  prix = 5
elif age >= 65:
  prix = 6
elif etudiant == "oui":
  prix = 7
  
print(prenom, "Votre place coute", prix, "euro")

https://github.com/romyklk/revision-b1.git