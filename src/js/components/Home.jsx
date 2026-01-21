import React, { useState, useEffect } from "react";

const API_URL = "https://playground.4geeks.com/todo";
const USERNAME = "alesanchezr";

const Home = () => {
	const [todos, setTodos] = useState([]);
	const [inputValue, setInputValue] = useState("");
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		initializeUser();
	}, []);

	const initializeUser = async () => {
		try {
			const response = await fetch(`${API_URL}/users/${USERNAME}`);

			if (response.status === 404) {
				await createUser();
			} else if (response.ok) {
				const data = await response.json();
				setTodos(data.todos || []);
			} else {
				throw new Error("Error cargando tareas");
			}
		} catch (err) {
			setError(err.message);
		} finally {
			setLoading(false);
		}
	};

	const createUser = async () => {
		try {
			const response = await fetch(`${API_URL}/users/${USERNAME}`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				}
			});

			if (response.ok) {
				const data = await response.json();
				setTodos(data.todos || []);
			}
		} catch (err) {
			setError(err.message);
		}
	};

	const loadTodos = async () => {
		try {
			const response = await fetch(`${API_URL}/users/${USERNAME}`);
			if (response.ok) {
				const data = await response.json();
				setTodos(data.todos || []);
			}
		} catch (err) {
			setError(err.message);
		}
	};

	const addTodo = async (e) => {
		e.preventDefault();

		if (inputValue.trim() === "") return;

		try {
			const response = await fetch(`${API_URL}/todos/${USERNAME}`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify({
					label: inputValue,
					is_done: false
				})
			});

			if (response.ok) {
				setInputValue("");
				await loadTodos();
			}
		} catch (err) {
			setError(err.message);
		}
	};

	const deleteTodo = async (id) => {
		try {
			const response = await fetch(`${API_URL}/todos/${id}`, {
				method: "DELETE"
			});

			if (response.ok) {
				await loadTodos();
			}
		} catch (err) {
			setError(err.message);
		}
	};

	const deleteAllTodos = async () => {
		try {
			const response = await fetch(`${API_URL}/users/${USERNAME}`, {
				method: "DELETE"
			});

			if (response.ok) {
				await createUser();
			}
		} catch (err) {
			setError(err.message);
		}
	};

	if (loading) {
		return (
			<div className="container mt-5">
				<div className="text-center">
					<div className="spinner-border" role="status">
						<span className="visually-hidden">Loading...</span>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="container mt-5">
			<div className="row justify-content-center">
				<div className="col-md-8 col-lg-6">
					<h1 className="text-center mb-4 text-muted">Lista TODO</h1>

					{error && (
						<div className="alert alert-danger" role="alert">
							{error}
						</div>
					)}

					<div className="card shadow">
						<div className="card-body p-0">
							<form onSubmit={addTodo} className="p-3 border-bottom">
								<div className="input-group">
									<input
										type="text"
										className="form-control"
										placeholder="Agregar una nueva tarea..."
										value={inputValue}
										onChange={(e) => setInputValue(e.target.value)}
									/>
									<button
										className="btn btn-success"
										type="submit"
									>
										Agregar
									</button>
								</div>
							</form>

							{todos.length === 0 ? (
								<div className="p-4 text-center text-muted">
									No hay tareas. Agregue una nueva tarea para comenzar!
								</div>
							) : (
								<ul className="list-group list-group-flush">
									{todos.map((todo) => (
										<li
											key={todo.id}
											className="list-group-item d-flex justify-content-between align-items-center"
										>
											<span>{todo.label}</span>
											<button
												className="btn btn-danger btn-sm"
												onClick={() => deleteTodo(todo.id)}
											>
												Delete
											</button>
										</li>
									))}
								</ul>
							)}

							<div className="p-3 border-top bg-light">
								<div className="d-flex justify-content-between align-items-center">
									<small className="text-muted">
										{todos.length} {todos.length === 1 ? "tarea" : "tareas"}
									</small>
									{todos.length > 0 && (
										<button
											className="btn btn-outline-danger btn-sm"
											onClick={deleteAllTodos}
										>
											Clear All
										</button>
									)}
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Home;