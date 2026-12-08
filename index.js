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
    res.type('text');
    res.status(200).send("Olá Mundo")
    
})

app.get("/health", (req, res) => {
    res.status(200).json({status: "ok"});
})

app.get("/hora", (req, res) =>{
    const dataAtual = new Date().toISOString();
    res.status(200).json({hora: dataAtual})
})

app.post("/echo", (req, res) => {
    res.status(201).json(req.body)  
})

//Parte B
app.get("/saudacao/:nome", (req, res) => {
    const { nome } = req.params
    console.log(nome)
    res.json({messagem: `Olá, ${nome}`})
})
app.get("/soma", (req, res) => { 
    const a = Number(req.query.a) // Pega os valores dos parametros esperados a e b
    const b = Number(req.query.b)
    
    if(Number.isNaN(a) || Number.isNaN(b)){ // Verifico se é um Not a Number pois ira sempre retornar NaN caso as variaveis não existam ou sejam  strings
       return res.status(400).json({
        messagem: "Dados Invalídos!"
       })
    }
     return res.json({ // Retorna o resultado se estiver tudo ok
            resultado:  `${a + b}`
        })
})
const livros = [{nome: "Diário de um Banana 1", id: 1}, {nome: "Vidas Secas", id: 2}, { nome: "Harry Porter", id: 3}]
app.get("/livros/:id", (req, res) => {
    const  id  = Number(req.params.id) // Acesso o parametro já convertendo de string para Number
    let verify = false // Vericador de Livro encontrado ou não
    for(let c = 0; c < livros.length; c++){ // Como é um array simples percorro minha lista e verifico se existe o id do livro informado
        if(livros[c].id == id){
            return res.status(200).json(livros[c])
            verify = true // Retorna True se achar um livro
        }
    }
    if(!verify){ // Casp verify seja false retorna um erro e uma mensagem
       return res.status(404).json({
            messagem: "Livro não encontrado"
        })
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