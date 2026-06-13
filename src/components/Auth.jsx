import { useState } from "react";
import { useDispatch } from "react-redux";

import { authActions } from "../store/auth";
import classes from "./Auth.module.css";

const Auth = () => {
	const dispatch = useDispatch();

	const [email, setEmail] = useState();
	const [password, setPassword] = useState();
	const [error, setError] = useState();

	const handleLogin = (e) => {
		e.preventDefault();

		if (!email || !password) {
			setError("Please provide a valid email and password");
			return;
		}

		dispatch(authActions.login());
	};

	return (
		<main className={classes.auth}>
			<section>
				<form onSubmit={handleLogin}>
					<div className={classes.control}>
						<label htmlFor="email">Email</label>
						<input
							type="email"
							id="email"
							onChange={(value) => setEmail(value)}
							defaultValue={email}
						/>
					</div>
					<div className={classes.control}>
						<label htmlFor="password">Password</label>
						<input
							type="password"
							id="password"
							onChange={(value) => setPassword(value)}
							defaultValue={password}
						/>
					</div>
					<button type="submit">Login</button>
				</form>
				{error && <p>{error}</p>}
			</section>
		</main>
	);
};

export default Auth;
