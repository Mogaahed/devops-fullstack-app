var builder = WebApplication.CreateBuilder(args);

// 1. إضافة خدمات فحص الصحة والـ CORS
builder.Services.AddHealthChecks();
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

app.UseCors("AllowAll");

// 2. مسار فحص الصحة (أساسي لـ Docker و Kubernetes)
app.MapHealthChecks("/health");

// 3. مسار تجريبي لجلب المهام (Minimal API)
var tasks = new[]
{
    new { Id = 1, Title = "تجهيز مشروع .NET Web API", Completed = true },
    new { Id = 2, Title = "بناء حاوية Docker", Completed = false }
};

app.MapGet("/api/tasks", () => Results.Ok(tasks));

app.Run();
