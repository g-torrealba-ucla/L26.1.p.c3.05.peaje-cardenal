import { I_vVehiculo } from "../interfaces/I_vVehiculo.js";

export default class Cl_vVehiculo implements I_vVehiculo {
  vista: HTMLElement | null;
  inPlaca: HTMLInputElement;
  inTipo: HTMLInputElement;
  btCancelar: HTMLButtonElement;
  btAceptar: HTMLButtonElement;
  constructor() {
    this.vista = document.getElementById("vehiculo") as HTMLElement;
    this.inPlaca = document.getElementById("vehiculo_inPlaca") as HTMLInputElement;
    this.inTipo = document.getElementById("vehiculo_inTipo") as HTMLInputElement;
    this.btCancelar = document.getElementById("vehiculo_btCancelar") as HTMLButtonElement;
    this.btAceptar = document.getElementById("vehiculo_btAceptar") as HTMLButtonElement;
  }
  onCancelar(callback: () => void): void {
    this.btCancelar.onclick = callback;
  }
  onAceptar(callback: () => void): void {
    this.btAceptar.onclick = callback;
  }
  get placa(): string {
    return this.inPlaca.value.trim();
  }
  get tipo(): number {
    return parseInt(this.inTipo.value.trim()) || 1;
  }
  mostrar(): void {
    if (this.vista === null) return;
    this.vista.hidden = false;
  }
  ocultar(): void {
    if (this.vista === null) return;
    this.vista.hidden = true;
  }
}
