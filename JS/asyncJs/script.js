// callbackHell

function getData(id,getNextData){
    setTimeout(()=>{
        console.log("data",id);
        if(getNextData){
            getNextData();
        }
    },2000)
}

getData(121,()=>{
    getData(233,()=>{
        getData(312,()=>{
            getData(5);
        })
    });
});


// promises creation and working

let promise=new Promise((res,rej)=>{
    setTimeout(()=>{
        console.log("iam a promise but still pending");
        res("now iam fulfilled");
    },4000);
});
console.log(promise);
setTimeout(()=>{console.log(promise);},5000);


// promise returned by API and promise chaining

function asyncFun1(ID){
    return new Promise((res,rej)=>{
        setTimeout(()=>{
            console.log("data",ID);
            res(`${ID}as1 is fullfilled`);
        },2000);
    });
}

function asyncFun2(ID){
    return new Promise((res,rej)=>{
        setTimeout(()=>{
            console.log("data",ID);
            res(`${ID}as2 is fullfilled`);
        },3000);
    });
}

let result=asyncFun1(123);
result.then((msg)=>{
    console.log(msg);
});

// chaining

asyncFun1(111).then((msg)=>{
    console.log(msg);
    asyncFun2(222).then((msg)=>{
        console.log(msg);
    });
});


// better way of chaining

function fetchData(data){
    return new Promise((res,rej)=>{
        setTimeout(()=>{
            res(`${data} is fetched`);
        },5000);
    });
}

fetchData(100).then((msg)=>{
    console.log(msg);
    return fetchData(404);
}).then((msg)=>{
    console.log(msg);
});



// async await

async function getUserdata() {
    let result = await new Promise((res) => {
        setTimeout(() => {
            res(Math.floor(Math.random() * 100));
        }, 7000);
    });
    console.log(result); // prints after 7 seconds
}

getUserdata();