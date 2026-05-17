import Cl_mPeaje from "../models/Cl_mPeaje.js";
import Cl_mVehiculo from "../models/Cl_mVehiculo.js";
import { I_vPeaje } from "../interfaces/I_vPeaje.js";
import Cl_cVehiculo from "./Cl_cVehiculo.js";

export default class Cl_cPEAJE {
  private mPEAJE: Cl_mPeaje = new Cl_mPeaje();
  private vPeaje: I_vPeaje;
  private cVehiculo: Cl_cVehiculo;

  // Recibe la vista de la bodega y el controlador del Vehiculo ya armado
  constructor(vistaPEAJE: I_vPeaje, controladorVehiculo: Cl_cVehiculo) {
    this.vPeaje = vistaPEAJE;
    this.cVehiculo = controladorVehiculo;

    // Vehículos iniciales hardcoded para arrancar con información
    this.mPEAJE.agregarVehiculo(new Cl_mVehiculo({ placa: "KBS11E", tipo: 1 }));
    this.mPEAJE.agregarVehiculo(new Cl_mVehiculo({ placa: "XXES12", tipo: 2 }));
    this.mPEAJE.agregarVehiculo(new Cl_mVehiculo({ placa: "YXZQE1", tipo: 3 }));
    this.mPEAJE.agregarVehiculo(new Cl_mVehiculo({ placa: "KBS23E", tipo: 1 }));

    // Mostrar vista inicial con los vehículos precargados
    this.vPeaje.mostrarVehiculos({
      Vehiculos: this.mPEAJE.vehiculos,
      cntVehiculosProcesados: this.mPEAJE.cantidadVehiculosProcesados(),
      tipoTarifaUltimoVehiculo: this.mPEAJE.tipoTarifaUltimoVehiculo(),
      placasTipoMayorQueUltimo:
        this.mPEAJE.placasVehiculosTipoMayorQueUltimoVehiculo(),
    });

    this.vPeaje.onNuevoVehiculo(() => this.procesar1Vehiculo());
  }

  private procesar1Vehiculo() {
    this.cVehiculo.solicitarVehiculo((vehiculo) => {
      if (vehiculo !== null) {
        this.mPEAJE.agregarVehiculo(vehiculo);
        this.vPeaje.mostrarVehiculos({
          Vehiculos: this.mPEAJE.vehiculos,
          cntVehiculosProcesados: this.mPEAJE.cantidadVehiculosProcesados(),
          tipoTarifaUltimoVehiculo: this.mPEAJE.tipoTarifaUltimoVehiculo(),
          placasTipoMayorQueUltimo:
            this.mPEAJE.placasVehiculosTipoMayorQueUltimoVehiculo(),
        });
      }
    });
  }
}
