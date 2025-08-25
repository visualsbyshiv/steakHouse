let userForm=document.getElementById('form');

userForm.addEventListener('submit', function (e) {
    e.preventDefault();
    let Name = document.getElementById('userName').value.trim();
    let address = document.getElementById('userAddress').value.trim();
    if(Name==="" || address===""){
        alert('Pleas Fill Input');
        return;
    }else{
    
    }

    let smoking = document.getElementById('smoking');
    let classic = document.getElementById('classic');
    let chilled = document.getElementById('chilled');

    let smokingItem = smoking.options[smoking.selectedIndex].text;
    let classicItem = classic.options[classic.selectedIndex].text;
    let chilledItem = chilled.options[chilled.selectedIndex].text;

    let smokingPrice =parseInt( smoking.options[smoking.selectedIndex].dataset.price);
    let classicPrice =parseInt( classic.options[classic.selectedIndex].dataset.price);
    let chilledPrice =parseInt( chilled.options[chilled.selectedIndex].dataset.price);

    let total=smokingPrice+classicPrice+chilledPrice;

    let summary=`
    <h1 > Name:> ${Name}</h1>
    <h1 id="adress"> Address:> ${address} </h1>
    <p> <b>Selected Item:</b></p>
    <ul>
    <li> ${smokingItem} - ₹${smokingPrice}</li>
    <li> ${classicItem} -  ₹${classicPrice}</li>
     <li> ${chilledItem} -  ₹${chilledPrice}</li>
     </ul>
     <p> Total Price :> ₹${total}</p>
    `;
    
    localStorage.setItem('orderSummary', summary);
 

    fetch("http://localhost:3000/ordersubmit",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            Name:Name,
            address:address,
            smoking:{item:smokingItem, Price:smokingPrice},
            classic:{item:classicItem, Price:classicPrice},
            chilled:{item:chilledItem, Price:chilledPrice},
            Totale:total
        })
    })
    .then(res =>res.json())
    .then(data=> console.log("order Saved Backend",data))
    .catch(err=>console.log("error",err));
    window.location.href='summary.html';
    userForm.reset();

})