import { PureComponent } from "react";
import { connect } from "react-redux";

import { counterActions } from "../store/counter";

import classes from "./Counter.module.css";

class Counter extends PureComponent {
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

const CounterContainer = connect(
	(state) => ({
		counter: state.counter.counter,
		showCounter: state.counter.showCounter,
	}),
	(dispatch) => ({
		increment: () => dispatch(counterActions.increment()),
		increase: () => dispatch(counterActions.increase(10)),
		decrement: () => dispatch(counterActions.decrement()),
		decrease: () => dispatch(counterActions.decrease(10)),
		toggle: () => dispatch(counterActions.toggleCounter()),
	}),
)(Counter);

export default CounterContainer;
