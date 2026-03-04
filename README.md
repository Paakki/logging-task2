# Tally Counter REST API (Task 2)

Express-based REST API that maintains an in-memory tally counter and logs events using Winston.

## Versions

- Node.js: 25.5.0
- Express: 4.18.2
- Winston: 3.11.0

## Install

npm install

## Run

npm start  
Server starts at http://localhost:3000

Endpoints:  
GET /counter-increase -> increments counter by 1  
GET /counter-read -> returns current counter value  
GET /counter-reset -> resets counter to 0

## Tests

npm test

## Logging

Logs are written to:  
console  
logs/error.log  
logs/combined.log

Log formats:  
Main: [MAIN] EVENT  
Endpoint: [ENDPOINT] HTTP_METHOD '/path'  
Counter: [COUNTER] METHOD CURRENT_VALUE
