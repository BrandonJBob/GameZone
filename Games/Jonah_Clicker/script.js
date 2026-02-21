
const game = document.getElementById("game-container");
const background = document.createElement('img');
background.style.position = 'absolute';
background.width = 1200;
background.height = 800;
background.src = "./assets/day.png";
background.setAttribute('draggable', false);
const jonah = document.createElement('img');
jonah.style.position = 'absolute';
jonah.width = 400;
jonah.height = 800;
jonah.style.left = "1200px";
jonah.src = "./assets/jonah.png";
jonah.setAttribute('draggable', false);

const pauseButton = document.createElement("button");
pauseButton.textContent = "Pause";
pauseButton.addEventListener('click', function() {pause()});
pauseButton.style.position = "absolute";
pauseButton.style.left = "1500px";
pauseButton.style.width = "100px";
pauseButton.style.height = "100px";
const pauseText = document.createElement('p');
//pauseText.setAttribute('draggable', false);
pauseText.style.pointerEvents = "none";
pauseText.textContent = "Game Paused";
pauseText.style.position = 'absolute';
pauseText.style.width = '700px';
pauseText.style.height = '100px';
pauseText.style.left = '300px';
pauseText.style.bottom = '300px';
pauseText.style.zIndex = '10';
pauseText.style.color = 'black';
pauseText.style.fontSize = "96px";
pauseText.style.opacity = '0';
const pauseScreen = document.createElement('img');
 pauseScreen.style.position = 'absolute';
 pauseScreen.setAttribute('draggable', false);
 pauseScreen.style.zIndex = '9';
 pauseScreen.style.opacity = '0.5';
 pauseScreen.src = "./assets/blank.png";
 pauseScreen.style.visibility = 'hidden';
 pauseScreen.width = 1200;
 pauseScreen.height = 800;

 const score = document.createElement('p');
score.style.pointerEvents = "none";
score.textContent = "Good: 0 Bad: 0";
score.style.position = 'absolute';
score.style.zIndex = '10';
score.style.width = "700px";
score.style.height = "100px";
score.style.color = 'black';
score.style.fontSize = '20px';
score.style.left = '1220px';

const jonahtext = document.createElement('p');
jonahtext.style.pointerEvents = "none";
jonahtext.textContent = "";
jonahtext.style.position = 'absolute';
jonahtext.style.zIndex = '10';
jonahtext.style.width = '300';
jonahtext.style.height = '300';
jonahtext.style.color = 'black';
jonahtext.style.fontSize = '16px';
jonahtext.style.top = '110px';
jonahtext.style.left = '1240px';

const mouth = document.createElement('img');
mouth.style.position = "absolute";
mouth.width = 32;
mouth.height = 32;
mouth.src = "./assets/mouth.png";
mouth.style.zIndex = '11';
mouth.style.left = '1372px';
mouth.style.top = '530px';
mouth.style.visibility = "hidden";

/*
const windmill = document.createElement('img');
windmill.classList.add("fruit");
windmill.height = 180;
game.appendChild(windmill);
windmill.setAttribute("draggable", false);
windmill.style.border = "4px solid black";
windmill.style.bottom = "800px";
*/



var night = false;
var porter = false;
var omode = false;
var paused = false;
var index = 0;
var speed = 1;
var time = 0;
var good = 0;
var bad = 0;
var ratio = 0;
var mouthopen = true;
var temp = 0;
var bananabad = false;
var pausetime = 0;


const f1 = document.createElement('img');
const f2 = document.createElement('img');
const f3 = document.createElement('img');
const f4 = document.createElement('img');
const f5 = document.createElement('img');
const f6 = document.createElement('img');
const f7 = document.createElement('img');
const f8 = document.createElement('img');
const f9 = document.createElement('img');
const f10 = document.createElement('img');
const f11 = document.createElement('img');
const f12 = document.createElement('img');
var list = [f1, f2, f3, f4, f5, f6, f7, f8, f9, f10, f11, f12];
var active = [false, false, false, false, false, false, false, false, false, false, false, false];
var type = ["lemon", "lemon", "lemon", "lemon", "lemon", "lemon", "lemon", "lemon", "lemon", "lemon", "lemon", "lemon"];
var h = [800, 800, 800, 800, 800, 800, 800, 800, 800, 800, 800, 800];
var x = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
for(var i = 0; i < 12; i++){
    var it = list[i];
    it.classList.add('fruit');
    game.appendChild(it);
    it.setAttribute('draggable', false);
    it.style.border = "4px solid black";
    it.style.bottom = "800px";
}

// var list = [];
// for(var i = 0; i < 12; i++) {
//     const 
// }

 f1.addEventListener('click', function() {
    input(true, 0);
});

f2.addEventListener('click', function() {
    input(true, 1);
});

f3.addEventListener('click', function() {
    input(true, 2);
});

f4.addEventListener('click', function() {
    input(true, 3);
});

f5.addEventListener('click', function() {
    input(true, 4);
});

f6.addEventListener('click', function() {
    input(true, 5);
});

f7.addEventListener('click', function() {
    input(true, 6);
});

f8.addEventListener('click', function() {
    input(true, 7);
});

f9.addEventListener('click', function() {
    input(true, 8);
});

f10.addEventListener('click', function() {
    input(true, 9);
});

f11.addEventListener('click', function() {
    input(true, 10);
});

f12.addEventListener('click', function() {
    input(true, 11);
});
    

function spawn(a) {
    var i = emptySlot();
    x[i] = findX();
    if(a == "wind_turbine") {
        list[i].height = 180;
    }
    active[i] = true;
    type[i] = a;
    h[i] = 800;
    list[i].style.bottom = "800px";
    list[i].style.left = x[i] + "px";
    list[i].src = "./assets/" + type[i] + ".png";
}

function run() {
    if(!paused) {
        time++;
        //var newcomer = emptySlot();
        for(var i = 0; i < 12; i++) {
            if(active[i]) {
                h[i]--;
                list[i].style.bottom = h[i] + "px";
                if(h[i] == -120) {
                    input(false, i);
                }
            }
        }
    }
    else {
        pausetime++;
    }
}

function activeFruits() {
    var count = 0;
    for(var i = 0; i < 12; i++) {
        if(active[i]) {
            count++;
        }
    }
    return count;
}

function emptySlot() {
    for(var i = 0; i < 12; i++) {
        if (!active[i]) {
            return i;
        }
    }
    return -1;
}

function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


function findX() {
    var cont = true;
    var value = 0;
    while(cont) {
        cont = false;
        var pos = randInt(0, 1080);
        value = pos;
        for(var i = 0; i < 12; i++) {
            if(active[i]) {
                if(h[i] > 680) {
                    if(Math.abs(x[i] - pos) < 180) {
                        cont = true;
                        break;
                    }
                }
            }
        }
    }
    return value;
}


function toggleNight() {
    if(night) {
        background.src = "./assets/day.png";
        night = false;
        if(porter) {
            background.src = "./assets/day_porter.png";
        }
    }
    else {
        night = true;
        background.src = "./assets/night.png";
        if(porter) {
            background.src = "./assets/night_porter.png";
        }
    }
}

function togglePorter() {
    if(porter) {
        porter = false;
        if(night) {
            background.src = "./assets/night.png";
        }
        else {
            background.src = "./assets/day.png";
        }
    }
    else {
        porter = true;
        if(night) {
            background.src = "./assets/night_porter.png";
        }
        else {
            background.src = "./assets/day_porter.png";
        }
    }
}

function toggleO() {
    if(omode) {
        pauseText.textContent = "Game Paused";
        omode = false;
    }
    else {
        pauseText.textContent = "GAME PAUSED";
        omode = true;
    }
}

function jonahSays(message) {
    jonah.src = "./assets/jonah_talking.png";
    jonahtext.textContent = message;
    temp = 0;
    const clock1 = setInterval(talk, speed * 100);
    const clock2 = setTimeout(done, speed * 2900);
}

function talk() {
    if(!paused) {
    temp++;
    if(temp < 100) {
        if(randInt(1, 5) >= 2) {
            if(mouthopen) {
                mouthopen = false;
                mouth.style.visibility = "visible";
            }
            else {
                mouthopen = true;
                mouth.style.visibility = "hidden";
            }
        }
    }
}
}

function done() {
    mouthopen = true;
    mouth.style.visibility = "hidden";
    jonahtext.textContent = "";
    jonah.src = "./assets/jonah.png";
    temp = 100;
}

function wave(fruit) {
    if(activeFruits() < 12) {
        spawn(fruit);
    }
}

function input(wasClicked, index) {
    var fruit = type[index];
    var result = wasClicked;
    if(fruit == "lemon") {
        if(night && !porter) {
            result = !result;
        }
    }
    if(fruit == "lime") {
        if(!night && !porter) {
            result = !result;
        }
    }
    if(fruit == "badbanana") {
        result = !result;
    }
    if(fruit == "orange") {
        if(omode) {
            result = !result;
        }
    }
    if(fruit == "wind_turbine") {
        list[index].height = 120;
        if(wasClicked) {
            const dialogue1 = setTimeout(jonahSays, 0, "Why did you click on the wind turbine?");
            const dialogue2 = setTimeout(jonahSays, 4000, "Did I tell you that you could click on that?");
            const dialogue3 = setTimeout(jonahSays, 8000, "Just kidding, I don't care if you clicked on the wind turbine or not. That was just a social experiment.");
        }
        else {
            const dialogue1 = setTimeout(jonahSays, 0, "Why didn't you click on the wind turbine?");
            const dialogue2 = setTimeout(jonahSays, 3000, "Do you think wind turbines are limes or something?");
            const dialogue3 = setTimeout(jonahSays, 6000, "Just kidding, I don't care if you clicked on the wind turbine or not. That was just a social experiment.");
        }
    }
    else if (fruit != "pear") {
        updateScore(result);
    }
    active[index] = false;
    h[index] = 800;
    list[index].style.bottom = "800px";
    type[index] = "lemon";
}

function updateScore(yes) {
    if(yes) {
        good++;
    }
    else {
        bad++;
    }
    ratio = good / (good + bad);
    ratio = ratio * 100;
    ratio = ratio - (ratio % 1);
    score.textContent = "Good: " + good + " Bad: " + bad + " (" + ratio + "%)";
}

function pause() {
    paused = !paused;
    if(paused) {
        pauseButton.textContent = "Resume";
        pauseText.style.opacity = '1';
        pauseScreen.style.visibility = "visible";
    }
    else {
        pauseButton.textContent = "Pause";
        pauseText.style.opacity = '0';
        pauseScreen.style.visibility = "hidden";
    }
}

function startGame() {
    startButton.remove();
    game.appendChild(background);
    game.appendChild(jonah);
    game.appendChild(pauseButton);
    game.appendChild(pauseScreen);
    game.appendChild(score);
    game.appendChild(jonahtext);
    game.appendChild(mouth);
    const clock = setInterval(run, speed);
    //spawn("lemon", 0);
    //spawn("apple", 150);

    var database = ["lemon", "lemon", "lemon", "lemon", "lemon", "lemon", "lemon", "lemon", "lemon", "lemon", "lemon", "lemon", "lemon", "lemon", "lemon", "lemon"];
    var message = "Hello friend, welcome to my game! Click all of the lemons or I will be angry :)";
    const spawner0 = setTimeout(level, speed, message, database);

    //const might2 = setInterval(toggleNight, speed * 4000)
    database = ["apple", "orange", "apple", "orange", "lemon", "apple", "orange", "apple", "orange"];

    message = "Apples and oranges! Yay! Click them!";

    const spawner1 = setTimeout(level, speed * 300 * 30, message, database);

    message = "DO NOT click on the limes!!!!! I HATE LIMES >:(";
    database = ["lemon", "lime", "lemon", "lime", "lemon", "lime", "lemon", "lime", "lemon", "lime", "lemon", "lime"];
    const spawner2 = setTimeout(level, speed * 300 * 46, message, database);

    const windmill_situation = setTimeout(spawn, speed * 300 * 70, "wind_turbine");

    const night1 = setTimeout(toggleNight, speed * 38000);
    message = "Be careful! Lemons look like limes at night! And limes look like lemons!";
    database = ["lemon", "lime", "lemon", "lime", "lemon", "lime", "lemon", "lime", "lemon", "lime", "lemon", "lime"];
    const spawner3 = setTimeout(level, speed * 40000, message, database);

    message = "Yum, banana! Click on it!";
    database = ["goodbanana", "lime", "apple", "lime", "lemon", "lemon", "apple", "lime", "lemon", "lime", "lemon", "lime"];
    const spawner4 = setTimeout(level, speed * 50000, message, database);

    message = "Banana? Yuck! Don't click on that! Everyone knows that every clickable banana is immediately followed by a bad banana!";
    database = ["badbanana", "orange", "apple", "lime", "lemon", "lime", "lemon", "lemon", "lemon", "apple", "lime", "lemon"];
    const spawner5 = setTimeout(level, speed * 60000, message, database);

    message = "But there's a beautiful good banana after every bad banana.";
    database = ["goodbanana", "apple", "lime", "lemon", "badbanana", "goodbanana", "badbanana", "goodbanana", "lemon", "apple", "lime", "badbanana"];
    const spawner6 = setTimeout(level, speed * 70000, message, database);

    const night11 = setTimeout(toggleNight, speed * 79000);
    message = "Isn't this fun? (Make sure to click the grapes too!)";
    database = ["goodbanana", "apple", "lemon", "lemon", "badbanana", "lemon", "apple", "goodbanana", "grape", "grape", "lemon", "badbanana", "lemon", "goodbanana"];
    const spawner7 = setTimeout(level, speed * 80000, message, database);

    const port1 = setTimeout(togglePorter, speed * 83000);
    message = "Did you notice Porter there? He's on lime patrol, make sure to click on stupid limes when he's around";
    database = ["lemon", "apple", "lime", "lemon", "lime", "grape", "badbanana", "apple", "lemon", "apple", "lime", "goodbanana"];
    const spawner8 = setTimeout(level, speed * 90000, message, database);

    const o1 = setTimeout(toggleO, speed * 95000);
    message = "WATCH OUT! THE ORANGES EVIL! DO NOT CLICK THEM RIGHT NOW";
    database = ["lemon", "orange", "lime", "lemon", "apple", "grape", "lime", "orange", "badbanana", "apple", "lime", "orange"];
    const spawner9 = setTimeout(level, speed * 100000, message, database);

    const d1 = setTimeout(jonahSays, 110000, "You might notice the pause menu is in all caps sometimes.");
    const d2 = setTimeout(jonahSays, 114000, "If that's the case, then it's because the pause menu is scared of the oranges.");
    const night2 = setTimeout(toggleNight, speed * 116000)
    message = "Pears do nothing. I don't care if you click on them or not. Good luck!";
    database = ["lemon", "orange", "lime", "pear", "apple", "grape", "lime", "lemon", "badbanana", "apple", "pear", "orange"];
    const spawner10 = setTimeout(level, speed * 118000, message, database);

    const final = setTimeout(grandFinale, 123000);
    
}

function level(message, database) {
    const summoner = setTimeout(summon, pausetime, message, database)
}

function summon(message, database) {
    if(message != "") {
        jonahSays(message);
    }
    for(var i = 0; i < database.length; i++) {
        const pawn = setTimeout(wave, speed * 400 * i, database[i]);
    }
}

function grandFinale() {
    const endless = setInterval(endGame, 12000);
}

function endGame() {
    var selector = randInt(1, 5);
    var database = ["lemon", "lemon", "lemon", "lemon", "lemon", "lemon", "lemon", "lemon", "lemon", "lemon", "lemon", "lemon"];
    if(selector == 1) {
        toggleNight();
    }
    else if(selector == 2) {
        togglePorter();
    }
    else if(selector == 3) {
        toggleO();
    }
    for(var i = 0; i < 12; i++) {
        var selector2 = randInt(1, 9);
        if(selector2 == 1) {
            if(bananabad) {
                database[i] = "badbanana";
                bananabad = false;
            }
            else {
                database[i] = "goodbanana";
                bananabad = true;
            }
        }
        else if(selector2 == 2) {
            database[i] = "orange";
        }
        else if(selector2 == 3) {
            database[i] = "apple";
        }
        else if(selector2 == 4) {
            database[i] = "grape";
        }
        else if(selector2 == 5) {
            database[i] = "pear";
        }
        else if(selector2 < 8) {
            database[i] = "lemon";
        }
        else {
            database[i] = "lime";
        }
    }
    level("", database);
}

// function windmill() {
//     spawn("wind_turbine");
// }


const startButton = document.createElement("button");
startButton.textContent = "Start";
startButton.addEventListener('click', function() {startGame()});
startButton.style.width = '800px';
startButton.style.height = '400px';
startButton.style.fontSize = '256px';
startButton.style.fontFamily = 'Comic Sans MS';
startButton.style.position = "absolute";
startButton.style.left = "400px";
startButton.style.top = '200px';
game.appendChild(startButton);
game.appendChild(pauseText);

document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('copy', e => e.preventDefault());
document.addEventListener('selectstart', e => e.preventDefault());

