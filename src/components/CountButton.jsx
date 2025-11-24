function CountButton() {
    let num = -1;
    const great = () => {
        num++ ;
        console.log(num);
    };

  return (
    <>
    <div>
      <button onClick={great}>Click</button>
    </div>
    </>
  );
}


export default CountButton;