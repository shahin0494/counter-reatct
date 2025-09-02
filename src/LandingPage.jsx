import React, { useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount, reset } from './redux/counterSlice'


function LandingPage() {
    // to select state from redux storage
    const {count} = useSelector(state=>state.counterReducer)
    const dispatch = useDispatch()
    const inputRef = useRef()

    const handleAmount = ()=>{
        if(inputRef.current.value){
            dispatch(incrementByAmount(+inputRef.current.value))
        }
        else{
            alert ("Value adikk sugurthe")
        }
    }

    return (
        <>
            <div className="d-flex justify-content-center align-items-center vh-100 bg-danger">
                <div className="text-center border rounded p-5 bg-light text-dark" style={{ width: "500px" }}>
                    <h2 className="mb-4">Counter App</h2>

                    {/* Counter Display */}
                    <h1 className="display-2 fw-bold">{count}</h1>

                    {/* Buttons */}
                    <div className="d-grid gap-2 my-4">
                        <button onClick={()=>dispatch(increment())} className="btn btn-success">INCREMENT</button>
                        <button onClick={()=>dispatch(reset())} className="btn btn-secondary">RESET</button>
                        <button onClick={()=>dispatch(decrement())} className="btn btn-danger">DECREMENT</button>
                    </div>

                    {/* Input + Increment by Amount */}
                    <div className="input-group mt-3">
                        <input
                            ref={inputRef}
                            type="number"
                            className="form-control"
                            placeholder="Enter amount"
                        />
                        <button onClick={handleAmount} className="btn btn-primary">INCREMENT BY AMOUNT</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default LandingPage