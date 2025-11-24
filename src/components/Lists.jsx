function Lists() {
    const fruits = ['Apple', 'Banana', 'Cherry', 'Date'];
    return(
        <>
        <ul>
            {fruits.map((fruit) => <li>{fruit}</li>)}
        </ul>
        </>
    )
}

export default Lists;