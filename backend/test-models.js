async function testModels() {
  try {
    console.log('Logging in to get Admin token...');
    const loginRes = await fetch('http://localhost:5001/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'admin@school.edu',
        password: 'password123',
        role: 'Admin'
      })
    });
    const { token } = await loginRes.json();
    if (!token) throw new Error('No token received');

    console.log('Creating Faculty...');
    const facRes = await fetch('http://localhost:5001/api/faculty', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        name: 'Dr. Jane Smith',
        email: 'jane.smith@school.edu',
        department: 'Computer Science',
        maxLoad: 20,
        weeklyLoad: 10,
        availability: 0.9,
        initials: 'JS'
      })
    });
    console.log('Faculty Create Response:', facRes.status);

    console.log('Creating Classroom...');
    const classRes = await fetch('http://localhost:5001/api/classrooms', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        name: 'Room 101',
        capacity: 40,
        type: 'lecture',
        building: 'Science Building',
        utilization: 0.5
      })
    });
    console.log('Classroom Create Response:', classRes.status);

    console.log('Fetching Faculty...');
    const getFac = await fetch('http://localhost:5001/api/faculty');
    const facs = await getFac.json();
    console.log(`Got ${facs.length} faculty members.`);

    console.log('Fetching Classrooms...');
    const getCls = await fetch('http://localhost:5001/api/classrooms');
    const clss = await getCls.json();
    console.log(`Got ${clss.length} classrooms.`);

  } catch (error) {
    console.error('Error:', error);
  }
}

testModels();
