import {ChangeDetectorRef, Input, Component, OnInit} from '@angular/core';
import {FormGroup, FormsModule} from '@angular/forms';
import {Aeroport} from '../../models/aeroport';
import {AeroportService} from '../../services/aeroport-service';
import {Router,ActivatedRoute} from '@angular/router';
import {AvionService} from '../../services/avion-service';
import {Avion} from '../../models/avion';
@Component({
  selector: 'app-edit-aeroport',
  imports: [
    FormsModule
  ],
  templateUrl: './edit-aeroport.html',
  styleUrl: './edit-aeroport.css',
  standalone: true
})
export class EditAeroport implements OnInit {
    @Input() aeroport: Aeroport;
  avions : Avion[] = []
  form :FormGroup;

  constructor(private aeroportService: AeroportService, private route: Router
    ,private avionService:AvionService,private cdr: ChangeDetectorRef,
              public actRoute: ActivatedRoute,) {


  }

  ngOnInit(): void {
    this.loadAvionId();
    this.loadAeroport();
  }
  editAeroport():void{
    this.aeroportService.update(this.aeroport, this.aeroport.id).subscribe({
      next: a=>{
        this.aeroport = a;
        this.route.navigateByUrl("/list-aeroports");
      }
    });
  }
  loadAeroport():void{
    const id = this.actRoute.snapshot.paramMap.get('id');
    this.aeroportService.findById(id).subscribe({next: a=>{
      this.aeroport = a;
      }
    })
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
