// seed.mjs
import dotenv from 'dotenv';
import pool from './src/lib/db.js';

dotenv.config();

async function seedDatabase() {
  const studentsToInsert = [
    { id: '1', username: 'alice01', name: 'Alice', surname: 'Smith', email: 'alice@example.com', phone: '1234567890', address: '123 Main St', img: '', bloodType: 'A+', sex: 'FEMALE', parentId: 'p1', classId: 101, graded: 90, birthday: '2005-01-15' },
    { id: '2', username: 'bob02', name: 'Bob', surname: 'Johnson', email: 'bob@example.com', phone: '0987654321', address: '456 Oak Ave', img: '', bloodType: 'B-', sex: 'MALE', parentId: 'p2', classId: 102, graded: 85, birthday: '2005-03-22' },
  ];

  const client = await pool.connect();
  try {
    for (const s of studentsToInsert) {
      await client.query(
        `INSERT INTO public."Student" 
         (id, username, name, surname, email, phone, address, img, bloodType, sex, "createdAt", parentId, "classId", graded, birthday) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, NOW(), $11, $12, $13, $14)
         ON CONFLICT (id) DO NOTHING`,
        [s.id, s.username, s.name, s.surname, s.email, s.phone, s.address, s.img, s.bloodType, s.sex, s.parentId, s.classId, s.graded, s.birthday]
      );
    }
    console.log('✅ Seeding complete!');
  } catch (err) {
    console.error(err);
  } finally {
    client.release();
    await pool.end();
  }
}

seedDatabase();