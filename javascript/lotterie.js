/*declaration des variables*/

        var number = document.querySelectorAll('.number');
        var lotto = document.querySelectorAll('.generate');
        var number2 = document.getElementById('number2');
        var bouton = document.getElementById('button');
        var reset = document.getElementById('button2');
        var lucky = document.getElementById('generate1');
        var clear = document.getElementById('button1');
        var exemple = document.getElementById('exemple');
        var news = document.getElementById('news');
        var lite = document.getElementById('lite');
        var valider = document.getElementById('button3');

/*mise en place du genrateur de nombres principaux et du numero chance*/

        bouton.addEventListener('click',()=>{
            number.forEach(function(el){
                el.innerHTML=Math.floor(Math.random()*3)
            });
            number2.innerHTML=Math.floor(Math.random()*3);
        });

/*effacer les informations entrees et generees par la machine*/

        reset.addEventListener('click',(e)=>{
            e.preventDefault();
            //numeros principaux entrer entre 0 et 49
            lotto.forEach(function(al){
                al.value="";
            });
            //numero chance entrer entre 0 et 10
            lucky.value="";
        });

        clear.addEventListener('click',()=>{
            number.forEach(function(el){
                //numeros principaux generer entre 0 et 49
                el.innerHTML="";
            })
                //numero chance generer entre 0 et 10
                number2.innerHTML="";
        });

/*apparition et disparition du block d'informations sur le jeu*/

        lite.addEventListener('focusin',function(){
            news.style.display='none';
        });

        lite.addEventListener('focusout',function(){
            news.style.display='block';
        });

        lucky.addEventListener('focus',function(){
            news.style.display='none';
        });

        lucky.addEventListener('blur',function(){
            news.style.display='block';
        });

        $(document).ready(function(){
            $('#exemple').children().css("color",'red');
        });

/*comparaison des valeurs entrer a celui de la machine*/

        valider.addEventListener('click',()=>{
            number.forEach((numEL, index)=>{
                var lottoEL = lotto[index];

                if(numEL && lottoEL){
                    if(numEL == lottoEL.value){
                        alert("reussir");
                    }
                    else{
                        alert("refuser");
                    }
                }
            })
        })