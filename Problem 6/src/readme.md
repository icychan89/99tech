For Tester

# Create item
curl -X POST http://localhost:3000/items \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","description":"Demo"}'

# List items
curl http://localhost:3000/items

# Get item
curl http://localhost:3000/items/1

# Update item
curl -X PUT http://localhost:3000/items/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated","description":"Updated"}'

# Delete item
curl -X DELETE http://localhost:3000/items/1
