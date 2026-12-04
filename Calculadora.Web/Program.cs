var builder = WebApplication.CreateBuilder(args);

builder.Services.AddOpenApi();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();
app.UseDefaultFiles();
app.UseStaticFiles();

// endpoint da calculadora
app.MapPost("/api/calcular", (CalculoRequest dados) =>
{
    double resultado;

    if (dados.Operacao == "+")
    {
        resultado = dados.Numero1 + dados.Numero2;
    }
    else if (dados.Operacao == "-")
    {
        resultado = dados.Numero1 - dados.Numero2;
    }
    else if (dados.Operacao == "×")
    {
        resultado = dados.Numero1 * dados.Numero2;
    }
    else if (dados.Operacao == "÷")
    {
        if (dados.Numero2 == 0)
        {
            return Results.BadRequest(new
            {
                erro = "Não é possível dividir por zero."
            });
        }

        resultado = dados.Numero1 / dados.Numero2;
    }
    else
    {
        return Results.BadRequest(new
        {
            erro = "Operação inválida."
        });
    }

    return Results.Ok(new { resultado });
});

app.Run();

// estrutura dos dados recebidos
record CalculoRequest(
    double Numero1,
    double Numero2,
    string Operacao
);