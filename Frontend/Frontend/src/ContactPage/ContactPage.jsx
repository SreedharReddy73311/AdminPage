import React, { useState } from 'react';
import './ContactPage.css';

const ContactPage = () => {
  const [msg, setMsg] = useState({ name: '', email: '', message: '' });

  const send = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(msg)
    });
    if (res.ok) alert("Message Sent!");
  };

  return (
    <div className="page-container">
      <div className="form-card">
        <h1>Contact Us</h1>
        <form onSubmit={send}>
          <input className="input-field" placeholder="Name" onChange={e => setMsg({...msg, name: e.target.value})} />
          <input className="input-field" placeholder="Email" onChange={e => setMsg({...msg, email: e.target.value})} />
          <textarea className="input-field" placeholder="Message" rows="5" onChange={e => setMsg({...msg, message: e.target.value})} />
          <button className="submit-btn">Send Inquiry</button>
        </form>
      </div>
    </div>
  );
};
export default ContactPage;