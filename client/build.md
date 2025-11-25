# FEATURES
1. Timer that submits at the end of count down 
2. Submit button that sends all users response to the server for marking
3. Questions navigator
4. Forward and backward buttons
5. Question and option
6. Signin Page
7. Data structure to save users responses
8. Waiting page
9. After submitting page


1. Signin Page:
   The signin page should do the following:
   - Accept the users Last name, matric number, email and department
   - Send a POST request to the server to create a new user entry in the database
   - Get a response with jwt, test type and questions

2. Waiting Page:
   The waiting page should do the following:
   - It should display the test type for a user
   - It should show the courses being tested
   - It should show the duration of the test
   - It should show the number of question for each course
   - It should have a button to start the test and trigger the count down

3. Timer:
   The timer should do the following:
   - It should start immediately existing the waiting page
   - It should be blue in colour
   - It should turn read when only 10 minutes is left
   - It should automatically submit after time is up

4. Submit button:
   The submit button should do the following:
   - It should trigger a modal asking the user if they are sure they want to submit
   - The modal from above should have a Yes and No button (Yes submits) and (No continues the test)
   - The submit should make a PATCH request with the users test response data structure
   - It should be blue

5. Question Navigator:
   The question navigator should do the following:
   - It should have buttons corresponding to all the question that can be clicked to go the question
   - Unanswered questions should have a grey background
   - Answered questions should have a green background
   - The current questions should have a blue background with a blue outline
   - For users on phones the navigator should be hidden and only accessible on clicking the button representing to the side

6. Forward and backward buttons:
   The forward and backward buttons should do the following:
   - The forward button should change the question to the next on the question list
   - The forward button should change the active question on the navigator to the next one
   - The forward button should become in accessible when it reaches the last question
   - The backward button should do the opposite of the forward button

7. Question and options
   The question and options should do the following:
   - Display the question and the available options to choose from

8. Data structure to save user responses:
   The data structure should do the following:
   - It should save the users responses in form of A-D

9. After submitting Page:
   The after submitting page should do the following:
   - Thank user for participating in the testing exercise
   - It should inform the participants that their scores will be sent to them via email in a few hours
   