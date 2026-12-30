function Login() {
  return (
    <div className="container py-5">
      <h2>Login</h2>
      <input
        type="email"
        className="form-control mb-3"
        placeholder="Enter email"
      />
      <input
        type="password"
        className="form-control mb-3"
        placeholder="Enter password"
      />
      <button className="btn btn-dark">Login</button>
    </div>
  );
}

export default Login;
