getPattern=[];
userClicked=[];
start=false;
level=0;
color=["red","blue","green","yellow"]
function systemPattern(){
    userClicked=[];
    level++;
    $("#level-title").text("level "+ level)
    var randomColor=Math.floor(Math.random()*4)
    var randomPattern=color[randomColor];
    getPattern.push(randomPattern);
    $("#"+randomPattern).fadeOut(100).fadeIn(100)
    playSound(randomPattern);
    
}
function playSound(name){
    var audio=new Audio("sounds/"+name+".mp3");
    audio.play();
}

$(".btn").click(function(){
    var userChosenPattern=$(this).attr("id");
    userClicked.push(userChosenPattern);
    playSound(userChosenPattern);
    animation(userChosenPattern)
    gameLogic(userClicked.length-1)
   
})
function animation(n){
     $("#"+n).addClass("pressed");
     setTimeout(function(){
        $("#"+n).removeClass("pressed");
     },100)
}

$(document).keypress(function(e){
    if(e.key=="a" && start==false){
        $("#level-title").text("level "+ level)
        systemPattern();
        start=true;
    }
})
function gameOver(){
    level=0;
    start=false;
    $("#level-title").text("Game over !!!")
    $("body").addClass("game-over")
    setTimeout(function(){
        $("body").removeClass("game-over")
    },200)
    playSound("wrong");
}

function gameLogic(currentLevel){
    if(userClicked[currentLevel]===getPattern[currentLevel]){
        if(userClicked.length===getPattern.length){
            setTimeout(function(){
                systemPattern();
            },1000)
            
        }
    }
    else{
        gameOver();
    }
}

$(".Rbtn").click(function(){
    gameOver();
    document.location.reload(true);
})