import { useState } from 'react'
import bmiImage from './assets/table.avif';
import './App.css'


function App() {
  
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("Male");
  const [feet, setFeet] = useState("");
  const [inch, setInch] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);

  const handleCalculator = () => {
    const heightInInches = Number(feet) * 12 + Number(inch);
    const heightInMeters = heightInInches * 0.0254;
    const weightInKg = Number(weight);

    if (!heightInMeters || !weightInKg) {
        alert("Please enter valid height and weight");
        return;
    }

    const bmiValue = weightInKg / (heightInMeters * heightInMeters);
    setBmi(bmiValue.toFixed(2));
  };

  const handleClear = () => {
    setAge("");
    setFeet("");
    setInch("");
    setWeight("");
    setGender("Male");
    setBmi(null);

  }

  return (
    <>
      <section className='container mx-auto'>
        <div>
          <h1 className='text-white font-bold text-2xl  flex justify-center items-center bg-orange-600'>BMI Calculator</h1>
          
        </div>
        <div className='flex items-center h-[80px] w-full'>
          <h1 className='text-while font-bold pr-2'>Age</h1> 
          <input
          type='number'
          value={age}
          onChange={(e) => setAge(e.target.value)}
           className='text-black h-[50px] w-[300px] border-3 border-orange-300 rounded-tr-md pl-2' placeholder='your Age'></input>
        </div>
        <div className='flex items-center  h-[80px] w-full'>
          <h1 className='text-black font-bold pr-2'>Gender</h1>
          <select value={gender} onChange={(e) => setGender(e.target.value)}>
            <option>Male</option>
            <option>Female</option>
          </select>
        </div>

        <div className='flex items-center  h-[80px] w-full space-x-2'>
          <h1 className='text-black font-bold'>Height</h1>
          <input 
          type='number'
          value={feet} 
          onChange={(e) => setFeet(e.target.value)}
          className='text-black h-[50px] w-[150px] border-3 border-orange-300 rounded-tr-md pl-2' placeholder='feet'></input>
          <input
          type='number'
          value={inch} 
          onChange={(e) => setInch(e.target.value)}
          className='text-black h-[50px] w-[150px] border-3 border-orange-300 rounded-tr-md pl-2' placeholder='inch'></input>
        </div>

        <div className='flex items-center  h-[80px] w-full space-x-2'>
          <h1 className='text-black font-bold'>Weight</h1>
          <input
          type='number'
          value={weight} 
          onChange={(e) => setWeight(e.target.value)}
          className='text-black h-[50px] w-[150px] border-3 border-orange-300 rounded-tr-md pl-2' placeholder='Kg'></input>
          
        </div>

        <div className='flex items-center  h-[80px] w-full space-x-2'>
          <button
          onClick={handleCalculator}
          className='h-[50px] w-[100px] bg-gradient-to-tr from-red-200 to-orange-600 hover:from-yellow-400 hover:to-orange-400 rounded-b-lg' >Calculate</button>
          <button
          onClick={handleClear}
          className='h-[50px] w-[100px] bg-gradient-to-tr from-red-200 to-orange-600 hover:from-yellow-400 hover:to-orange-400 rounded-b-lg' >Clear</button>
        </div>

        {bmi && (
        <div className='mt-4 p-4 bg-green-200 rounded'>
          <h2 className='font-bold text-xl'>Your BMI: {bmi}</h2>
        </div>
      )}

      <br></br>
      <br></br>
      <div className='flex flex-col items-center justify-center'>
        <hi className='text-white bg-orange-600 text-2xl  w-full flex justify-center items-center'>BMI Calculation Chart</hi>
        <img src={bmiImage} alt="" />
      </div>
        
      </section>
    </>
  )
}

export default App
