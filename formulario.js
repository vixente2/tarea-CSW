const save = () => {
 
document.querySelectorAll('.form-control,.form-select').forEach(item => {
       

    
    if(item.value.trim() == ''){
        item.classList.add('is-invalid')
        document.getElementById('e-'+item.id).innerHTML = '<span class="text-danger">Campo obligatorio</span>'
    }
    else{
        document.getElementById('e-'+item.id).innerHTML = ''
        item.classList.remove('is-invalid')
        item.classList.add('is-valid') 
    }
validaRun()
validaEdad()
valEmail()
    
})

}
//Limpiar los estilos al presionar el botón limpiar y todo lo que contenga
const limpiar = () => {
    document.querySelectorAll('.form-control,.form-select').forEach(item => 
    {
    item.value = ''
    item.classList.remove('is-invalid')
    item.classList.remove('is-valid')
    document.getElementById('e-'+item.id).innerHTML = ''

})
}
//Crear función que permita validar el correo

const valEmail = () => {

   
        
   const email = document.getElementById('email')

    if (email.checkValidity() && email != '') {
     email.classList.add('is-valid')
    } else {
    email.classList.add('is-invalid')
    document.getElementById('e-email').innerHTML = '<span class="text-danger">Email no tiene formato correcto</span>'
    }

}


//Crear función que permita sólo el ingreso de números 

const soloNumeros = (evento) => {

    const SN = (evento.which) ? evento.which : evento.keyCode;
  if (SN > 31 && (SN < 48 || SN > 57)) {
    return false;
  }
  return true;

}


var Fn = {
	// Valida el rut con su cadena completa "XXXXXXXX-X"
	validaRut : function (rutCompleto) {
		if (!/^[0-9]+[-|‐]{1}[0-9kK]{1}$/.test( rutCompleto ))
			return false;
		var tmp 	= rutCompleto.split('-');
		var digv	= tmp[1]; 
		var rut 	= tmp[0];
		if ( digv == 'K' ) digv = 'k' ;
		return (Fn.dv(rut) == digv );
	},
	dv : function(T){
		var M=0,S=1;
		for(;T;T=Math.floor(T/10))
			S=(S+T%10*(9-M++%6))%11;
		return S?S-1:'k';
	}
}


const validaRun = () => {
  const runItem = document.getElementById('run');
  const run = runItem.value;

  if (!Fn.validaRut(run) && run != '') {
    runItem.classList.add('is-invalid');
    document.getElementById('e-run').innerHTML = '<span class="text-danger">Ingrese run válido</span>';
  } 

  }

const validaEdad = () => {

    let fecha = document.getElementById('fechaN') ; // string
    const fechaN = fecha.value;
    let nacimiento = new Date(fechaN); // convertir a fecha
    let hoy = new Date();

    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    let mes = hoy.getMonth() - nacimiento.getMonth();

    // Si no ha cumplido años este año, le restamos 1
    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
    edad--;
    }
    
    if (edad <= 17){
        fecha.classList.add('is-invalid')
        document.getElementById('e-fechaN').innerHTML = '<span class="text-danger">Mayoria de edad necesaria</span>'
    }
  
  
}