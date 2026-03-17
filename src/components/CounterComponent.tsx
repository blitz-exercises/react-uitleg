import {useState} from "react";

function CounterComponent() {

    const[counter , setCounter] = useState(0);

    function incrementCounter() {
        setCounter(counter + 1);
        console.log("Counter incremented:", counter);
    }

    return (
        <div>
            <h1>Counter Component</h1>
            <p>Counter: {counter}</p>
            <button onClick={incrementCounter}>Increment</button>
        </div>
    );
}

export default CounterComponent;