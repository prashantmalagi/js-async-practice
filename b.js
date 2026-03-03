function getdata(id,getnextdata){
    setTimeout(()=>{
        console.log("dataa",id);
        if(getnextdata){
            getnextdata();
        }
    },2000);
}
getdata(1,()=>{getdata(2)})