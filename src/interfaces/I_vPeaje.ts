import Cl_mVehiculo from "../models/Cl_mVehiculo";
export interface I_vPeaje {
  onNuevoVehiculo(callback: () => void): void;
  mostrarVehiculos({
    Vehiculos,
    cntVehiculosProcesados,
    tipoTarifaUltimoVehiculo,
    placasTipoMayorQueUltimo,
  }: {
    Vehiculos: Cl_mVehiculo[];
    cntVehiculosProcesados: number;
    tipoTarifaUltimoVehiculo: number;
    placasTipoMayorQueUltimo: string[];
  }): void;
  mostrar(): void;
  ocultar(): void;
}
