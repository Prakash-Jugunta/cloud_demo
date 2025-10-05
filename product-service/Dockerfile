# Build stage
FROM golang:1.21-alpine AS build
WORKDIR /app
COPY . .
RUN go mod init product-service || true
RUN go mod tidy
RUN go build -o product-service main.go

# Run stage
FROM alpine:latest
WORKDIR /app
COPY --from=build /app/product-service .
EXPOSE 5002
CMD ["./product-service"]
