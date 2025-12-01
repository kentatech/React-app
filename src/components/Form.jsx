import React, { useState } from 'react';
function Form() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');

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
    </>
    );
}

export default Form;