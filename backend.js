const express=require('express');
const cors=require('cors');
const app=express();
const PORT=3000;

app.use(cors());
app.use(express.json());

let order=[];

app.post('/ordersubmit',(req,res)=>{
    const orderData=req.body;
    order.push(orderData);
    console.log("New Data,",req.body)
    res.json({Massege:"Order Recived Succesfully",
        order:orderData
    });
});
app.get('/orders',(req,res)=>{
    res.json(order);
})
app.listen(PORT,()=>{
console.log(`Server Run On http://localhost:${PORT}`);
});
