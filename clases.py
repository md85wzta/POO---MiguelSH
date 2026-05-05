class Amigo:
    def __init__(self, nombre, vive_en):
        self.nombre = nombre
        self.vive_en = vive_en
    
    def saludar(self):
        return print(f"hola soy {self.nombre} y vivo en {self.vive_en}")
    

Amigo1 = Amigo("garcia", "balancan")
Amigo2 = Amigo("koiote", "balancan y villahermosa")
Amigo3 = Amigo("andré", "comalcalco")

Amigo1.saludar()
Amigo2.saludar()
Amigo3.saludar()

guararita = "gustavito"

cola = []

print(dir(tuple))