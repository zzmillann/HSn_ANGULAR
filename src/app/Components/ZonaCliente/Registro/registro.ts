import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup , FormControl, Validators} from '@angular/forms';
@Component({
  selector: 'app-registro',
   imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {

    //<---- objeto FormCOntrol mapea a <input name='ǹombre`
    // se mapea con fprmControlName = "nombre del form control"
  miform: FormGroup = new FormGroup({
    nombre:     new FormControl('', [Validators.required, Validators.minLength(3)]),
    apellidos:  new FormControl('', [Validators.required]),
    email:      new FormControl('', [Validators.required, Validators.email]),
    password:   new FormControl('', [Validators.required, Validators.minLength(6)]),
    planAmigo:  new FormControl(''),
  });//objeto a mapear con tag <form ...>

  MandarDatosRegistro():void{

  }


}
