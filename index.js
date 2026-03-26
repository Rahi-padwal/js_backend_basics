require('dotenv').config() // Load environment variables from a .env file into process.env.
const express = require('express') // Import the express module.
const app = express() // Create an instance of the express application. Therefore, we can use app.xyz() to call express methods.
const port = 3000 // Define the port number on which the server will listen for incoming requests.

app.get('/', (req, res) => { //listen at the home route, and send a response of 'Hello World!' when a GET request is made to the root URL ('/').
  res.send('Hello World!')
})

app.get('/email', (req, res) => {
    res.send('padwalrahi@gmail.com')
})

app.get('/login', (req, res) => {
    res.send('<h1> Please login to continue </h1>')
})

app.listen(process.env.PORT, () => { 
  console.log(`Example app listening on port ${process.env.PORT}`)
})
// make the server listen on the specified port. 
// The callback function is executed once the server starts successfully, 
// and it logs a message to the console indicating that the app is listening on the specified port.