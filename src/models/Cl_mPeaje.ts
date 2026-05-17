import Cl_mVehiculo from "./Cl_mVehiculo.js";

export default class Cl_mPeaje {
  public vehiculos: Cl_mVehiculo[] = [];

  agregarVehiculo(vehiculo: Cl_mVehiculo) {
    this.vehiculos.push(vehiculo);
  }
  cantidadVehiculosProcesados(): number {
    return this.vehiculos.length;
  }
  tipoTarifaUltimoVehiculo(): number {
    if (this.vehiculos.length === 0) return 0;
    return this.vehiculos[this.vehiculos.length - 1].tipo;
  }
  placasVehiculosTipoMayorQueUltimoVehiculo(): string[] {
    if (this.vehiculos.length === 0) return [];
    const tipoUltimoVehiculo = this.tipoTarifaUltimoVehiculo();
    const placas: string[] = [];
    this.vehiculos.forEach((vehiculo) => {
      if (vehiculo.tipo > tipoUltimoVehiculo) placas.push(vehiculo.placa);
    });
    return placas;
  }
}
