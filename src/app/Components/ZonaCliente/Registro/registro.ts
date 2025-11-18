import { JsonPipe } from '@angular/common';
import { Component , inject, OnDestroy, OnInit} from '@angular/core';
import { ReactiveFormsModule, FormGroup , FormControl, Validators} from '@angular/forms';
import { ServAPINode } from '../../../servicios/serv-apinode';
import { Subscription } from 'rxjs';
import IRespuestaNode from '../../../modelos/IRespuestaNode';


@Component({
  selector: 'app-registro',
   imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro implements OnInit ,OnDestroy{


  //solicito al DI la instancia del servicio servAPINode para poder usar sus metodos
  //lo puedo hcer en el constructo o haciendo uso de la funcion "inject()"

  private servAPINode = inject(ServAPINode)
  private idObservableRegistro?: Subscription;



    //<---- objeto FormCOntrol mapea a <input name='ǹombre`
    // se mapea con fprmControlName = "nombre del form control"
  miform: FormGroup = new FormGroup({
    nombre:     new FormControl('', [Validators.required, Validators.minLength(3)]),
    apellidos:  new FormControl('', [Validators.required]),
    email:      new FormControl('', [Validators.required, Validators.email]),
    password:   new FormControl('', [Validators.required, Validators.minLength(6)]),
    planAmigo:  new FormControl(''),
  });//objeto a mapear con tag <form ...>




  ngOnDestroy(): void {
    console.log('componente Registro destruido ...');
    //si existe la suscripcion la cancelo para evitar fugas de memoria

    if(this.idObservableRegistro){
      this.idObservableRegistro.unsubscribe();
    }


  }
  ngOnInit(): void {
    console.log('componente Registro cargado ...');
  }








  MandarDatosRegistro():void{


    this.idObservableRegistro = this.servAPINode
                                    .Registro(this.miform.value)
                                    .subscribe(
                                      (respuesta:IRespuestaNode) =>{
                                        console.log('respuesta del backen nodejs tras registro', respuesta)
                                        //comprobamos si el codigo == 0 entonces registro correcto y que el cliente revise correo para activar cuenta
                                        //si no mostramos mensaje de error en la vista del componente
                                      }
                                    );


  }


}
