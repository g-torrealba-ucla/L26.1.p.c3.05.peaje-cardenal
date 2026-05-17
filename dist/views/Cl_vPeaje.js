const html = String.raw;
export default class Cl_cPEAJE {
    lblCntVehiculosProcesados;
    lblTipoTarifaUltimoVehiculo;
    lblPlacasTipoMayorQueUltimo;
    btNuevoVehiculo;
    tbVehiculos;
    vista;
    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevoVehiculo = document.getElementById("body_btNuevoVehiculo");
        this.lblCntVehiculosProcesados = document.getElementById("body_lblCntVehiculosProcesados");
        this.lblTipoTarifaUltimoVehiculo = document.getElementById("body_lblTipoTarifaUltimoVehiculo");
        this.lblPlacasTipoMayorQueUltimo = document.getElementById("body_lblPlacasTipoMayorQueUltimo");
        this.tbVehiculos = document.getElementById("body_Vehiculos");
    }
    onNuevoVehiculo(callback) {
        this.btNuevoVehiculo.onclick = callback;
    }
    mostrarVehiculos({ Vehiculos, cntVehiculosProcesados, tipoTarifaUltimoVehiculo, placasTipoMayorQueUltimo, }) {
        this.tbVehiculos.innerHTML = "";
        Vehiculos.forEach((Vehiculo) => {
            const tr = document.createElement("tr");
            tr.innerHTML = html `
        <td>${Vehiculo.placa}</td>
        <td>${Vehiculo.tipo}</td>
        <td>${Vehiculo.tarifa}</td>
      `;
            this.tbVehiculos.appendChild(tr);
        });
        this.lblCntVehiculosProcesados.innerHTML =
            cntVehiculosProcesados.toString();
        this.lblTipoTarifaUltimoVehiculo.innerHTML =
            tipoTarifaUltimoVehiculo.toString();
        this.lblPlacasTipoMayorQueUltimo.innerHTML =
            placasTipoMayorQueUltimo.length > 0
                ? placasTipoMayorQueUltimo.join(", ")
                : "-";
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
//# sourceMappingURL=Cl_vPeaje.js.map