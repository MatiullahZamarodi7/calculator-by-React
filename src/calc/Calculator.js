import { useState } from 'react';
import './Calculator.css';
function Calculator() {
    let [result, setResult] = useState('');
    let [dote, setDote] = useState(false);


    let inputeValue = (text) => {
        if (text === '÷') return '/';
        if (text === '×') return '*';
        return text;
    }
    const clickhandlere = (e) => {
        let inputs = inputeValue(e.target.innerText);
        if (inputs == '.') {
            if (dote == true) return
            else setDote(true);
        }

        if (inputs == '+' || inputs == '*' || inputs == '/' || inputs == "-") {
            setDote(false);
        }
        setResult(result + inputs);
    }

    const Allclear = () => {
        setResult('')
        setDote(false);
    }
    const oneClear = () => {
        if (result.endsWith('.'))
            setDote(false);
        setResult(result.slice(0, -1));

    }
    const equals = () => {
        setResult(eval(result));
        setDote(false);
    }

    return (
        <div className="container">
            <div className="screen">{result}</div>
            <div className="buttons">
                <button onClick={Allclear} className='color twoCol'>Clear</button>
                <button onClick={oneClear} className='color'>C</button>
                <button onClick={clickhandlere} className='color'>÷</button>
                <button onClick={clickhandlere}>7</button>
                <button onClick={clickhandlere}>8</button>
                <button onClick={clickhandlere}>9</button>
                <button onClick={clickhandlere} className='color'>×</button>
                <button onClick={clickhandlere}>4</button>
                <button onClick={clickhandlere}>5</button>
                <button onClick={clickhandlere}>6</button>
                <button onClick={clickhandlere} className='color'>-</button>
                <button onClick={clickhandlere}>1</button>
                <button onClick={clickhandlere}>2</button>
                <button onClick={clickhandlere}>3</button>
                <button onClick={clickhandlere} className='color'>+</button>
                <button onClick={clickhandlere}>0</button>
                <button onClick={clickhandlere}>.</button>
                <button onClick={equals} className='color twoCol'>=</button>
            </div>
        </div>
    )
}
export default Calculator