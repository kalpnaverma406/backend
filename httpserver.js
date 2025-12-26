const http =require('http');
const port =process.env.PORT ||3000;
const server= http.createServer((req,res)=>{
    console.log(req.url)
    res.statuscode=200;
    res.setHeader('content-type','text/html')
    res.end('<hi> kalpna verma</hi> <p> hey this is a way to rock the  world </p>');

}
)
server.listen(port,()=>{
console.log(`server is listening on port ${port}`)
});