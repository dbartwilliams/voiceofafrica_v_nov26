import React from "react";
import { Link } from "react-router-dom";

const Unauthorized = () => {
	return (
		<div style={{ padding: "3rem", textAlign: "center", marginTop: "6rem"}}>
			<h1 class="mt-4 text-5xl font-semibold tracking-tight text-balance text-gray-200 sm:text-5xl py-4">
				Ivalid URL or Access denied
			</h1>
			
			<p class="mt-4 text-5xl font-semibold tracking-tight text-balance text-gray-200 sm:text-3xl py-4">
				You must be logged in to post a blog.
			</p>

			<div style={{ marginTop: "1.5rem" }}>
				<Link to="/login">Login</Link>{" "}
				|{" "}
				<Link to="/signup">Create an account</Link>
			</div>
		</div>
	);
};

export default Unauthorized;
