import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {FormGroup, FormsModule} from '@angular/forms';
import {Aeroport} from '../../models/aeroport';
import {AeroportService} from '../../services/aeroport-service';
import {Router} from '@angular/router';
import {AvionService} from '../../services/avion-service';
import {Avion} from '../../models/avion';

@Component({
  selector: 'app-create-aeroport',
  imports: [
    FormsModule
  ],
  templateUrl: './create-aeroport.html',
  styleUrl: './create-aeroport.css',
  standalone: true
})
export class CreateAeroport implements OnInit {
  aeroport: Aeroport;
  avions : Avion[] = []
  form :FormGroup;

  constructor(private aeroportService: AeroportService, private route: Router
  ,private avionService:AvionService,private cdr: ChangeDetectorRef) {


  }

  ngOnInit(): void {
    this.aeroport= new Aeroport();
    this.loadAvionId();
  }
  createAeroport():void{
    this.aeroportService.save(this.aeroport).subscribe({
      next: a=>{
        this.aeroport = a;
        this.route.navigateByUrl("/list-aeroports");
      }
    });
  }
  loadAvionId(): void {
    this.avionService.findAllAvions().subscribe({
      next: a => {
        this.avions = a;
        this.cdr.detectChanges();
      },
    });
  }
}
