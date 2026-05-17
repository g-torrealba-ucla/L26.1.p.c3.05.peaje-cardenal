import { I_vVehiculo } from "../interfaces/I_vVehiculo.js";
import Cl_mVehiculo from "../models/Cl_mVehiculo.js";

export default class Cl_cVehiculo {
  private vista: I_vVehiculo;
  private callback!: (vehiculo: Cl_mVehiculo | null) => void;
  constructor(vista: I_vVehiculo) {
    this.vista = vista;
    // El controlador se suscribe a los eventos de la interfaz
    this.vista.onCancelar(() => this.btCancelarOnClick());
    this.vista.onAceptar(() => this.btAceptarOnClick());
  }
  // Método para que la Curso llame a este controlador
  solicitarVehiculo(callback: (vehiculo: Cl_mVehiculo | null) => void) {
    this.callback = callback;
    this.vista.mostrar();
  }
  private btCancelarOnClick() {
    this.callback(null);
    this.vista.ocultar();
  }
  private btAceptarOnClick() {
    this.callback(
      new Cl_mVehiculo({
        placa: this.vista.placa,
        tipo: this.vista.tipo,
      }),
    );
    this.vista.ocultar();
  }
}
