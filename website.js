const http =require('http');
const port =process.env.PORT ||3000;
const server= http.createServer((req,res)=>{
    res.statuscode=200;
    res.setHeader('content-type','text/html')
    console.log(req.url)
res.statuscode=200;
      if(req.url=='/'){

        res.end('<hi> kalpna verma</hi> <p> hey this is a way to rock the  world </p>');
    }

    else if(req.url=='/about'){
res.statuscode=200;
        res.end('<hi> kalpna verma</hi> <p> hey this is a about code  </p>');
    }
    else {
        //res.kalpna();
        res.statuscode=404;
        res.end('<hi> not found</hi> <p> hey this page is not found this server </p>');
    }
}
)

server.listen(port,()=>{
console.log(`server is listening on port ${port}`)
});