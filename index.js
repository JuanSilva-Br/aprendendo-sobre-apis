import express from "express";

const app = express();

//necessario para ler req.body
app.use(express.json())

//Tratamentos de erros invalido JSON
app.use((err, req, res, next) => {
    if(err instanceof SyntaxError){ // Verifica se há um erro no corpo do JSON
        return res.status(400).json({
            messagem: "JSON invalído"
        })
    }
    return next(err) // Se estiver tudo ok prossiga com o NEXT
})

app.get("/", (req, res) => {
    res.status(200).send("Olá Mundo");
})

app.get("/health", (req, res) => {
    res.status(200).json({status: "ok"});
})

app.get("/hora", (req, res) =>{
    const dataAtual = new Date().toISOString();
    res.status(200).json({hora: dataAtual})
})

app.post("/echo", (req, res) => {
    try{
        res.status(201).json(req.body)
    } catch(err){
        res.status(400).json({messagem: "JSON invalído"})
    }
    
})


 //Midleware comum 404
app.use((req, res, next) => {
  return res.status(404).json("Not Found")
  
})

app.use((err, req, res, next) => {
    console.error(err)
    res.status(err.status || 500).json({
        error: "Erro interno no servidor"
    })
})

app.listen(3000, () => {
    console.log("http://localhost:3000/");
})