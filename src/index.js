import React from 'react';
import ReactDOM from 'react-dom/client';
import reportWebVitals from './reportWebVitals';
import './index.css'
import pizzaData from './pizzaData';

function Header(){
  // return <h1 className='header'>
  //   Welcome to Akash's Pizzeria
  //   </h1>
    return (
      <div className='header'>
        <h1>Welcome to Akash's Pizzeria</h1>
      </div>
    )
}

function Pizza(props){
  let styleClass = props.pizzaObj.soldOut ? 'pizza sold-out' : 'pizza'
  return (
    <li className={styleClass}>
      <img src={props.pizzaObj.photoName} alt={props.pizzaObj.name}></img>
      <div>
        <h3>{props.pizzaObj.name}</h3>
        <p>{props.pizzaObj.ingredients}</p>
        <span>{props.pizzaObj.price}$</span>
      </div>
    </li>
  )
}

function Menu(){
  let dataPresent = true
  if (pizzaData.length < 1){
    dataPresent = false
  }
  return (
    <main className='menu'>
      <h2>Our Specials</h2>
      <p>Authenticity of Rome in Bangalore</p>
      {
        dataPresent ?
        <ul className='pizzas'>
        {pizzaData.map(pizza => <Pizza pizzaObj={pizza} key={pizza.name}/>)}
        </ul>
        :
        <h3>Menu is under construction</h3>
      }
    </main>
  )
}

function Footer(){
  const hour = new Date().getHours()
  let closed = true
  if (hour >= 8 && hour < 23){
    closed = false
  }
  return (
  <footer className='footer'>
    <div className='order'>
      {closed === true ? <p>We will be open from 8:00AM onwards</p> : <Order/>}
    </div>
  </footer>
  )
}

function Order(){
  return <button className='btn'>Order</button>
}


function App() {
  return (
    <div className='container'>
      <Header/>
      <Menu/>
      <Footer/>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals(console.log);
