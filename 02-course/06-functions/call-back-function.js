function startRace(){
    console.log("Let's start the race.");
}

function countDown(callback){
    for(let i=3; i>0; i--){
        console.log(i);
    }
    callback();
}



countDown(startRace);