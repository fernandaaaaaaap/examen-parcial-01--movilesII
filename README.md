National Technical University
Course: Mobile Application Development II
Reac Native Mobile Application
Developed by: Kamila Díaz Sánchez
Teacher: Jorge Ruiz 

This examen will evaluate elements of desing, navigation, and Reac Native, It will also involve developing
a mobile application that can consume data from an external API and, finally, using local Storage. 

The examen is about a virtual storage called fake Storage, which contains an API. 
Below, we will explain the step by step programming process for this exam. 

Technologies and libraries used: 
- React Native
- Redux
- AsyncStorage, sharePreferences and local data
- React Navigation
- FakeStorage API

  Before creating the project, make sure the following tools are intalled on your machine
- Node.js(v18 or later)
- npm or yarn package manager
- React Native CLI
- Android Studio of course
- JDK 17 java
- GitHub

  so after that open a terminal and run following command to create a new React native project
  <img width="398" height="6" alt="image" src="https://github.com/user-attachments/assets/9e517463-647c-4c4a-a8bf-31f10cb72207" />

   Navigate into the project folder
  <img width="171" height="21" alt="image" src="https://github.com/user-attachments/assets/3672d639-a3f0-47e3-b87a-5e243156bbb9" />

 initialize a git repository and make the first commit
  <img width="516" height="85" alt="image" src="https://github.com/user-attachments/assets/202e38b8-2d59-492b-a51f-b8b6a3cee829" />

The library installation are: 
<img width="634" height="38" alt="image" src="https://github.com/user-attachments/assets/9265ed86-2868-41e4-9dbb-52d850933a52" />
<img width="273" height="26" alt="image" src="https://github.com/user-attachments/assets/8543da67-474d-45f2-aa24-6250af42564e" />
<img width="306" height="21" alt="image" src="https://github.com/user-attachments/assets/73a7430e-6254-4836-a3dc-46066917f7c4" />
<img width="574" height="43" alt="image" src="https://github.com/user-attachments/assets/0c12c567-a3be-49d7-a0af-9bfd619a0338" />
<img width="283" height="22" alt="image" src="https://github.com/user-attachments/assets/780abf64-4295-44eb-b655-c0b6babdb0fd" />

the project Structure are: 
<img width="362" height="818" alt="image" src="https://github.com/user-attachments/assets/f6c84a05-cacc-4d25-8778-7cb726d555cd" />

Application Screens: 
Login Screen is the entry point of the application.It request thee user's username
and password,authenticates against the FakeStorage API, and stores the return token
and user data locally using Sharepreferences.
<img width="277" height="615" alt="image" src="https://github.com/user-attachments/assets/a487dc53-9b3b-45ed-8f9f-60bd7acc64ac" />

Products Screen: 
After a successful login, the user is taken to the products screen, which displays all
available products from the fakestorage API, products organized by category tabs, ALL,
electronics, jewerly, and men's clothing. 

API Endpoints used: 
<img width="670" height="75" alt="image" src="https://github.com/user-attachments/assets/a9c235f3-31fa-44d1-a1e8-971affd6d256" />
Each product card displays thee product image, category, name, star rating, and price.
<img width="279" height="637" alt="image" src="https://github.com/user-attachments/assets/c69458d9-6879-431b-a3f3-4634de374a88" />
<img width="282" height="646" alt="image" src="https://github.com/user-attachments/assets/a99a0507-f16b-4f18-a1dc-ec427da5ad0d" />

Product Detail Screen
Tapping on a product card opens the product detail screen. This screen display the full product
image, category,name, star rating, review and description. At  the botton of the screen 
the unit price is shown alog with an "add to cart" button that dispatches the product to the 
redux cart state

<img width="276" height="641" alt="image" src="https://github.com/user-attachments/assets/2cab336d-7429-47e9-8984-52793a8dd892" />

Shopping cart Screen: 
The cart list all products that have been added, showing the product image, name, unit
price, quanty selector (with + and-buttons) and subtotal item, at the bottom of the screen
individual items using the trash icon, cancel the entire purchase with the "cancel" button or 
proceed to pay. 
<img width="277" height="637" alt="image" src="https://github.com/user-attachments/assets/0ed0f122-e0fb-4cc8-bba9-33709acda018" />

Running the Application: 
- Start metro Bundler: npx react-native start
- Launch emulador: npx react-native run-android
- the user credentials:
- ![WhatsApp Image 2026-03-01 at 1 03 22 AM](https://github.com/user-attachments/assets/3f567458-26e9-4b2f-93cb-7a12c89cf3e5)

- 

