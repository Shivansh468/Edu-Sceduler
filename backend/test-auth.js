async function testAuth() {
  try {
    console.log('Registering Admin user...');
    const regRes = await fetch('http://localhost:5001/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Admin Test',
        email: 'admin@school.edu',
        password: 'password123',
        role: 'Admin',
        initials: 'AT',
        organization: 'Greenwood College'
      })
    });
    console.log('Register response:', regRes.status, await regRes.text());

    console.log('Logging in...');
    const loginRes = await fetch('http://localhost:5001/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'admin@school.edu',
        password: 'password123',
        role: 'Admin'
      })
    });
    console.log('Login response:', loginRes.status);
    const data = await loginRes.json();
    console.log('Login successful! JWT Token:');
    console.log(data.token);
  } catch (error) {
    console.error('Error:', error);
  }
}

testAuth();
