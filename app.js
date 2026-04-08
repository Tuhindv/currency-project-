// const B_URL = "https://open.er-api.com/v6/latest";
const B_URL = "https://v6.exchangerate-api.com/v6/f8f10095296456e5c6c27ca6/latest";
const dropdownS=document.querySelectorAll(".dropdown select");

const btn=document.querySelector("form button");
const fromCurr=document.querySelector(".from select");
const toCurr=document.querySelector(".to select");
const msg=document.querySelector(".msg");


for(let select of dropdownS){
    for(let currcode in allCountry){
        let newOption=document.createElement("option");
        newOption.innerText=currcode;
        newOption.value=currcode;
        if(select.name==="from" && currcode==="USD"){
            newOption.selected="selected";
        }else if(select.name==="to" && currcode==="BDT"){
            newOption.selected="selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change",(evt)=>{
        updataFlag(evt.target);
    })
}
const updataFlag=(element)=>{
    let currencycode=element.value;
    let countrycode=allCountry[currencycode];
    let nwSrc=`https://flagsapi.com/${countrycode}/flat/64.png`;
    const img=element.parentElement.querySelector("img");
    img.src=nwSrc;
};

const updateExchangeRate=async()=>{
    let amount=document.querySelector(".amount input");
    let amtVal=amount.value;
    if(amtVal===""||amtVal<1){
        amtVal=1;
        amount.value="1";
    }
    
    // console.log(fromCurr.value,toCurr.value);
    const URL=`${B_URL}/${fromCurr.value}`;
    try{let response=await fetch(URL);
    let data=await response.json();
    // let rate=data.rates[toCurr.value];
    let rate = data.conversion_rates[toCurr.value];

    let finalAmount=(amtVal*rate).toFixed(2);
    msg.innerText=`${amtVal} ${fromCurr.value}=${finalAmount} ${toCurr.value}`;
}catch(error){
    msg.innerText="Something wrong....";
    console.error(error);
}

};

btn.addEventListener("click",(evt)=>{
    evt.preventDefault();
    updateExchangeRate();
    
});
window.addEventListener("load",()=>{
    updateExchangeRate();
});