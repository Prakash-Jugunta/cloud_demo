package main

import (
	"encoding/json"
	"log"
	"net/http"
)

type Product struct {
	ID   int    `json:"id"`
	Name string `json:"name"`
}

var products = []Product{
	{ID: 1, Name: "Laptop"},
	{ID: 2, Name: "Phone"},
	{ID: 3, Name: "Headphones"},
	{ID : 4, Name: "Something"},
}

func getProducts(w http.ResponseWriter, r *http.Request) {
	// ✅ Add CORS headers
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "GET, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

	// ✅ Handle preflight (OPTIONS request)
	if r.Method == http.MethodOptions {
		w.WriteHeader(http.StatusOK)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(products)
}

func main() {
	http.HandleFunc("/products", getProducts)
	log.Println("✅ Product Service running on port 5002")
	log.Fatal(http.ListenAndServe(":5002", nil))
}
