import { useSelector } from "react-redux";

import Auth from "./components/Auth";
import ClassCounter from "./components/ClassCounter";
import FunctionalCounter from "./components/FunctionalCounter";
import Header from "./components/Header";
import UserProfile from "./components/UserProfile";

function App() {
	const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

	return (
		<>
			<Header />

			{!isAuthenticated 
				? <Auth/>
			  : <UserProfile />
			}
			
			<ClassCounter />
			<FunctionalCounter />
		</>
	);
}

export default App;
