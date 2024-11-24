import mysql from 'mysql2/promise';
export async function GET(){
const connection = await mysql.createConnection({
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USER,
  database: process.env.DATABASE_LOCATION,
});
	const [results, fields] = await connection.query(
	`select * from ranking`
	);
	return Response.json({ message: results });
}