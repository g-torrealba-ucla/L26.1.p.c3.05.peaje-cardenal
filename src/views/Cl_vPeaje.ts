import { I_vPeaje } from "../interfaces/I_vPeaje";
import Cl_mVehiculo from "../models/Cl_mVehiculo";

const html = String.raw;

export default class Cl_cPEAJE implements I_vPeaje {
  lblCntVehiculosProcesados: HTMLLabelElement;
  lblTipoTarifaUltimoVehiculo: HTMLLabelElement;
  lblPlacasTipoMayorQueUltimo: HTMLLabelElement;
  btNuevoVehiculo: HTMLButtonElement;
  tbVehiculos: HTMLTableElement;
  vista: HTMLElement | null;
  constructor() {
    this.vista = document.getElementById("body");
    this.btNuevoVehiculo = document.getElementById(
      "body_btNuevoVehiculo",
    ) as HTMLButtonElement;
    this.lblCntVehiculosProcesados = document.getElementById(
      "body_lblCntVehiculosProcesados",
    ) as HTMLLabelElement;
    this.lblTipoTarifaUltimoVehiculo = document.getElementById(
      "body_lblTipoTarifaUltimoVehiculo",
    ) as HTMLLabelElement;
    this.lblPlacasTipoMayorQueUltimo = document.getElementById(
      "body_lblPlacasTipoMayorQueUltimo",
    ) as HTMLLabelElement;
    this.tbVehiculos = document.getElementById(
      "body_Vehiculos",
    ) as HTMLTableElement;
  }
  onNuevoVehiculo(callback: () => void): void {
    this.btNuevoVehiculo.onclick = callback;
  }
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
  }): void {
    this.tbVehiculos.innerHTML = "";
    Vehiculos.forEach((Vehiculo) => {
      const tr = document.createElement("tr");
      tr.innerHTML = html`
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
  mostrar(): void {
    if (this.vista === null) return;
    this.vista.hidden = false;
  }
  ocultar(): void {
    if (this.vista === null) return;
    this.vista.hidden = true;
  }
}
