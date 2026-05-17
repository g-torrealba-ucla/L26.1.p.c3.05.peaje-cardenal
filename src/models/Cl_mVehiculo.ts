export default class Cl_mVehiculo {
  private _placa: string = "";
  private _tipo: number = 1;

  constructor({ placa, tipo }: { placa: string; tipo: number }) {
    this.placa = placa;
    this.tipo = tipo;
  }

  set placa(value: string) {
    this._placa = value;
  }
  get placa(): string {
    return this._placa;
  }

  set tipo(value: number) {
    this._tipo = +value;
  }
  get tipo(): number {
    return this._tipo;
  }
  get tarifa(): number {
    return this.tipo === 1 ? 10 : this.tipo === 2 ? 20 : 50;
  }
}
