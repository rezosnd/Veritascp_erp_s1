(async ()=>{
  const fetch = globalThis.fetch;
  if (!fetch) {
    console.error('global fetch is not available in this Node runtime');
    process.exit(1);
  }
  const base = 'http://localhost:8080';
  try {
    const loginRes = await fetch(base + '/api/v1/auth/login', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email: 'admin@schoolsystem.local', password: 'admin_dev_password' }),
    });
    const loginContentType = loginRes.headers.get('content-type') || '';
    let loginJson = null;
    if (loginContentType.includes('application/json')) {
      loginJson = await loginRes.json();
      console.log('LOGIN JSON:', JSON.stringify(loginJson, null, 2));
    } else {
      const loginText = await loginRes.text();
      console.log('LOGIN TEXT (non-json):', loginRes.status, loginText.substring(0, 1000));
    }

    const token = (loginJson && ((loginJson.data && (loginJson.data.accessToken || loginJson.data.token)) || loginJson.token)) || null;
    if (!token) {
      console.error('No token returned, aborting');
      process.exit(1);
    }

    const studentsRes = await fetch(base + '/api/v1/students?limit=1', {
      headers: { Authorization: 'Bearer ' + token },
    });
    const studentsJson = await studentsRes.json();
    console.log('STUDENTS:', JSON.stringify(studentsJson, null, 2));

    const student = (studentsJson && studentsJson.data && (studentsJson.data.data ? studentsJson.data.data[0] : studentsJson.data[0])) || null;
    if (!student) {
      console.error('No students found, aborting');
      process.exit(1);
    }

    const studentId = student.id || student.studentId;
    console.log('Selected student id:', studentId);

    const genRes = await fetch(base + '/api/v1/students/' + studentId + '/generate-password', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + token },
    });
    const genJson = await genRes.json();
    console.log('GENERATE:', JSON.stringify(genJson, null, 2));
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
})();