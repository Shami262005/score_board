let guest_score = document.getElementById("guess-score");
let home_score = document.getElementById("home-score");

function add1(team){
    if(team === "home"){
        let current_score = parseInt(home_score.textContent);
        home_score.textContent = current_score + 1;
    } else if (team === "guest"){
        let current_score = parseInt(guest_score.textContent);
        guest_score.textContent = current_score + 1;
    }   

}

function add2(team){
    if(team === "home"){
        let current_score = parseInt(home_score.textContent);
        home_score.textContent = current_score + 2;
    } else if (team === "guest"){
        let current_score = parseInt(guest_score.textContent);
        guest_score.textContent = current_score + 2;
    }   
}
function add3(team){  
    if(team === "home"){
        let current_score = parseInt(home_score.textContent);
        home_score.textContent = current_score + 3;
    } else if (team === "guest"){
        let current_score = parseInt(guest_score.textContent);
        guest_score.textContent = current_score + 3;
    }}