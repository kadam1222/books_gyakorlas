const pool = require('../config/db')

const konyvekModel = {}

konyvekModel.getall = async () =>{
    try{
        const [rows] = await pool.query("Select * from books");
        return rows
    }
    catch(err){
        console.error(err)
        throw err
    }
}

konyvekModel.getById = async (id) =>{
    try{
        const [row] = await pool.query("Select * from books where id = ?", [id])
        return row[0]
    }
    catch(err){
        console.error(err)
        throw err
    }
}

konyvekModel.create = async (title,author,publishedyear) =>{
    try{
        const [rows] = await pool.query("Insert into books(title,author,published_year) values (?,?,?)", [title,author,publishedyear])
        return rows.affectedRows > 0 
    }
    catch(err){
        console.error(err)
        throw err
    }
}

konyvekModel.update = async (title,author,published_year, id ) =>{
    try{
        const [rows] = await pool.query("update books set title = ?, author = ?, published_year = ? where id = ?", [title,author,published_year, id])
        return rows.affectedRows > 0 
    }
    catch(err){
        console.error(err)
        throw err
    }
}


konyvekModel.delete = async (id) =>{
    try{
        const [row] = await pool.query("delete from books where id = ?", [id]);
        return row.affectedRows > 0
    }
    catch(err){
        console.error(err)
        throw err
    }
}

module.exports = konyvekModel