function App() {

  // const name = "React";
  // const a=20,b=30;
  // const c = a + b;

  const text = '{"name": "Amit", "age": 10, "isAwesome": true}';
  const data = JSON.parse(text);
  return (
    // <div>
    //   {/* <h1>My {name} App</h1>
    //   <h2>Welcome to {name}!</h2>
    //   <p>Hello, {name}!</p>
    //   <p>The sum of {a} and {b} is {c}.</p> */
    //   }
    // </div>
<div style={{backgroundColor: '#98db9a',color: 'black', padding: '10px'}}>Hello, {data.name}!  
<h1>student profile</h1>
<p>Name: {data.name}</p>
<p>Age: {data.age}</p>
<p>Is Awesome: {data.isAwesome.toString()}</p>  
</div>
  );
}

export default App
