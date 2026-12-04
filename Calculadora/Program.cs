string nomeProjeto = "Calculadora";
string versao = "1.0";

Console.WriteLine(nomeProjeto + " - Versão " + versao + "\n");
Console.WriteLine("Digite seu nome: ");
string? nome = Console.ReadLine();
Console.WriteLine("Digite o primeiro número: ");
double numero1 = Convert.ToDouble(Console.ReadLine());
Console.WriteLine("Digite o segundo número: ");
double numero2 = Convert.ToDouble(Console.ReadLine());
Console.WriteLine($"Olá, {nome}");
Console.WriteLine($"Primeiro número: {numero1}");
Console.WriteLine($"Segundo número: {numero2}");
double resultado = numero1 + numero2;
Console.WriteLine($"Resultado da soma: {resultado}");


Console.WriteLine("Digite sua idade: ");
string? entrada = Console.ReadLine();
int idade = Convert.ToInt32(entrada);
Console.WriteLine($"Você tem {idade} anos.");

Console.WriteLine("Digite o preço do produto:");
double preco = Convert.ToDouble(Console.ReadLine());
Console.WriteLine($"O produto custa R$ {preco}.");



