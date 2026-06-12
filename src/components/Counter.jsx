// --- FUNCTIONAL COMPONENT --- //

import { PureComponent } from "react";
import { connect, useDispatch, useSelector } from "react-redux";

import classes from "./Counter.module.css";

export const Counter = () => {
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

// --- CLASS COMPONENT --- //

class ClassCounter extends PureComponent {
	incrementHandler() {
		this.props.increment();
	}

	increaseHandler() {
		this.props.increase();
	}

	decrementHandler() {
		this.props.decrement();
	}

	decreaseHandler() {
		this.props.decrease();
	}

	toggleCounterHandler() {
		this.props.toggle();
	}

	render() {
		return (
			<main className={classes.counter}>
				<h1>Redux Counter - Class Component</h1>
				{this.props.showCounter && (
					<>
						<div className={classes.value}>{this.props.counter}</div>
						<div>
							<button type="button" onClick={this.incrementHandler.bind(this)}>
								Increment
							</button>
							<button type="button" onClick={this.increaseHandler.bind(this)}>
								Increase by 10
							</button>
							<button type="button" onClick={this.decrementHandler.bind(this)}>
								Decrement
							</button>
							<button type="button" onClick={this.decreaseHandler.bind(this)}>
								Decrease by 10
							</button>
						</div>
					</>
				)}
				<button type="button" onClick={this.toggleCounterHandler.bind(this)}>
					Toggle Counter
				</button>
			</main>
		);
	}
}

export const CounterContainer = connect(
	(state) => ({
		counter: state.counter,
		showCounter: state.showCounter,
	}),
	(dispatch) => ({
		increment: () => dispatch({ type: "increment" }),
		increase: () => dispatch({ type: "increase", amount: 10 }),
		decrement: () => dispatch({ type: "decrement" }),
		decrease: () => dispatch({ type: "decrease", amount: 10 }),
		toggle: () => dispatch({ type: "toggle" }),
	}),
)(ClassCounter);
