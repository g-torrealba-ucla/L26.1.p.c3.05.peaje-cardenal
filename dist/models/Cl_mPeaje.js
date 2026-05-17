export default class Cl_mPeaje {
    vehiculos = [];
    agregarVehiculo(vehiculo) {
        this.vehiculos.push(vehiculo);
    }
    cantidadVehiculosProcesados() {
        return this.vehiculos.length;
    }
    tipoTarifaUltimoVehiculo() {
        if (this.vehiculos.length === 0)
            return 0;
        return this.vehiculos[this.vehiculos.length - 1].tipo;
    }
    placasVehiculosTipoMayorQueUltimoVehiculo() {
        if (this.vehiculos.length === 0)
            return [];
        const tipoUltimoVehiculo = this.tipoTarifaUltimoVehiculo();
        const placas = [];
        this.vehiculos.forEach((vehiculo) => {
            if (vehiculo.tipo > tipoUltimoVehiculo)
                placas.push(vehiculo.placa);
        });
        return placas;
    }
}
//# sourceMappingURL=Cl_mPeaje.js.map