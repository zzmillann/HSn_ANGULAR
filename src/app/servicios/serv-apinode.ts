import { HttpClient } from '@angular/common/http';
import { inject , Injectable } from '@angular/core';
import IRespuestaNode from '../modelos/IRespuestaNode';
import { Observable } from 'rxjs';

// type IRespuestaNode = {

//   codigo:number,
//   mensaje:string,
//   datos?:any
// }



@Injectable({
  providedIn: 'root', //<--- hace que el servicio sea "singleton" o compartido en toda la app por parte de 
})
export class ServAPINode {

  //definir aqui metodos para llamadas HTTP a nodejs backend , en react usabamos fetch pero en angular necesitamos HttpClient de angular que es par alo mismo
  //por defecto no esta habilitado , hay que habilitarlo en app.config.ts <--- donde se definen las inyecciones de dependencias
  //para solicitar al DI de angular que  cree una instancias de l erviico HttpClient para poder usarlo en este servicio

  //por defecto se suele usar el constructor para ello
  //constructor(private http: HttpClient){ }


  //tambien se pude usar la funcion inject() de angular asi :
  private http = inject(HttpClient)
  

  public Registro(datosRegistro: {

    nombre:string,
    apellidos:string,
    email:string,
    password:string,
    planAmigo:boolean,
    genero:string}):Observable<IRespuestaNode>{

     return this.http.post<IRespuestaNode>('http://localhost:3000/api/Cliente/Registro',datosRegistro,
        {
          headers: {'Content-Type': 'application/json'}
        }
      );


      
      // ).subscribe(
      //   (valorRecibido:IRespuestaNode) => {
      //     console.log('respuesta de nodejs backend' , valorRecibido)
      //     return valorRecibido;
      //   }, //funcion next de manejo de respuesta correcta
      //   (error) =>{console.log('error en llamada HTTP POST', error)}, // funcion error de manejo de errores en la llamada 
      //   () => {console.log('finalizada llamada HTTP POST a nodejs a backend')} //funcion complete llamada al finalizar la llamada
    
      // ) 
    }
  
  }
