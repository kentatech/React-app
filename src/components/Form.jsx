import React, { useState } from 'react';
function Form() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [isAdult,setIsAdult]=useState(false);

    return (
    <>
    <div>Form Component</div>;
    <form className="form">
        <label htmlFor="">Username</label>
        <input type="text" id="username" name="username" value={name} onChange={(e) => setName(e.target.value)} />
        <h3>{name}</h3>
        <br />
        <label htmlFor="">Email</label>
        <input type="email" id="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <h3>{email}</h3>
        <br />
        <label htmlFor="">Phone-Number</label>
        <input type="number" id="phonenumber" name="phonenumber" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} />
        <h3>{phoneNumber}</h3>
        <br />
        <button type="submit">Submit</button>
    </form>
    <label>
        <input type="checkbox" checked={isAdult} onChange={(e)=>setIsAdult(e.target.checked)} />
        I am above 18 years old - Conditional rendering at its best!
    </label>
    <h3>{isAdult ? "You are eligible to vote":"You are not eligible to vote"}</h3>

    </>
    );
}

export default Form;