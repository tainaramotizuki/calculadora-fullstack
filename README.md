
# Calculadora Full Stack

<p align="center">
<img width="385" height="575" alt="image" src="https://github.com/user-attachments/assets/3c7090d1-c7de-4fdd-8495-e29ecbc4cfce" />
</p>

## Sobre o projeto

Calculadora web desenvolvida com arquitetura full stack, utilizando
uma API REST em C# para processamento das operações matemáticas simples
e uma interface interativa construída com HTML, CSS e JavaScript.

O projeto foi desenvolvido com o objetivo de aplicar conceitos
fundamentais de programação, desenvolvimento web, APIs REST,
integração entre frontend e backend e versionamento de código.

## Tecnologias utilizadas

- C#
- .NET 10
- ASP.NET Core
- HTML5
- CSS3
- JavaScript
- API REST
- JSON
- Git e GitHub

## Funcionalidades

- Adição, subtração, multiplicação e divisão.
- Operações com números decimais.
- Validação de divisão por zero.
- Prevenção de vírgulas duplicadas.
- Limpeza do visor.
- Exclusão individual de caracteres.
- Exibição da expressão matemática.
- Reutilização do resultado em novas operações.
- Interface personalizada em tema escuro.
- Tratamento de erros de comunicação com a API.

## Arquitetura

O frontend é responsável pela interação com o usuário e pelo
envio das requisições HTTP ao backend.

O backend recebe os dados, realiza as validações, processa
a operação matemática e retorna o resultado em formato JSON.

## Endpoint da API

POST /api/calcular

Exemplo de requisição:

```json
{
    "numero1": 25,
    "numero2": 10,
    "operacao": "+"
}
```

Exemplo de resposta:

```json
{
    "resultado": 35
}
```

## Como executar

Pré-requisito: .NET 10 SDK instalado.

Clone o repositório:

```bash
git clone https://github.com/tainaramotizuki/calculadora-fullstack.git
```

Acesse a pasta do repositório e execute:

```bash
dotnet run --project Calculadora.Web
```

Abra no navegador o endereço informado pelo terminal.

## Testes e qualidade

A versão 1.0 foi validada por meio de 18 cenários de testes
funcionais e de regressão executados manualmente.

| Indicador | Resultado |
|---|---:|
| Cenários executados | 18 |
| Cenários aprovados | 18 |
| Cenários reprovados | 0 |
| Taxa de aprovação | 100% |

## Melhorias futuras

- Implementação de testes automatizados.
- Histórico de operações.
- Suporte à entrada pelo teclado.
- Operações matemáticas encadeadas.
- Aprimoramento da responsividade.

## Autora

Tainara Kioko Motizuki

Projeto desenvolvido para aprendizado e evolução em engenharia
de software.
