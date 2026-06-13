import { useDispatch, useSelector } from "react-redux";

import { counterActions } from "../store/counter";

import classes from "./Counter.module.css";

const Counter = () => {
	const counter = useSelector((state) => state.counter.counter);
	const showCounter = useSelector((state) => state.counter.showCounter);

	const dispatch = useDispatch();

	const incrementHandler = () => {
		dispatch(counterActions.increment());
	};

	const increaseHandler = () => {
		dispatch(counterActions.increase(10));
	};

	const decrementHandler = () => {
		dispatch(counterActions.decrement());
	};

	const decreaseHandler = () => {
		dispatch(counterActions.decrease(10));
	};

	const toggleCounterHandler = () => {
		dispatch(counterActions.toggleCounter());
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
