let tt = document.getElementById('tt');
let usu = document.getElementById('u');
let g = document.getElementById('g');
let actualizando = {

   estado: false,
   anterior: '',
   objetivo: ''
   
   };




g.onclick = async () => {
  
  let date = new Date();
  let fecha = `${date.getFullYear()},${date.getDate()},${date.getHours()}:${date.getMinutes()}`;
  
  
  if(!actualizando.estado) {
    //si no se esta actualizando una nota
    
    
    try {
        
        let re = await fetch('https://hellonote.onrender.com/guardar',{
            
            method: 'POST',
            headers: {'Content-Type':'application/json'},
            body: JSON.stringify({
                
                us: usu.value,
                no: tt.value,
                fe: fecha
                
            })
            
        }).then(r => r.json());
        
        alert(re.respuesta);
        actualizando.estado = true;
        actualizando.objetivo = tt.value;
        
        
        
    } catch (err) {
        console.log(err);
    }
    
    
 
  } else {
    //si se esta actualizando una nota
    
    try {
        
        let re = await fetch('https://hellonote.onrender.com/actualizar',{
            
            method: 'POST',
            headers: {'Content-Type':'application/json'},
            body: JSON.stringify({
                
                us: usu.value,
                no: tt.value,
                fe: fecha,
                noan: actualizando.anterior
                
            })
            
        }).then(r => r.json());
        actualizando.anterior = tt.value;
        
        
        alert(re.respuesta);
        
    } catch (err) {
        console.log(err);
    }  
      
      
  }  
};




//eventos de la lista de notas:

let bo = document.body;
function crearCortina() {
    
    let div = document.createElement('div');
    div.id = 'cortina';
    bo.appendChild(div);
    
}
function quitarCortina() {
    
    let cortina = document.
    getElementById('cortina');
    bo.removeChild(cortina);
}


let al = document.getElementById('al');
let lista = document.getElementById('lista');
let cerrado = true;

al.addEventListener('touchstart', () => {
   

//pedir notas al servidor

async function pedirNotas() {

let selecionada;
  try {
  
    let r = await fetch('https://hellonote.onrender.com/lista').then(re => re.json());

      let amague = document.
      getElementsByClassName('amague');
      
      for(let i = amague.length-1; i >= 0 ; i--) {
       
       lista.removeChild(amague[i]);
          
      }

      for (
       let i = 0;
       i < r.notas.length+1 ;
       i++) {
       
       let div = document.
       createElement('div');
       div.className = 'nota' ;
       
       if(i < r.notas.length) {
      
         div.innerHTML = `<div class="tn">${r.notas[i].no.substring(0,15)}...</div><div class="f">${r.notas[i].fe}</div>`;
        
         if(actualizando.objetivo === i || actualizando.objetivo === r.notas[i].no) {
             
             div.style.color = '#95ffb7' ;
             div.style.border = 'solid 1px white';
             selecionada = div ;
             
         }
         
         
       } else {
          if(actualizando.objetivo === '') {
           
          div.style.color = '#95ffb7' ;
          div.style.border = 'solid 1px white';
          selecionada = div ;
         }
         div.innerHTML = `<div class="tn">crear nota...</div><div class="f">ahora.</div>`;
           
       }
      
       
       
      lista.appendChild(div);


//funciones para selecionar notas existentes y actualizar notas existentes.

     
     
     
      div.addEventListener('touchstart', () => {
     
         if (selecionada) {
              selecionada.style.border = 'none';
              selecionada.style.color = 'white';
          }
//aqui se cierra la lista y se quita la cortina


     quitarCortina(); 
     setTimeout(() => {    
       let notass = document.
       getElementsByClassName('nota');
     
       for(
        let i = notass.length-1;
        i >= 0;
        i--) {
      
         lista.removeChild(notass[i]);
         cerrado = true; 
       }   
     },2000);

     al.style.left = '0px'; 
     al.innerText = '->';
     lista.style.left = '-70dvw' ;
     
     
//si el indice es menor a la cantidad de notas, aplicar todo lo que nesesita la nota creada y acomodar variables, esto solo se le aplica a los div que sirven para acceder a una nota.
      
   if(i < r.notas.length) {
                       
          actualizando.estado = true;
          actualizando.objetivo = i;
          actualizando.anterior = r.notas[i].no ;
           
          tt.value = r.notas[i].no ;
          usu.value = r.notas[i].us;
          div.style.color = '#95ffb7' ;
          div.style.border = 'solid 1px white';
          selecionada = div;
          
          
          
    } else {
      
      //aqui se activa la opcion de guardar en ves de actualizar
      
          
          actualizando.estado = false;
          actualizando.anterior = '';
          tt.value = '';          
          usu.value = '';
          div.style.color = '#95ffb7' ;
          div.style.border = 'solid 1px white';
          selecionada = div;
          
    }
          
          
});
      
      
      
      
    
    }
    
  } catch (err) {
      console.log(err);
  }
    
}


function animacionDeEspera() {
  for(let i = 0; i <= 7;i++) {
    
    let dive = document.createElement('div');
    dive.className = 'nota amague';
    dive.style.animation = 'cargando 3s linear infinite';
  
    lista.appendChild(dive);
   
  
  } 
}   
   
   if (cerrado) {
   
     al.style.left = '70dvw'; 
     al.innerText = '<-';
     lista.style.left = '0px' ;
     crearCortina();
     animacionDeEspera();
     setTimeout(() => {  
       pedirNotas();
       cerrado = false;
     },2000);
   } else {
     
     quitarCortina(); 
     setTimeout(() => {    
       let notass = document.
       getElementsByClassName('nota');
     
       for(
        let i = notass.length-1;
        i >= 0;
        i--) {
      
         lista.removeChild(notass[i]);
         cerrado = true; 
       }   
     },2000);

     al.style.left = '0px'; 
     al.innerText = '->';
     lista.style.left = '-70dvw' ;
     
   }
    
});




