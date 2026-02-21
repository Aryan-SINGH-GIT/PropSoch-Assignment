const db = require('./config/database');
const { User } = require('./models/index.model');


const numUsersToCreate = 5; 

async function generateUsers() {
    try {
        console.log(`Connecting to database to generate ${numUsersToCreate} users...`);
      
        await db.authenticate();
        console.log('Database connected.');

 
        for (let i = 1; i <= numUsersToCreate; i++) {
            const timestamp = Date.now();
            const email = `testuser${timestamp}_${i}@example.com`;
            const name = `Test User ${i}`;
            const currency = ['Rupees', 'USD', 'EUR', 'GBP'][Math.floor(Math.random() * 4)];

            await User.create({
                email: email,
                name: name,
                currency: currency
            });
            console.log(`Created user: ${name} (${email}) - Currency: ${currency}`);
        }

        console.log('User generation complete.');
    } catch (error) {
        console.error('Error generating users:', error);
    } finally {
        await db.close();
        process.exit();
    }
}

generateUsers();
