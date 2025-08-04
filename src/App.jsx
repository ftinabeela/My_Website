import Header from "./Header.jsx"
import Footer from "./Footer.jsx";
import Food from "./Food.jsx";
import Card from "./Card.jsx";
import Button from "./Button.jsx";
import Student from "./Student.jsx";
import UserGreeting from "./UserGreeting.jsx";
import List from "./List.jsx";
import MyComponent from "./Use()/MyComponent.jsx";
import Counter from "./Counter.jsx";
import MyComponent2 from "./Use()/MyComponent2.jsx";
import ColorPicker from "./ColorPicker.jsx";
import MyComponent3 from "./Use()/MyComponent3.jsx";
import MyComponent4 from "./Use()/MyComponent4.jsx";
import MyComponent5 from "./Use()/MyComponent5.jsx";
import ToDoList from "./Full App/ToDoList.jsx";
import UseEffect from "./UseEffect.jsx";
import ComponentA from "./Component/ComponentA.jsx";



function App() {
  //for use of List.jsx
   const fruits = [
     { id: 1, name: "apple", calories: 95 },
     { id: 2, name: "orange", calories: 45 },
     { id: 3, name: "banana", calories: 105 },
     { id: 4, name: "coconut", calories: 159 },
     { id: 5, name: "pineapple", calories: 37 },
   ];

   const vegetables = [
     { id: 6, name: "potatoes", calories:110 },
     { id: 7, name: "celery", calories: 15 },
     { id: 8, name: "carrots", calories: 25 },
     { id: 9, name: "corn", calories: 63 },
     { id: 10, name: "broccoli", calories: 50},
   ];
 
  return (
    <>
      <Header />
      <Food />
      <Footer />
      <Card />
      <Card />
      <Button />
      <Student name="Spongebob" age={30} isStudent={true}/>
      <Student name="Patrick" age={42} isStudent={false}/>
      <Student name="Squidward" age={50} isStudent={false}/>
      <Student name="Sandy" age={20} isStudent={true}/>
      <Student name="Larry"/>
      <UserGreeting isLoggedIn={true} username="Fatin Nabila"/>
      {fruits.length > 0 && <List items={fruits} category="Fruits"/> }
      {vegetables.length > 0 && <List items={vegetables} category="Vegetables"/>}
      <MyComponent/>
      <Counter/>
      <MyComponent2/>
      <ColorPicker/>
      <MyComponent3/>
      <MyComponent4/>
      <MyComponent5/>
      <ToDoList/>
      <UseEffect/>
      <ComponentA/>
    </>
  );
  
}

export default App
