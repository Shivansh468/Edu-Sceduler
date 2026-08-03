async function testTimetable() {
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

    console.log('Testing Timetable Generation (Valid Requests)...');
    
    // We send requests that easily fit into 5 days * 7 slots = 35 total slots.
    const validRequests = [
      { subjectId: 'sub1', facultyId: 'f1', classGroupId: 'c1', classroomId: 'r1', type: 'lecture' },
      { subjectId: 'sub2', facultyId: 'f1', classGroupId: 'c2', classroomId: 'r2', type: 'lab' }, // Lab takes 2 slots
    ];

    const validRes = await fetch('http://localhost:5001/api/timetable/generate', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ requests: validRequests })
    });
    const validData = await validRes.json();
    console.log('Valid generation response status:', validRes.status);
    console.log('Schedule generated items:', validData.schedule ? validData.schedule.length : 0);

    console.log('Testing Timetable Generation (Conflict/Impossible)...');
    // We send 40 requests for the same classroom (only 35 slots available in a week) to force a conflict.
    const impossibleRequests = Array.from({ length: 40 }).map((_, i) => ({
      subjectId: 'sub1', facultyId: `f${i}`, classGroupId: `c${i}`, classroomId: 'r1', type: 'lecture'
    }));

    const impossibleRes = await fetch('http://localhost:5001/api/timetable/generate', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ requests: impossibleRequests })
    });
    console.log('Conflict generation response status:', impossibleRes.status);
    const impossibleData = await impossibleRes.json();
    console.log('Conflict logic working? ', impossibleRes.status === 409 ? 'YES' : 'NO');
    if (impossibleData.conflicts) {
      console.log(`Detected ${impossibleData.conflicts.length} conflicting/rejected requests.`);
    }

  } catch (error) {
    console.error('Error:', error);
  }
}

testTimetable();
