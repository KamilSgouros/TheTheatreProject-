const mariadb = require('mariadb');

const pool = mariadb.createPool({
  host: 'localhost',
  user: 'root',
  password: '', // your password
  database: 'theatre-app'
});

module.exports = pool;