import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TabelaContato } from './tabela-contato';

describe('TabelaContato', () => {
  let component: TabelaContato;
  let fixture: ComponentFixture<TabelaContato>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabelaContato],
    }).compileComponents();

    fixture = TestBed.createComponent(TabelaContato);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
