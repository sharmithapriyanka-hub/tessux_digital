FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

COPY ["TessuxDigital.Api.csproj", "./"]
RUN dotnet restore "TessuxDigital.Api.csproj"

COPY . .
RUN dotnet publish "TessuxDigital.Api.csproj" -c Release -o /app/publish /p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app

ENV ASPNETCORE_URLS=http://+:8080
ENV ASPNETCORE_ENVIRONMENT=Production
EXPOSE 8080

COPY --from=build /app/publish .
RUN mkdir -p /app/wwwroot/uploads /app/App_Data

ENTRYPOINT ["dotnet", "TessuxDigital.Api.dll"]
