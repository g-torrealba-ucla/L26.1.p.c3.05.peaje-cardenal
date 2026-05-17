export default class Cl_mVehiculo {
    _placa = "";
    _tipo = 1;
    constructor({ placa, tipo }) {
        this.placa = placa;
        this.tipo = tipo;
    }
    set placa(value) {
        this._placa = value;
    }
    get placa() {
        return this._placa;
    }
    set tipo(value) {
        this._tipo = +value;
    }
    get tipo() {
        return this._tipo;
    }
    get tarifa() {
        return this.tipo === 1 ? 10 : this.tipo === 2 ? 20 : 50;
    }
}
//# sourceMappingURL=Cl_mVehiculo.js.map