const { initDB, executeQuery, getOne } = require('./config/database');

async function testRegistration() {
    try {
        console.log('Testing database connection...');
        await initDB();
        console.log('Database initialized successfully');
        
        const testData = {
            first_name: 'Test',
            last_name: 'User',
            email: 'test4@example.com',
            phone: '+919876543213',
            address: '123 Test Street, Test City',
            date_of_birth: '1990-01-01',
            gender: 'Male',
            occupation: 'Engineer',
            annual_income: 500000,
            id_proof_type: 'Aadhaar',
            id_proof_number: '123456789015'
        };
        
        console.log('Checking for existing member...');
        const existingMember = await getOne(
            'SELECT member_id FROM members WHERE email = ? OR phone = ?',
            [testData.email, testData.phone]
        );
        
        if (existingMember) {
            console.log('Member already exists');
            return;
        }
        
        console.log('Checking for existing request...');
        const existingRequest = await getOne(
            'SELECT request_id FROM member_requests WHERE email = ? AND status = "Pending"',
            [testData.email]
        );
        
        if (existingRequest) {
            console.log('Request already pending');
            return;
        }
        
        console.log('Inserting registration request...');
        const result = await executeQuery(
            `INSERT INTO member_requests 
             (first_name, last_name, email, phone, address, date_of_birth, gender, 
              occupation, annual_income, id_proof_type, id_proof_number, status, request_date)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending', datetime('now'))`,
            [testData.first_name, testData.last_name, testData.email, testData.phone, 
             testData.address, testData.date_of_birth, testData.gender,
             testData.occupation, testData.annual_income, testData.id_proof_type, testData.id_proof_number]
        );
        
        console.log('Registration successful:', result);
        
    } catch (error) {
        console.error('Test failed:', error);
    }
}

testRegistration();
