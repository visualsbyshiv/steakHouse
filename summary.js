document.addEventListener("DOMContentLoaded",function(){
    let summary=localStorage.getItem('orderSummary');
    if(summary){
        document.querySelector('.summary').innerHTML=summary;
    }else{
        document.querySelector('.summary').innerHTML=`<p style="color:red;"> No Order Found</p>`;
    }
});