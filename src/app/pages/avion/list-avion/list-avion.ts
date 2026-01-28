import {ChangeDetectorRef,Component, inject, OnInit , signal} from '@angular/core';
import {Avion} from '../../models/avion';
import {AvionService} from '../../services/avion-service';

@Component({
  selector: 'app-list-avion',
  imports: [],
  templateUrl: './list-avion.html',
  styleUrl: './list-avion.css',
  standalone: true
})
export class ListAvion implements OnInit {
  //avionService =  inject(AvionService);
  public constructor(private avionService: AvionService, private cd: ChangeDetectorRef) {
  }

  avions : Avion[]=[];

  ngOnInit(): void {

    this.loadAvions();

  }
  loadAvions(): void {
    this.avionService.findAllAvions().subscribe({
      next: a => {
        this.avions = a;
        this.cd.detectChanges();
        console.log("Avions", this.avions);
      },
      error: err => console.error("erreur", err),
      complete: () => console.log("Fini")
    });
  }

}


