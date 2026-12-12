# BMI Calculator — Node.js & Express

## 1. Student Information

- **Name:** Zhiger Amantay
- **Group:** SE-2510
- **Assignment:** Assignment 1 — Server-Side Programming Fundamentals with Node.js

## 2. Project Description

Its main purpose is to introduce server-side programming fundamentals—specifically handling HTTP requests, configuring middleware, routing, and validating user input—by letting users enter their weight and height in a web form and receive their calculated BMI value along with a color-coded weight category on the page.


## 3. Project Structure

BMI-calculator:

Server.js - The main Express server file: starts the server on port 3000, reads form data, validates numbers, calculates BMI, and inserts the result into the HTML page.

package.json and package-lock.json — Project configuration files and the list of installed packages (mainly express).

node_modules - Folder with libraries installed by npm
Views:
   index.html - The page with weight and height form,styles,and basic input check in the browser
   README.md - project report in the repository: name and group, steps taken, labeled screenshots, and a brief summary



## 4: Project Initialization

Created a new Node.js project using npm.

Commands:
- `npm init -y`
- `npm install express`

## 5: Express Server Setup

![Express Server](screenshots/express-server.png)

## 6: Middleware Configuration and HTML Form Creation

Added the Express URL-encoded middleware to process data submitted through HTML forms.

![Middleware Configuration](screenshots/middleware-configuration.png)

Created an HTML page containing two input fields:
- Weight (kg)
- Height (m)
Added a Calculate BMI button to submit the information to the server using the POST method.

## 7: BMI Calculation

Implemented the `/calculate-bmi` POST route.

The application:
1. Receives weight and height from the user.
2. Validates the entered values.
3. Calculates BMI using the formula:

BMI = Weight / (Height × Height)

4. Determines the BMI category.
5. Displays the calculated result.

![Server](screenshots/server.png)
## 8: BMI Categories

BMI	Result
Below 18.5	Underweight
18.5–24.9	Normal
25–29.9	    Overweight
30+      	Obese

## 9: User Interface and Styling

Created CSS styling to improve the appearance of the application.
The interface includes styled input fields, buttons, layout elements, and color-coded BMI results.

![BMI Calculator](screenshots/interface.png)

## 10: Testing

Tested the application by entering different weight and height values.

Verified that the application calculates BMI and displays the appropriate category. Also checked invalid input values.

We have 3 types of weight
![Normal Weight](screenshots/normalweight.png)

![Over Weight](screenshots/overweight.png)

![Obese Weight](screenshots/obeseweight.png)

![Input Validation](screenshots/validation.png)

## 11.   Conclusion

During this assignment, I developed a BMI Calculator using Node.js and Express.js. I learned how to create an Express server, configure middleware, handle HTTP GET and POST requests, process user input, validate data, and perform calculations on the server side.

This project helped me understand the fundamentals of server-side programming and how a web application communicates with a server.

**Project Status:** Completed.