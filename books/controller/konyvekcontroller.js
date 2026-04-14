const konyvekModel = require("../model/konyvekmodel")

const konyvekController = {

    async Getall(req,res){
        try{
            const adat = await konyvekModel.getall()
            return res.json(adat)
        }
        catch(err){
            return res.status(500).json({error: "Szerver hiba!"})    
        }
    }, 

    async getById(req,res){
        try{
            const id = req.params.id
            const adat = await konyvekModel.getById(id);

            if(adat){
                return res.status(200).json(adat)
            }
            else{
                return res.status(404).json("Nem létező id!")
            }
        }
        catch(err){
            return res.status(500).json("Szerver hiba!")    
        }
    },

    async create(req,res){
        try{
            const title = req.body.title
            const author = req.body.author
            const publishedyear = req.body.publishedyear
            if(!title || !author || !publishedyear){
                res.status(400).json({error: "Minden mező kitöltése kötelező"})
            }
            else{
                const data = await konyvekModel.create(title,author,publishedyear)
                res.status(201).json({msg: "Sikeres létrehozás!"})
            }
        }
        catch(err){
            return res.status(500).json("Szerver hiba!")    
        }
    },

    async update(req,res){
        try{
            const title = req.body.title
            const author = req.body.author
            const publishedyear = req.body.publishedyear
            const id = req.params.id

            const changed = await konyvekModel.update(title,author,publishedyear,id)
            if(changed) res.status(200).json({msg: "Sikeres frissítés"})
            else{
                res.status(404).json({msg:"Nem létező id"})
            }
            
        }
        catch(err){
            return res.status(500).json("Szerver hiba!")    
        }
    },

    async delete(req,res){
        try{
            const id = req.params.id

            const data = await konyvekModel.getById(id)

            if(!data){
                res.status(404).json({msg:"Nem létező id"})
            }
            else{
                const torolt = await konyvekModel.delete(id)
                if(torolt) return res.status(204).json({msg: "Sikeres törlés"})
                else return res.status(404).json({msg: "Sikertelen törlés"})
            }
        }
        catch(err){
            return res.status(500).json("Szerver hiba!")    
        }
    }
}


module.exports = konyvekController