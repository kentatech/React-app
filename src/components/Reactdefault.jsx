import logo from "../logo.svg";
function Reactdefault() {
    const mly = " React is awesome!";
    return (
        <>
            <header className="App-header">
                <img src={logo} className="App-logo" alt="logo" />
                <p>
                    Edit <code>src/App.js</code> and save to reload.
                </p>
                <a className="App-link" href="https://reactjs.org" target="_blank" rel="noopener noreferrer">
                    Mambo ! Tujenge React app!{mly}
                </a>
            </header>
        </>
    );
}
export default Reactdefault;
