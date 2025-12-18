const axios = require('axios');

// Uji POST /user menggunakan express-validator
const testExpressValidator = async () => {
  try {
    const response = await axios.post('http://localhost:3000/user', {
      username: 'syahrizal',
      email: 'invalidemail.com', // Email tidak valid
    });
    console.log(
      'Response from /user (express-validator):',
      response.data
    );
  } catch (error) {
    console.log(
      'Error from /user (express-validator):',
      error.response.data
    );
  }
};

// Uji POST /user-joi menggunakan Joi
const testJoiValidator = async () => {
  try {
    const response = await axios.post('http://localhost:3000/user-joi', {
      username: 'john',
      email: 'invalidemail.com', // Email tidak valid
    });
    console.log(
      'Response from /user-joi (Joi):',
      response.data
    );
  } catch (error) {
    console.log(
      'Error from /user-joi (Joi):',
      error.response.data
    );
  }
};

// Menjalankan uji coba
const runTests = async () => {
  console.log('Testing /user route with express-validator...');
  await testExpressValidator();

  console.log('Testing /user-joi route with Joi...');
  await testJoiValidator();
};

runTests();
