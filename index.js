function getCurentCoordinates(element){
    return $(element).position();
}

function goUp(element, steps){
    let curr = getCurentCoordinates(element);
    console.log(curr);
    $(element).css("top", curr.top - (steps));
}

function goDown(element, steps){
    let curr = getCurentCoordinates(element);
    console.log(curr);
    $(element).css("top", curr.top + (steps));
}

function goLeft(element, steps){
    let curr = getCurentCoordinates(element);
    console.log(curr);
    $(element).css("left", curr.left - (steps));
}

function goRight(element, steps){
    let curr = getCurentCoordinates(element);
    console.log(curr);
    $(element).css("left", curr.left + (steps));
}

function getRandomPosition(element){
    let containerWidth = $(".container").width();
    let containerHeight = $(".container").height();
    let ballWidth = $(element).width();
    let ballHeight = $(element).height();
    let ballMargin = parseInt($(element).css("margin"));
    let maxX = containerWidth - ballWidth - (2 * ballMargin);
    let maxY = containerHeight - ballHeight - (2 * ballMargin);
    let randomX = Math.floor(Math.random() * maxX);
    let randomY = Math.floor(Math.random() * maxY);

    return {x: randomX, y: randomY};
}

function teleport(element){
    let randomPosition = getRandomPosition(element);
    $(element).css({left: randomPosition.x, top: randomPosition.y});
}

$(".ball").on("click touch", function(){
    teleport(this);
});

$(".ball").hover(function(){
    // the user should not be able to click the ball, so we will move it to a random position when the user hovers over it
    // it should move within the boundaries of the .container
    // consider .ball margin also when calculating the random position
    // use go up down left right functions to move the ball to the random position
    let curr = getCurentCoordinates(this);
    let randomPosition = getRandomPosition(this);
    let randomX = randomPosition.x;
    let randomY = randomPosition.y;
    let stepsX = randomX - curr.left;
    let stepsY = randomY - curr.top;

    if(stepsX > 0){
        goRight(this, stepsX);
    }
    else{
        goLeft(this, -stepsX);
    }
    if(stepsY > 0){
        goDown(this, stepsY);
    }
    else{
        goUp(this, -stepsY);
    }

});
