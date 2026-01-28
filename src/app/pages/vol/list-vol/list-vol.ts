import {ChangeDetectorRef,Component, inject, OnInit , signal} from '@angular/core';
import {VolService} from '../../services/vol-service';
import {Vol} from '../../models/vol';


@Component({
  selector: 'app-list-vol',
  imports: [],
  templateUrl: './list-vol.html',
  styleUrl: './list-vol.css',
  standalone: true
})
export class ListVol implements OnInit {
  //avionService =  inject(AvionService);
  public constructor(private volService: VolService, private cd: ChangeDetectorRef) {
  }

  vols : Vol[]=[];

  ngOnInit(): void {

    this.loadAvions();

  }
  loadAvions(): void {
    this.volService.findAllVols().subscribe({
      next: a => {
        this.vols = a;
        this.cd.detectChanges();
        console.log("Vols", this.vols);
      },
      error: err => console.error("erreur", err),
      complete: () => console.log("Fini")
    });
  }

}


