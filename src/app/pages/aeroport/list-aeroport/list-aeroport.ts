import {ChangeDetectorRef,Component, inject, OnInit , signal} from '@angular/core';
import {Aeroport} from '../../models/aeroport';
import {AeroportService} from '../../services/aeroport-service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-list-aeroport',
  imports: [],
  templateUrl: './list-aeroport.html',
  styleUrl: './list-aeroport.css',
  standalone: true
})
export class ListAeroport implements OnInit {
  //avionService =  inject(AvionService);
  public constructor(private aeroportService: AeroportService, private cd: ChangeDetectorRef ,
                     private route :Router) {
  }

  aeroports : Aeroport[]=[];

  ngOnInit(): void {

    this.loadAeroports();

  }
  loadAeroports(): void {
    this.aeroportService.findAllAeroports().subscribe({
      next: a => {
        this.aeroports = a;
        this.cd.detectChanges();
        console.log("Avions", this.aeroports);
      },
      error: err => console.error("erreur", err),
      complete: () => console.log("Fini")
    });
  }
  update(id: number): void {
    this.route.navigate(['edit-aeroport/'+id])
  }
}


