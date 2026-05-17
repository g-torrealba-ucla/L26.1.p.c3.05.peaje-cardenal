export default class Cl_vVehiculo {
    vista;
    inPlaca;
    inTipo;
    btCancelar;
    btAceptar;
    constructor() {
        this.vista = document.getElementById("vehiculo");
        this.inPlaca = document.getElementById("vehiculo_inPlaca");
        this.inTipo = document.getElementById("vehiculo_inTipo");
        this.btCancelar = document.getElementById("vehiculo_btCancelar");
        this.btAceptar = document.getElementById("vehiculo_btAceptar");
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    get placa() {
        return this.inPlaca.value.trim();
    }
    get tipo() {
        return parseInt(this.inTipo.value.trim()) || 1;
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vVehiculo.js.map