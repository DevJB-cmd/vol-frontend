import { Component, OnInit } from '@angular/core';
import { Avion } from '../../models/avion';
import {AvionService} from '../../services/avion-service';
import {FormGroup, FormsModule} from '@angular/forms';
import {Router} from '@angular/router';


@Component({
  selector: 'app-create-avion',
  imports: [
    FormsModule
  ],
  templateUrl: './create-avion.html',
  styleUrl: './create-avion.css',
  standalone: true
})
export class CreateAvion implements OnInit {
  avion: Avion;
  form :FormGroup;

  constructor(private avionService: AvionService, private route: Router){

  }

  ngOnInit(): void {
    this.avion= new Avion();
    }
    createAvion():void{
    this.avionService.save(this.avion).subscribe({
      next: a=>{
        this.avion = a;
        this.route.navigateByUrl("/list-avions");
      }
    });
    }
}

