
import React from 'react';

const Contact = () => {

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = {
            name: e.target.name.value,
            email: e.target.email.value,
            phone: e.target.phone.value,
            address: e.target.address.value
        };

        try {
            const response = await fetch(
                'http://localhost:3000/api/users/register',
                
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (response.ok) {
                alert('User Registered Successfully!');
                e.target.reset();
            } else {
                alert(data.message || 'Registration Failed');
            }

        } catch (error) {
            alert('Server Error');
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input name="name" type="text" placeholder="Name" required />

                <input name="email" type="email" placeholder="Email" required />

                <input name="phone" type="tel" placeholder="Phone Number" required />

                <input name="address" type="text" placeholder="Address" required />

                <button type="submit">Register</button>
            </form>
        </div>
    );
};

export default Contact;
