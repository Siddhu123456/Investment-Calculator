import {useState} from 'react'

import Input from './components/Input.jsx'
import Result from './components/Result.jsx'
import {calculateInvestmentResults} from './util/investment.js'


const INVESTMENT_DETAILS = {
  initialInvestment : '',
  annualInvestment : '',
  expectedReturn : '',
  duration : ''
};

function App() {
  const [investmentDetails, setInvestmentDetails] = useState(INVESTMENT_DETAILS);

  function handleInvestment(event, name){
    setInvestmentDetails(prevDetails => {
      const updateDetails = {...prevDetails};
      updateDetails[name] = event.target.value;
      return updateDetails;
    });
  }

  const isInputValid = investmentDetails.duration > 0;

  let annualData;
  let initial;

  if(investmentDetails.initialInvestment !== '' && investmentDetails.annualInvestment !== '' && investmentDetails.expectedReturn !== '' && investmentDetails.duration !== ''){
    
    const Details = Object.fromEntries(
        Object.entries(investmentDetails).map(([key, value]) => [key,Number(value)])
      );

    initial = Details.initialInvestment;

    annualData = calculateInvestmentResults(Details);
  }

  console.log(investmentDetails.initialInvestment,investmentDetails.annualInvestment,investmentDetails.expectedReturn,investmentDetails.duration);

  return (
    <main>
      <div id = "user-input" >
        <div className = "input-group">
          <Input name = "initialInvestment" value = {investmentDetails.initialInvestment} onValueChange = {handleInvestment}>Initial Investment</Input>
          <Input name = "annualInvestment" value = {investmentDetails.annualInvestment} onValueChange = {handleInvestment}>Annual Investment</Input>
        </div>
        <br></br>
        <div className = "input-group">
          <Input name = "expectedReturn" value = {investmentDetails.expectedReturn} onValueChange = {handleInvestment}>Expected Return</Input>
          <Input name = "duration" value = {investmentDetails.duration} onValueChange = {handleInvestment}>Duration</Input>
        </div>
      </div>
      {!isInputValid && <center><p>Please enter a duration greater than 0</p></center>}
      {isInputValid && <Result annualData = {annualData} initialInvestment = {initial}/>}
    </main>
  )
}

export default App
