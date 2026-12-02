function App() {

  const name = "React";
  const a=20,b=30;
  const c = a + b;
  return (
    <div>
      <h1>My {name} App</h1>
      <h2>Welcome to {name}!</h2>
      <p>Hello, {name}!</p>
      <p>The sum of {a} and {b} is {c}.</p>
    </div>
  )
}

export default App
