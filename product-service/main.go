package main

import (
	"context"
	"encoding/json"

	"github.com/aws/aws-lambda-go/events"
	"github.com/aws/aws-lambda-go/lambda"
)

type Product struct {
	Name string `json:"name"`
}

var products = []string{"apple", "banana", "laptop"}

func handler(ctx context.Context, request events.APIGatewayProxyRequest) (events.APIGatewayProxyResponse, error) {
	// Handle CORS preflight (OPTIONS request)
	if request.HTTPMethod == "OPTIONS" {
		return events.APIGatewayProxyResponse{
			StatusCode: 200,
			Headers: map[string]string{
				"Access-Control-Allow-Origin":  "*",
				"Access-Control-Allow-Methods": "GET, POST, OPTIONS",
				"Access-Control-Allow-Headers": "Content-Type",
			},
			Body: "",
		}, nil
	}

	var prod Product
	_ = json.Unmarshal([]byte(request.Body), &prod)

	for _, p := range products {
		if p == prod.Name {
			return events.APIGatewayProxyResponse{
				StatusCode: 200,
				Headers: map[string]string{
					"Access-Control-Allow-Origin": "*", // ✅ Allow CORS
				},
				Body: `{"available": true}`,
			}, nil
		}
	}

	return events.APIGatewayProxyResponse{
		StatusCode: 404,
		Headers: map[string]string{
			"Access-Control-Allow-Origin": "*", // ✅ Allow CORS
		},
		Body: `{"available": false}`,
	}, nil
}

func main() {
	lambda.Start(handler)
}
