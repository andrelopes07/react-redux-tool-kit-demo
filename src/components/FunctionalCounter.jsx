import { useDispatch, useSelector } from "react-redux";

import classes from "./Counter.module.css";

const Counter = () => {
	const counter = useSelector((state) => state.counter);
	const showCounter = useSelector((state) => state.showCounter);

	const dispatch = useDispatch();

	const incrementHandler = () => {
		dispatch({ type: "increment" });
	};

	const increaseHandler = () => {
		dispatch({ type: "increase", amount: 10 });
	};

	const decrementHandler = () => {
		dispatch({ type: "decrement" });
	};

	const decreaseHandler = () => {
		dispatch({ type: "decrease", amount: 10 });
	};

	const toggleCounterHandler = () => {
		dispatch({ type: "toggle" });
	};

	return (
		<main className={classes.counter}>
			<h1>Redux Counter - Functional Component</h1>
			{showCounter && (
				<>
					<div className={classes.value}>{counter}</div>
					<div>
						<button type="button" onClick={incrementHandler}>
							Increment
						</button>
						<button type="button" onClick={increaseHandler}>
							Increase by 10
						</button>
						<button type="button" onClick={decrementHandler}>
							Decrement
						</button>
						<button type="button" onClick={decreaseHandler}>
							Decrease by 10
						</button>
					</div>
				</>
			)}
			<button type="button" onClick={toggleCounterHandler}>
				Toggle Counter
			</button>
		</main>
	);
};

export default Counter;
