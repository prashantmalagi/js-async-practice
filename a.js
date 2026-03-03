
console.log("code1")

setTimeout(() => {
    console.log("delayed")
}, 2000);
console.log("code2")
setTimeout(() => {
    console.log("this is delayed")
}, 3000);
console.log("code3")
console.log("code4")
console.log("code5")

function sum(a,b){
    return a+b;
}
function another(a,b,sum){
    setTimeout(() => {
    console.log("data is fetched:",sum(a,b))
}, 3000);
   
    const m=sum(a,b)
    console.log({m})
}
function getdata(id){
    setTimeout(()=>{
        console.log("data is fetched for :",{id});
    },3000
    );
}
getdata(1)
getdata(2)

function getdata(id,getnextdata){
    setTimeout(()=>{
        console.log("data",id);
        if(getnextdata){
            getnextdata();
        }
    },2000);
}
getdata(1,()=>{getdata(2)})

function getdata (id,getnextdata){
    setTimeout(()=>{
        console.log("this is data",{id});
        if(getnextdata){
            getnextdata();
        }
    },3000);
}
getdata(
    1,()=>getdata(
        2,()=>getdata(
            3,()=>getdata(4)
        )
    )
)

function getdata(id){
    return new Promise((resolver, reject)=>{
        setTimeout(()=>{
            console.log("data",id);
            resolver("success");
        },2000);
    console.log("promise is creating now");
    });
}
getdata(1)
let p1=getdata(1);
p1.then(()=>{
    console.log("p1 fullfiled")
    return getdata(2);
}).then(()=>{
    console.log("p2 fullfiled")
    return getdata(3);
}).then(()=>{
    console.log("p3 fullfiled")
    return getdata(4);
}).catch((err)=>{
    console.log({err})
})