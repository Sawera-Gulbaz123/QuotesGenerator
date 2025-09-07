import { useState, useEffect } from 'react';
import axios from 'axios';

import './App.css';

function App() {
  const [advice, setAdvice] = useState('');

  // const images=[
  //   './images/city.jpg',
  //   './images/img.jpg',
  //   './images/img2.jpg',
  //   './images/img3.jpg',
  //   './images/img4.jpg',
  //   './images/img5.jpg',
  //   './images/img6.jpg',
  //   './images/img7.jpg',
  //   './images/img8.jpg',
  //   './images/img9.jpg',
  //   './images/img10.jpg',
  //   './images/img11.jpg',
  //   './images/img12.jpg',
  //   './images/img13.jpg'
  // ]

  // const [bgImage, setBgImage]=useState(images[0]);

  // const changeBg= ()=>{
  //   const randomIndex=Math.floor(Math.random()*images.length);
  //   setBgImage(images[randomIndex]);
  // } 

  // Function to fetch advice
  const fetchAdvice = () => {
    axios.get('https://api.adviceslip.com/advice')
      .then((response) => {
        const { advice } = response.data.slip;
        setAdvice(advice);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // componentDidMount equivalent
  useEffect(() => {
    fetchAdvice();
  }, []); // [] means run only once after initial render

  return (
    <div className="app" >
      <div className="card">
        <h1 className="heading">{advice}</h1>
        <button className="button" onClick={()=>{
          fetchAdvice();
        }} >
          <span>GIVE ME ADVICE!</span>
        </button>
      </div>
    </div>
  );
}

export default App;


// //style={{
//         height: "100vh",
//         backgroundImage: `url(${bgImage})`,
//         backgroundSize: "cover",
//         backgroundPosition: "center"
//       }}

//style={{ padding: "10px 20px", margin: "20px" }}