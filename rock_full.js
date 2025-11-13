let k=0;
let z=0;
function game(y){
    let x = Math.floor(Math.random() * 3);
    if(y==0){
         if(x==0){
            window.alert("I chose rock, it is a Tie");
          }
          else if(x==1){
            window.alert("I choose paper,You Lose");
            z=z+1;
          }
          else{
            window.alert("I choose scissors You Win ");
            k=k+1;
          }
    }else if(y==1){
        if(x==0){
            window.alert("I choose rock,You Win");
            k=k+1;
          }
          else if(x==1){
            window.alert("I choose paper,It is a Tie");
          }
          else{
            window.alert("I choose scissors, You Lose ");
            z=z+1;
          }
    }else{
        if(x==0){
            window.alert("I choose rock, You Lose");
            z=z+1;
          }
          else if(x==1){
            window.alert("I choose paper,You Win");
            k=k+1;
          }
          else{
            window.alert("I choose scissors,It is a Tie");
          }
    }
    if(k==3){
        window.alert("VIctory!");
        document.getElementById("button1").disabled = true; 
        document.getElementById("button2").disabled = true; 
        document.getElementById("button3").disabled = true; 

    }

    if(z==3){
        window.alert("Game Over:(");
        document.getElementById("button1").disabled = true; 
        document.getElementById("button2").disabled = true; 
        document.getElementById("button3").disabled = true; 


    }
}

function button1(){
    game(0);
}

function button2(){
    game(1);
}

function button3(){
    game(2);
}