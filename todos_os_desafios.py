
# ---------- Desafio 01 - Calculadora de troco ----------
print("=== Desafio 01 - Calculadora de troco ===")
valor_compra = float(input("Digite o valor da compra (R$): "))
valor_pago = float(input("Digite o valor pago (R$): "))
troco = valor_pago - valor_compra
print(f"Troco: R$ {troco:.2f}\n")

# ---------- Desafio 02 - Média de notas ----------
print("=== Desafio 02 - Média de notas ===")
primeira_nota = float(input("Digite a 1ª nota: "))
segunda_nota = float(input("Digite a 2ª nota: "))
terceira_nota = float(input("Digite a 3ª nota: "))
media = (primeira_nota + segunda_nota + terceira_nota) / 3
print(f"Média das notas: {media:.2f}\n")

# ---------- Desafio 03 - Conversor de tempo ----------
print("=== Desafio 03 - Conversor de tempo ===")
total_segundos = int(input("Digite o tempo em segundos: "))
horas = total_segundos // 3600
minutos = (total_segundos % 3600) // 60
segundos = total_segundos % 60
print(
    f"{total_segundos} segundos equivalem a {horas} hora(s), "
    f"{minutos} minuto(s) e {segundos} segundo(s)\n"
)

# ---------- Desafio 04 - Calculadora de desconto ----------
print("=== Desafio 04 - Calculadora de desconto ===")
preco_produto = float(input("Digite o preço do produto (R$): "))
percentual_desconto = float(input("Digite o percentual de desconto (%): "))
preco_final = preco_produto - preco_produto * percentual_desconto / 100
print(f"Preço final: R$ {preco_final:.2f}\n")

# ---------- Desafio 05 - Par ou ímpar ----------
print("=== Desafio 05 - Par ou ímpar ===")
numero = int(input("Digite um número inteiro: "))
if numero % 2 == 0:
    resultado = "par"
else:
    resultado = "ímpar"
print(f"O número {numero} é {resultado}.\n")

# ---------- Desafio 06 - Inversor de nome ----------
print("=== Desafio 06 - Inversor de nome ===")
nome = input("Digite um nome: ").strip()
nome_invertido = nome[::-1]
print(f"Nome invertido: {nome_invertido}")
