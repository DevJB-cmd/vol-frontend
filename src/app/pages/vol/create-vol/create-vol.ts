import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {VolService} from '../../services/vol-service';
import {Vol} from '../../models/vol';

@Component({
  selector: 'app-create-vol',
  imports: [],
  templateUrl: './create-vol.html',
  styleUrl: './create-vol.css',
  standalone: true
})
export class CreateAvion implements OnInit {
  vol: Vol;
  form :FormGroup;

  constructor(private volService: VolService, private route: Router,
              private formBuilder:FormBuilder){

  }


  ngOnInit(): void {
    this.vol= new Vol();
    this.initForm();
  }
  initForm():void{
    this.form = this.formBuilder.group({
      depart: [null, Validators.required],
      arrivee: ['', Validators.required],
      dateDepart: ['', Validators.required],
      dateArrivee: ['', Validators.required],
    });
  }
  createVol():void{
    const vol = new Vol();
    vol.depart = this.form.value.depart;
    vol.arrivee = this.form.value.arrivee;
    vol.dateDepart = this.form.value.dateDepart;
    vol.dateArrivee = this.form.value.dateArrivee;
    this.volService.save(vol).subscribe({
      next: a=>{
        this.vol = a;
        this.route.navigateByUrl("/list-vols");
      }
    });
  }
}

