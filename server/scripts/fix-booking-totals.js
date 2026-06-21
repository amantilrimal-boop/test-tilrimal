import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

async function main(){
  const pool = mysql.createPool({
    host: process.env.MYSQL_HOST || '127.0.0.1',
    user: process.env.MYSQL_USER || 'root',
    password: process.env.MYSQL_PASSWORD || '',
    database: process.env.MYSQL_DATABASE || 'new-tilrimal',
  });

  const [rows] = await pool.query('SELECT * FROM bookings WHERE (total_amount IS NULL OR total_amount = 0)');
  for(const b of rows){
    if(!b.offer_id) continue;
    const [offerRows] = await pool.query('SELECT price FROM offers WHERE id = ? LIMIT 1', [b.offer_id]);
    if(offerRows && offerRows.length){
      const price = Number(offerRows[0].price || 0) * (b.guests || 1);
      await pool.query('UPDATE bookings SET total_amount = ? WHERE id = ?', [price, b.id]);
      console.log('Updated booking', b.id, 'to', price);
    }
  }
  process.exit(0);
}

main().catch(e=>{console.error(e); process.exit(1);});
