function Button() {
    // function
    const greet = (word) => {
      console.log("Button clicked!", word);
    }
  return (
    <>
    <button onClick={() => greet()}>   Test 1</button>
    <button onClick={() => greet("Hello Dev Joseph")}>Click Me</button>
    </>
  );
}
export default Button;