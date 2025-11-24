function Hello(props) {
    let name = "Joseph"
    return (
        
        <>
        <div>
            <h1>Hello, {name} React!</h1>
            <h2>I am {props.title} years old </h2>
            <p>Welcome to learning React.js application development.</p>
        </div>
        </>
    );
}
export default Hello;