import Cl_mVehiculo from "../models/Cl_mVehiculo.js";
export default class Cl_cVehiculo {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        // El controlador se suscribe a los eventos de la interfaz
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
    }
    // M�todo para que la Curso llame a este controlador
    solicitarVehiculo(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnClick() {
        this.callback(new Cl_mVehiculo({
            placa: this.vista.placa,
            tipo: this.vista.tipo,
        }));
        this.vista.ocultar();
    }
}
//# sourceMappingURL=Cl_cVehiculo.js.map