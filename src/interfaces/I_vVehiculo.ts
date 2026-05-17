export interface I_vVehiculo {
  get placa(): string;
  get tipo(): number;
  onCancelar(callback: () => void): void;
  onAceptar(callback: () => void): void;
  mostrar(): void;
  ocultar(): void;
}
