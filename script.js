// theme save/load
let btn = document.querySelector(".btn-explore");

if(localStorage.getItem("theme") === "dark"){
    document.body.style.background = "#222";
    document.body.style.color = "#fff";
}

if(btn){
    btn.onclick = function(){
        document.body.style.background = "#222";
        document.body.style.color = "#fff";
        localStorage.setItem("theme","dark");
    }
}

// form validation
let forms = document.querySelectorAll("form");

forms.forEach(function(form){
    form.addEventListener("submit", function(e){
        let inputs = form.querySelectorAll("input, textarea");
        
        for(let i=0;i<inputs.length;i++){
            if(inputs[i].value === ""){
                alert("please fill all fields");
                e.preventDefault();
                return;
            }
        }
    });
});