import {formatter} from '../util/investment.js'

export default function Result({annualData, initialInvestment}){

    let content;
    let TotalInterest = 0;

    if(annualData){
        console.log(annualData[0].year);
        content = <tbody>
            {annualData.map((data, index) =>{
                const investedCapital = initialInvestment + data.annualInvestment * data.year;
                TotalInterest += data.interest;
                return (
                <tr key = {index}>
                    <td>{data.year}</td>
                    <td>{formatter.format(data.valueEndOfYear)}</td>
                    <td>{formatter.format(data.interest)}</td>
                    <td>{formatter.format(TotalInterest)}</td>
                    <td>{formatter.format(investedCapital)}</td>
                </tr>
            );
            })} 
        </tbody>
    }

    return(
       <table id = "result">
        <thead>
            <tr>
                <th>Year</th>
                <th>Investment Value</th>
                <th>Interest(Year)</th>
                <th>Total Interest</th>
                <th>Invested Capital</th>
            </tr>
        </thead>
        {content}
       </table>
    )
}